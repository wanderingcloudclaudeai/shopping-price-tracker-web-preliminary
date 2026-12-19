// ============================================================================
// FILE START: 2026-12-19T21:57:31Z
// tests/e2e.test.js — automated browser tests for shopping_price_checker.html
// Version 1.0.6  (brief 4.6: run before every upload)
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// Run:  node tests/e2e.test.js        (needs the "playwright" package + Chromium)
// VERSION HISTORY
// - 1.0.6 (2026-12-19T21:57:31Z) Brief v1.0.5 (updated): product search on History (2.16),
//         OCR receipt scan on-device and AI vision with review screen (3.33),
//         v1.0.5 baseline smoke test. Tesseract.js and the Anthropic API are mocked.
// - 1.0.5 (2026-12-19T21:26:43Z) Brief v1.0.5: similar products / synonyms (2.15), camera +
//         gallery photo buttons (3.31), undo levels and snapshots kept (3.32),
//         Android "Open existing data file" (11.1), v1.0.4 baseline smoke test.
// - 1.0.4 (2026-12-16T17:21:27Z) Brief v1.0.4: View dialog with photos, Cancel editing,
//         record tick boxes + save photos to a folder, uninstall help, footer
//         version line, fixes 10.1–10.3, v1.0.3 baseline smoke test.
// - 1.0.3 (2026-12-14T17:18:55Z) Brief v1.0.3: currency codes (TTD), bundles, time,
//         New/Clear/Duplicate, tooltips, Google Maps links, stand-alone stores,
//         cheapest by country, rates + currency_converter.csv, other-currency
//         price, image Base64 ⇄ JPEG toggle and images/ in ZIP, categories,
//         sale colour on graph, copyright footer, schema 3, v1.0.2 baseline.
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
  // Exchange rates are mocked: units per 1 USD
  await ctx.route('https://open.er-api.com/**', r => r.fulfill({ contentType: 'application/json',
    body: JSON.stringify({ result: 'success', time_last_update_utc: 'Mon, 14 Dec 2026 00:00:01 +0000', rates: { USD: 1, TTD: 6.8, EUR: 0.9, GBP: 0.8, JMD: 156 } }) }));
  await ctx.route('https://nominatim.openstreetmap.org/**', r => r.fulfill({ contentType: 'application/json', body: '{"address":{"country_code":"tt"}}' }));
  await p.goto(APP); await p.waitForTimeout(500);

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
  check('split basket total = 20.00', (await text('#lStores')).includes('TTD 20.00'), await text('#lStores'));

  console.log('Spending (2.8)');
  await p.click('nav [data-screen=spending]'); await p.waitForTimeout(150);
  check('spending bars drawn', await p.locator('#sChart rect').count() >= 3);
  check('spending total 92.97', (await text('#sTable')).includes('TTD 92.97'), await text('#sTable'));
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
  await p.locator('#stTable tr[data-st="Xtra Foods Chaguanas"] [data-sact=edit]').click();
  check('edit loads store into form', await p.inputValue('#stName') === 'Xtra Foods Chaguanas');
  await p.fill('#stLat', '10.5167'); await p.fill('#stLng', '-61.4111'); await p.fill('#stCity', 'Chaguanas'); await p.click('#stSave'); await p.waitForTimeout(120);
  check('nearest store within 300 m found', await ev(() => nearestStore(10.5170, -61.4113)?.name) === 'Xtra Foods Chaguanas');
  await p.locator('#stTable tr[data-st="Xtra Foods Chaguanas"] [data-sact=map]').click(); await p.waitForTimeout(100);
  check('map shown', await p.locator('#stMap iframe').count() === 1);
  await p.locator('#stTable tr[data-st="Xtra Foods Chaguanas"] [data-sact=rename]').click(); await p.waitForTimeout(150);
  check('rename updates records', await ev(() => records.filter(r => r.store_name === 'Xtra Foods Chaguanas (Main)').length) === 5);
  await p.click('nav [data-screen=data]'); await p.click('#btnUndo'); await p.waitForTimeout(150);
  check('undo restores old store name', await ev(() => records.filter(r => r.store_name === 'Xtra Foods Chaguanas').length) === 5);


  console.log('Currencies (3.15, 3.25, 3.26, 3.27)');
  check('home currency TTD by default, prices shown with code', await ev(() => homeCur() === 'TTD' && money(5) === 'TTD 5.00'));
  check('TTD and USD both use the $ sign but keep their own code', await ev(() => currencySymbol('TTD') === '$' && currencySymbol('USD') === '$'));
  check('every country has a currency (exhaustive list)', await ev(() => COUNTRIES.length >= 240 && COUNTRIES.every(c => /^[A-Z]{3}$/.test(c.cur))));
  check('old "$" currency migrates to home code', await ev(() => normalise({ product: 'x', currency: '$' }).currency === 'TTD'));
  check('live rates loaded (mocked)', await ev(() => rates && rates.rates.TTD === 6.8), await ev(() => JSON.stringify(rates)));
  check('convert 68 TTD → 10 USD', await ev(() => Math.abs(convert(68, 'TTD', 'USD') - 10) < 1e-9));
  await p.click('nav [data-screen=settings]'); await p.waitForTimeout(150);
  check('Settings lists currencies with TTD ticked', await p.isChecked('#sCurList [data-cur=TTD]'));
  await p.fill('#sCurFilter', 'Euro'); await p.check('#sCurList [data-cur=EUR]'); await p.fill('#sCurFilter', 'Dollar'); await p.check('#sCurList [data-cur=USD]'); await p.fill('#sCurFilter', '');
  check('ticked currencies appear on the product page', await ev(() => [...form.currency.options].map(o => o.value).join(',')) === 'EUR,TTD,USD');
  // currency_converter.csv: written through a (fake) saved-file handle; each click overwrites
  await ev(() => { window.__writes = []; window.showSaveFilePicker = async () => ({ name: 'currency_converter.csv', requestPermission: async () => 'granted',
    createWritable: async () => ({ write: async b => window.__writes.push(await b.text()), close: async () => {} }) }); });
  await p.click('#sGenRates'); await p.waitForTimeout(300);
  const csvOut = await ev(() => window.__writes[0] || '');
  check('currency_converter.csv header', csvOut.startsWith('country,currency_name,currency_code,value_per_usd'), csvOut.slice(0, 80));
  check('csv has Trinidad & Tobago TTD 6.8 and US 1', /Trinidad & Tobago,Trinidad & Tobago Dollar,TTD,6\.8/.test(csvOut) && /United States,US Dollar,USD,1\r\n/.test(csvOut), csvOut.split('\r\n').find(l => l.includes('TTD')));
  const ratesPath = path.join(os.tmpdir(), 'currency_converter.csv');
  fs.writeFileSync(ratesPath, 'country,currency_name,currency_code,value_per_usd\nTrinidad & Tobago,Trinidad & Tobago Dollar,TTD,7\nUnited States,US Dollar,USD,1\nJamaica,Jamaican Dollar,JMD,160\n');
  await p.setInputFiles('#sLoadRates', ratesPath); await p.waitForTimeout(200);
  check('load currency_converter.csv uses its rates', await ev(() => rates.source === 'currency_converter.csv' && rates.rates.TTD === 7 && rates.rates.JMD === 160));

  console.log('Bundles, time, other currency (1.3, 3.22, 3.23)');
  await p.click('nav [data-screen=add]'); await p.click('#btnClear');
  await p.fill('#entryForm [name=product]', 'Soap'); await p.fill('#entryForm [name=store_name]', 'Massy Stores'); await p.fill('#entryForm [name=date]', '2026-12-10');
  await p.fill('#entryForm [name=time]', '14:35'); await p.fill('#entryForm [name=price]', '10'); await p.fill('#entryForm [name=quantity]', '1'); await p.fill('#entryForm [name=unit]', 'each');
  await p.fill('#entryForm [name=bundle_qty]', '3'); await p.fill('#entryForm [name=bundle_discount]', '10%');
  check('bundle price from % discount = 27', await p.inputValue('#entryForm [name=bundle_price]') === '27');
  check('sale price = bundle ÷ qty = 9', await p.inputValue('#entryForm [name=sale_price]') === '9');
  await p.fill('#entryForm [name=bundle_discount]', '5');
  check('$ off bundle: 30 − 5 = 25 → 8.3333 each', await p.inputValue('#entryForm [name=bundle_price]') === '25' && await p.inputValue('#entryForm [name=sale_price]') === '8.3333');
  check('bundle saving explained', (await text('#bundleInfo')).includes('saves TTD 5.00'), await text('#bundleInfo'));
  await p.selectOption('#entryForm [name=other_currency]', 'USD');
  check('price in other currency 8.3333 TTD / 7 = 1.19 USD', await p.inputValue('#entryForm [name=price_in_other_currency]') === '1.19');
  await p.selectOption('#entryForm [name=store_country]', 'TT');
  await p.click('#btnSave'); await p.waitForTimeout(150);
  const soap = await ev(() => records.find(r => r.product === 'Soap'));
  check('bundle, time and other currency saved', soap.bundle_price === '25' && soap.bundle_qty === '3' && soap.sale_price === '8.3333' && soap.time === '14:35' && soap.other_currency === 'USD' && soap.price_in_other_currency === '1.19', JSON.stringify(soap).slice(0, 300));
  check('cost per unit uses bundle sale price', soap.cost_per_unit === '8.3333');

  console.log('New / Clear / Duplicate (3.17, 3.18)');
  check('three separate buttons', await p.isVisible('#btnNew') && await p.isVisible('#btnClear') && await p.isVisible('#btnDup'));
  check('New keeps store and date', await p.inputValue('#entryForm [name=store_name]') === 'Massy Stores' && await p.inputValue('#entryForm [name=product]') === '');
  await p.click('#btnClear');
  check('Clear empties the store', await p.inputValue('#entryForm [name=store_name]') === '');
  const nBefore = await ev(() => records.length);
  await p.click('nav [data-screen=records]'); await p.fill('#recSearch', 'Soap'); await p.waitForTimeout(100);
  await p.locator('#recTable [data-dup]').first().click(); await p.waitForTimeout(100);
  check('Duplicate fills a new unsaved entry dated today', await p.inputValue('#entryForm [name=product]') === 'Soap' && await p.inputValue('#entryForm [name=id]') === '' && await p.inputValue('#entryForm [name=date]') === await ev(() => todayISO()));
  await p.fill('#entryForm [name=date]', '2026-12-12'); await p.click('#btnSave'); await p.waitForTimeout(150);
  check('duplicate saved as another record', await ev(() => records.length) === nBefore + 1 && await ev(() => records.filter(r => r.product === 'Soap').length) === 2);
  await ev(() => { document.querySelector('#recSearch').value = ''; });

  console.log('Tooltips (3.19)');
  check('every field and button on the Add screen has a tooltip', await ev(() => [...document.querySelectorAll('#entryForm input:not([type=hidden]):not([type=file]), #entryForm select, #entryForm textarea, #entryForm button, #entryForm label.btn')].every(e => e.title)));
  check('number spinner fields explain themselves', await ev(() => form.quantity.title.includes('arrows')));
  check('menu buttons have tooltips', await ev(() => [...document.querySelectorAll('nav button')].every(b => b.title)));

  console.log('Google Maps links (1.3)');
  check('parses @lat,lng', JSON.stringify(await ev(() => parseMapsUrl('https://www.google.com/maps/place/Store/@10.5167,-61.4111,17z'))) === '{"lat":10.5167,"lng":-61.4111}');
  check('prefers !3d!4d pin', JSON.stringify(await ev(() => parseMapsUrl('https://www.google.com/maps/place/X/@10.1,-61.1,17z/data=!3m1!4b1!4m6!3m5!3d10.52!4d-61.42'))) === '{"lat":10.52,"lng":-61.42}');
  check('parses ?q=lat,lng', JSON.stringify(await ev(() => parseMapsUrl('https://maps.google.com/?q=10.65%2C-61.5'))) === '{"lat":10.65,"lng":-61.5}');
  await p.click('nav [data-screen=add]'); await p.fill('#fMapsUrl', 'https://www.google.com/maps/@10.6596,-61.5019,15z');
  check('pasting a link fills lat/long', await p.inputValue('#entryForm [name=store_lat]') === '10.659600' && await p.inputValue('#entryForm [name=store_lng]') === '-61.501900');

  console.log('Add a store without a product (2.11)');
  await p.click('nav [data-screen=stores]'); await p.click('#stNew');
  await p.fill('#stName', 'PriceSmart Chaguanas'); await p.fill('#stCity', 'Chaguanas'); await p.fill('#stShip', 'Price Plaza, Chaguanas');
  await p.fill('#stMaps', 'https://www.google.com/maps/place/PriceSmart/@10.5139,-61.4036,17z');
  check('store defaults to Settings country', await p.inputValue('#stCountry') === 'TT');
  await p.click('#stSave'); await p.waitForTimeout(120);
  check('store saved with no records', await ev(() => meta.stores['PriceSmart Chaguanas']?.lat === '10.513900' && !records.some(r => r.store_name === 'PriceSmart Chaguanas')));
  check('store listed with Delete button', await p.locator('#stTable tr[data-st="PriceSmart Chaguanas"] [data-sact=delete]').count() === 1);
  await p.click('nav [data-screen=add]'); await p.click('#btnClear'); await p.fill('#entryForm [name=store_name]', 'PriceSmart Chaguanas'); await p.dispatchEvent('#entryForm [name=store_name]', 'change');
  check('choosing the store fills its address and location', await p.inputValue('#entryForm [name=store_address_city_town]') === 'Chaguanas' && await p.inputValue('#entryForm [name=store_lat]') === '10.513900');

  console.log('Cheapest by country (2.12)');
  await ev(async () => { const mk = (store, cc, cur, price) => normalise({ product: 'Rice', store_name: store, store_country: cc, currency: cur, date: '2026-12-11', price, quantity: 1, unit: 'kg' });
    records.push(mk('Hi-Lo Kingston', 'JM', 'JMD', 300), mk('Shoppers Fair', 'JM', 'JMD', 250)); await saveData(); });
  await p.click('nav [data-screen=list]'); await p.waitForTimeout(150);
  const lc = await text('#lCountry');
  check('grouped by country, store, product', lc.includes('Jamaica') && lc.includes('Trinidad & Tobago') && lc.indexOf('Jamaica') < lc.indexOf('Trinidad'), lc.slice(0, 200));
  check('cheapest Jamaican store chosen, shown in TTD (250 JMD = 10.94 TTD)', lc.includes('Shoppers Fair') && !lc.includes('Hi-Lo') && lc.includes('TTD 10.94'), lc);

  console.log('Sale colour on the graph (3.24) and categories (3.21)');
  await p.click('nav [data-screen=history]'); await p.selectOption('#hProduct', 'paper towel|sheets'); await p.waitForTimeout(150);
  check('discounted point drawn in its own colour', await p.locator('#hChart circle[data-sale]').count() === 1);
  check('legend explains the colour and regular price line', (await text('#hLegend')).includes('Discounted') && (await text('#hLegend')).includes('Regular price'));
  check('brief 3.21 categories offered', await ev(() => ['Electrical','Hardware','Plumbing','Stationery','Vehicle'].every(c => [...document.querySelectorAll('#dlCategories option')].some(o => o.value === c))));

  console.log('Photos: Base64 ⇄ JPEG file (3.20)');
  await p.click('nav [data-screen=add]'); await p.click('#btnClear');
  const png = path.join(os.tmpdir(), 'Nutrition Label 01.png');
  fs.writeFileSync(png, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFklEQVR4nGP8z8DAwMDAxMDAwMDAAAANHQEDasKb6QAAAABJRU5ErkJggg==', 'base64'));
  await p.setInputFiles('[data-up=product_photo_nutrition]:not([data-browse])', png); await p.waitForTimeout(300);
  check('photo embedded as Base64 with original name kept', await ev(() => editing.images.product_photo_nutrition.startsWith('data:image/jpeg') && editing.names.product_photo_nutrition === 'Nutrition Label 01.png'));
  const [jdl] = await Promise.all([p.waitForEvent('download'), p.click('[data-toggle=product_photo_nutrition]')]);
  check('toggle saves a JPEG named after the original file', jdl.suggestedFilename() === 'Nutrition_Label_01.jpg', jdl.suggestedFilename());
  check('record now refers to the JPEG file', await ev(() => editing.images.product_photo_nutrition === 'file:Nutrition_Label_01.jpg'));
  await p.fill('#entryForm [name=product]', 'Cereal'); await p.fill('#entryForm [name=store_name]', 'Massy Stores'); await p.fill('#entryForm [name=price]', '30'); await p.fill('#entryForm [name=quantity]', '500'); await p.fill('#entryForm [name=unit]', 'g');
  await p.click('#btnSave'); await p.waitForTimeout(150);
  check('saved record keeps file name and image_names metadata', await ev(() => { const r = records.find(x => x.product === 'Cereal'); return r.product_photo_nutrition === 'file:Nutrition_Label_01.jpg' && JSON.parse(r.image_names).product_photo_nutrition === 'Nutrition Label 01.png'; }));
  await ev(() => editRecord(records.find(x => x.product === 'Cereal').id));
  await p.click('[data-toggle=product_photo_nutrition]');
  check('toggle back embeds Base64 again', await ev(() => editing.images.product_photo_nutrition.startsWith('data:')));
  await p.click('#btnClear');


  console.log('View a record (2.13)');
  await p.click('nav [data-screen=records]'); await p.fill('#recSearch', 'Cereal'); await p.waitForTimeout(100);
  const rowBtns = await ev(() => [...document.querySelector('#recTable [data-view]').parentElement.children].map(b => Object.keys(b.dataset)[0]));
  check('View button comes before Edit', rowBtns[0] === 'view' && rowBtns[1] === 'edit', JSON.stringify(rowBtns));
  await p.locator('#recTable [data-view]').first().click(); await p.waitForTimeout(100);
  check('view dialog opens with the record', await p.isVisible('#viewDialog') && (await text('#viewTitle')).includes('Cereal'));
  check('view shows the photo large', await p.locator('#viewBody img').count() === 1 && (await text('#viewBody')).includes('Nutrition label'));
  check('view lists the fields', (await text('#viewBody')).includes('Massy Stores') && (await text('#viewBody')).includes('TTD 30.00'));
  await p.click('#viewEdit'); await p.waitForTimeout(100);
  check('Edit from the view opens the form', !(await p.isVisible('#viewDialog')) && await p.inputValue('#entryForm [name=product]') === 'Cereal');

  console.log('Cancel editing (2.14)');
  check('Cancel button shown while editing', await p.isVisible('#btnCancel'));
  await p.fill('#entryForm [name=brand]', 'Changed Brand'); await p.click('#btnCancel'); await p.waitForTimeout(150);
  check('cancel keeps the saved record unchanged', await ev(() => records.find(r => r.product === 'Cereal').brand) === '');
  check('cancel returns to Records and clears the form', await p.isVisible('#screen-records') && await ev(() => form.id.value) === '' && !(await p.isVisible('#btnCancel')));

  console.log('Tick records and save photos to a folder (3.30)');
  await p.locator('#recTable [data-sel]').first().check(); await p.waitForTimeout(80);
  check('save button counts ticked records', (await text('#recSaveImgs')).includes('(1)') && !(await p.isDisabled('#recSaveImgs')));
  await ev(() => { window.__saved = []; window.showDirectoryPicker = async () => ({ name: 'Shop photos', getFileHandle: async (n) => ({ createWritable: async () => ({ write: async b => window.__saved.push([n, b.size]), close: async () => {} }) }) }); });
  await p.click('#recSaveImgs'); await p.waitForTimeout(200);
  const saved = await ev(() => window.__saved), cerealDate = await ev(() => records.find(r => r.product === 'Cereal').date);
  check('photo saved with a short description, underscores', saved.length === 1 && saved[0][0] === `Cereal_Massy_Stores_${cerealDate}_Nutrition_label.jpg` && saved[0][1] > 0, JSON.stringify(saved));
  await p.fill('#recSearch', ''); await p.dispatchEvent('#recSearch', 'input'); await p.waitForTimeout(80);
  await p.click('#recSelAll'); await p.waitForTimeout(80);
  check('select all ticks every record shown', await ev(() => recSelected.size === recShown.length && recShown.length > 1) && (await text('#recSelAll')).includes('Select none'));
  await p.click('#recSelAll'); await p.waitForTimeout(80);
  check('select none unticks them', await ev(() => recSelected.size) === 0 && await p.isDisabled('#recSaveImgs'));
  await p.fill('#recSearch', 'Paper'); await p.dispatchEvent('#recSearch', 'input'); await p.click('#recSelAll'); await p.waitForTimeout(80);
  check('select all follows the filter', await ev(() => [...recSelected].every(id => records.find(r => r.id === id).product === 'Paper Towel')));
  await p.click('#recSelAll'); await p.fill('#recSearch', ''); await p.dispatchEvent('#recSearch', 'input');

  console.log('Fixes 10.1–10.3');
  check('10.1 a rise of exactly 10% alerts', await ev(() => { const keep = records; records = [normalise({ product: 'T10', store_name: 'S', date: '2026-12-01', price: 20, quantity: 400, unit: 'sheets' })];
    const n = normalise({ product: 'T10', store_name: 'S', date: '2026-12-02', price: 22, quantity: 400, unit: 'sheets' }); const a = alertsFor(n).map(x => x.text).join('|'); records = keep; return a.includes('Price rise'); }));
  check('10.1 a drop of exactly 10% is a good price', await ev(() => { const keep = records; records = [normalise({ product: 'T10', store_name: 'S', date: '2026-12-01', price: 20, quantity: 400, unit: 'sheets' })];
    const n = normalise({ product: 'T10', store_name: 'S', date: '2026-12-02', price: 18, quantity: 400, unit: 'sheets' }); const a = alertsFor(n).map(x => x.text).join('|'); records = keep; return a.includes('Good price'); }));
  const txtPath = path.join(os.tmpdir(), 'spt-notes.txt'); fs.writeFileSync(txtPath, 'Just some notes\nsecond line\n');
  const nTxt = await ev(() => records.length);
  await p.click('nav [data-screen=data]'); await p.setInputFiles('#fileImport', txtPath); await p.waitForTimeout(250);
  check('10.2 a .txt file is refused', !(await p.isVisible('#importDialog')) && await ev(() => records.length) === nTxt && !(await ev(() => EXTRA.includes('Just some notes'))) && (await text('#toast')).includes('only .csv, .xml and .zip'));
  // Google's script fails on the first try (blocked), then loads (mocked) on the retry
  let gsiTries = 0; const errsBefore = errors.length;
  await ctx.route('https://accounts.google.com/gsi/client', r => ++gsiTries === 1 ? r.abort() : r.fulfill({ contentType: 'text/javascript', body: 'window.__gsi = true;' }));
  const gsi = await ev(async () => { const out = [];
    for (let i = 0; i < 2; i++) { try { await loadScript('https://accounts.google.com/gsi/client'); out.push('ok'); } catch { out.push('fail'); } out.push(document.querySelectorAll('script[src*="gsi"]').length); }
    out.push(!!window.__gsi); return out; });
  errors.splice(errsBefore).filter(m => !m.includes('Failed to load resource')).forEach(m => errors.push(m));   // the blocked load is expected
  check('10.3 a failed script tag is removed and the retry loads it', JSON.stringify(gsi) === '["fail",0,"ok",1,true]', JSON.stringify(gsi));

  console.log('Uninstall help (3.29)');
  await p.click('nav [data-screen=settings]'); await p.waitForTimeout(100);
  check('web address and browser state shown', (await p.getAttribute('#btnOpenWeb', 'href')).endsWith('shopping_price_checker.html') && (await text('#installState')).includes('Running in the browser'));
  check('uninstall steps listed', (await text('#installCard')).includes('Uninstall'));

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
  check('ZIP holds images/ JPEG files', fs.readFileSync(zipPath).includes(Buffer.from('images/Nutrition_Label_01.jpg')));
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
  check('manifest has schema_version 3', await ev(() => SCHEMA_VERSION) === 3);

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

  console.log('Similar products / synonyms (2.15)');
  await p.setViewportSize({ width: 1100, height: 900 });
  check('word-start substring matches, inside a word does not', await ev(() => namesSimilar('Paper Towel', 'Paper Towels 6 pack') && !namesSimilar('tea', 'steak') && !namesSimilar('Paper Towel', 'Rice')));
  await add({ product: 'Paper Towels 6 pack', store_name: 'Massy Stores', date: '2026-12-10', price: 120, quantity: 2400, unit: 'sheets' });
  await add({ product: 'Kitchen Roll', store_name: 'Hi-Lo Food Stores', date: '2026-12-11', price: 25, quantity: 400, unit: 'sheets' });
  await add({ product: 'Paper Towel Holder', store_name: 'Massy Stores', date: '2026-12-11', price: 60, quantity: 1, unit: 'each' });
  await p.click('nav [data-screen=history]'); await p.selectOption('#hProduct', 'paper towel|sheets'); await p.waitForTimeout(150);
  const dots0 = await p.locator('#hChart svg circle').count();
  await p.check('#hSimilar'); await p.waitForTimeout(150);
  const dots1 = await p.locator('#hChart svg circle').count();
  check('"include similar" adds the matching-name product to the graph', dots1 === dots0 + 1, `${dots0} → ${dots1}`);
  check('note lists the extra product', (await text('#hSimNote')).includes('Paper Towels 6 pack'));
  check('different unit type is not combined', await ev(() => !similarKeys('paper towel|sheets').has('paper towel holder|each')));
  await p.click('nav [data-screen=settings]'); await p.fill('#sSynonyms', 'paper towel, kitchen roll\nnot a group'); await p.click('#sSynSave'); await p.waitForTimeout(150);
  check('synonym groups saved in meta (single names dropped)', await ev(() => JSON.stringify(meta.synonyms)) === '[["paper towel","kitchen roll"]]', await ev(() => JSON.stringify(meta.synonyms)));
  await p.click('nav [data-screen=history]'); await p.waitForTimeout(150);
  check('synonym adds "Kitchen Roll" to the graph', await p.locator('#hChart svg circle').count() === dots0 + 2);
  await p.uncheck('#hSimilar'); await p.waitForTimeout(100);
  check('unticked: back to the one product', await p.locator('#hChart svg circle').count() === dots0);
  await p.click('nav [data-screen=compare]'); await p.selectOption('#cProduct', 'paper towel|sheets'); await p.waitForTimeout(100);
  const st0 = await text('#cStores'); await p.check('#cSimilar'); await p.waitForTimeout(100);
  check('compare stores includes the synonym product\'s store', !st0.includes('Hi-Lo') && (await text('#cStores')).includes('Hi-Lo Food Stores'));
  await p.uncheck('#cSimilar');

  console.log('Product search for price history (2.16)');
  await p.click('nav [data-screen=history]'); await p.selectOption('#hProduct', 'paper towel|sheets'); await p.waitForTimeout(100);
  const hd0 = await p.locator('#hChart svg circle').count();
  await p.fill('#hSearch', 'roll'); await p.waitForTimeout(100);
  check('typing part of a name lists matching products', (await text('#hFound')).includes('Kitchen Roll') && !(await text('#hFound')).includes('Rice'));
  await p.fill('#hSearch', 'ppr twl'); await p.waitForTimeout(100);
  check('shop abbreviation "ppr twl" finds Paper Towel', (await text('#hFound')).includes('Paper Towel (per sheets)'));
  await p.fill('#hSearch', 'kitchen'); await p.click('[data-hpick="kitchen roll|sheets"]'); await p.waitForTimeout(150);
  check('picked product drawn on the same graph', await p.locator('#hChart svg circle').count() === hd0 + 1 && (await text('#hLegend')).includes('Kitchen Roll'));
  check('picked product stays listed after clearing the search', await (async () => { await p.fill('#hSearch', ''); await p.waitForTimeout(80); return (await text('#hFound')).includes('✓ Kitchen Roll'); })());
  await p.click('[data-hpick="kitchen roll|sheets"]'); await p.waitForTimeout(100);
  check('unpicking removes it', await p.locator('#hChart svg circle').count() === hd0);

  console.log('OCR receipt scan (3.33)');
  const RECEIPT = [['XTRA FOODS', 92], ['Main Road, Chaguanas', 88], ['Tel 665-1234', 90], ['05/12/2026 15:01', 91], ['PPR TWL 2PK 400SHT   21.99', 85],
    ['RICE 1KG   10.00', 41], ['MILK 1L   12.00', 86], ['2 @ 6.00   12.00', 84], ['DISCOUNT   -2.00', 83], ['SUBTOTAL   41.99', 90], ['TAX   0.00', 90], ['TOTAL TTD   41.99', 93], ['CASH   50.00', 90]];
  const parsed = await p.evaluate(lines => parseReceiptText(lines.map(([text, confidence]) => ({ text, confidence }))), RECEIPT);
  check('parser: store, address, city, date (day/month), time, currency', parsed.store.store_name === 'XTRA FOODS' && parsed.store.store_address_receipt === 'Main Road, Chaguanas' && parsed.store.store_address_city_town === 'Chaguanas'
    && parsed.store.date === '2026-12-05' && parsed.store.time === '15:01' && parsed.store.currency === 'TTD', JSON.stringify(parsed.store));
  check('parser: 3 items, totals and non-item lines skipped', parsed.items.length === 3 && parsed.total === 41.99 && parsed.subtotal === 41.99 && parsed.tax === 0, JSON.stringify(parsed.items.map(i => i.printed_text)));
  const [pt, ri, mi] = parsed.items;
  check('parser: pack size from "2PK 400SHT" is 400 sheets', pt.quantity === 400 && pt.unit === 'sheets' && pt.product === 'PPR TWL' && pt.price === 21.99, JSON.stringify(pt));
  check('parser: "2 @ 6.00" and the discount line go to the item above', mi.qty_bought === 2 && mi.price === 6 && mi.line_total === 10 && mi.sale_price === 5 && mi.unit === 'L', JSON.stringify(mi));
  check('parser: unclear line marked low confidence', ri.confidence === 'low' && pt.confidence === 'high');
  check('parser: ambiguous date noted', parsed.notes.some(n => n.includes('day/month')));
  check('"PPR TWL" matched to the known product Paper Towel', await ev(() => ocrCandidates('PPR TWL')[0]) === 'Paper Towel');
  // On-device engine: Tesseract.js is replaced by a stand-in that returns the lines above
  await ctx.route('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/**', r => r.fulfill({ contentType: 'application/javascript',
    body: `window.Tesseract = { recognize: async (img, lang, o) => { o.logger({ status: 'recognizing text', progress: 1 }); return { data: { lines: ${JSON.stringify(RECEIPT.map(([text, confidence]) => ({ text, confidence })))} } }; } };` }));
  const nRec = await ev(() => records.length);
  await p.click('nav [data-screen=receipt]'); await p.waitForTimeout(100);
  check('Receipt screen shows the OCR method', (await text('#ocrInfo')).includes('On-device'));
  await p.setInputFiles('#ocrPick', png); await p.waitForTimeout(800);
  check('review screen opens with the store details', await ev(() => $('#ocrDialog').open) && await p.inputValue('#ocStore') === 'XTRA FOODS' && await p.inputValue('#ocDate') === '2026-12-05' && await p.inputValue('#ocCity') === 'Chaguanas');
  check('review lists the 3 lines, matched to known products', await p.locator('#ocrItems tr').count() === 4 && await p.locator('#ocrItems tr').nth(1).locator('[data-o=product]').inputValue() === 'Paper Towel');
  check('unsure line highlighted', await p.locator('#ocrItems tr').nth(2).locator('input.lowconf').count() > 0);
  check('totals check passes', (await text('#ocTotals')).includes('✓'));
  await p.locator('#ocrItems tr').nth(2).locator('[data-o=line_total]').fill('1.00'); await p.waitForTimeout(80);
  check('totals check warns when lines do not add up', (await text('#ocTotals')).includes('⚠'));
  await p.locator('#ocrItems tr').nth(2).locator('[data-o=line_total]').fill('10.00');
  await p.locator('#ocrItems tr').nth(2).locator('[data-o=product]').fill('Rice');
  await p.click('#ocAddLine'); await p.locator('#ocrItems tr').nth(4).locator('[data-ocrm]').click();
  check('lines can be added and deleted', await p.locator('#ocrItems tr').count() === 4);
  check('nothing saved before the review is used', await ev(() => records.length) === nRec);
  await p.click('#ocFill'); await p.waitForTimeout(150);
  const rc = await ev(() => ({ store: $('#rcStore').value, addr: $('#rcAddress').value, date: $('#rcDate').value, time: $('#rcTime').value, rows: rcRows() }));
  check('receipt form filled from the review', rc.store === 'XTRA FOODS' && rc.addr === 'Main Road, Chaguanas' && rc.date === '2026-12-05' && rc.time === '15:01' && rc.rows.length === 3, JSON.stringify(rc));
  check('filled rows keep size, packs, sale price', rc.rows[0].product === 'Paper Towel' && rc.rows[0].quantity === '400' && rc.rows[0].unit === 'sheets' && rc.rows[2].qty_bought === '2' && rc.rows[2].sale_price === '5', JSON.stringify(rc.rows));
  check('still nothing saved until Save receipt', await ev(() => records.length) === nRec);
  await p.click('#rcSave'); await p.waitForTimeout(200);
  const ocrSaved = await ev(() => { const r = Object.values(meta.receipts).find(x => x.store === 'XTRA FOODS'); return r && { ocr: r.ocr, n: records.filter(x => x.receipt_id === r.id).length, addr: records.find(x => x.receipt_id === r.id).store_address_receipt }; });
  check('Save receipt stores 3 records with the receipt address', ocrSaved && ocrSaved.n === 3 && ocrSaved.addr === 'Main Road, Chaguanas', JSON.stringify(ocrSaved));
  check('raw OCR text and method kept with the receipt', ocrSaved && ocrSaved.ocr.method.startsWith('On-device') && ocrSaved.ocr.text.includes('PPR TWL') && ocrSaved.ocr.printed_total === 41.99);

  // AI vision: the Anthropic API is mocked; the request must carry the image, schema and key
  let aiReq = null, aiStatus = 200;
  const AI = { store: { store_name: 'Massy Stores', store_address_receipt: 'Price Plaza, Chaguanas', store_address_city_town: 'Chaguanas', store_country: 'TT', date: '2026-12-18', time: '18:40', currency: 'TTD', confidence: 'high' },
    items: [{ printed_text: 'BTY PPR TWL 6R', product: 'Paper Towel', brand: 'Bounty', quantity: 400, unit: 'sheets', qty_bought: 1, price: 24.99, sale_price: null, bundle_qty: null, bundle_price: null, line_total: 24.99, confidence: 'medium' }],
    subtotal: 24.99, tax: 0, total: 24.99, notes: [] };
  await ctx.route('https://api.anthropic.com/v1/messages', r => { aiReq = { headers: r.request().headers(), body: JSON.parse(r.request().postData()) };
    return aiStatus === 200 ? r.fulfill({ contentType: 'application/json', body: JSON.stringify({ model: 'claude-opus-5-5', stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(AI) }] }) })
      : r.fulfill({ status: 401, contentType: 'application/json', body: '{"type":"error","error":{"type":"authentication_error","message":"invalid x-api-key"}}' }); });
  await p.click('nav [data-screen=settings]'); await p.selectOption('#sOcrMode', 'ai'); await p.fill('#sOcrKey', 'sk-ant-test-key'); await p.click('#sOcrSave'); await p.waitForTimeout(80);
  await p.click('nav [data-screen=receipt]'); await p.setInputFiles('#ocrPick', png); await p.waitForTimeout(800);
  check('AI vision: asks first, then remembers consent', await ev(() => settings.ocrConsent) === true);
  check('AI vision: request has key, browser header, model, image and JSON schema', aiReq && aiReq.headers['x-api-key'] === 'sk-ant-test-key' && aiReq.headers['anthropic-dangerous-direct-browser-access'] === 'true'
    && aiReq.body.model === 'claude-opus-5-5' && aiReq.body.messages[0].content[0].type === 'image' && aiReq.body.output_config.format.type === 'json_schema' && aiReq.body.system.includes('Never invent'));
  check('AI vision: review shows the AI result', await p.inputValue('#ocStore') === 'Massy Stores' && await p.locator('#ocrItems tr').nth(1).locator('[data-o=brand]').inputValue() === 'Bounty' && (await text('#ocrSource')).includes('AI vision'));
  await p.click('#ocCancel');
  aiStatus = 401; const errsAi = errors.length; await p.setInputFiles('#ocrPick', png); await p.waitForTimeout(900);
  errors.splice(errsAi).filter(m => !m.includes('status of 401')).forEach(m => errors.push(m));   // the refused key is expected
  check('AI failure falls back to on-device OCR', await p.inputValue('#ocStore') === 'XTRA FOODS' && (await text('#toast')).includes('API key was not accepted'));
  await p.click('#ocCancel');
  check('API key is never in the data or exports', await ev(() => !JSON.stringify(meta).includes('sk-ant') && !toCSV(records).includes('sk-ant')));
  await p.click('nav [data-screen=settings]'); await p.click('#sOcrForget'); await p.selectOption('#sOcrMode', 'device'); await p.click('#sOcrSave');
  check('API key can be removed', await ev(() => !settings.ocrKey && !settings.ocrConsent));

  console.log('Camera and gallery buttons (3.31)');
  await p.click('nav [data-screen=add]'); await p.click('#btnNew'); await p.waitForTimeout(100);
  check('6 photo slots each have a camera and a gallery input', await ev(() => [...document.querySelectorAll('#imgSlots .imgslot')].every(s => s.querySelectorAll('input[capture]').length === 1 && s.querySelectorAll('input[data-browse]:not([capture])').length === 1)) && await p.locator('#imgSlots .imgslot').count() === 6);
  await p.setInputFiles('[data-up=product_photo][data-browse]', png); await p.waitForTimeout(300);
  check('gallery button fills the photo', await ev(() => (editing.images.product_photo || '').startsWith('data:image/jpeg')));
  check('receipt has a gallery button without capture', await ev(() => { const i = document.querySelector('#fileReceiptBrowse'); return i && !i.hasAttribute('capture'); }));
  await p.click('#btnClear');

  console.log('Undo levels and snapshots kept (3.32)');
  await p.click('nav [data-screen=settings]'); await p.waitForTimeout(100);
  check('undo levels default 10', await p.inputValue('#sUndoLevels') === '10' && await p.inputValue('#sSnapLevels') === '10');
  await p.fill('#sUndoLevels', '3'); await p.click('#btnSaveSettings'); await p.waitForTimeout(100);
  await ev(() => { for (let i = 1; i <= 5; i++) checkpoint('step ' + i); });
  check('stack capped at the setting (3)', await ev(() => undoStack.length) === 3 && (await text('#btnUndo')).includes('step 5 (3 steps)'));
  await p.click('nav [data-screen=data]'); await p.click('#btnUndo'); await p.waitForTimeout(150); await p.click('#btnUndo'); await p.waitForTimeout(150);
  check('multi-step undo walks back', await ev(() => undoStack.length) === 1 && (await text('#btnUndo')).includes('step 3'));
  await p.click('nav [data-screen=settings]'); await p.fill('#sUndoLevels', '5000'); await p.click('#btnSaveSettings'); await p.waitForTimeout(100);
  check('undo levels capped at 999', await p.inputValue('#sUndoLevels') === '999');
  await p.fill('#sUndoLevels', '10'); await p.fill('#sSnapLevels', '2'); await p.click('#btnSaveSettings'); await p.waitForTimeout(100);
  const snapN = await ev(async () => { const keep = await idb.get('snapshots'); await idb.set('snapshots', ['2026-01-01','2026-01-02','2026-01-03'].map(d => ({ date: d, at: d + 'T00:00:00Z', count: 0, csv: '', meta: emptyMeta() })));
    await takeDailySnapshot(); const n = (await idb.get('snapshots')).length; await idb.set('snapshots', keep); return n; });
  check('daily snapshots kept follows the setting', snapN === 2, String(snapN));
  await p.fill('#sSnapLevels', '10'); await p.click('#btnSaveSettings');

  console.log('Android "Open existing data file" (11.1)');
  check('desktop picker keeps the CSV/XML filter', await ev(() => !isAndroid && openPickerOptions().types[0].accept['text/csv'][0] === '.csv'));
  const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  // fakePicker(): stands in for showOpenFilePicker on a phone; perm = the answer to the permission prompt
  // (a fake handle cannot be stored in IndexedDB the way a real one can, so that one write is skipped)
  const fakePicker = perm => { window._writes = 0; const set = idb.set; idb.set = (k, v) => k === 'fileHandle' ? Promise.resolve() : set.call(idb, k, v); window.showOpenFilePicker = async opts => { window._opts = opts;
    return [{ name: 'prices.csv', kind: 'file', getFile: async () => new File(['product,store_name,date,price,quantity,unit\nMilk,Massy Stores,2026-12-12,15,1,L\n'], 'prices.csv', { type: 'text/comma-separated-values' }),
      queryPermission: async () => 'prompt', requestPermission: async () => perm, createWritable: async () => ({ write: async () => { window._writes++; }, close: async () => {} }) }]; }; };
  for (const perm of ['granted', 'denied']) {
    const actx = await browser.newContext({ userAgent: ANDROID_UA, viewport: { width: 412, height: 900 } }); const ap = await actx.newPage();
    const aerr = []; ap.on('pageerror', e => aerr.push(e.message)); ap.on('dialog', d => d.dismiss());
    await ap.goto(APP); await ap.waitForTimeout(400);
    await ap.evaluate(fakePicker, perm); await ap.evaluate(() => $('#btnLinkOpen').onclick()); await ap.waitForTimeout(400);
    const r = await ap.evaluate(() => ({ android: isAndroid, opts: JSON.stringify(window._opts), n: records.length, linked: fileHandle ? fileHandle.name : '', writes: window._writes, info: $('#fileInfo').textContent }));
    if (perm === 'granted') {
      check('Android: picker opens with no MIME filter, so .csv can be tapped', r.android && r.opts === '{}', r.opts);
      check('Android: permission granted → file linked and written', r.n === 1 && r.linked === 'prices.csv' && r.writes >= 1, JSON.stringify(r));
      await ap.click('nav [data-screen=data]');
      check('Android: Data screen explains the fallback', (await ap.textContent('#fileInfo')).includes('Android:'));
    } else check('Android: permission refused → explained, data loaded without linking', r.n === 1 && r.linked === '', JSON.stringify(r));
    check('Android page has no errors (' + perm + ')', aerr.length === 0, aerr.join(' | '));
    await actx.close();
  }

  console.log('Copyright (6.1–6.3)');
  check('copyright at the bottom of the page', (await text('footer.copyright')).includes('Copyright © 2026 Naresh Seegobin'));
  check('4.12 app name and version on its own line under the copyright', await ev(() => { const f = document.querySelector('footer.copyright').children; return f.length === 2 && f[0].textContent.includes('Copyright') && f[1].textContent.trim() === 'Shopping Price Tracker · version ' + APP_VERSION; }));
  check('copyright comments at start and end of file', (() => { const src = fs.readFileSync(path.resolve(__dirname, '..', 'shopping_price_checker.html'), 'utf8'); return src.slice(0, 600).includes('Copyright ©') && src.slice(-400).includes('Copyright ©'); })());

  console.log('v1.0.2 baseline (brief 1.0)');
  const bp = await ctx.newPage(); const berr = []; bp.on('pageerror', e => berr.push(e.message));
  await bp.goto('file://' + path.resolve(__dirname, '..', 'v1.0.2', 'shopping_price_checker.html')); await bp.waitForTimeout(400);
  check('baseline opens as version 1.0.2', await bp.evaluate(() => APP_VERSION) === '1.0.2' && (await bp.title()).includes('v1.0.2'));
  check('baseline keeps its own data (separate storage)', await bp.evaluate(() => records.length) === 0 && await ev(() => records.length) > 0);
  check('baseline shows the copyright footer', (await bp.textContent('footer')).includes('Copyright') && (await bp.textContent('footer')).includes('version 1.0.2'));
  check('baseline has no page errors', berr.length === 0, berr.join(' | '));
  await bp.close();

  console.log('v1.0.3 baseline (brief 1.0, v1.0.4 round)');
  const b3 = await ctx.newPage(); const b3err = []; b3.on('pageerror', e => b3err.push(e.message));
  await b3.goto('file://' + path.resolve(__dirname, '..', 'v1.0.3', 'shopping_price_checker.html')); await b3.waitForTimeout(500);
  check('v1.0.3 baseline opens as version 1.0.3', await b3.evaluate(() => APP_VERSION) === '1.0.3' && (await b3.title()).includes('v1.0.3'));
  check('v1.0.3 baseline keeps its own data', await b3.evaluate(() => records.length) === 0 && await b3.evaluate(() => idb.db.name) === 'spt-v103');
  check('v1.0.3 baseline footer shows copyright and version', (await b3.textContent('footer')).includes('Copyright') && (await b3.textContent('footer')).includes('version 1.0.3'));
  check('v1.0.3 baseline has no page errors', b3err.length === 0, b3err.join(' | '));
  await b3.close();

  console.log('v1.0.4 baseline (brief 1.0, v1.0.5 round)');
  const b4 = await ctx.newPage(); const b4err = []; b4.on('pageerror', e => b4err.push(e.message));
  await b4.goto('file://' + path.resolve(__dirname, '..', 'v1.0.4', 'shopping_price_checker.html')); await b4.waitForTimeout(500);
  check('v1.0.4 baseline opens as version 1.0.4', await b4.evaluate(() => APP_VERSION) === '1.0.4' && (await b4.title()).includes('v1.0.4'));
  check('v1.0.4 baseline keeps its own data', await b4.evaluate(() => records.length) === 0 && await b4.evaluate(() => idb.db.name) === 'spt-v104');
  check('v1.0.4 baseline footer shows copyright and "(baseline)"', (await b4.textContent('footer')).includes('Copyright') && (await b4.textContent('footer')).includes('version 1.0.4 (baseline)'));
  check('v1.0.4 baseline links one folder up', await b4.evaluate(() => [...document.querySelectorAll('a[href*="v1.0.3"], a[href*="v1.0.2"]')].every(a => a.getAttribute('href').startsWith('../'))));
  check('v1.0.4 baseline service worker never deletes caches', (() => { const sw = fs.readFileSync(path.resolve(__dirname, '..', 'v1.0.4', 'sw.js'), 'utf8'); return sw.includes("'spt-baseline-1.0.4'") && !sw.includes('caches.delete'); })());
  check('v1.0.4 baseline has no page errors', b4err.length === 0, b4err.join(' | '));
  await b4.close();

  console.log('v1.0.5 baseline (brief 1.0, v1.0.6 round)');
  const b5 = await ctx.newPage(); const b5err = []; b5.on('pageerror', e => b5err.push(e.message));
  await b5.goto('file://' + path.resolve(__dirname, '..', 'v1.0.5', 'shopping_price_checker.html')); await b5.waitForTimeout(500);
  check('v1.0.5 baseline opens as version 1.0.5', await b5.evaluate(() => APP_VERSION) === '1.0.5' && (await b5.title()).includes('v1.0.5'));
  check('v1.0.5 baseline keeps its own data', await b5.evaluate(() => records.length) === 0 && await b5.evaluate(() => idb.db.name) === 'spt-v105');
  check('v1.0.5 baseline footer shows copyright and "(baseline)"', (await b5.textContent('footer')).includes('Copyright') && (await b5.textContent('footer')).includes('version 1.0.5 (baseline)'));
  check('v1.0.5 baseline links one folder up', await b5.evaluate(() => [...document.querySelectorAll('a[href*="v1.0.4"], a[href*="v1.0.3"], a[href*="v1.0.2"]')].every(a => a.getAttribute('href').startsWith('../'))));
  check('v1.0.5 baseline service worker never deletes caches', (() => { const sw = fs.readFileSync(path.resolve(__dirname, '..', 'v1.0.5', 'sw.js'), 'utf8'); return sw.includes("'spt-baseline-1.0.5'") && !sw.includes('caches.delete'); })());
  check('v1.0.5 baseline has no page errors', b5err.length === 0, b5err.join(' | '));
  await b5.close();

  check('no page errors', errors.length === 0, errors.join(' | '));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
// ============================================================================
// FILE END: 2026-12-19T21:57:31Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
