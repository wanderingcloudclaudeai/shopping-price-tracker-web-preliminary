<!-- FILE START: 2026-12-08T02:55:00Z -->
# Shopping Price Tracker — Build v1.0.1 (full code)
Prepared for WanderingCloudAI · 2026-12-08T02:55:00Z

## Brief v1.0.1 — items processed
| Item | Result |
|---|---|
| 2.x.x / 3.x.x / 4.x.x Propose additions | ✅ See `Brief-Proposals_v1.0.1_2026-12-08T025500Z.md`: 6 use cases (2.5–2.10), 9 features (3.8–3.16), 6 coding rules (4.6–4.11), each written in brief wording |
| 3.7 File name `shopping_price_checker.html` | ✅ Renamed; `index.html` now redirects to it |
| 4.2 Upload to GitHub | ✅ Branch `claude/sweet-brown-mtn9sg` |
| 4.3 Save HTML in the Drive folder with an ISO stamp | ✅ `shopping_price_checker_v1.0.1_2026-12-08T025500Z.html` |
| 4.4 Versioned name, version history, start/end timestamps | ✅ |
| 4.5 Full code in Drive, in a Markdown file, and a snippet on screen | ✅ This file holds the full code |
| 5.1–5.3 Assumptions | ✅ Applied as written, and listed in Settings > About |

## Test result
A Playwright browser test (add 5 prices, cost per unit 0.054975, history, compare, ZIP export, merge import, edit, delete, reload) passed with no console errors.

## Full code — shopping_price_checker.html v1.0.1

