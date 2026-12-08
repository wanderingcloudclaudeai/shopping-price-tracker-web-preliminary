// ============================================================================
// FILE START: 2026-12-08T11:25:00Z
// tests/e2e.test.js — automated browser tests for shopping_price_checker.html
// Version 1.0.2  (brief 4.6: run before every upload)
// Run:  node tests/e2e.test.js        (needs the "playwright" package + Chromium)
// VERSION HISTORY
// - 1.0.2 (2026-12-08T11:25:00Z) First suite: add/edit/delete, cost per unit,
//         unit conversion, history/periods, compare, alerts, shrinkflation,
//         list, spending, basket, sales, receipt, stores, ZIP export/import
//         merge, undo, snapshots, schema/unknown columns, accessibility basics.
// ============================================================================
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const os = require('os');

const APP = 'file://' + path.resolve(__dirname, '..', 'shopping_price_checker.html');
let passed = 0, failed = 0;
// check(): records one named assertion
function check(name, cond, detail = '') {
  if (cond) { passed++; console.log('  ✓ ' + name); }
  else { failed++; console.log('  ✗ ' + name + (detail ? '  → ' + detail : '')); }
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ acceptDownloads: true, viewport: { width: 1100, height: 900 } });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  p.on('dialog', d => d.accept(d.type() === 'prompt' ? 'Xtra Foods Chaguanas (Main)' : undefined));
  await p.goto(APP); await p.waitForTimeout(400);

  // Helper: fill the Add form and save
  async function add(v) {
    await p.click('nav [data-screen=add]'); await p.click('#btnNew');
    for (const [k, val] of Object.entries(v)) await p.fill(`#entryForm [name=${k}]`, String(val));
    await p.click('#btnSave'); await p.waitForTimeout(120);
  }
  const ev = fn => p.evaluate(fn);
  const text = async sel => (await p.textContent(sel)).replace(/\s+/g, ' ');

  console.log('Add / edit');
  await add({ product: 'Paper Towel', store_name: 'Xtra Foods Chaguanas', date: '2026-12-05', price: 21.99, quantity: 400, unit: 'sheets', category: 'Household', qty_bought: 2 });
  check('cost per unit 21.99/400 = 0.054975', await ev(() => records[0].cost_per_unit) === '0.054975');
  await add({ product: 'Paper Towel', store_name: 'Xtra Foods Chaguanas', date: '2026-11-05', price: 20.99, quantity: 400, unit: 'sheets', qty_bought: 1 });
  await add({ product: 'Paper Towel', store_name: 'Massy Stores', date: '2026-12-01', price: 23.50, sale_price: 19.99, quantity: 400, unit: 'sheets' });
  await add({ product: 'Paper Towel', store_name: 'Massy Stores', date: '2025-12-04', price: 19.50, quantity: 400, unit: 'sheets' });
  check('sale price used for cost per unit (5.1)', await ev(() => records[2].cost_per_unit) === '0.049975');

  console.log('Unit conversion (3.16)');
  await add({ product: 'Rice', store_name: 'Massy Stores', date: '2026-10-01', price: 10, quantity: 1, unit: 'kg', category: 'Pantry', qty_bought: 1 });
  await add({ product: 'Rice', store_name: 'Xtra Foods Chaguanas', date: '2026-11-01', price: 6, quantity: 500, unit: 'g', category: 'Pantry', qty_bought: 3 });
  const rice = await ev(() => records.filter(r => r.product === 'Rice').map(r => [productKey(r), stdCost(r)]));
  check('kg and g grouped together', rice[0][0] === rice[1][0], JSON.stringify(rice));
  check('standard cost per 100 g (1.00 and 1.20)', rice[0][1] === 1 && rice[1][1] === 1.2, JSON.stringify(rice));

  console.log('Alerts (2.6) and shrinkflation (2.7)');
  await add({ product: 'Paper Towel', store_name: 'Xtra Foods Chaguanas', date: '2026-12-07', price: 26.99, quantity: 400, unit: 'sheets' });
  check('price rise flagged', (await ev(() => alertsFor(records[records.length - 1]).map(a => a.text).join('|'))).includes('Price rise'));
  await add({ product: 'Paper Towel', store_name: 'Xtra Foods Chaguanas', date: '2026-12-08', price: 21.99, quantity: 350, unit: 'sheets' });
  check('pack size reduced flagged', (await ev(() => alertsFor(records[records.length - 1]).map(a => a.text).join('|'))).includes('Pack size reduced'));

  console.log('History, periods, target, sales (2.1, 2.2, 2.4, 2.10)');
  await p.click('nav [data-screen=history]'); await p.selectOption('#hProduct', 'paper towel|sheets'); await p.waitForTimeout(150);
  check('graph drawn', await p.locator('#hChart svg circle').count() === 6);
  check('period table has 5 rows', await p.locator('#hPeriods tr').count() === 6);
  await p.fill('#hLastN', '3'); await p.waitForTimeout(100);
  check('last N points limits graph', await p.locator('#hChart svg circle').count() === 3);
  await p.fill('#hLastN', '');
  await p.fill('#hTarget', '0.05'); await p.click('#hTargetSave'); await p.waitForTimeout(150);
  check('target saved and drawn', await ev(() => meta.targets['paper towel|sheets']) === 0.05 && (await text('#hLegend')).includes('Target'));
  check('sale tracking shows Massy 50%', (await text('#hSales')).includes('50% (1)'));

  console.log('Compare stores (2.3)');
  await p.click('nav [data-screen=compare]'); await p.selectOption('#cProduct', 'paper towel|sheets'); await p.waitForTimeout(150);
  check('two store lines', await p.locator('#cChart svg polyline').count() === 2);
  check('store summary lists both', (await text('#cTable')).includes('Massy Stores') && (await text('#cTable')).includes('Xtra Foods'));

  console.log('Shopping list (2.5)');
  await p.click('nav [data-screen=list]');
  await p.fill('#lProduct', 'Rice'); await p.fill('#lQty', '2'); await p.click('#lAdd'); await p.waitForTimeout(120);
  await p.fill('#lProduct', 'Milk'); await p.click('#lAdd'); await p.waitForTimeout(120);
  const lt = await text('#lTable');
  check('cheapest store for rice is Massy', lt.includes('Massy Stores'));
  check('new product shows "no price yet"', lt.includes('no price yet'));
  check('split basket total = 20.00', (await text('#lStores')).includes('$20.00'), await text('#lStores'));

  console.log('Spending (2.8)');
  await p.click('nav [data-screen=spending]'); await p.waitForTimeout(150);
  check('spending bars drawn', await p.locator('#sChart rect').count() >= 3);
  check('spending total 92.97', (await text('#sTable')).includes('$92.97'), await text('#sTable'));
  await p.selectOption('#sSplit', 'category'); await p.waitForTimeout(100);
  check('split by category', (await text('#sTable')).includes('Pantry'));

  console.log('Basket index (2.9)');
  await p.click('nav [data-screen=basket]'); await p.selectOption('#bProduct', 'rice|mass'); await p.click('#bAdd'); await p.waitForTimeout(150);
  check('basket months listed', (await text('#bTable')).includes('2026-11'));
  check('basket month-on-month change shown (+20.0%)', (await text('#bTable')).includes('+20.0%'), await text('#bTable'));

  console.log('Receipt (3.10)');
  await p.click('nav [data-screen=receipt]');
  await p.fill('#rcStore', 'Massy Stores'); await p.fill('#rcDate', '2026-12-06');
  const rows = p.locator('#rcTable tr');
  async function rcRow(i, v) { for (const [k, val] of Object.entries(v)) await rows.nth(i).locator(`[data-f=${k}]`).fill(String(val)); }
  await rcRow(1, { product: 'Milk', category: 'Dairy', price: 12.5, quantity: 1, unit: 'L', qty_bought: 2 });
  await rcRow(2, { product: 'Eggs', category: 'Dairy', price: 30, quantity: 12, unit: 'each' });
  check('receipt total 55.00', (await text('#rcTotal')).includes('55.00'));
  await p.click('#rcSave'); await p.waitForTimeout(150);
  check('receipt items saved with one receipt_id', await ev(() => { const r = records.filter(x => x.receipt_id); return r.length === 2 && r[0].receipt_id === r[1].receipt_id; }));
  check('receipt listed', (await text('#rcPast')).includes('Massy Stores'));

  console.log('Stores (3.11)');
  await p.click('nav [data-screen=stores]');
  const st = p.locator('#stTable tr[data-st="Xtra Foods Chaguanas"]');
  await st.locator('[data-sf=lat]').fill('10.5167'); await st.locator('[data-sf=lng]').fill('-61.4111'); await st.locator('[data-sact=save]').click(); await p.waitForTimeout(120);
  check('nearest store within 300 m found', await ev(() => nearestStore(10.5170, -61.4113)?.name) === 'Xtra Foods Chaguanas');
  await p.locator('#stTable tr[data-st="Xtra Foods Chaguanas"] [data-sact=map]').click(); await p.waitForTimeout(100);
  check('map shown', await p.locator('#stMap iframe').count() === 1);
  await p.locator('#stTable tr[data-st="Xtra Foods Chaguanas"] [data-sact=rename]').click(); await p.waitForTimeout(150);
  check('rename updates records', await ev(() => records.filter(r => r.store_name === 'Xtra Foods Chaguanas (Main)').length) === 5);
  await p.click('nav [data-screen=data]'); await p.click('#btnUndo'); await p.waitForTimeout(150);
  check('undo restores old store name', await ev(() => records.filter(r => r.store_name === 'Xtra Foods Chaguanas').length) === 5);

  console.log('Records, delete, undo (1.4, 3.13)');
  const before = await ev(() => records.length);
  await p.click('nav [data-screen=records]'); await p.locator('[data-edit]').first().click(); await p.waitForTimeout(100);
  await p.fill('#entryForm [name=brand]', 'Bounty'); await p.click('#btnSave'); await p.waitForTimeout(120);
  check('edit saved', await ev(() => records.some(r => r.brand === 'Bounty')));
  await p.click('#btnDelete'); await p.waitForTimeout(150);
  check('delete removes one', await ev(() => records.length) === before - 1);
  await p.click('#toast button'); await p.waitForTimeout(150);
  check('undo restores deleted record', await ev(() => records.length) === before);
  check('daily snapshot exists', await ev(async () => ((await idb.get('snapshots')) || []).length) >= 1);

  console.log('Export / import / merge (3.4, 3.5, 4.10)');
  await p.click('nav [data-screen=data]');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#btnExport')]);
  check('export name is Windows-safe UTC', /^ShoppingPriceTracker_Export_\d{4}-\d\d-\d\dT\d\d-\d\d-\d\dZ\.zip$/.test(dl.suggestedFilename()), dl.suggestedFilename());
  const zipPath = path.join(os.tmpdir(), 'spt-test-export.zip'); await dl.saveAs(zipPath);
  // Blank a brand locally, then merge the export back: the blank should be filled (3.5.2)
  await ev(() => { records.find(r => r.brand === 'Bounty').brand = ''; });
  await p.setInputFiles('#fileImport', zipPath); await p.waitForTimeout(300);
  check('import dialog offers merge', (await text('#importSummary')).includes('fill blanks in 1'), await text('#importSummary'));
  await p.click('#impMerge'); await p.waitForTimeout(200);
  check('merge filled the blank brand', await ev(() => records.some(r => r.brand === 'Bounty')));
  check('merge added no duplicates', await ev(() => records.length) === before);
  // Old-format CSV with an unknown column imports and keeps that column
  const csvPath = path.join(os.tmpdir(), 'spt-old.csv');
  fs.writeFileSync(csvPath, 'product,store_name,date,price,quantity,unit,loyalty_points\nBread,Massy Stores,2026-12-02,8.5,1,each,25\n');
  await p.setInputFiles('#fileImport', csvPath); await p.waitForTimeout(250); await p.click('#impMerge'); await p.waitForTimeout(200);
  check('old CSV imported', await ev(() => records.some(r => r.product === 'Bread')));
  check('unknown column kept on export', await ev(() => toCSV(records).split('\r\n')[0].includes('loyalty_points')));
  check('manifest has schema_version 2', await ev(() => SCHEMA_VERSION) === 2);

  console.log('Persistence (3.2)');
  const n = await ev(() => records.length);
  await p.reload(); await p.waitForTimeout(500);
  check('data reloads after restart', await ev(() => records.length) === n);
  check('list, target and basket reload', await ev(() => meta.list.length === 2 && meta.basket.length === 1 && meta.targets['paper towel|sheets'] === 0.05));

  console.log('Accessibility and phone layout (4.11)');
  check('every form label is linked', await ev(() => [...document.querySelectorAll('#entryForm label')].filter(l => !l.classList.contains('btn')).every(l => l.htmlFor && document.getElementById(l.htmlFor))));
  check('buttons at least 44 px tall', await ev(() => [...document.querySelectorAll('nav button, #entryForm .btn')].filter(b => !b.hidden).every(b => b.getBoundingClientRect().height >= 43.5)));
  await p.setViewportSize({ width: 360, height: 780 });
  check('no sideways scroll at 360 px', await ev(() => document.documentElement.scrollWidth <= 361));

  check('no page errors', errors.length === 0, errors.join(' | '));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
// ============================================================================
// FILE END: 2026-12-08T11:25:00Z
// ============================================================================