```html
<!DOCTYPE html>
<!--
  ============================================================================
  FILE START: 2026-12-08T02:55:00Z
  Shopping Price Tracker — single-file HTML web app
  File name: shopping_price_checker.html (brief 3.7)
  Version: 1.0.1
  Author: WanderingCloudAI (built with Claude Code)
  ============================================================================
  VERSION HISTORY
  - 1.0.1 (2026-12-08T02:55:00Z) Brief v1.0.1: file renamed to shopping_price_checker.html
          (3.7); assumptions 5.1–5.3 confirmed and shown in Settings > About;
          versioned copies named shopping_price_checker_vX.Y.Z_<UTC stamp>.html (4.4).
  - 1.0.0 (2026-12-08T02:30:00Z) Initial build from
          "Shopping-Price-Tracker-ProjectSpecifications-Brief-[AlwaysUpdated]":
          * 1.2/1.3 Add-product screen with all brief fields (+ notes, id,
            created_at, updated_at), photos, barcode scan, geotag,
            auto cost_per_unit, user_id from device UUID + SHA-256(email)
          * 1.4 Records screen: edit, delete, duplicate, fill-in blanks,
            bulk fill brand
          * 2.1/2.2 Price history table + graph with date range and
            "last N points" range
          * 2.3 Vendor (store) comparison graph and table
          * 2.4 Day/Week/Month/Year/5-Year period-on-period comparison
          * 3.1/3.2 Data kept as a CSV flat file; linked on-device file is
            re-opened and loaded on start (where the browser allows),
            with an IndexedDB copy as fallback; XML export too
          * 3.3 Cloud backup to Google Drive and OneDrive (needs your OAuth
            client IDs in Settings) plus the device share sheet
          * 3.4 ZIP export named with a Windows-safe UTC stamp
          * 3.5 ZIP/CSV/XML import with Overwrite or Merge prompts; merge
            fills empty fields from imported data
  ============================================================================
  NOTES
  - No external libraries. ZIP writing/reading, CSV/XML, charts are built in.
  - Cost per unit = (sale_price if given, else price) / quantity.
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Shopping Price Tracker</title>
<style>
  /* ---------- Base theme (light/dark follow the device) ---------- */
  :root { --bg:#f6f7f9; --card:#fff; --ink:#1d2330; --muted:#667085; --line:#d9dde3;
          --accent:#1f6feb; --good:#1a7f37; --bad:#c62828; --warn:#9a6700; }
  @media (prefers-color-scheme: dark) {
    :root { --bg:#12151b; --card:#1b2029; --ink:#e6e9ef; --muted:#98a2b3; --line:#2e3541;
            --accent:#5b9dff; --good:#4cc26a; --bad:#ff6b6b; --warn:#e3b341; } }
  * { box-sizing:border-box; }
  body { margin:0; font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif; background:var(--bg); color:var(--ink); }
  header { position:sticky; top:0; z-index:5; background:var(--card); border-bottom:1px solid var(--line); }
  header h1 { margin:0; padding:10px 14px 4px; font-size:18px; }
  #status { padding:0 14px 6px; font-size:12px; color:var(--muted); }
  nav { display:flex; overflow-x:auto; gap:2px; padding:0 8px; }
  nav button { border:0; background:none; color:var(--muted); padding:10px 12px; font-size:14px; border-bottom:3px solid transparent; cursor:pointer; white-space:nowrap; }
  nav button.active { color:var(--accent); border-bottom-color:var(--accent); font-weight:600; }
  main { max-width:980px; margin:0 auto; padding:14px; }
  section.screen { display:none; } section.screen.active { display:block; }
  .card { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:14px; margin-bottom:14px; }
  .card h2 { margin:0 0 10px; font-size:16px; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr)); gap:10px 14px; }
  label { display:block; font-size:12px; color:var(--muted); margin-bottom:3px; }
  input, select, textarea { width:100%; padding:8px; border:1px solid var(--line); border-radius:7px; background:var(--bg); color:var(--ink); font:inherit; }
  input[readonly] { opacity:.75; }
  .row { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
  .btn { border:1px solid var(--line); background:var(--card); color:var(--ink); padding:8px 12px; border-radius:7px; cursor:pointer; font:inherit; }
  .btn.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
  .btn.danger { color:var(--bad); border-color:var(--bad); }
  .btn:disabled { opacity:.5; cursor:default; }
  .photo { width:110px; height:110px; object-fit:cover; border:1px solid var(--line); border-radius:8px; background:var(--bg); display:block; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th, td { text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); vertical-align:middle; }
  th { color:var(--muted); font-weight:600; }
  td.num, th.num { text-align:right; font-variant-numeric:tabular-nums; }
  .up { color:var(--bad); } .down { color:var(--good); } .flat { color:var(--muted); }
  .muted { color:var(--muted); font-size:12px; }
  .pill { display:inline-block; font-size:11px; padding:1px 7px; border-radius:10px; border:1px solid var(--warn); color:var(--warn); }
  .tablewrap { overflow-x:auto; }
  .chart svg { width:100%; height:auto; display:block; }
  .legend { display:flex; gap:12px; flex-wrap:wrap; font-size:12px; margin-top:6px; }
  .legend i { display:inline-block; width:12px; height:3px; vertical-align:middle; margin-right:4px; }
  dialog { border:1px solid var(--line); border-radius:12px; background:var(--card); color:var(--ink); max-width:520px; width:92%; }
  dialog::backdrop { background:rgba(0,0,0,.45); }
  #toast { position:fixed; left:50%; bottom:18px; transform:translateX(-50%); background:var(--ink); color:var(--bg); padding:9px 14px; border-radius:8px; font-size:13px; opacity:0; transition:opacity .25s; pointer-events:none; z-index:20; }
  #toast.show { opacity:.95; }
</style>
</head>
<body>
<header>
  <h1>🛒 Shopping Price Tracker</h1>
  <div id="status">Loading…</div>
  <!-- Main menu: one button per screen -->
  <nav id="menu">
    <button data-screen="add" class="active">➕ Add / Edit</button>
    <button data-screen="records">📋 Records</button>
    <button data-screen="history">📈 Price History</button>
    <button data-screen="compare">🏪 Compare</button>
    <button data-screen="data">💾 Data &amp; Backup</button>
    <button data-screen="settings">⚙️ Settings</button>
  </nav>
</header>

<main>
<!-- ================= SCREEN 1: Add / Edit product (brief 1.2, 1.3, 1.4) ================= -->
<section id="screen-add" class="screen active">
  <form id="entryForm" class="card" autocomplete="off">
    <h2 id="formTitle">Add product price</h2>
    <input type="hidden" name="id">
    <div class="grid">
      <div><label>Product *</label><input name="product" list="dlProducts" required placeholder="Paper Towel"></div>
      <div><label>Brand</label><input name="brand" list="dlBrands"></div>
      <div><label>Store name *</label><input name="store_name" list="dlStores" required placeholder="Xtra Foods Chaguanas"></div>
      <div><label>Date *</label><input name="date" type="date" required></div>
      <div><label>Price *</label><input name="price" type="number" step="0.01" min="0" required></div>
      <div><label>Sale price</label><input name="sale_price" type="number" step="0.01" min="0"></div>
      <div><label>Quantity *</label><input name="quantity" type="number" step="any" min="0" required></div>
      <div><label>Unit *</label><input name="unit" list="dlUnits" required placeholder="sheets"></div>
      <div><label>Cost per unit (auto)</label><input name="cost_per_unit" readonly></div>
      <div><label>Barcode value</label><input name="barcode_value" inputmode="numeric"></div>
      <div><label>Store latitude</label><input name="store_lat" type="number" step="any"></div>
      <div><label>Store longitude</label><input name="store_lng" type="number" step="any"></div>
      <div><label>User email</label><input name="user_email" type="email"></div>
      <div><label>User ID (auto)</label><input name="user_id" readonly></div>
    </div>
    <div style="margin-top:10px"><label>Notes</label><textarea name="notes" rows="2"></textarea></div>

    <!-- Photos: stored as compressed base64 JPEG inside the record -->
    <div class="row" style="margin-top:12px; align-items:flex-start">
      <div>
        <label>Product photo</label>
        <img id="imgProduct" class="photo" alt="">
        <div class="row" style="margin-top:6px">
          <label class="btn" style="margin:0">📷 Photo<input id="fileProduct" type="file" accept="image/*" capture="environment" hidden></label>
          <button type="button" class="btn" data-clear="product_photo">✕</button>
        </div>
      </div>
      <div>
        <label>Barcode photo</label>
        <img id="imgBarcode" class="photo" alt="">
        <div class="row" style="margin-top:6px">
          <label class="btn" style="margin:0">📷 Scan<input id="fileBarcode" type="file" accept="image/*" capture="environment" hidden></label>
          <button type="button" class="btn" data-clear="barcode_photo">✕</button>
        </div>
      </div>
    </div>

    <div class="row" style="margin-top:14px">
      <button class="btn primary" type="submit" id="btnSave">💾 Save</button>
      <button class="btn" type="button" id="btnGeo">📍 Geotag store</button>
      <button class="btn" type="button" id="btnNew">New / clear</button>
      <button class="btn" type="button" id="btnDup" hidden>⧉ New price for this product</button>
      <button class="btn danger" type="button" id="btnDelete" hidden>🗑 Delete</button>
    </div>
    <p class="muted" id="formHint">Fields marked * are required. Blanks (e.g. brand) can be filled in later from Records.</p>
  </form>
  <div class="card" id="quickHistory" hidden></div>
</section>

<!-- ================= SCREEN 2: Records — edit, delete, fill-in (brief 1.4) ================= -->
<section id="screen-records" class="screen">
  <div class="card">
    <h2>Records</h2>
    <div class="row">
      <input id="recSearch" placeholder="Search product, brand, store, barcode…" style="flex:1; min-width:180px">
      <select id="recFilter" style="width:auto">
        <option value="all">All records</option>
        <option value="incomplete">Missing fields only</option>
      </select>
    </div>
    <p class="muted" id="recCount"></p>
    <div class="tablewrap"><table id="recTable"></table></div>
  </div>
  <div class="card">
    <h2>Bulk fill-in</h2>
    <p class="muted">Fill an empty field for every record of one product (only blanks are changed).</p>
    <div class="grid">
      <div><label>Product</label><select id="bulkProduct"></select></div>
      <div><label>Field</label><select id="bulkField">
        <option>brand</option><option>barcode_value</option><option>unit</option><option>user_email</option>
      </select></div>
      <div><label>Value</label><input id="bulkValue"></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="btn" id="btnBulk">Fill blanks</button></div>
  </div>
</section>

<!-- ================= SCREEN 3: Price history + graph (brief 2.1, 2.2, 2.4) ================= -->
<section id="screen-history" class="screen">
  <div class="card">
    <h2>Price history</h2>
    <div class="grid">
      <div><label>Product</label><select id="hProduct"></select></div>
      <div><label>Store</label><select id="hStore"></select></div>
      <div><label>Measure</label><select id="hMeasure">
        <option value="cost_per_unit">Cost per unit</option>
        <option value="effective_price">Price paid (sale if any)</option>
        <option value="price">Shelf price</option></select></div>
      <div><label>From date</label><input id="hFrom" type="date"></div>
      <div><label>To date</label><input id="hTo" type="date"></div>
      <div><label>Last N data points (blank = all)</label><input id="hLastN" type="number" min="1"></div>
    </div>
  </div>
  <div class="card chart"><div id="hChart"></div><div id="hLegend" class="legend"></div></div>
  <div class="card">
    <h2>Period-on-period comparison</h2>
    <p class="muted">Average of the chosen measure in the latest period compared with the period before it, ending on the "To" date (or today).</p>
    <div class="tablewrap"><table id="hPeriods"></table></div>
  </div>
  <div class="card"><h2>All prices in range</h2><div class="tablewrap"><table id="hTable"></table></div></div>
</section>

<!-- ================= SCREEN 4: Vendor comparison (brief 2.3) ================= -->
<section id="screen-compare" class="screen">
  <div class="card">
    <h2>Compare stores</h2>
    <div class="grid">
      <div><label>Product</label><select id="cProduct"></select></div>
      <div><label>Measure</label><select id="cMeasure">
        <option value="cost_per_unit">Cost per unit</option>
        <option value="effective_price">Price paid (sale if any)</option></select></div>
      <div><label>From date</label><input id="cFrom" type="date"></div>
      <div><label>To date</label><input id="cTo" type="date"></div>
      <div><label>Last N points per store</label><input id="cLastN" type="number" min="1"></div>
    </div>
    <div style="margin-top:10px"><label>Stores (tap to include/exclude)</label><div id="cStores" class="row"></div></div>
  </div>
  <div class="card chart"><div id="cChart"></div><div id="cLegend" class="legend"></div></div>
  <div class="card"><h2>Store summary</h2><div class="tablewrap"><table id="cTable"></table></div></div>
</section>

<!-- ================= SCREEN 5: Data file, export/import, backup (brief 3.x) ================= -->
<section id="screen-data" class="screen">
  <div class="card">
    <h2>Data file on this device</h2>
    <p class="muted" id="fileInfo"></p>
    <div class="row">
      <button class="btn primary" id="btnLinkNew">Create data file…</button>
      <button class="btn" id="btnLinkOpen">Open existing data file…</button>
      <button class="btn" id="btnUnlink">Unlink file</button>
      <label class="btn" style="margin:0" id="lblOpenFallback">Load CSV/XML…<input id="fileOpenFallback" type="file" accept=".csv,.xml,text/csv,text/xml" hidden></label>
      <button class="btn" id="btnDlCsv">Download CSV</button>
      <button class="btn" id="btnDlXml">Download XML</button>
    </div>
  </div>
  <div class="card">
    <h2>Export / import (ZIP)</h2>
    <p class="muted">Export makes <code>ShoppingPriceTracker_Export_YYYY-MM-DDTHH-MM-SSZ.zip</code> (UTC, Windows-safe) holding data.csv, data.xml and manifest.json. Import accepts that ZIP, or a CSV/XML file.</p>
    <div class="row">
      <button class="btn primary" id="btnExport">⬇ Export ZIP</button>
      <label class="btn" style="margin:0">⬆ Import ZIP/CSV/XML…<input id="fileImport" type="file" accept=".zip,.csv,.xml" hidden></label>
    </div>
  </div>
  <div class="card">
    <h2>Cloud backup</h2>
    <p class="muted">Uploads the same ZIP export. Google Drive and OneDrive need an OAuth client ID set in Settings (see README). "Share…" uses the device share sheet, which can save to either app on phones.</p>
    <div class="row">
      <button class="btn" id="btnGDrive">Back up to Google Drive</button>
      <button class="btn" id="btnOneDrive">Back up to OneDrive</button>
      <button class="btn" id="btnShare">Share…</button>
    </div>
    <p class="muted" id="backupInfo"></p>
  </div>
</section>

<!-- ================= SCREEN 6: Settings ================= -->
<section id="screen-settings" class="screen">
  <div class="card">
    <h2>User</h2>
    <div class="grid">
      <div><label>Email</label><input id="sEmail" type="email" placeholder="you@example.com"></div>
      <div><label>Device UUID</label><input id="sDevice" readonly></div>
      <div><label>User ID = SHA-256(device UUID + email), UUID-formatted</label><input id="sUserId" readonly></div>
      <div><label>Currency symbol</label><input id="sCurrency" maxlength="4"></div>
    </div>
  </div>
  <div class="card">
    <h2>Cloud backup</h2>
    <div class="grid">
      <div><label>Google OAuth client ID</label><input id="sGClient" placeholder="xxxx.apps.googleusercontent.com"></div>
      <div><label>Google Drive folder ID (optional)</label><input id="sGFolder"></div>
      <div><label>Microsoft (Entra) app client ID</label><input id="sMsClient"></div>
      <div><label>OneDrive folder path</label><input id="sMsFolder" placeholder="ShoppingPriceTracker"></div>
    </div>
    <p class="muted">OneDrive redirect URI to register (SPA platform): <code id="sRedirect"></code></p>
  </div>
  <div class="row"><button class="btn primary" id="btnSaveSettings">Save settings</button></div>
  <div class="card" style="margin-top:14px">
    <h2>About</h2>
    <p class="muted">shopping_price_checker.html · version <span id="appVersion"></span></p>
    <ul class="muted" style="margin:0; padding-left:18px">
      <li>Cost per unit uses the sale price when one is entered (brief 5.1).</li>
      <li>Prices are grouped by product name plus unit, so per-sheet and per-roll prices are not mixed (5.2).</li>
      <li>Month = 30 days, Year = 365 days, 5 years = 1,826 days, counted back from the chosen end date or today (5.3).</li>
    </ul>
  </div>
</section>
</main>

<!-- Pickers shared by the form inputs -->
<datalist id="dlProducts"></datalist><datalist id="dlBrands"></datalist>
<datalist id="dlStores"></datalist><datalist id="dlUnits"></datalist>

<!-- Import choice dialog (brief 3.5.1) -->
<dialog id="importDialog">
  <h3 style="margin-top:0">Import data</h3>
  <p id="importSummary"></p>
  <label style="display:flex; gap:6px; align-items:center; font-size:14px; color:var(--ink)">
    <input type="checkbox" id="importPreferNew" style="width:auto"> When both have a value, use the imported one</label>
  <p class="muted">Merge keeps your records, adds new ones, and fills your empty fields from the import. Overwrite replaces all current data.</p>
  <div class="row" style="justify-content:flex-end">
    <button class="btn" value="cancel" id="impCancel">Cancel</button>
    <button class="btn danger" id="impOverwrite">Overwrite</button>
    <button class="btn primary" id="impMerge">Merge</button>
  </div>
</dialog>

<div id="toast"></div>

<script>
// ============================================================================
// Shopping Price Tracker — application script
// Version 1.0.1 — 2026-12-08T02:55:00Z (see version history at top of file)
// ============================================================================
'use strict';
const APP_VERSION = '1.0.1';

// ---- Record schema: brief 1.3 fields plus id / notes / timestamps ----
const FIELDS = ['id','product','brand','product_photo','barcode_value','barcode_photo','store_name',
  'store_lat','store_lng','price','quantity','unit','sale_price','cost_per_unit','date',
  'user_email','user_id','notes','created_at','updated_at'];
const NUMERIC = ['store_lat','store_lng','price','quantity','sale_price','cost_per_unit'];
// Fields considered "missing" for the fill-in filter
const FILLABLE = ['brand','barcode_value','product_photo','store_lat','store_lng','user_email'];

// ---- App state ----
let records = [];          // all price records (objects keyed by FIELDS)
let settings = {};         // persisted in localStorage
let fileHandle = null;     // File System Access handle for the linked CSV file
let pendingImport = null;  // records parsed from an import, waiting for the user's choice
let editingPhotos = { product_photo:'', barcode_photo:'' };

// ---- Small helpers ----
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v;
const todayISO = () => new Date().toISOString().slice(0,10);
const nowISO = () => new Date().toISOString();
const uuid = () => crypto.randomUUID ? crypto.randomUUID()
  : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random()*16|0; return (c==='x'?r:(r&3|8)).toString(16); });
function toast(msg, ms=2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), ms); }
function money(v) { return v == null ? '' : (settings.currency || '$') + (+v).toFixed(2); }
function fmtUnit(v) { return v == null ? '' : (+v).toPrecision(5).replace(/\.?0+$/, ''); }
// Product key groups records of the same product + unit (so 400-sheet and per-roll prices are not mixed)
const productKey = r => (r.product||'').trim().toLowerCase() + '|' + (r.unit||'').trim().toLowerCase();
const productLabel = k => { const [p,u] = k.split('|'); const r = records.find(x => productKey(x) === k); return (r ? r.product : p) + (u ? ` (${u})` : ''); };
const effectivePrice = r => num(r.sale_price) ?? num(r.price);
// Cost per unit = effective price / quantity (brief example: 21.99 / 400 = 0.054975)
function calcCPU(r) { const p = effectivePrice(r), q = num(r.quantity); return (p != null && q) ? +(p / q).toFixed(6) : null; }
const measureOf = (r, m) => m === 'cost_per_unit' ? num(r.cost_per_unit) : m === 'price' ? num(r.price) : effectivePrice(r);

// ============================================================================
// Persistence: IndexedDB key/value (fallback copy + file handle storage)
// ============================================================================
const idb = {
  db: null,
  open() { return this.db ? Promise.resolve(this.db) : new Promise((res, rej) => {
    const q = indexedDB.open('spt', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('kv');
    q.onsuccess = () => res(this.db = q.result); q.onerror = () => rej(q.error); }); },
  async get(k) { const db = await this.open(); return new Promise((res, rej) => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); },
  async set(k, v) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('kv','readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); }); },
  async del(k) { const db = await this.open(); return new Promise(res => { const t = db.transaction('kv','readwrite'); t.objectStore('kv').delete(k); t.oncomplete = res; }); }
};

// ============================================================================
// CSV (RFC 4180) and XML serialisation — the flat-file formats of brief 3.1
// ============================================================================
function toCSV(rows) {
  const cell = v => { v = v == null ? '' : String(v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g,'""') + '"' : v; };
  return [FIELDS.join(','), ...rows.map(r => FIELDS.map(f => cell(r[f])).join(','))].join('\r\n') + '\r\n';
}
function parseCSV(text) {
  text = text.replace(/^﻿/, '');
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i+1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i+1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
    else cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  if (!rows.length) return [];
  const head = rows.shift().map(h => h.trim());
  return rows.filter(r => r.some(v => v !== '')).map(r => normalise(Object.fromEntries(head.map((h,i) => [h, r[i] ?? '']))));
}
function toXML(rows) {
  const x = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  return '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Shopping Price Tracker export ' + nowISO() + ' -->\n<records version="' + APP_VERSION + '">\n' +
    rows.map(r => '  <record>\n' + FIELDS.map(f => `    <${f}>${x(r[f])}</${f}>`).join('\n') + '\n  </record>').join('\n') + '\n</records>\n';
}
function parseXML(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('XML could not be read');
  return [...doc.getElementsByTagName('record')].map(el => normalise(Object.fromEntries(FIELDS.map(f => [f, el.getElementsByTagName(f)[0]?.textContent ?? '']))));
}
// Make a record complete and consistent (ids, numbers, recomputed cost per unit)
function normalise(r) {
  const o = {}; FIELDS.forEach(f => o[f] = r[f] == null ? '' : String(r[f]).trim());
  NUMERIC.forEach(f => { if (o[f] !== '' && isNaN(+o[f])) o[f] = ''; });
  if (!o.id) o.id = uuid();
  const cpu = calcCPU(o); o.cost_per_unit = cpu == null ? '' : String(cpu);
  if (!o.created_at) o.created_at = nowISO();
  if (!o.updated_at) o.updated_at = o.created_at;
  return o;
}

// ============================================================================
// Loading and saving (brief 3.1 / 3.2)
// The linked CSV file on the device is the main store when the browser
// supports it; an IndexedDB copy is always kept so data survives either way.
// ============================================================================
const canLinkFile = 'showSaveFilePicker' in window;
async function loadData() {
  const csvCopy = await idb.get('csv');
  if (canLinkFile) {
    fileHandle = await idb.get('fileHandle') || null;
    if (fileHandle) {
      try {
        // Reading only needs read permission; ask for readwrite once so saves work
        let p = await fileHandle.queryPermission({ mode:'readwrite' });
        if (p === 'granted') { await readLinkedFile(); return; }
        setStatus(`Linked file "${fileHandle.name}" needs permission — tap here to reload it.`, true);
      } catch (e) { console.warn(e); }
    }
  }
  records = csvCopy ? parseCSV(csvCopy) : [];
  refreshAll();
}
async function readLinkedFile() {
  const f = await fileHandle.getFile(); const text = await f.text();
  records = text.trim() ? (f.name.toLowerCase().endsWith('.xml') ? parseXML(text) : parseCSV(text)) : [];
  await idb.set('csv', toCSV(records));
  refreshAll(); setStatus();
}
async function saveData() {
  const csv = toCSV(records);
  await idb.set('csv', csv);
  if (fileHandle) {
    try {
      if (await fileHandle.queryPermission({ mode:'readwrite' }) !== 'granted' &&
          await fileHandle.requestPermission({ mode:'readwrite' }) !== 'granted') throw new Error('no permission');
      const w = await fileHandle.createWritable();
      await w.write(fileHandle.name.toLowerCase().endsWith('.xml') ? toXML(records) : csv); await w.close();
    } catch (e) { toast('Saved in browser; could not write linked file (' + e.message + ')', 4000); }
  }
  refreshAll(); setStatus();
}
function setStatus(msg, clickable) {
  const s = $('#status');
  s.textContent = msg || `${records.length} records · ` + (fileHandle ? `file: ${fileHandle.name}` : 'stored in this browser (no file linked)');
  s.style.cursor = clickable ? 'pointer' : '';
  s.onclick = clickable ? async () => { if (await fileHandle.requestPermission({ mode:'readwrite' }) === 'granted') readLinkedFile(); } : null;
}

// ============================================================================
// User identity (brief 1.3: device UUID + SHA-256 of email)
// ============================================================================
function deviceUUID() { let d = localStorage.getItem('spt_device'); if (!d) { d = uuid(); localStorage.setItem('spt_device', d); } return d; }
async function computeUserId(email) {
  const data = new TextEncoder().encode(deviceUUID() + ':' + (email||'').trim().toLowerCase());
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', data))].map(b => b.toString(16).padStart(2,'0')).join('');
  // Format the first 128 bits as a UUID (version nibble 5, RFC variant)
  return `${h.slice(0,8)}-${h.slice(8,12)}-5${h.slice(13,16)}-${(8|parseInt(h[16],16)&3).toString(16)}${h.slice(17,20)}-${h.slice(20,32)}`;
}

// ============================================================================
// Settings
// ============================================================================
function loadSettings() { try { settings = JSON.parse(localStorage.getItem('spt_settings')) || {}; } catch { settings = {}; } }
async function showSettings() {
  $('#sEmail').value = settings.email || ''; $('#sDevice').value = deviceUUID();
  $('#sUserId').value = settings.userId || await computeUserId(settings.email);
  $('#sCurrency').value = settings.currency || '$';
  $('#sGClient').value = settings.gClient || ''; $('#sGFolder').value = settings.gFolder || '';
  $('#sMsClient').value = settings.msClient || ''; $('#sMsFolder').value = settings.msFolder || 'ShoppingPriceTracker';
  $('#sRedirect').textContent = redirectUri(); $('#appVersion').textContent = APP_VERSION;
}
$('#sEmail').addEventListener('input', async e => $('#sUserId').value = await computeUserId(e.target.value));
$('#btnSaveSettings').onclick = async () => {
  settings.email = $('#sEmail').value.trim(); settings.userId = await computeUserId(settings.email);
  settings.currency = $('#sCurrency').value || '$';
  settings.gClient = $('#sGClient').value.trim(); settings.gFolder = $('#sGFolder').value.trim();
  settings.msClient = $('#sMsClient').value.trim(); settings.msFolder = $('#sMsFolder').value.trim() || 'ShoppingPriceTracker';
  localStorage.setItem('spt_settings', JSON.stringify(settings)); toast('Settings saved'); refreshAll();
};

// ============================================================================
// Navigation between screens (brief 1.5 / 3.6)
// ============================================================================
function show(screen) {
  $$('#menu button').forEach(b => b.classList.toggle('active', b.dataset.screen === screen));
  $$('section.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + screen));
  if (screen === 'settings') showSettings();
  if (screen === 'history') renderHistory();
  if (screen === 'compare') renderCompare();
  if (screen === 'records') renderRecords();
  if (screen === 'data') renderDataInfo();
  window.scrollTo(0, 0);
}
$('#menu').onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.screen); };

// ============================================================================
// SCREEN 1 — Add / Edit form
// ============================================================================
const form = $('#entryForm');
function formRecord() { const o = Object.fromEntries(new FormData(form)); return { ...o, ...editingPhotos }; }
function updateCPU() { const v = calcCPU(formRecord()); form.cost_per_unit.value = v == null ? '' : v; }
['price','sale_price','quantity'].forEach(n => form[n].addEventListener('input', updateCPU));
form.product.addEventListener('change', () => { autofillFromProduct(); renderQuickHistory(); });
form.unit.addEventListener('change', renderQuickHistory);
form.store_name.addEventListener('change', () => {
  // Re-use the last known location of a store
  if (!form.store_lat.value) { const r = [...records].reverse().find(x => x.store_name.toLowerCase() === form.store_name.value.trim().toLowerCase() && x.store_lat); if (r) { form.store_lat.value = r.store_lat; form.store_lng.value = r.store_lng; } }
});
// When a known product is typed, fill brand/unit/barcode/photo from its latest record
function autofillFromProduct() {
  const name = form.product.value.trim().toLowerCase(); if (!name || form.id.value) return;
  const r = [...records].reverse().find(x => x.product.toLowerCase() === name); if (!r) return;
  ['brand','unit','barcode_value','quantity'].forEach(f => { if (!form[f].value && r[f]) form[f].value = r[f]; });
  if (!editingPhotos.product_photo && r.product_photo) setPhoto('product_photo', r.product_photo);
  if (!editingPhotos.barcode_photo && r.barcode_photo) setPhoto('barcode_photo', r.barcode_photo);
  updateCPU();
}
function setPhoto(field, dataUrl) {
  editingPhotos[field] = dataUrl || '';
  const img = field === 'product_photo' ? $('#imgProduct') : $('#imgBarcode');
  if (dataUrl) img.src = dataUrl; else img.removeAttribute('src');
}
function resetForm(keep) {
  form.reset(); form.id.value = ''; setPhoto('product_photo'); setPhoto('barcode_photo');
  if (keep) Object.entries(keep).forEach(([k,v]) => { if (k in editingPhotos) setPhoto(k, v); else if (form[k]) form[k].value = v; });
  form.date.value = form.date.value || todayISO();
  form.user_email.value = form.user_email.value || settings.email || '';
  form.user_id.value = settings.userId || '';
  $('#formTitle').textContent = 'Add product price';
  $('#btnDelete').hidden = $('#btnDup').hidden = true; $('#btnSave').textContent = '💾 Save';
  updateCPU(); renderQuickHistory();
}
function editRecord(id) {
  const r = records.find(x => x.id === id); if (!r) return;
  form.reset(); FIELDS.forEach(f => { if (form[f]) form[f].value = r[f]; });
  setPhoto('product_photo', r.product_photo); setPhoto('barcode_photo', r.barcode_photo);
  $('#formTitle').textContent = 'Edit record'; $('#btnSave').textContent = '💾 Save changes';
  $('#btnDelete').hidden = $('#btnDup').hidden = false;
  show('add'); renderQuickHistory();
}
form.onsubmit = async e => {
  e.preventDefault();
  const o = formRecord(); const existing = records.find(r => r.id === o.id);
  if (!o.user_id && o.user_email) o.user_id = await computeUserId(o.user_email);
  const rec = normalise({ ...(existing || {}), ...o, id: o.id || uuid(), created_at: existing?.created_at, updated_at: nowISO() });
  if (existing) records[records.indexOf(existing)] = rec; else records.push(rec);
  await saveData();
  toast(existing ? 'Record updated' : 'Price saved');
  if (existing) editRecord(rec.id);
  else resetForm({ store_name: rec.store_name, store_lat: rec.store_lat, store_lng: rec.store_lng, date: rec.date });
};
$('#btnNew').onclick = () => resetForm();
$('#btnDup').onclick = () => {
  const r = formRecord();
  resetForm({ product:r.product, brand:r.brand, unit:r.unit, quantity:r.quantity, barcode_value:r.barcode_value,
              product_photo:r.product_photo, barcode_photo:r.barcode_photo, date: todayISO() });
};
$('#btnDelete').onclick = async () => {
  if (!confirm('Delete this record? This cannot be undone.')) return;
  records = records.filter(r => r.id !== form.id.value); await saveData(); resetForm(); toast('Record deleted');
};
$$('[data-clear]').forEach(b => b.onclick = () => setPhoto(b.dataset.clear, ''));

// Photos are shrunk to max 800px JPEG so the CSV file stays a manageable size
function shrinkImage(file, max = 800) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width*s); c.height = Math.round(img.height*s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res({ dataUrl: c.toDataURL('image/jpeg', 0.72), canvas: c }); };
    img.onerror = rej; img.src = url;
  });
}
$('#fileProduct').onchange = async e => { const f = e.target.files[0]; if (f) setPhoto('product_photo', (await shrinkImage(f)).dataUrl); e.target.value = ''; };
// Barcode photo: stored, and decoded with the built-in BarcodeDetector where available
$('#fileBarcode').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const { dataUrl } = await shrinkImage(f, 1000); setPhoto('barcode_photo', dataUrl);
  if ('BarcodeDetector' in window) {
    try { const bmp = await createImageBitmap(f); const codes = await new BarcodeDetector().detect(bmp);
      if (codes.length) { form.barcode_value.value = codes[0].rawValue; toast('Barcode read: ' + codes[0].rawValue); lookupBarcode(codes[0].rawValue); }
      else toast('No barcode found in photo — type the number instead');
    } catch (err) { toast('Barcode reading failed — type the number instead'); }
  } else toast('This browser cannot read barcodes; photo kept — type the number');
};
form.barcode_value.addEventListener('change', () => lookupBarcode(form.barcode_value.value));
function lookupBarcode(code) {
  if (!code || form.product.value) return;
  const r = [...records].reverse().find(x => x.barcode_value === code.trim());
  if (r) { form.product.value = r.product; autofillFromProduct(); renderQuickHistory(); toast('Known product: ' + r.product); }
}
// Geotag (brief 1.3 store_lat / store_lng)
$('#btnGeo').onclick = () => {
  if (!navigator.geolocation) return toast('Location is not available in this browser');
  toast('Getting location…');
  navigator.geolocation.getCurrentPosition(
    p => { form.store_lat.value = p.coords.latitude.toFixed(6); form.store_lng.value = p.coords.longitude.toFixed(6); toast('Location added'); },
    err => toast('Location failed: ' + err.message), { enableHighAccuracy:true, timeout:15000 });
};
// Small history panel under the form for the product being entered (brief 2.1)
function renderQuickHistory() {
  const box = $('#quickHistory'); const k = productKey({ product: form.product.value, unit: form.unit.value });
  const list = records.filter(r => productKey(r) === k && r.id !== form.id.value).sort((a,b) => b.date.localeCompare(a.date)).slice(0, 6);
  if (!form.product.value || !list.length) { box.hidden = true; return; }
  const cur = calcCPU(formRecord()); const best = Math.min(...list.map(r => num(r.cost_per_unit)).filter(v => v != null));
  box.hidden = false;
  box.innerHTML = `<h2>Past prices: ${esc(form.product.value)}</h2>` +
    (cur != null && isFinite(best) ? `<p class="${cur > best ? 'up' : 'down'}">This entry ${fmtUnit(cur)}/unit vs best seen ${fmtUnit(best)}/unit (${pct(cur, best)})</p>` : '') +
    `<div class="tablewrap"><table><tr><th>Date</th><th>Store</th><th class="num">Price</th><th class="num">Qty</th><th class="num">Per unit</th></tr>` +
    list.map(r => `<tr><td>${esc(r.date)}</td><td>${esc(r.store_name)}</td><td class="num">${money(effectivePrice(r))}${r.sale_price ? ' <span class="pill">sale</span>' : ''}</td><td class="num">${esc(r.quantity)} ${esc(r.unit)}</td><td class="num">${fmtUnit(num(r.cost_per_unit))}</td></tr>`).join('') + '</table></div>';
}
function pct(a, b) { if (a == null || b == null || !b) return '—'; const d = (a - b) / b * 100; return (d > 0 ? '+' : '') + d.toFixed(1) + '%'; }
function pctCell(a, b) { if (a == null || b == null || !b) return '<td class="num flat">—</td>'; const d = (a-b)/b*100; return `<td class="num ${d > 0.05 ? 'up' : d < -0.05 ? 'down' : 'flat'}">${pct(a,b)}</td>`; }

// ============================================================================
// SCREEN 2 — Records list
// ============================================================================
function isIncomplete(r) { return FILLABLE.some(f => !r[f]); }
function renderRecords() {
  const q = $('#recSearch').value.trim().toLowerCase(), only = $('#recFilter').value === 'incomplete';
  const list = records.filter(r => (!only || isIncomplete(r)) &&
    (!q || [r.product, r.brand, r.store_name, r.barcode_value, r.notes].some(v => (v||'').toLowerCase().includes(q))))
    .sort((a,b) => b.date.localeCompare(a.date) || b.updated_at.localeCompare(a.updated_at));
  $('#recCount').textContent = `${list.length} of ${records.length} records`;
  $('#recTable').innerHTML = '<tr><th></th><th>Date</th><th>Product</th><th>Store</th><th class="num">Price</th><th class="num">Qty</th><th class="num">Per unit</th><th></th></tr>' +
    list.slice(0, 500).map(r => `<tr>
      <td>${r.product_photo ? `<img src="${r.product_photo}" style="width:36px;height:36px;object-fit:cover;border-radius:5px">` : ''}</td>
      <td>${esc(r.date)}</td>
      <td>${esc(r.product)}${r.brand ? `<div class="muted">${esc(r.brand)}</div>` : ''}${isIncomplete(r) ? ` <span class="pill" title="Missing: ${FILLABLE.filter(f => !r[f]).join(', ')}">fill in</span>` : ''}</td>
      <td>${esc(r.store_name)}</td>
      <td class="num">${money(num(r.price))}${r.sale_price ? `<div class="down">${money(num(r.sale_price))} sale</div>` : ''}</td>
      <td class="num">${esc(r.quantity)} ${esc(r.unit)}</td>
      <td class="num">${fmtUnit(num(r.cost_per_unit))}</td>
      <td><button class="btn" data-edit="${r.id}">Edit</button></td></tr>`).join('');
}
$('#recSearch').oninput = renderRecords; $('#recFilter').onchange = renderRecords;
$('#recTable').onclick = e => { const b = e.target.closest('[data-edit]'); if (b) editRecord(b.dataset.edit); };
$('#btnBulk').onclick = async () => {
  const k = $('#bulkProduct').value, f = $('#bulkField').value, v = $('#bulkValue').value.trim();
  if (!k || !v) return toast('Pick a product and type a value');
  let n = 0; records.forEach(r => { if (productKey(r) === k && !r[f]) { r[f] = v; r.updated_at = nowISO(); n++; } });
  records = records.map(normalise); await saveData(); toast(`Filled ${f} on ${n} record(s)`);
};

// ============================================================================
// Shared pickers (product / store lists)
// ============================================================================
function uniq(arr) { return [...new Set(arr.filter(Boolean))].sort((a,b) => a.localeCompare(b)); }
function productKeys() { return uniq(records.map(productKey)).sort((a,b) => productLabel(a).localeCompare(productLabel(b))); }
function fillSelect(sel, opts, keep = true, first) {
  const old = sel.value;
  sel.innerHTML = (first ? `<option value="">${first}</option>` : '') + opts.map(([v,l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');
  if (keep && opts.some(([v]) => v === old)) sel.value = old;
}
function refreshPickers() {
  const keys = productKeys().map(k => [k, productLabel(k)]);
  fillSelect($('#hProduct'), keys); fillSelect($('#cProduct'), keys); fillSelect($('#bulkProduct'), keys);
  const dl = (id, vals) => $(id).innerHTML = uniq(vals).map(v => `<option value="${esc(v)}">`).join('');
  dl('#dlProducts', records.map(r => r.product)); dl('#dlBrands', records.map(r => r.brand));
  dl('#dlStores', records.map(r => r.store_name)); dl('#dlUnits', ['sheets','rolls','g','kg','ml','L','oz','lb','each','pack', ...records.map(r => r.unit)]);
}

// ============================================================================
// Charts — dependency-free SVG line chart with dated x-axis
// ============================================================================
const PALETTE = ['#1f6feb','#d1495b','#2a9d8f','#e9a23b','#7b5ea7','#3d405b','#43aa8b','#f3722c'];
function lineChart(el, legendEl, series, yLabel) {
  const pts = series.flatMap(s => s.points);
  if (!pts.length) { el.innerHTML = '<p class="muted">No data for this selection yet.</p>'; legendEl.innerHTML = ''; return; }
  const W = 860, H = 340, L = 84, R = 16, T = 16, B = 44;
  const xs = pts.map(p => p.t), ys = pts.map(p => p.y);
  let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x0 === x1) { x0 -= 864e5; x1 += 864e5; }
  let y0 = Math.min(...ys), y1 = Math.max(...ys); const pad = (y1 - y0) * 0.1 || Math.abs(y1) * 0.1 || 1; y0 = Math.max(0, y0 - pad); y1 += pad;
  const sx = t => L + (t - x0) / (x1 - x0) * (W - L - R), sy = v => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
  let g = '';
  for (let i = 0; i <= 5; i++) { const v = y0 + (y1 - y0) * i / 5, y = sy(v);
    g += `<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".12"/><text x="${L-6}" y="${y+4}" text-anchor="end" font-size="11" fill="currentColor" opacity=".7">${fmtUnit(v)}</text>`; }
  for (let i = 0; i <= 5; i++) { const t = x0 + (x1 - x0) * i / 5;
    g += `<text x="${sx(t)}" y="${H-B+18}" text-anchor="${i === 0 ? 'start' : i === 5 ? 'end' : 'middle'}" font-size="11" fill="currentColor" opacity=".7">${new Date(t).toISOString().slice(0,10)}</text>`; }
  g += `<text x="14" y="${(H-B)/2}" transform="rotate(-90 14 ${(H-B)/2})" text-anchor="middle" font-size="11" fill="currentColor" opacity=".7">${esc(yLabel)}</text>`;
  series.forEach((s, i) => {
    const c = PALETTE[i % PALETTE.length], p = s.points.slice().sort((a,b) => a.t - b.t);
    if (p.length > 1) g += `<polyline fill="none" stroke="${c}" stroke-width="2.2" points="${p.map(q => sx(q.t)+','+sy(q.y)).join(' ')}"/>`;
    g += p.map(q => `<circle cx="${sx(q.t)}" cy="${sy(q.y)}" r="4" fill="${c}"><title>${esc(s.name)}\n${new Date(q.t).toISOString().slice(0,10)}: ${fmtUnit(q.y)}${q.note ? '\n' + esc(q.note) : ''}</title></circle>`).join('');
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Price chart">${g}</svg>`;
  legendEl.innerHTML = series.map((s, i) => `<span><i style="background:${PALETTE[i % PALETTE.length]}"></i>${esc(s.name)} (${s.points.length})</span>`).join('');
}
const tOf = r => Date.parse(r.date + 'T00:00:00Z');
// Filter records by product, optional store, date range, and "last N points"
function selectRecords(key, { store, from, to, lastN }) {
  let list = records.filter(r => productKey(r) === key && r.date && (!store || r.store_name === store) && (!from || r.date >= from) && (!to || r.date <= to))
    .sort((a,b) => a.date.localeCompare(b.date));
  if (lastN > 0) list = list.slice(-lastN);
  return list;
}

// ============================================================================
// SCREEN 3 — Price history (brief 2.1, 2.2) and period comparison (2.4)
// ============================================================================
function renderHistory() {
  const key = $('#hProduct').value;
  const stores = uniq(records.filter(r => productKey(r) === key).map(r => r.store_name));
  fillSelect($('#hStore'), stores.map(s => [s, s]), true, 'All stores');
  const m = $('#hMeasure').value, mName = $('#hMeasure').selectedOptions[0].text;
  const opt = { store: $('#hStore').value, from: $('#hFrom').value, to: $('#hTo').value, lastN: +$('#hLastN').value || 0 };
  const list = key ? selectRecords(key, opt) : [];
  lineChart($('#hChart'), $('#hLegend'), key ? [{ name: productLabel(key) + (opt.store ? ' @ ' + opt.store : ''),
    points: list.filter(r => measureOf(r, m) != null).map(r => ({ t: tOf(r), y: measureOf(r, m), note: r.store_name + (r.sale_price ? ' (sale)' : '') })) }] : [], mName);
  // Table with change versus the previous entry
  let prev = null;
  $('#hTable').innerHTML = '<tr><th>Date</th><th>Store</th><th class="num">Price</th><th class="num">Qty</th><th class="num">' + esc(mName) + '</th><th class="num">vs previous</th></tr>' +
    list.map(r => { const v = measureOf(r, m); const row = `<tr><td>${esc(r.date)}</td><td>${esc(r.store_name)}</td><td class="num">${money(effectivePrice(r))}${r.sale_price ? ' <span class="pill">sale</span>' : ''}</td><td class="num">${esc(r.quantity)} ${esc(r.unit)}</td><td class="num">${m === 'cost_per_unit' ? fmtUnit(v) : money(v)}</td>${pctCell(v, prev)}</tr>`; prev = v; return row; }).reverse().join('');
  renderPeriods(key, opt, m);
}
// Period-on-period: average in (end-L, end] versus (end-2L, end-L]
function renderPeriods(key, opt, m) {
  const end = Date.parse((opt.to || todayISO()) + 'T00:00:00Z');
  const all = key ? records.filter(r => productKey(r) === key && (!opt.store || r.store_name === opt.store) && measureOf(r, m) != null) : [];
  const avg = (a, b) => { const v = all.filter(r => tOf(r) > a && tOf(r) <= b).map(r => measureOf(r, m)); return v.length ? { v: v.reduce((x,y) => x+y, 0) / v.length, n: v.length } : null; };
  const D = 864e5, periods = [['Day on day',1],['Week on week',7],['Month on month',30],['Year on year',365],['5 years on 5 years',1826]];
  const f = v => v == null ? '—' : (m === 'cost_per_unit' ? fmtUnit(v) : money(v));
  $('#hPeriods').innerHTML = '<tr><th>Comparison</th><th class="num">Previous period</th><th class="num">Latest period</th><th class="num">Change</th></tr>' +
    periods.map(([name, d]) => { const cur = avg(end - d*D, end), prev = avg(end - 2*d*D, end - d*D);
      return `<tr><td>${name}</td><td class="num">${f(prev?.v)} <span class="muted">${prev ? '(' + prev.n + ')' : ''}</span></td><td class="num">${f(cur?.v)} <span class="muted">${cur ? '(' + cur.n + ')' : ''}</span></td>${pctCell(cur?.v, prev?.v)}</tr>`; }).join('') ;
}
['#hProduct','#hStore','#hMeasure','#hFrom','#hTo','#hLastN'].forEach(s => $(s).addEventListener('input', renderHistory));

// ============================================================================
// SCREEN 4 — Compare stores (brief 2.3)
// ============================================================================
let excludedStores = new Set();
function renderCompare() {
  const key = $('#cProduct').value, m = $('#cMeasure').value, mName = $('#cMeasure').selectedOptions[0].text;
  const opt = { from: $('#cFrom').value, to: $('#cTo').value };
  const lastN = +$('#cLastN').value || 0;
  const stores = key ? uniq(records.filter(r => productKey(r) === key).map(r => r.store_name)) : [];
  $('#cStores').innerHTML = stores.map(s => `<button class="btn ${excludedStores.has(s) ? '' : 'primary'}" data-store="${esc(s)}">${esc(s)}</button>`).join('') || '<span class="muted">No stores yet</span>';
  const series = stores.filter(s => !excludedStores.has(s)).map(s => {
    const list = selectRecords(key, { ...opt, store: s, lastN }).filter(r => measureOf(r, m) != null);
    return { name: s, list, points: list.map(r => ({ t: tOf(r), y: measureOf(r, m), note: r.sale_price ? 'sale' : '' })) };
  });
  lineChart($('#cChart'), $('#cLegend'), series, mName);
  const f = v => v == null ? '—' : (m === 'cost_per_unit' ? fmtUnit(v) : money(v));
  const rows = series.filter(s => s.list.length).map(s => { const v = s.list.map(r => measureOf(r, m)); const last = s.list[s.list.length - 1];
    return { name: s.name, latest: measureOf(last, m), date: last.date, avg: v.reduce((a,b) => a+b, 0) / v.length, min: Math.min(...v), max: Math.max(...v), n: v.length }; })
    .sort((a,b) => a.latest - b.latest);
  const cheapest = rows[0]?.latest;
  $('#cTable').innerHTML = '<tr><th>Store</th><th class="num">Latest</th><th>Date</th><th class="num">vs cheapest</th><th class="num">Average</th><th class="num">Low</th><th class="num">High</th><th class="num">Points</th></tr>' +
    rows.map(r => `<tr><td>${esc(r.name)}</td><td class="num">${f(r.latest)}</td><td>${esc(r.date)}</td>${pctCell(r.latest, cheapest)}<td class="num">${f(r.avg)}</td><td class="num">${f(r.min)}</td><td class="num">${f(r.max)}</td><td class="num">${r.n}</td></tr>`).join('');
}
$('#cStores').onclick = e => { const b = e.target.closest('[data-store]'); if (!b) return; const s = b.dataset.store; excludedStores.has(s) ? excludedStores.delete(s) : excludedStores.add(s); renderCompare(); };
['#cProduct','#cMeasure','#cFrom','#cTo','#cLastN'].forEach(s => $(s).addEventListener('input', () => { if (s === '#cProduct') excludedStores.clear(); renderCompare(); }));

// ============================================================================
// ZIP — minimal writer (stored) and reader (stored + deflate), no libraries
// ============================================================================
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC_TABLE[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function makeZip(files) { // files: [{name, data:string|Uint8Array}]
  const enc = new TextEncoder(), parts = [], central = []; let offset = 0;
  const d = new Date(), dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  for (const f of files) {
    const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
    h.setUint16(10, dosTime, true); h.setUint16(12, dosDate, true); h.setUint32(14, crc, true);
    h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
    c.setUint16(12, dosTime, true); c.setUint16(14, dosDate, true); c.setUint32(16, crc, true);
    c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, offset, true);
    parts.push(new Uint8Array(h.buffer), name, data); central.push(new Uint8Array(c.buffer), name);
    offset += 30 + name.length + data.length;
  }
  const cdSize = central.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
  e.setUint32(12, cdSize, true); e.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: 'application/zip' });
}
async function readZip(buf) { // returns {name: Uint8Array}
  const v = new DataView(buf), u8 = new Uint8Array(buf), dec = new TextDecoder(), out = {};
  let eocd = -1; for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) if (v.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('Not a ZIP file');
  let p = v.getUint32(eocd + 16, true); const count = v.getUint16(eocd + 10, true);
  for (let i = 0; i < count; i++) {
    const method = v.getUint16(p + 10, true), csize = v.getUint32(p + 20, true), nlen = v.getUint16(p + 28, true),
      xlen = v.getUint16(p + 30, true), clen = v.getUint16(p + 32, true), lho = v.getUint32(p + 42, true);
    const name = dec.decode(u8.subarray(p + 46, p + 46 + nlen));
    const start = lho + 30 + v.getUint16(lho + 26, true) + v.getUint16(lho + 28, true), raw = u8.subarray(start, start + csize);
    if (method === 0) out[name] = raw;
    else if (method === 8) {
      if (!('DecompressionStream' in window)) throw new Error('This browser cannot unzip compressed files');
      out[name] = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    }
    p += 46 + nlen + xlen + clen;
  }
  return out;
}
// Windows-safe UTC stamp: 2026-12-08T02-30-00Z (brief 3.4)
const fileStamp = () => new Date().toISOString().replace(/\.\d+Z$/, 'Z').replace(/:/g, '-');
function exportZip() {
  const stamp = fileStamp();
  const manifest = { app: 'Shopping Price Tracker', version: APP_VERSION, exported_utc: nowISO(), records: records.length, files: ['data.csv','data.xml'] };
  return { name: `ShoppingPriceTracker_Export_${stamp}.zip`,
    blob: makeZip([{ name:'data.csv', data: toCSV(records) }, { name:'data.xml', data: toXML(records) }, { name:'manifest.json', data: JSON.stringify(manifest, null, 2) }]) };
}
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }

// ============================================================================
// SCREEN 5 — Data file, export, import, merge (brief 3.1–3.5)
// ============================================================================
function renderDataInfo() {
  $('#fileInfo').textContent = canLinkFile
    ? (fileHandle ? `Linked to "${fileHandle.name}". Every save writes this file, and it is re-loaded when the app opens.` : 'No file linked. Data is kept in this browser. Create or open a CSV file to keep the live data in a file on this device.')
    : 'This browser cannot keep a file linked. Data is kept in this browser; use "Load CSV/XML" and "Download CSV" to work with a file.';
  ['#btnLinkNew','#btnLinkOpen','#btnUnlink'].forEach(s => $(s).hidden = !canLinkFile);
  $('#btnUnlink').disabled = !fileHandle;
}
const pickerTypes = [{ description:'Price data (CSV or XML)', accept:{ 'text/csv':['.csv'], 'text/xml':['.xml'] } }];
$('#btnLinkNew').onclick = async () => {
  try { fileHandle = await showSaveFilePicker({ suggestedName:'shopping-price-tracker-data.csv', types: pickerTypes });
    await idb.set('fileHandle', fileHandle); await saveData(); renderDataInfo(); toast('Data file created'); } catch (e) { if (e.name !== 'AbortError') toast(e.message); }
};
$('#btnLinkOpen').onclick = async () => {
  try { const [h] = await showOpenFilePicker({ types: pickerTypes });
    const text = await (await h.getFile()).text();
    const incoming = text.trim() ? (h.name.toLowerCase().endsWith('.xml') ? parseXML(text) : parseCSV(text)) : [];
    if (records.length && incoming.length) { pendingImport = { records: incoming, linkHandle: h }; openImportDialog(`"${h.name}" has ${incoming.length} records; you have ${records.length} now.`); }
    else { fileHandle = h; await idb.set('fileHandle', h); records = incoming.length ? incoming : records; await saveData(); renderDataInfo(); toast('Data file linked'); }
  } catch (e) { if (e.name !== 'AbortError') toast(e.message); }
};
$('#btnUnlink').onclick = async () => { fileHandle = null; await idb.del('fileHandle'); setStatus(); renderDataInfo(); toast('File unlinked (data kept in browser)'); };
$('#fileOpenFallback').onchange = e => importFile(e.target.files[0], e.target);
$('#btnDlCsv').onclick = () => download(new Blob([toCSV(records)], { type:'text/csv' }), `ShoppingPriceTracker_${fileStamp()}.csv`);
$('#btnDlXml').onclick = () => download(new Blob([toXML(records)], { type:'text/xml' }), `ShoppingPriceTracker_${fileStamp()}.xml`);
$('#btnExport').onclick = () => { const z = exportZip(); download(z.blob, z.name); toast('Exported ' + z.name); };
$('#fileImport').onchange = e => importFile(e.target.files[0], e.target);
async function importFile(file, input) {
  if (input) input.value = ''; if (!file) return;
  try {
    let incoming; const n = file.name.toLowerCase();
    if (n.endsWith('.zip')) {
      const files = await readZip(await file.arrayBuffer()); const dec = new TextDecoder();
      const csvName = Object.keys(files).find(k => k.toLowerCase().endsWith('.csv')), xmlName = Object.keys(files).find(k => k.toLowerCase().endsWith('.xml'));
      if (csvName) incoming = parseCSV(dec.decode(files[csvName])); else if (xmlName) incoming = parseXML(dec.decode(files[xmlName]));
      else throw new Error('No data.csv or data.xml inside the ZIP');
    } else if (n.endsWith('.xml')) incoming = parseXML(await file.text());
    else incoming = parseCSV(await file.text());
    if (!records.length) { records = incoming; await saveData(); return toast(`Imported ${incoming.length} records`); }
    pendingImport = { records: incoming };
    openImportDialog(`"${file.name}" has ${incoming.length} records; you have ${records.length} now.`);
  } catch (e) { toast('Import failed: ' + e.message, 4500); }
}
let importText = '';
function updateImportSummary() {
  const p = mergePreview(pendingImport.records);
  $('#importSummary').innerHTML = esc(importText) + `<br><span class="muted">Merge would add ${p.added} new, fill blanks in ${p.filled}, and find ${p.same} already present.</span>`;
}
function openImportDialog(text) { importText = text; updateImportSummary(); $('#importDialog').showModal(); }
// Merge rules (brief 3.5.1 / 3.5.2):
//  - same id, or same product+unit+store+date+price → treated as the same record
//  - empty fields in the existing record are filled from the imported one
//  - when both have a value, the existing one is kept unless "prefer imported" is ticked
function sig(r) { return [productKey(r), (r.store_name||'').toLowerCase(), r.date, num(r.price)].join('|'); }
function mergeInto(base, incoming, preferNew, dryRun) {
  const out = dryRun ? base.map(r => ({ ...r })) : base, byId = new Map(out.map(r => [r.id, r])), bySig = new Map(out.map(r => [sig(r), r]));
  let added = 0, filled = 0, same = 0;
  for (const inc of incoming) {
    const ex = byId.get(inc.id) || bySig.get(sig(inc));
    if (!ex) { out.push({ ...inc }); added++; byId.set(inc.id, inc); bySig.set(sig(inc), inc); continue; }
    let changed = false;
    for (const f of FIELDS) { if (f === 'id' || f === 'created_at') continue;
      if (!ex[f] && inc[f]) { ex[f] = inc[f]; changed = true; }
      else if (preferNew && inc[f] && ex[f] !== inc[f] && f !== 'updated_at') { ex[f] = inc[f]; changed = true; } }
    if (changed) { ex.updated_at = nowISO(); Object.assign(ex, normalise(ex)); filled++; } else same++;
  }
  return { added, filled, same };
}
const mergePreview = inc => mergeInto(records, inc, $('#importPreferNew').checked, true);
$('#importPreferNew').onchange = () => pendingImport && updateImportSummary();
async function finishImport(mode) {
  $('#importDialog').close(); const imp = pendingImport; pendingImport = null; if (!imp || mode === 'cancel') return;
  let msg;
  if (mode === 'overwrite') { if (!confirm(`Replace all ${records.length} current records with ${imp.records.length} imported records?`)) return; records = imp.records; msg = `Replaced with ${records.length} records`; }
  else { const r = mergeInto(records, imp.records, $('#importPreferNew').checked); msg = `Merged: ${r.added} added, ${r.filled} filled in, ${r.same} unchanged`; }
  if (imp.linkHandle) { fileHandle = imp.linkHandle; await idb.set('fileHandle', fileHandle); }
  await saveData(); renderDataInfo(); toast(msg, 4000);
}
$('#impMerge').onclick = () => finishImport('merge'); $('#impOverwrite').onclick = () => finishImport('overwrite'); $('#impCancel').onclick = e => { e.preventDefault(); finishImport('cancel'); };

// ============================================================================
// Cloud backup (brief 3.3)
// ============================================================================
function redirectUri() { return location.origin + location.pathname; }
const info = t => $('#backupInfo').textContent = t;
// --- Google Drive: Google Identity Services token client + Drive v3 multipart upload ---
function loadScript(src) { return new Promise((res, rej) => { if ([...document.scripts].some(s => s.src === src)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src)); document.head.append(s); }); }
$('#btnGDrive').onclick = async () => {
  if (!settings.gClient) { show('settings'); return toast('Add your Google OAuth client ID first'); }
  try {
    info('Signing in to Google…'); await loadScript('https://accounts.google.com/gsi/client');
    const token = await new Promise((res, rej) => google.accounts.oauth2.initTokenClient({ client_id: settings.gClient,
      scope: 'https://www.googleapis.com/auth/drive.file', callback: r => r.error ? rej(new Error(r.error)) : res(r.access_token),
      error_callback: e => rej(new Error(e.message || e.type)) }).requestAccessToken());
    const z = exportZip(), meta = { name: z.name, mimeType: 'application/zip', ...(settings.gFolder ? { parents: [settings.gFolder] } : {}) };
    const body = new FormData(); body.append('metadata', new Blob([JSON.stringify(meta)], { type: 'application/json' })); body.append('file', z.blob);
    info('Uploading…');
    const r = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name', { method:'POST', headers:{ Authorization:'Bearer ' + token }, body });
    if (!r.ok) throw new Error('Drive said ' + r.status + ' ' + await r.text());
    info(`Backed up to Google Drive as ${z.name}`); toast('Google Drive backup done');
  } catch (e) { info('Google Drive backup failed: ' + e.message); }
};
// --- OneDrive: Microsoft identity platform auth-code + PKCE in a popup, then Graph upload ---
const b64url = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
$('#btnOneDrive').onclick = async () => {
  if (!settings.msClient) { show('settings'); return toast('Add your Microsoft app client ID first'); }
  try {
    const verifier = b64url(crypto.getRandomValues(new Uint8Array(32))), state = uuid();
    const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    const scope = 'Files.ReadWrite offline_access';
    const url = 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize?' + new URLSearchParams({ client_id: settings.msClient, response_type:'code',
      redirect_uri: redirectUri(), scope, state, code_challenge: challenge, code_challenge_method:'S256', response_mode:'query' });
    info('Signing in to Microsoft…');
    const popup = window.open(url, 'msauth', 'width=520,height=680'); if (!popup) throw new Error('Popup blocked');
    const code = await new Promise((res, rej) => {
      const onMsg = e => { if (e.origin !== location.origin || e.data?.type !== 'spt-oauth') return; window.removeEventListener('message', onMsg);
        e.data.state !== state ? rej(new Error('State mismatch')) : e.data.error ? rej(new Error(e.data.error)) : res(e.data.code); };
      window.addEventListener('message', onMsg);
      const t = setInterval(() => { if (popup.closed) { clearInterval(t); setTimeout(() => rej(new Error('Sign-in window closed')), 500); } }, 800);
    });
    const tr = await fetch('https://login.microsoftonline.com/common/oauth2/v2.0/token', { method:'POST',
      body: new URLSearchParams({ client_id: settings.msClient, grant_type:'authorization_code', code, redirect_uri: redirectUri(), code_verifier: verifier, scope }) });
    const tok = await tr.json(); if (!tok.access_token) throw new Error(tok.error_description || 'No token');
    const z = exportZip(), path = (settings.msFolder || 'ShoppingPriceTracker').replace(/^\/|\/$/g, '') + '/' + z.name;
    info('Uploading…');
    const r = await fetch(`https://graph.microsoft.com/v1.0/me/drive/root:/${path.split('/').map(encodeURIComponent).join('/')}:/content`, { method:'PUT', headers:{ Authorization:'Bearer ' + tok.access_token, 'Content-Type':'application/zip' }, body: z.blob });
    if (!r.ok) throw new Error('OneDrive said ' + r.status);
    info(`Backed up to OneDrive: /${path}`); toast('OneDrive backup done');
  } catch (e) { info('OneDrive backup failed: ' + e.message); }
};
// The popup lands back on this page with ?code=…; hand it to the opener and close
(function handleOAuthRedirect() {
  const p = new URLSearchParams(location.search);
  if (window.opener && (p.get('code') || p.get('error')) && p.get('state')) {
    window.opener.postMessage({ type:'spt-oauth', code: p.get('code'), state: p.get('state'), error: p.get('error_description') || p.get('error') }, location.origin);
    window.close();
  }
})();
// --- Device share sheet (phones can save to Drive / OneDrive apps) ---
$('#btnShare').onclick = async () => {
  const z = exportZip(), file = new File([z.blob], z.name, { type:'application/zip' });
  if (navigator.canShare?.({ files:[file] })) { try { await navigator.share({ files:[file], title: z.name }); } catch (e) { if (e.name !== 'AbortError') info(e.message); } }
  else { download(z.blob, z.name); info('Sharing files is not supported here; the ZIP was downloaded instead.'); }
};

// ============================================================================
// Start-up
// ============================================================================
function refreshAll() {
  refreshPickers(); setStatus();
  const active = $('section.screen.active')?.id.replace('screen-', '');
  if (active && active !== 'add' && active !== 'settings') show(active);
}
(async function init() {
  loadSettings();
  if (settings.email && !settings.userId) settings.userId = await computeUserId(settings.email);
  await loadData();
  resetForm();
})();
// ============================================================================
// END OF SCRIPT — Version 1.0.1 — 2026-12-08T02:55:00Z
// ============================================================================
</script>
</body>
</html>
<!-- FILE END: 2026-12-08T02:55:00Z — shopping_price_checker.html v1.0.1 -->
```

<!-- FILE END: 2026-12-08T02:55:00Z -->
