<!-- FILE START: 2026-12-19T21:57:31Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Shopping Price Tracker — Build v1.0.6 (full code)
Prepared for WanderingCloudAI · 2026-12-19T21:57:31Z

## Brief v1.0.5 (updated) — items processed
| Item | Result | Where |
|---|---|---|
| 1.0 v1.0.5 kept as a fourth baseline | ✅ separate storage (`spt-v105`) and cache | `v1.0.5/` → /v1.0.5/ |
| 2.16 Type a name or part of one, pick products, compare price history | ✅ abbreviations work ("ppr twl") | 📈 History → Find products to compare |
| 3.33 OCR receipt scan | ✅ on-device (Tesseract.js) and AI vision (Claude, your key); review screen; totals check; fills the form; saved only on Save | 🧾 Receipt, ⚙️ Settings → Receipt scan |
| 11.1 (resolved in v1.0.5) | — | — |
| 2.x / 3.x / 4.x proposals | ✅ 18 proposals | Brief-Proposals_v1.0.6_2026-12-19T215731Z.md |
| File checksums | ✅ CHECKSUMS.sha256 regenerated | repository root |
| 4.6 Tests before upload | ✅ 187 checks pass | tests/e2e.test.js |
| 4.7 Changelog | ✅ | CHANGELOG.md |

## 3.33 — how a scan works
1. Receipt → 🔍 Scan receipt (camera) or 🖼 Scan a saved photo. The photo is reduced to 1600 px for reading and 1200 px for keeping.
2. **AI vision** (if chosen in Settings and a key is set): it asks once, then sends the photo with the extraction prompt and JSON schema to `https://api.anthropic.com/v1/messages` (model `claude-opus-5-5`, effort medium, server-side fallback on). On any failure it uses on-device instead.
3. **On-device**: Tesseract.js (`tesseract.js@5.1.1` from jsDelivr, loaded the first time) returns text lines with confidence; `parseReceiptText()` turns them into the same shape as the AI reply.
4. **Review**: edit anything. Highlighted = unsure. "Matched to" suggests known products and synonyms. The totals line turns red when the lines don't add up.
5. **Fill receipt form** → check → **Save receipt**. The raw text, method and printed total are stored with the receipt (`meta.receipts[id].ocr`).

## Full code — shopping_price_checker.html v1.0.6
```html
<!DOCTYPE html>
<!--
  ============================================================================
  FILE START: 2026-12-19T21:57:31Z
  Shopping Price Tracker — single-file HTML web app
  File name: shopping_price_checker.html (brief 3.7)
  Version: 1.0.6   ·   Data schema version: 3 (unchanged)
  Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
  ============================================================================
  VERSION HISTORY
  - 1.0.6 (2026-12-19T21:57:31Z) Brief v1.0.5 (updated):
          * 1.0  v1.0.5 kept as a fourth baseline at /v1.0.5/ (own storage)
          * 2.16 History: type a product name or part of one (abbreviations
                 such as "ppr twl" work too), pick products from the results
                 and draw their price histories on the same graph
          * 3.33 OCR receipt scan: camera or gallery photo → on-device OCR
                 (Tesseract.js, loaded on first use) or AI vision (Claude, the
                 user's own API key, asks before sending) → editable review
                 screen with unsure fields highlighted, matches to known
                 products and synonyms, totals check → fills the Receipt form;
                 nothing is saved until Save. Raw OCR text kept with the receipt.
                 Receipt screen gains address, city/town and country fields and
                 brand / bundle columns.
  - 1.0.5 (2026-12-19T21:26:43Z) Brief v1.0.5:
          * 1.0  v1.0.4 kept as a third baseline at /v1.0.4/ (own storage)
          * 2.15 similar products: synonym groups (Settings) and matching
                 names, so products with different SKU/barcode can be
                 compared and drawn together on the price history graph
          * 3.31 every photo slot (and the receipt) has a camera button and
                 a separate "choose from gallery/files" button
          * 3.32 Settings: undo levels (default 10, max 999) — multi-step
                 undo; daily snapshots kept (default 10, max 999)
          * 11.1 Android: "Open existing data file" no longer greys out
                 .csv/.xml files (MIME filter removed on Android); asks for
                 edit permission and explains what to do if it is refused
  - 1.0.4 (2026-12-16T17:21:27Z) Brief v1.0.4:
          * 1.0  v1.0.3 kept as a second baseline at /v1.0.3/ (own storage)
          * 2.13 View button before Edit: every field and all photos, large
          * 2.14 Cancel button while editing a record
          * 3.29 Settings: how to uninstall and go back to the web address
          * 3.30 Records: tick boxes, select all/none (filtered), save the
                 photos of ticked records to a folder, named with a short
                 description (underscores for spaces)
          * 4.12 app name and version under the copyright line in the footer
          * 10.1 alerts at exactly the threshold (tolerance 1e-9)
          * 10.2 import accepts only .csv, .xml and .zip
          * 10.3 a failed sign-in script tag is removed so a retry can work
  - 1.0.3 (2026-12-14T17:18:55Z) Brief v1.0.3:
          * 1.0  v1.0.2 kept as a baseline at /v1.0.2/ (own storage)
          * 1.3  new fields: nutrition / ingredients / additional photos, store
                 barcode photo, store city/town, shipping address, country,
                 receipt address, time (24 h), bundle price / qty / discount,
                 price in other currency; lat/lng from a Google Maps link
          * 2.11 add a store on its own (Stores screen)
          * 2.12 cheapest list items grouped by country → store → product
          * 3.15/3.25/3.26 currency codes (TTD vs USD), currency checklist in
                 Settings, price shown in another currency
          * 3.16 ounces and pounds (already converted since 1.0.2)
          * 3.17/3.18 Duplicate entry (form button and Records rows); New,
                 Clear and Duplicate as separate buttons
          * 3.19 hover/touch tooltips on every field and button
          * 3.20 per-image toggle: embedded Base64 ⇄ JPEG file, keeping the
                 original file name as metadata
          * 3.21 category list from the brief
          * 3.22/3.23 bundle deals: sale price = bundle price ÷ bundle qty
          * 3.24 discounted prices drawn in a different colour on the graph
          * 3.27 Settings button makes currency_converter.csv (rates per USD,
                 from the internet); live rates when online
          * 3.28 default country in Settings, detected from location
          * 6.1–6.3 copyright notice in files and at the bottom of the page
  - 1.0.2 (2026-12-08T11:25:00Z) List, alerts, shrinkflation, spending,
          basket, sale tracking, categories/tags, live scan, receipts, stores
          with map, offline install, snapshots/undo, cloud restore,
          currencies/shoppers, unit conversion, schema_version 2.
  - 1.0.1 (2026-12-08T02:55:00Z) Renamed to shopping_price_checker.html.
  - 1.0.0 (2026-12-08T02:30:00Z) First build.
  ============================================================================
  NOTES
  - No external libraries. ZIP, CSV/XML and charts are built in.
  - Cost per unit (record field) = (sale price if given, else price) / quantity.
    A bundle sets the sale price to bundle price ÷ bundle quantity.
  - Standard cost converts mass to per 100 g and volume to per 100 ml.
  - Currency rates are held as "units per 1 USD" (USD = 1).
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#1f6feb">
<meta name="copyright" content="Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<title>Shopping Price Tracker</title>
<style>
  /* ---------- Theme (light/dark follow the device; WCAG AA contrast) ---------- */
  :root { --bg:#f6f7f9; --card:#fff; --ink:#1d2330; --muted:#5b6474; --line:#d0d5dd;
          --accent:#1a5fd0; --good:#16702f; --bad:#b42318; --warn:#8a5a00; --sale:#d9480f; }
  @media (prefers-color-scheme: dark) {
    :root { --bg:#12151b; --card:#1b2029; --ink:#e6e9ef; --muted:#a3acbb; --line:#323a47;
            --accent:#6aa6ff; --good:#5ccf78; --bad:#ff7b72; --warn:#e3b341; --sale:#ff922b; } }
  * { box-sizing:border-box; }
  [hidden] { display:none !important; }
  body { margin:0; font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif; background:var(--bg); color:var(--ink); }
  header { position:sticky; top:0; z-index:5; background:var(--card); border-bottom:1px solid var(--line); }
  header h1 { margin:0; padding:10px 14px 2px; font-size:18px; }
  #status { padding:0 14px 4px; font-size:12px; color:var(--muted); }
  #reminder { display:none; margin:0 14px 6px; padding:6px 10px; border-radius:7px; border:1px solid var(--warn); color:var(--warn); font-size:13px; }
  nav { display:flex; overflow-x:auto; gap:2px; padding:0 6px; }
  nav button { border:0; background:none; color:var(--muted); min-height:44px; padding:8px 11px; font-size:14px; border-bottom:3px solid transparent; cursor:pointer; white-space:nowrap; }
  nav button[aria-current="page"] { color:var(--accent); border-bottom-color:var(--accent); font-weight:600; }
  #filters { display:none; gap:8px; padding:6px 14px 8px; flex-wrap:wrap; border-top:1px solid var(--line); }
  #filters.show { display:flex; }
  #filters label { display:flex; align-items:center; gap:6px; margin:0; }
  #filters select { width:auto; min-height:36px; padding:4px 6px; }
  main { max-width:1000px; margin:0 auto; padding:14px; }
  section.screen { display:none; } section.screen.active { display:block; }
  .card { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:14px; margin-bottom:14px; }
  .card h2 { margin:0 0 10px; font-size:16px; }
  .card h3 { margin:14px 0 8px; font-size:14px; color:var(--muted); border-top:1px solid var(--line); padding-top:10px; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:10px 14px; }
  label { display:block; font-size:12px; color:var(--muted); margin-bottom:3px; }
  input, select, textarea { width:100%; min-height:44px; padding:8px; border:1px solid var(--line); border-radius:7px; background:var(--bg); color:var(--ink); font:inherit; }
  input[type=checkbox] { width:22px; min-height:22px; height:22px; }
  input[readonly] { opacity:.8; }
  :focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
  .row { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
  .btn { display:inline-flex; align-items:center; justify-content:center; min-height:44px; border:1px solid var(--line); background:var(--card); color:var(--ink); padding:8px 12px; border-radius:7px; cursor:pointer; font:inherit; }
  .btn.small { min-height:36px; padding:4px 10px; font-size:13px; }
  .btn.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
  .btn.danger { color:var(--bad); border-color:var(--bad); }
  .btn:disabled { opacity:.5; cursor:default; }
  .photo { width:110px; height:110px; object-fit:cover; border:1px solid var(--line); border-radius:8px; background:var(--bg); display:block; }
  .imgslots { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:12px; }
  .imgslot .row { margin-top:6px; gap:4px; }
  .imgslot .mode { font-size:11px; color:var(--muted); word-break:break-all; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th, td { text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); vertical-align:middle; }
  th { color:var(--muted); font-weight:600; }
  td.num, th.num { text-align:right; font-variant-numeric:tabular-nums; }
  td input, td select { min-height:40px; padding:5px; font-size:13px; }
  .up { color:var(--bad); } .down { color:var(--good); } .flat { color:var(--muted); }
  .muted { color:var(--muted); font-size:12px; }
  .pill { display:inline-block; font-size:11px; padding:1px 7px; border-radius:10px; border:1px solid var(--warn); color:var(--warn); white-space:nowrap; }
  .pill.good { border-color:var(--good); color:var(--good); } .pill.bad { border-color:var(--bad); color:var(--bad); }
  .pill.sale { border-color:var(--sale); color:var(--sale); }
  .done td { text-decoration:line-through; opacity:.6; }
  .tablewrap { overflow-x:auto; }
  .chart svg { width:100%; height:auto; display:block; }
  .legend { display:flex; gap:12px; flex-wrap:wrap; font-size:12px; margin-top:6px; }
  .legend i { display:inline-block; width:12px; height:8px; vertical-align:middle; margin-right:4px; border-radius:2px; }
  .curlist { max-height:320px; overflow:auto; border:1px solid var(--line); border-radius:7px; padding:4px 8px; }
  .curlist label { display:flex; gap:8px; align-items:center; font-size:13px; color:var(--ink); margin:0; padding:4px 0; border-bottom:1px solid var(--line); }
  .lowconf { background:rgba(227,179,65,.25) !important; outline:2px solid var(--warn); }   /* 3.33: OCR unsure */
  #ocrItems input { min-width:64px; } #ocrItems select { min-width:150px; }
  dialog { border:1px solid var(--line); border-radius:12px; background:var(--card); color:var(--ink); max-width:540px; width:94%; }
  dialog::backdrop { background:rgba(0,0,0,.5); }
  #toast { position:fixed; left:50%; bottom:18px; transform:translateX(-50%); background:var(--ink); color:var(--bg); padding:8px 12px; border-radius:8px; font-size:13px; opacity:0; transition:opacity .25s; pointer-events:none; z-index:20; display:flex; gap:10px; align-items:center; max-width:92vw; }
  #toast.show { opacity:.96; } #toast.action { pointer-events:auto; }
  #toast button { background:none; border:1px solid var(--bg); color:var(--bg); border-radius:6px; padding:6px 10px; min-height:36px; cursor:pointer; font:inherit; }
  iframe.map { width:100%; height:320px; border:1px solid var(--line); border-radius:8px; }
  .sr-only { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }
  footer.copyright { text-align:center; font-size:12px; color:var(--muted); padding:16px 14px 70px; }
</style>
</head>
<body>
<header>
  <h1>🛒 Shopping Price Tracker</h1>
  <div id="status" aria-live="polite">Loading…</div>
  <div id="reminder" role="status"></div>
  <!-- Main menu: one button per screen (brief 1.5 / 3.6) -->
  <nav id="menu" aria-label="Main menu">
    <button data-screen="add" aria-current="page">➕ Add</button>
    <button data-screen="receipt">🧾 Receipt</button>
    <button data-screen="records">📋 Records</button>
    <button data-screen="history">📈 History</button>
    <button data-screen="compare">🏪 Compare</button>
    <button data-screen="list">📝 List</button>
    <button data-screen="spending">💵 Spending</button>
    <button data-screen="basket">🧺 Basket</button>
    <button data-screen="stores">📍 Stores</button>
    <button data-screen="data">💾 Data</button>
    <button data-screen="settings">⚙️ Settings</button>
  </nav>
  <div id="filters" aria-label="Filters">
    <label>Category <select id="gCategory"></select></label>
    <label>Shopper <select id="gUser"></select></label>
    <label>Currency <select id="gCurrency"></select></label>
  </div>
</header>

<main>
<!-- ================= Add / Edit one price (brief 1.2, 1.3, 1.4, 3.17, 3.18, 3.22) ================= -->
<section id="screen-add" class="screen active">
  <form id="entryForm" class="card" autocomplete="off">
    <h2 id="formTitle">Add product price</h2>
    <input type="hidden" name="id"><input type="hidden" name="receipt_id"><input type="hidden" name="image_names">

    <h3>Product</h3>
    <div class="grid">
      <div><label>Product *</label><input name="product" list="dlProducts" required placeholder="Paper Towel"></div>
      <div><label>Brand</label><input name="brand" list="dlBrands"></div>
      <div><label>Category</label><input name="category" list="dlCategories"></div>
      <div><label>Tags (comma separated)</label><input name="tags"></div>
      <div><label>Quantity (pack size) *</label><input name="quantity" type="number" step="any" min="0" required></div>
      <div><label>Unit *</label><input name="unit" list="dlUnits" required placeholder="sheets"></div>
      <div><label>Barcode value</label><input name="barcode_value" inputmode="numeric"></div>
    </div>

    <h3>Price</h3>
    <div class="grid">
      <div><label>Price *</label><input name="price" type="number" step="0.01" min="0" required></div>
      <div><label>Currency</label><select name="currency"></select></div>
      <div><label>Sale price (each)</label><input name="sale_price" type="number" step="0.0001" min="0"></div>
      <div><label>Bundle price (whole bundle)</label><input name="bundle_price" type="number" step="0.01" min="0"></div>
      <div><label>Bundle quantity (items)</label><input name="bundle_qty" type="number" step="1" min="0"></div>
      <div><label>Bundle discount ($ off or % off)</label><input name="bundle_discount" placeholder="5 or 10%"></div>
      <div><label>Packs bought (for spending)</label><input name="qty_bought" type="number" step="any" min="0"></div>
      <div><label>Cost per unit (auto)</label><input name="cost_per_unit" readonly></div>
      <div><label>Standard cost (auto)</label><input id="stdCostOut" readonly></div>
      <div><label>Show price paid in</label><select name="other_currency"></select></div>
      <div><label>Price in other currency (auto)</label><input name="price_in_other_currency" readonly></div>
    </div>
    <p class="muted" id="bundleInfo" aria-live="polite"></p>

    <h3>Store and time</h3>
    <div class="grid">
      <div><label>Store name *</label><input name="store_name" list="dlStores" required placeholder="Xtra Foods Chaguanas"></div>
      <div><label>City / town</label><input name="store_address_city_town" placeholder="Chaguanas"></div>
      <div><label>Country</label><select name="store_country"></select></div>
      <div><label>Shipping address</label><input name="store_address_shipping"></div>
      <div><label>Address on receipt</label><input name="store_address_receipt"></div>
      <div><label>Google Maps link (fills lat/long)</label><input id="fMapsUrl" type="url" placeholder="https://www.google.com/maps/…"></div>
      <div><label>Store latitude</label><input name="store_lat" type="number" step="any"></div>
      <div><label>Store longitude</label><input name="store_lng" type="number" step="any"></div>
      <div><label>Date *</label><input name="date" type="date" required></div>
      <div><label>Time (24 h, from receipt)</label><input name="time" type="time"></div>
    </div>

    <h3>Photos</h3>
    <div id="imgSlots" class="imgslots"></div>

    <h3>Other</h3>
    <div class="grid">
      <div><label>User email</label><input name="user_email" type="email"></div>
      <div><label>User ID (auto)</label><input name="user_id" readonly></div>
    </div>
    <div style="margin-top:10px"><label>Notes</label><textarea name="notes" rows="2"></textarea></div>
    <div id="formAlerts" class="row" style="margin-top:10px" aria-live="polite"></div>

    <div class="row" style="margin-top:14px">
      <button class="btn primary" type="submit" id="btnSave">💾 Save</button>
      <button class="btn" type="button" id="btnGeo">📍 Geotag store</button>
      <button class="btn" type="button" id="btnLiveScan">🎥 Scan barcode</button>
      <button class="btn" type="button" id="btnNew">🆕 New</button>
      <button class="btn" type="button" id="btnClear">🧹 Clear</button>
      <button class="btn" type="button" id="btnDup">⧉ Duplicate</button>
      <button class="btn" type="button" id="btnCancel" hidden>✖ Cancel editing</button>
      <button class="btn danger" type="button" id="btnDelete" hidden>🗑 Delete</button>
    </div>
    <p class="muted">Fields marked * are required. Blanks (e.g. brand) can be filled in later from Records.</p>
  </form>
  <div class="card" id="quickHistory" hidden></div>
</section>

<!-- ================= Receipt: many items at once (brief 3.10) ================= -->
<section id="screen-receipt" class="screen">
  <div class="card">
    <h2>Scan receipt (OCR)</h2>
    <p class="muted" id="ocrInfo"></p>
    <div class="row">
      <label class="btn primary" style="margin:0" data-tip="ocrCam">🔍 Scan receipt<input id="ocrCam" type="file" accept="image/*" capture="environment" hidden></label>
      <label class="btn" style="margin:0" data-tip="ocrPick">🖼 Scan a saved photo…<input id="ocrPick" type="file" accept="image/*" hidden></label>
    </div>
    <p class="muted" id="ocrStatus" aria-live="polite"></p>
  </div>
  <div class="card">
    <h2>New receipt</h2>
    <div class="grid">
      <div><label>Store name *</label><input id="rcStore" list="dlStores"></div>
      <div><label>Date *</label><input id="rcDate" type="date"></div>
      <div><label>Time (24 h)</label><input id="rcTime" type="time"></div>
      <div><label>Currency</label><select id="rcCurrency"></select></div>
      <div><label>Address on the receipt</label><input id="rcAddress"></div>
      <div><label>City / town</label><input id="rcCity"></div>
      <div><label>Country</label><select id="rcCountry"></select></div>
      <div><label>Store latitude</label><input id="rcLat" type="number" step="any"></div>
      <div><label>Store longitude</label><input id="rcLng" type="number" step="any"></div>
    </div>
    <div class="row" style="margin-top:10px; align-items:flex-start">
      <div><div class="muted" style="margin-bottom:3px">Receipt photo</div><img id="imgReceipt" class="photo" alt="Receipt photo"></div>
      <div class="row">
        <label class="btn" style="margin:0" data-tip="upload">📷 Receipt photo<input id="fileReceipt" type="file" accept="image/*" capture="environment" hidden></label>
        <label class="btn" style="margin:0" data-tip="browse">🖼 Choose photo…<input id="fileReceiptBrowse" type="file" accept="image/*" hidden></label>
        <button class="btn" id="rcGeo" type="button">📍 Geotag store</button>
      </div>
    </div>
  </div>
  <div class="card">
    <h2>Items</h2>
    <div class="tablewrap"><table id="rcTable"></table></div>
    <p><b>Total: <span id="rcTotal">0.00</span></b> <span class="muted">(price paid × packs)</span></p>
    <div class="row">
      <button class="btn" id="rcAddRow" type="button">➕ Add item</button>
      <button class="btn primary" id="rcSave" type="button">💾 Save receipt</button>
      <button class="btn" id="rcClear" type="button">Clear</button>
    </div>
  </div>
  <div class="card"><h2>Past receipts</h2><div class="tablewrap"><table id="rcPast"></table></div></div>
</section>

<!-- ================= Records (brief 1.4, 3.17) ================= -->
<section id="screen-records" class="screen">
  <div class="card">
    <h2>Records</h2>
    <div class="row">
      <input id="recSearch" aria-label="Search records" placeholder="Search product, brand, store, barcode, tag…" style="flex:1; min-width:180px">
      <select id="recFilter" aria-label="Record filter" style="width:auto">
        <option value="all">All records</option>
        <option value="incomplete">Missing fields only</option>
        <option value="alerts">With alerts only</option>
      </select>
    </div>
    <div class="row" style="margin-top:8px">
      <button class="btn" id="recSelAll" type="button">☑ Select all shown</button>
      <button class="btn" id="recSaveImgs" type="button" disabled>🖼 Save photos of ticked (0)</button>
      <span class="muted" id="recSelInfo" aria-live="polite"></span>
    </div>
    <p class="muted" id="recCount"></p>
    <div class="tablewrap"><table id="recTable"></table></div>
  </div>
  <div class="card">
    <h2>Bulk fill-in</h2>
    <p class="muted">Fill an empty field for every record of one product (only blanks are changed; Undo is offered).</p>
    <div class="grid">
      <div><label>Product</label><select id="bulkProduct"></select></div>
      <div><label>Field</label><select id="bulkField">
        <option>brand</option><option>category</option><option>tags</option><option>barcode_value</option><option>unit</option><option>currency</option><option>user_email</option>
      </select></div>
      <div><label>Value</label><input id="bulkValue"></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="btn" id="btnBulk">Fill blanks</button></div>
  </div>
</section>

<!-- ================= Price history (2.1, 2.2, 2.4, 2.6, 2.10, 3.24) ================= -->
<section id="screen-history" class="screen">
  <div class="card">
    <h2>Price history</h2>
    <div class="grid">
      <div><label>Product</label><select id="hProduct"></select></div>
      <div><label>Store</label><select id="hStore"></select></div>
      <div><label>Measure</label><select id="hMeasure">
        <option value="std">Standard cost (per 100 g / 100 ml / unit)</option>
        <option value="effective_price">Price paid (sale if any)</option>
        <option value="price">Shelf price</option></select></div>
      <div><label>From date</label><input id="hFrom" type="date"></div>
      <div><label>To date</label><input id="hTo" type="date"></div>
      <div><label>Last N data points (blank = all)</label><input id="hLastN" type="number" min="1"></div>
    </div>
    <label style="display:flex; gap:8px; align-items:center; margin-top:10px; font-size:14px; color:var(--ink)"><input type="checkbox" id="hSimilar"> Include similar products (synonyms and matching names, any barcode / SKU)</label>
    <p class="muted" id="hSimNote"></p>
    <div style="margin-top:6px"><label for="hSearch">Find products to compare: type a name or part of a name (brief 2.16)</label>
      <input id="hSearch" type="search" autocomplete="off" placeholder="e.g. towel, rice, ppr twl">
      <div id="hFound" class="row" style="margin-top:6px"></div>
      <p class="muted" id="hPickedNote"></p></div>
    <div class="row" style="margin-top:10px">
      <div style="flex:1; min-width:200px"><label id="hTargetLabel">Target standard cost</label><input id="hTarget" type="number" step="any" min="0"></div>
      <button class="btn" id="hTargetSave" style="align-self:flex-end">Set target</button>
    </div>
  </div>
  <div class="card chart"><div id="hChart"></div><div id="hLegend" class="legend"></div></div>
  <div class="card">
    <h2>Period-on-period comparison</h2>
    <p class="muted">Average of the chosen measure in the latest period compared with the period before it, ending on the "To" date (or today).</p>
    <div class="tablewrap"><table id="hPeriods"></table></div>
  </div>
  <div class="card"><h2>Sale tracking</h2><div class="tablewrap"><table id="hSales"></table></div></div>
  <div class="card"><h2>All prices in range</h2><div class="tablewrap"><table id="hTable"></table></div></div>
</section>

<!-- ================= Compare stores (2.3, 3.25) ================= -->
<section id="screen-compare" class="screen">
  <div class="card">
    <h2>Compare stores</h2>
    <div class="grid">
      <div><label>Product</label><select id="cProduct"></select></div>
      <div><label>Measure</label><select id="cMeasure">
        <option value="std">Standard cost (per 100 g / 100 ml / unit)</option>
        <option value="effective_price">Price paid (sale if any)</option></select></div>
      <div><label>From date</label><input id="cFrom" type="date"></div>
      <div><label>To date</label><input id="cTo" type="date"></div>
      <div><label>Last N points per store</label><input id="cLastN" type="number" min="1"></div>
    </div>
    <label style="display:flex; gap:8px; align-items:center; margin-top:10px; font-size:14px; color:var(--ink)"><input type="checkbox" id="cConvert"> <span id="cConvertLabel">Show all prices in my home currency</span></label>
    <label style="display:flex; gap:8px; align-items:center; margin-top:10px; font-size:14px; color:var(--ink)"><input type="checkbox" id="cSimilar"> Include similar products (synonyms and matching names, any barcode / SKU)</label>
    <p class="muted" id="cSimNote"></p>
    <p class="muted" id="cNote"></p>
    <div style="margin-top:10px"><label>Stores (tap to include/exclude)</label><div id="cStores" class="row"></div></div>
  </div>
  <div class="card chart"><div id="cChart"></div><div id="cLegend" class="legend"></div></div>
  <div class="card"><h2>Store summary</h2><div class="tablewrap"><table id="cTable"></table></div></div>
</section>

<!-- ================= Shopping list (2.5, 2.12) ================= -->
<section id="screen-list" class="screen">
  <div class="card">
    <h2>Shopping list</h2>
    <div class="row">
      <div style="flex:2; min-width:180px"><label>Product</label><input id="lProduct" list="dlProducts" placeholder="Existing or new product"></div>
      <div style="flex:1; min-width:90px"><label>Packs</label><input id="lQty" type="number" min="0" step="any" value="1"></div>
      <button class="btn primary" id="lAdd" style="align-self:flex-end">Add</button>
    </div>
  </div>
  <div class="card">
    <div class="tablewrap"><table id="lTable"></table></div>
    <div class="row" style="margin-top:10px">
      <button class="btn" id="lClearDone">Remove ticked</button>
      <button class="btn danger" id="lClearAll">Clear list</button>
    </div>
  </div>
  <div class="card"><h2>Totals by store</h2><p class="muted">Each store's latest pack price × packs, for the items that store has a price for.</p><div class="tablewrap"><table id="lStores"></table></div></div>
  <div class="card"><h2>Cheapest by country</h2><p class="muted">For each item on the list: the cheapest store in each country (latest price per store), with the price in your home currency when rates are loaded.</p><div class="tablewrap"><table id="lCountry"></table></div></div>
</section>

<!-- ================= Spending (2.8) ================= -->
<section id="screen-spending" class="screen">
  <div class="card">
    <h2>Spending</h2>
    <p class="muted">Uses records with "Packs bought" filled in. Spend = price paid × packs bought.</p>
    <div class="grid">
      <div><label>From date</label><input id="sFrom" type="date"></div>
      <div><label>To date</label><input id="sTo" type="date"></div>
      <div><label>Group by</label><select id="sGroup"><option value="week">Week</option><option value="month" selected>Month</option><option value="year">Year</option></select></div>
      <div><label>Split by</label><select id="sSplit"><option value="store_name">Store</option><option value="category">Category</option><option value="store_country">Country</option></select></div>
    </div>
    <p class="muted" id="sNote"></p>
  </div>
  <div class="card chart"><div id="sChart"></div><div id="sLegend" class="legend"></div></div>
  <div class="card"><div class="tablewrap"><table id="sTable"></table></div></div>
</section>

<!-- ================= Basket index (2.9) ================= -->
<section id="screen-basket" class="screen">
  <div class="card">
    <h2>My basket price index</h2>
    <p class="muted">Monthly cost of one typical pack of each basket product, using that month's average standard cost (last known value carried forward).</p>
    <div class="row">
      <div style="flex:2; min-width:180px"><label>Add product to basket</label><select id="bProduct"></select></div>
      <button class="btn primary" id="bAdd" style="align-self:flex-end">Add</button>
    </div>
    <div id="bItems" class="row" style="margin-top:10px"></div>
  </div>
  <div class="card chart"><div id="bChart"></div><div id="bLegend" class="legend"></div></div>
  <div class="card"><div class="tablewrap"><table id="bTable"></table></div></div>
</section>

<!-- ================= Stores (2.11, 3.11) ================= -->
<section id="screen-stores" class="screen">
  <div class="card" id="storeForm">
    <h2 id="stFormTitle">Add a store</h2>
    <div class="grid">
      <div><label>Store name *</label><input id="stName" list="dlStores"></div>
      <div><label>City / town</label><input id="stCity"></div>
      <div><label>Country</label><select id="stCountry"></select></div>
      <div><label>Shipping address</label><input id="stShip"></div>
      <div><label>Address on receipt</label><input id="stReceipt"></div>
      <div><label>Google Maps link (fills lat/long)</label><input id="stMaps" type="url" placeholder="https://www.google.com/maps/…"></div>
      <div><label>Latitude</label><input id="stLat" type="number" step="any"></div>
      <div><label>Longitude</label><input id="stLng" type="number" step="any"></div>
    </div>
    <div class="row" style="margin-top:10px">
      <button class="btn primary" id="stSave" type="button">💾 Save store</button>
      <button class="btn" id="stGeo" type="button">📍 Use my location</button>
      <button class="btn" id="stNew" type="button">New store</button>
    </div>
  </div>
  <div class="card">
    <h2>Stores</h2>
    <div class="tablewrap"><table id="stTable"></table></div>
  </div>
  <div class="card"><h2 id="stMapTitle">Map</h2><div id="stMap"><p class="muted">Pick "Map" on a store with a location.</p></div></div>
</section>

<!-- ================= Data (3.1–3.6, 3.13, 3.14) ================= -->
<section id="screen-data" class="screen">
  <div class="card">
    <h2>Data file on this device</h2>
    <p class="muted" id="fileInfo"></p>
    <div class="row">
      <button class="btn primary" id="btnLinkNew">Create data file…</button>
      <button class="btn" id="btnLinkOpen">Open existing data file…</button>
      <button class="btn" id="btnUnlink">Unlink file</button>
      <label class="btn" style="margin:0">Load CSV/XML…<input id="fileOpenFallback" type="file" accept=".csv,.xml,text/csv,text/xml" hidden></label>
      <button class="btn" id="btnDlCsv">Download CSV</button>
      <button class="btn" id="btnDlXml">Download XML</button>
    </div>
  </div>
  <div class="card">
    <h2>Export / import (ZIP)</h2>
    <p class="muted">Export makes <code>ShoppingPriceTracker_Export_YYYY-MM-DDTHH-MM-SSZ.zip</code> (UTC, Windows-safe) holding data.csv, data.xml, meta.json, manifest.json (schema_version) and images/ (photos kept as JPEG files). Import accepts that ZIP, or a CSV/XML file.</p>
    <div class="row">
      <button class="btn primary" id="btnExport">⬇ Export ZIP</button>
      <label class="btn" style="margin:0">⬆ Import ZIP/CSV/XML…<input id="fileImport" type="file" accept=".zip,.csv,.xml" hidden></label>
    </div>
  </div>
  <div class="card">
    <h2>Cloud backup and restore</h2>
    <p class="muted">Uses the ZIP export. Google Drive and OneDrive need an OAuth client ID set in Settings (see README) and an https address. "Share…" uses the device share sheet.</p>
    <div class="row">
      <button class="btn" id="btnGDrive">⬆ Back up to Google Drive</button>
      <button class="btn" id="btnOneDrive">⬆ Back up to OneDrive</button>
      <button class="btn" id="btnShare">Share…</button>
    </div>
    <div class="row" style="margin-top:8px">
      <button class="btn" id="btnGRestore">⬇ Restore from Google Drive</button>
      <button class="btn" id="btnMsRestore">⬇ Restore from OneDrive</button>
    </div>
    <p class="muted" id="backupInfo"></p>
  </div>
  <div class="card">
    <h2>Snapshots and undo</h2>
    <p class="muted">A snapshot of your data is kept automatically once per day the app is used (last <span id="snapN">10</span>). Undo keeps up to <span id="undoN">10</span> steps this session. Change both in Settings.</p>
    <div class="row" style="margin-bottom:8px"><button class="btn" id="btnUndo" disabled>↶ Undo last change</button></div>
    <div class="tablewrap"><table id="snapTable"></table></div>
  </div>
</section>

<!-- ================= Settings (1.3, 3.3, 3.25, 3.27, 3.28) ================= -->
<section id="screen-settings" class="screen">
  <div class="card">
    <h2>User and region</h2>
    <div class="grid">
      <div><label>Email</label><input id="sEmail" type="email" placeholder="you@example.com"></div>
      <div><label>Device UUID</label><input id="sDevice" readonly></div>
      <div><label>User ID = SHA-256(device UUID + email), UUID-formatted</label><input id="sUserId" readonly></div>
      <div><label>Default country</label><select id="sCountry"></select></div>
      <div><label>Home currency</label><select id="sCurrency"></select></div>
      <div><label>Price alert threshold (%)</label><input id="sAlertPct" type="number" min="1" max="90"></div>
      <div><label>Undo levels (1–999, default 10)</label><input id="sUndoLevels" type="number" min="1" max="999" step="1"></div>
      <div><label>Daily snapshots kept (1–999, default 10)</label><input id="sSnapLevels" type="number" min="1" max="999" step="1"></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="btn" id="sDetect" type="button">📍 Detect country from my location</button><span class="muted" id="sDetectInfo"></span></div>
  </div>
  <div class="card">
    <h2>Receipt scan (OCR)</h2>
    <p class="muted"><b>On-device</b> reads the photo on this phone or computer with Tesseract.js (about 10 MB, downloaded the first time it is used). It is free and private, but less accurate. <b>AI vision</b> sends the photo to Anthropic's Claude and uses your own API key. It is more accurate and understands shop abbreviations, but it needs the internet and costs a little per receipt on your API account. The app asks before the first photo is sent. Either way, you check every field before anything is saved.</p>
    <div class="grid">
      <div><label>OCR method</label><select id="sOcrMode"><option value="device">On-device (offline after first use, free)</option><option value="ai">AI vision (Claude, needs your API key)</option></select></div>
      <div><label>Anthropic API key (kept only in this browser, never exported)</label><input id="sOcrKey" type="password" autocomplete="off" placeholder="sk-ant-…"></div>
      <div><label>AI model</label><input id="sOcrModel" placeholder="claude-opus-5-5"></div>
    </div>
    <label style="display:flex; gap:8px; align-items:center; margin-top:10px; font-size:14px; color:var(--ink)"><input type="checkbox" id="sOcrConsent"> I agree that receipt photos are sent to Anthropic to be read (AI vision only)</label>
    <div class="row" style="margin-top:8px"><button class="btn" id="sOcrSave" type="button">Save OCR settings</button><button class="btn" id="sOcrForget" type="button">Remove API key</button><span class="muted" id="sOcrInfo"></span></div>
  </div>
  <div class="card">
    <h2>Similar products (synonyms)</h2>
    <p class="muted">One group per line, names separated by commas, e.g. <code>toilet paper, bathroom tissue, TP</code>. When "Include similar products" is ticked on Price history or Compare stores, records whose names are in the same group, or where one name contains the other (e.g. "Paper Towel" and "Paper Towels 6 pack"), are shown together even when the barcode / SKU differs. Only the same kind of unit is combined (weight, volume or count), so prices are still compared per 100 g / 100 ml / unit. Synonyms are saved with your data and in ZIP exports.</p>
    <textarea id="sSynonyms" rows="4" style="width:100%" placeholder="toilet paper, bathroom tissue, TP&#10;soda, soft drink, pop"></textarea>
    <div class="row" style="margin-top:8px"><button class="btn" id="sSynSave" type="button">Save synonyms</button><span class="muted" id="sSynInfo"></span></div>
  </div>
  <div class="card">
    <h2>Currencies</h2>
    <p class="muted">Ticked currencies appear in the Currency and "Show price paid in" lists on the Add screen. The same $ sign is used by several currencies (TTD, USD, …), so prices are shown with their 3-letter code.</p>
    <div class="row" style="margin-bottom:8px">
      <input id="sCurFilter" placeholder="Filter currencies or countries…" aria-label="Filter currencies" style="flex:1; min-width:160px">
      <button class="btn small" id="sCurTicked" type="button">Show ticked only</button>
      <button class="btn small" id="sCurNone" type="button">Untick all</button>
    </div>
    <div id="sCurList" class="curlist"></div>
    <h3>Exchange rates</h3>
    <label style="display:flex; gap:8px; align-items:center; font-size:14px; color:var(--ink)"><input type="checkbox" id="sLiveRates"> Fetch live rates when online (at most every 12 hours)</label>
    <p class="muted" id="sRatesInfo"></p>
    <div class="row">
      <button class="btn primary" id="sGenRates" type="button">⬇ Generate currency_converter.csv</button>
      <label class="btn" style="margin:0">⬆ Load currency_converter.csv<input id="sLoadRates" type="file" accept=".csv,text/csv" hidden></label>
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
  <div class="row"><button class="btn primary" id="btnSaveSettings">Save settings</button><button class="btn" id="btnInstall" hidden>📲 Install app</button></div>
  <div class="card" style="margin-top:14px" id="installCard">
    <h2>Installed app</h2>
    <p class="muted" id="installState"></p>
    <p class="muted">Web address: <a id="appUrl" target="_blank" rel="noopener"></a> — your data stays in this browser either way.</p>
    <details><summary style="cursor:pointer; min-height:32px">How to uninstall and go back to the web address</summary>
      <ul class="muted" style="padding-left:18px">
        <li><b>Android (Chrome):</b> long-press the app icon → App info → Uninstall, or Chrome menu ⋮ → the app's name → Uninstall.</li>
        <li><b>iPhone / iPad (Safari):</b> long-press the icon → Remove App → Delete from Home Screen.</li>
        <li><b>Windows / Mac / ChromeOS (Chrome or Edge):</b> in the app window open the ⋮ / … menu → "Uninstall Shopping Price Tracker"; or open chrome://apps (edge://apps), right-click the app → Remove.</li>
        <li>Then open the web address above in the browser. Data saved in the browser is kept unless you also choose to clear site data; export a ZIP first to be safe.</li>
      </ul></details>
    <div class="row" style="margin-top:8px"><a class="btn" id="btnOpenWeb" target="_blank" rel="noopener">🌐 Open in the browser</a></div>
  </div>
  <div class="card" style="margin-top:14px">
    <h2>About</h2>
    <p class="muted">shopping_price_checker.html · version <span id="appVersion"></span> · data schema <span id="schemaVersion"></span> · baselines (separate data): <a href="v1.0.5/shopping_price_checker.html">v1.0.5</a> · <a href="v1.0.4/shopping_price_checker.html">v1.0.4</a> · <a href="v1.0.3/shopping_price_checker.html">v1.0.3</a> · <a href="v1.0.2/shopping_price_checker.html">v1.0.2</a></p>
    <ul class="muted" style="margin:0; padding-left:18px">
      <li>Cost per unit uses the sale price when one is entered (brief 5.1). A bundle sets the sale price to bundle price ÷ bundle quantity (3.23).</li>
      <li>Prices are grouped by product name plus unit type, so per-sheet and per-roll prices are not mixed (5.2). Grams/kilograms/ounces/pounds count as one type, shown per 100 g; millilitres/litres/fluid ounces as one type, shown per 100 ml.</li>
      <li>Month = 30 days, Year = 365 days, 5 years = 1,826 days, counted back from the chosen end date or today (5.3).</li>
      <li>Price alerts compare a new price with the average of the previous 90 days for the same product.</li>
      <li>Exchange rates are units of each currency per 1 US dollar.</li>
    </ul>
  </div>
</section>
</main>
<footer class="copyright"><div>Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)</div>
  <div id="footerVersion">Shopping Price Tracker · version 1.0.6</div></footer>

<!-- Pickers shared by inputs -->
<datalist id="dlProducts"></datalist><datalist id="dlBrands"></datalist><datalist id="dlStores"></datalist>
<datalist id="dlUnits"></datalist><datalist id="dlCategories"></datalist>
<input type="file" id="fileImgPick" accept="image/*" hidden aria-hidden="true" tabindex="-1">

<dialog id="importDialog" aria-labelledby="impTitle">
  <h3 id="impTitle" style="margin-top:0">Import data</h3>
  <p id="importSummary"></p>
  <label style="display:flex; gap:8px; align-items:center; font-size:14px; color:var(--ink)">
    <input type="checkbox" id="importPreferNew"> When both have a value, use the imported one</label>
  <p class="muted">Merge keeps your records, adds new ones, and fills your empty fields from the import. Overwrite replaces all current data (Undo is offered).</p>
  <div class="row" style="justify-content:flex-end">
    <button class="btn" id="impCancel">Cancel</button>
    <button class="btn danger" id="impOverwrite">Overwrite</button>
    <button class="btn primary" id="impMerge">Merge</button>
  </div>
</dialog>

<dialog id="ocrDialog" aria-labelledby="ocrTitle" style="max-width:1100px">
  <h3 id="ocrTitle" style="margin-top:0">Check the scanned receipt</h3>
  <p class="muted" id="ocrSource"></p>
  <p class="muted">Correct anything that is wrong. <span class="lowconf" style="padding:0 4px">Highlighted</span> fields were hard to read. Nothing is saved until you press "Save receipt" on the Receipt screen.</p>
  <div class="grid">
    <div><label>Store name</label><input id="ocStore" list="dlStores"></div>
    <div><label>Address on the receipt</label><input id="ocAddress"></div>
    <div><label>City / town</label><input id="ocCity"></div>
    <div><label>Country</label><select id="ocCountry"></select></div>
    <div><label>Date</label><input id="ocDate" type="date"></div>
    <div><label>Time (24 h)</label><input id="ocTime" type="time"></div>
    <div><label>Currency</label><select id="ocCurrency"></select></div>
  </div>
  <div class="tablewrap" style="margin-top:10px"><table id="ocrItems"></table></div>
  <div class="row" style="margin-top:6px"><button class="btn small" id="ocAddLine" type="button">➕ Add line</button></div>
  <p id="ocTotals" aria-live="polite"></p>
  <details><summary>Text read from the photo</summary><pre id="ocRaw" style="white-space:pre-wrap; font-size:12px; max-height:220px; overflow:auto"></pre></details>
  <ul id="ocNotes" class="muted"></ul>
  <div class="row" style="justify-content:flex-end"><button class="btn" id="ocCancel" type="button">Cancel</button><button class="btn primary" id="ocFill" type="button">Fill receipt form</button></div>
</dialog>
<dialog id="scanDialog" aria-labelledby="scanTitle">
  <h3 id="scanTitle" style="margin-top:0">Scan barcode</h3>
  <video id="scanVideo" playsinline muted style="width:100%; border-radius:8px; background:#000"></video>
  <p class="muted" id="scanMsg">Point the camera at the barcode.</p>
  <div class="row" style="justify-content:flex-end"><button class="btn" id="scanClose">Close</button></div>
</dialog>

<dialog id="viewDialog" aria-labelledby="viewTitle" style="max-width:760px">
  <div class="row" style="justify-content:space-between"><h3 id="viewTitle" style="margin:0">Record</h3><button class="btn" id="viewClose" type="button">✕ Close</button></div>
  <div id="viewBody" style="max-height:70vh; overflow:auto; margin-top:8px"></div>
  <div class="row" style="justify-content:flex-end; margin-top:10px"><button class="btn" id="viewDup" type="button">⧉ Duplicate</button><button class="btn primary" id="viewEdit" type="button">✏ Edit</button></div>
</dialog>

<dialog id="cloudDialog" aria-labelledby="cloudTitle">
  <h3 id="cloudTitle" style="margin-top:0">Pick a backup</h3>
  <div id="cloudList" style="max-height:50vh; overflow:auto"></div>
  <div class="row" style="justify-content:flex-end; margin-top:10px"><button class="btn" id="cloudClose">Cancel</button></div>
</dialog>

<div id="toast" role="status" aria-live="polite"><span></span></div>

<script>
// ============================================================================
// Shopping Price Tracker — application script
// Version 1.0.4 — 2026-12-16T17:21:27Z (see version history at top of file)
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
'use strict';
const APP_VERSION = '1.0.6';
const SCHEMA_VERSION = 3;   // brief 4.10 — bump when record fields change

// ---- Record schema: brief 1.3 fields plus additions ----
const IMAGE_FIELDS = [['product_photo','Product'],['product_photo_nutrition','Nutrition label'],['product_photo_ingredients','Ingredients'],
  ['product_photo_additional','Additional'],['barcode_photo','Barcode'],['barcode_photo_storebarcode','Store barcode / shelf label']];
const FIELDS = ['id','product','brand','category','tags',
  'product_photo','product_photo_nutrition','product_photo_ingredients','product_photo_additional',
  'barcode_value','barcode_photo','barcode_photo_storebarcode','image_names',
  'store_name','store_address_city_town','store_address_shipping','store_country','store_address_receipt','store_lat','store_lng',
  'price','sale_price','bundle_price','bundle_qty','bundle_discount','currency','price_in_other_currency','other_currency',
  'quantity','unit','cost_per_unit','qty_bought','date','time',
  'user_email','user_id','receipt_id','notes','created_at','updated_at'];
const NUMERIC = ['store_lat','store_lng','price','quantity','sale_price','bundle_price','bundle_qty','price_in_other_currency','cost_per_unit','qty_bought'];
const FILLABLE = ['brand','category','barcode_value','product_photo','store_country','store_lat','store_lng','user_email'];
// Brief 3.21
const DEFAULT_CATEGORIES = ['Baby','Bakery','Beverages','Dairy','Electrical','Frozen','Hardware','Household','Meat & Fish','Other','Pantry',
  'Personal Care','Pet','Plumbing','Produce','Stationery','Vehicle'];
let EXTRA = [];
const allFields = () => FIELDS.concat(EXTRA);

// ============================================================================
// Countries and currencies (brief 3.15, 3.25–3.28)
// ISO 3166-1 alpha-2 country → ISO 4217 currency. Names come from the browser
// (Intl.DisplayNames) with a few fallbacks for newer currencies.
// ============================================================================
const COUNTRY_CURRENCY = Object.fromEntries(('AF:AFN AX:EUR AL:ALL DZ:DZD AS:USD AD:EUR AO:AOA AI:XCD AG:XCD AR:ARS AM:AMD AW:AWG AU:AUD AT:EUR AZ:AZN ' +
  'BS:BSD BH:BHD BD:BDT BB:BBD BY:BYN BE:EUR BZ:BZD BJ:XOF BM:BMD BT:BTN BO:BOB BQ:USD BA:BAM BW:BWP BV:NOK BR:BRL IO:USD BN:BND BG:EUR ' +
  'BF:XOF BI:BIF CV:CVE KH:KHR CM:XAF CA:CAD KY:KYD CF:XAF TD:XAF CL:CLP CN:CNY CX:AUD CC:AUD CO:COP KM:KMF CG:XAF CD:CDF CK:NZD CR:CRC ' +
  'CI:XOF HR:EUR CU:CUP CW:XCG CY:EUR CZ:CZK DK:DKK DJ:DJF DM:XCD DO:DOP EC:USD EG:EGP SV:USD GQ:XAF ER:ERN EE:EUR SZ:SZL ET:ETB FK:FKP ' +
  'FO:DKK FJ:FJD FI:EUR FR:EUR GF:EUR PF:XPF TF:EUR GA:XAF GM:GMD GE:GEL DE:EUR GH:GHS GI:GIP GR:EUR GL:DKK GD:XCD GP:EUR GU:USD GT:GTQ ' +
  'GG:GBP GN:GNF GW:XOF GY:GYD HT:HTG HM:AUD VA:EUR HN:HNL HK:HKD HU:HUF IS:ISK IN:INR ID:IDR IR:IRR IQ:IQD IE:EUR IM:GBP IL:ILS IT:EUR ' +
  'JM:JMD JP:JPY JE:GBP JO:JOD KZ:KZT KE:KES KI:AUD KP:KPW KR:KRW XK:EUR KW:KWD KG:KGS LA:LAK LV:EUR LB:LBP LS:LSL LR:LRD LY:LYD LI:CHF ' +
  'LT:EUR LU:EUR MO:MOP MG:MGA MW:MWK MY:MYR MV:MVR ML:XOF MT:EUR MH:USD MQ:EUR MR:MRU MU:MUR YT:EUR MX:MXN FM:USD MD:MDL MC:EUR MN:MNT ' +
  'ME:EUR MS:XCD MA:MAD MZ:MZN MM:MMK NA:NAD NR:AUD NP:NPR NL:EUR NC:XPF NZ:NZD NI:NIO NE:XOF NG:NGN NU:NZD NF:AUD MK:MKD MP:USD NO:NOK ' +
  'OM:OMR PK:PKR PW:USD PS:ILS PA:PAB PG:PGK PY:PYG PE:PEN PH:PHP PN:NZD PL:PLN PT:EUR PR:USD QA:QAR RE:EUR RO:RON RU:RUB RW:RWF BL:EUR ' +
  'SH:SHP KN:XCD LC:XCD MF:EUR PM:EUR VC:XCD WS:WST SM:EUR ST:STN SA:SAR SN:XOF RS:RSD SC:SCR SL:SLE SG:SGD SX:XCG SK:EUR SI:EUR SB:SBD ' +
  'SO:SOS ZA:ZAR GS:GBP SS:SSP ES:EUR LK:LKR SD:SDG SR:SRD SJ:NOK SE:SEK CH:CHF SY:SYP TW:TWD TJ:TJS TZ:TZS TH:THB TL:USD TG:XOF TK:NZD ' +
  'TO:TOP TT:TTD TN:TND TR:TRY TM:TMT TC:USD TV:AUD UG:UGX UA:UAH AE:AED GB:GBP US:USD UM:USD UY:UYU UZ:UZS VU:VUV VE:VES VN:VND VG:USD ' +
  'VI:USD WF:XPF EH:MAD YE:YER ZM:ZMW ZW:ZWG').split(' ').map(p => p.split(':')));
const CURRENCY_NAME_FALLBACK = { XCG:'Caribbean Guilder', ZWG:'Zimbabwe Gold', SLE:'Sierra Leonean Leone', VES:'Venezuelan Bolívar', MRU:'Mauritanian Ouguiya', STN:'São Tomé & Príncipe Dobra', BYN:'Belarusian Ruble' };
const regionNames = (() => { try { return new Intl.DisplayNames(['en'], { type:'region' }); } catch { return null; } })();
const currencyNames = (() => { try { return new Intl.DisplayNames(['en'], { type:'currency' }); } catch { return null; } })();
const countryName = cc => { if (!cc) return ''; try { return regionNames?.of(cc) || cc; } catch { return cc; } };
function currencyName(code) { const f = CURRENCY_NAME_FALLBACK[code]; try { const n = currencyNames?.of(code); return n && n !== code ? n : (f || code); } catch { return f || code; } }
function currencySymbol(code) { try { return new Intl.NumberFormat('en', { style:'currency', currency: code, currencyDisplay:'narrowSymbol' }).formatToParts(1).find(p => p.type === 'currency').value; } catch { return code; } }
const COUNTRIES = Object.keys(COUNTRY_CURRENCY).map(cc => ({ cc, name: countryName(cc), cur: COUNTRY_CURRENCY[cc] })).sort((a,b) => a.name.localeCompare(b.name));
const ALL_CURRENCIES = [...new Set(Object.values(COUNTRY_CURRENCY))].sort();
const countriesUsing = code => COUNTRIES.filter(c => c.cur === code).map(c => c.name);
// Old v1.0.2 data used a symbol; map it to a code (the $ sign means the home currency)
function normCurrency(c) {
  c = String(c || '').trim(); if (!c) return '';
  const map = { '€':'EUR', '£':'GBP', '¥':'JPY', '₹':'INR' };
  if (c === '$') return settings.currency || 'TTD';
  if (map[c]) return map[c];
  return /^[A-Za-z]{3}$/.test(c) ? c.toUpperCase() : c;
}
function regionFromLocale() { try { const r = new Intl.Locale(navigator.language).maximize().region; return COUNTRY_CURRENCY[r] ? r : ''; } catch { return ''; } }

// ---- App state ----
let records = [];
let meta = emptyMeta();
let settings = {};
let rates = null;          // { source, date, fetched_at, rates: { CODE: units per USD } }
let fileHandle = null;
let pendingImport = null;
let undoStack = [];        // brief 3.32: multi-step undo (Settings → Undo levels)
let editing = { images: {}, names: {} };   // form photo values + original file names
const imgCache = new Map();                // JPEG-file photos: name → data URL (brief 3.20)
function emptyMeta() { return { list:[], targets:{}, basket:[], stores:{}, receipts:{}, categories:[], synonyms:[] }; }   // synonyms: brief 2.15 (groups of names)
function normaliseMeta(m) { const e = emptyMeta(); m = m && typeof m === 'object' ? m : {}; for (const k in e) if (m[k] == null || typeof m[k] !== typeof e[k] || Array.isArray(m[k]) !== Array.isArray(e[k])) m[k] = e[k]; return m; }

// ---- Small helpers ----
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v;
const todayISO = () => new Date().toISOString().slice(0,10);
const nowISO = () => new Date().toISOString();
const clone = o => JSON.parse(JSON.stringify(o));
const uuid = () => crypto.randomUUID ? crypto.randomUUID()
  : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random()*16|0; return (c==='x'?r:(r&3|8)).toString(16); });
function toast(msg, ms=2800, action) {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>`; t.classList.toggle('action', !!action);
  if (action) { const b = document.createElement('button'); b.textContent = action.label; b.onclick = () => { t.classList.remove('show'); action.fn(); }; t.append(b); ms = Math.max(ms, 7000); }
  t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show','action'), ms);
}
const homeCur = () => settings.currency || 'TTD';
const curOf = r => (r && r.currency) || homeCur();
function money(v, cur) { if (v == null || isNaN(v)) return ''; cur = cur || homeCur(); return (cur.length > 1 ? cur + ' ' : cur) + (+v).toFixed(2); }
function fmtUnit(v) { return v == null || isNaN(v) ? '' : (+v).toPrecision(5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); }
const effectivePrice = r => num(r.sale_price) ?? num(r.price);
function calcCPU(r) { const p = effectivePrice(r), q = num(r.quantity); return (p != null && q) ? +(p / q).toFixed(6) : null; }
const isDiscounted = r => num(r.sale_price) != null && num(r.price) != null && num(r.sale_price) < num(r.price);
// Exchange: rates are units per 1 USD
function convert(v, from, to) {
  if (v == null || isNaN(v)) return null; if (from === to) return v;
  const r = rates?.rates; if (!r || !r[from] || !r[to]) return null; return v / r[from] * r[to];
}

// ============================================================================
// Bundles (brief 3.22, 3.23): sale price = bundle price ÷ bundle quantity.
// A discount ("5" = 5 off the bundle, "10%" = 10% off) fills the bundle price.
// ============================================================================
function applyBundle(o) {
  const p = num(o.price), q = num(o.bundle_qty), d = String(o.bundle_discount || '').trim();
  if (num(o.bundle_price) == null && p != null && q > 0 && d) {
    const full = p * q, v = parseFloat(d);
    const bp = d.endsWith('%') ? full * (1 - v / 100) : full - v;
    if (isFinite(bp) && bp >= 0) o.bundle_price = String(+bp.toFixed(2));
  }
  const bp = num(o.bundle_price);
  if (bp != null && q > 0) o.sale_price = String(+(bp / q).toFixed(4));
  return o;
}
function bundleText(r) {
  const p = num(r.price), q = num(r.bundle_qty), bp = num(r.bundle_price); if (bp == null || !(q > 0)) return '';
  const each = bp / q, cur = curOf(r);
  if (p == null) return `Bundle: ${q} for ${money(bp, cur)} (${money(each, cur)} each)`;
  const save = p * q - bp, pct = p ? save / (p * q) * 100 : 0;
  return `Bundle: ${q} for ${money(bp, cur)} → ${money(each, cur)} each · saves ${money(save, cur)} (${pct.toFixed(1)}%) vs ${q} × ${money(p, cur)}`;
}

// ============================================================================
// Units and standard cost (brief 3.16, assumption 5.2)
// ============================================================================
const UNIT_DEFS = { g:['mass',1], gram:['mass',1], grams:['mass',1], gm:['mass',1], kg:['mass',1000], kilo:['mass',1000], mg:['mass',0.001],
  oz:['mass',28.3495], ounce:['mass',28.3495], ounces:['mass',28.3495], lb:['mass',453.592], lbs:['mass',453.592], pound:['mass',453.592], pounds:['mass',453.592],
  ml:['volume',1], l:['volume',1000], litre:['volume',1000], liter:['volume',1000], litres:['volume',1000], liters:['volume',1000],
  cl:['volume',10], 'fl oz':['volume',29.5735], floz:['volume',29.5735], gal:['volume',3785.41], qt:['volume',946.353], pt:['volume',473.176] };
function unitInfo(u) {
  const k = (u || '').trim().toLowerCase(), d = UNIT_DEFS[k];
  if (d) return { family: d[0], factor: d[1], scale: 100, per: d[0] === 'mass' ? '100 g' : '100 ml' };
  return { family: k || 'unit', factor: 1, scale: 1, per: k || 'unit' };
}
function stdOf(p, r) { const q = num(r.quantity); if (p == null || !q) return null; const u = unitInfo(r.unit); return +(p / (q * u.factor) * u.scale).toFixed(6); }
const stdCost = r => stdOf(effectivePrice(r), r);
const stdRegular = r => stdOf(num(r.price), r);
function stdQty(r) { const u = unitInfo(r.unit), q = num(r.quantity); return q == null ? null : q * u.factor / u.scale; }
const productKey = r => (r.product || '').trim().toLowerCase() + '|' + unitInfo(r.unit).family;
function productLabel(k) {
  const [p, fam] = k.split('|'); const r = records.find(x => productKey(x) === k);
  const per = fam === 'mass' ? '100 g' : fam === 'volume' ? '100 ml' : fam;
  return (r ? r.product : p) + ` (per ${per})`;
}
// ---- Similar products (brief 2.15) ----
// Two product names are "similar" when (a) they are in the same synonym group
// (Settings → Similar products), or (b) one name contains the other starting at
// a word boundary (at least 3 letters), e.g. "Paper Towel" ⊂ "Paper Towels 6 pack".
// Only records with the same unit family (mass / volume / count) are combined, so
// standard cost (per 100 g / 100 ml / unit) still compares fairly.
const normName = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function containsWord(long, short) { return short.length >= 3 && new RegExp('(^|[^a-z0-9])' + reEsc(short)).test(long); }
function synonymGroupsOf(name) { const n = normName(name); return (meta.synonyms || []).filter(g => g.some(t => { t = normName(t); return t && (n === t || containsWord(n, t)); })); }
function namesSimilar(a, b) {
  a = normName(a); b = normName(b); if (!a || !b) return false; if (a === b) return true;
  const [s, l] = a.length <= b.length ? [a, b] : [b, a];
  if (containsWord(l, s)) return true;
  const ga = synonymGroupsOf(a); return ga.length > 0 && synonymGroupsOf(b).some(g => ga.includes(g));
}
function similarKeys(key) {
  if (!key) return new Set(); const [p, fam] = key.split('|'); const name = (records.find(r => productKey(r) === key) || {}).product || p;
  return new Set([key, ...records.filter(r => unitInfo(r.unit).family === fam && namesSimilar(name, r.product)).map(productKey)]);
}
function keyMatcher(key, similar) { if (!similar) return r => productKey(r) === key; const ks = similarKeys(key); return r => ks.has(productKey(r)); }
// ---- Product search (brief 2.16) ----
// A word of the query matches a word of the name when it is the same word, the
// start of it, or a shop-style abbreviation of it (same first letter, letters in
// order: "ppr" → "paper", "twl" → "towel").
const words = s => normName(s).split(/[^a-z0-9.]+/).filter(Boolean);
function isSubseq(a, b) { let i = 0; for (const ch of b) if (ch === a[i]) i++; return i === a.length; }
function wordMatch(q, w) { return q === w || (q.length >= 2 && w.startsWith(q)) || (q.length >= 2 && q[0] === w[0] && isSubseq(q, w)); }
// matchScore(): share of the query's words that match a word of the name (0–1)
function matchScore(query, name) { const q = words(query), n = words(name); if (!q.length || !n.length) return 0; return q.filter(a => n.some(b => wordMatch(a, b))).length / q.length; }
function productMatchesQuery(query, name) { const q = normName(query); if (!q) return false; return normName(name).includes(q) || matchScore(q, name) === 1 || namesSimilar(q, name); }
let hPicked = new Set();
function renderHistoryFound() {
  const q = $('#hSearch').value, keys = productKeys();
  const found = q.trim() ? keys.filter(k => productMatchesQuery(q, k.split('|')[0]) || productMatchesQuery(q, productLabel(k))) : [];
  const show = [...new Set([...found, ...[...hPicked].filter(k => keys.includes(k))])];
  $('#hFound').innerHTML = show.length ? show.map(k => `<button type="button" class="btn small ${hPicked.has(k) ? 'primary' : ''}" aria-pressed="${hPicked.has(k)}" data-hpick="${esc(k)}">${hPicked.has(k) ? '✓ ' : ''}${esc(productLabel(k))}</button>`).join('')
    : (q.trim() ? '<span class="muted">No product matches.</span>' : '');
  $('#hPickedNote').textContent = hPicked.size ? `Compared on the graph: ${[...hPicked].map(productLabel).join(' · ')}` : '';
  applyTips($('#hFound'));
}
$('#hSearch').addEventListener('input', renderHistoryFound);
$('#hFound').onclick = e => { const b = e.target.closest('[data-hpick]'); if (!b) return; const k = b.dataset.hpick; hPicked.has(k) ? hPicked.delete(k) : hPicked.add(k); renderHistory(); };
function similarNote(key, similar) { if (!key || !similar) return ''; const ks = [...similarKeys(key)].filter(k => k !== key); return ks.length ? 'Also showing: ' + ks.map(productLabel).join(' · ') : 'No similar products found (add synonyms in Settings).'; }
const measureOf = (r, m) => m === 'std' ? stdCost(r) : m === 'price' ? num(r.price) : m === 'cost_per_unit' ? num(r.cost_per_unit) : effectivePrice(r);
const regularOf = (r, m) => m === 'std' ? stdRegular(r) : num(r.price);
const isMoneyMeasure = m => m === 'price' || m === 'effective_price';

// ============================================================================
// Persistence: IndexedDB key/value store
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
// CSV (RFC 4180) and XML — the flat-file formats of brief 3.1
// ============================================================================
function toCSV(rows) {
  const f = allFields(), cell = v => { v = v == null ? '' : String(v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g,'""') + '"' : v; };
  return [f.join(','), ...rows.map(r => f.map(k => cell(r[k])).join(','))].join('\r\n') + '\r\n';
}
function csvRows(text) {
  text = text.replace(/^\uFEFF/, '');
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
  return rows.filter(r => r.some(v => v !== ''));
}
function parseCSV(text) {
  const rows = csvRows(text); if (!rows.length) return [];
  const head = rows.shift().map(h => h.trim());
  return rows.map(r => normalise(Object.fromEntries(head.map((h,i) => [h, r[i] ?? '']))));
}
function toXML(rows) {
  const x = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const f = allFields().filter(k => /^[A-Za-z_][\w.-]*$/.test(k));
  return '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Shopping Price Tracker export ' + nowISO() + ' · ' + x(COPYRIGHT) + ' -->\n<records version="' + APP_VERSION + '" schema_version="' + SCHEMA_VERSION + '">\n' +
    rows.map(r => '  <record>\n' + f.map(k => `    <${k}>${x(r[k])}</${k}>`).join('\n') + '\n  </record>').join('\n') + '\n</records>\n';
}
function parseXML(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('XML could not be read');
  return [...doc.getElementsByTagName('record')].map(el => normalise(Object.fromEntries([...el.children].map(c => [c.tagName, c.textContent]))));
}
// Complete and tidy a record; unknown fields are kept (brief 4.10)
function normalise(r) {
  const o = {};
  for (const k of Object.keys(r)) { if (!k) continue; if (!FIELDS.includes(k) && !EXTRA.includes(k)) EXTRA.push(k); }
  allFields().forEach(f => o[f] = r[f] == null ? '' : String(r[f]).trim());
  NUMERIC.forEach(f => { if (o[f] !== '' && isNaN(+o[f])) o[f] = ''; });
  if (!o.id) o.id = uuid();
  o.currency = normCurrency(o.currency); o.other_currency = normCurrency(o.other_currency);
  if (o.store_country) o.store_country = o.store_country.toUpperCase();
  if (o.time && !/^\d\d:\d\d(:\d\d)?$/.test(o.time)) o.time = '';
  applyBundle(o);
  const cpu = calcCPU(o); o.cost_per_unit = cpu == null ? '' : String(cpu);
  if (!o.created_at) o.created_at = nowISO();
  if (!o.updated_at) o.updated_at = o.created_at;
  return o;
}

// ============================================================================
// Loading and saving (brief 3.1 / 3.2) + snapshots (3.13)
// ============================================================================
const canLinkFile = 'showSaveFilePicker' in window;
async function loadData() {
  meta = normaliseMeta(await idb.get('meta'));
  EXTRA = (await idb.get('extraFields')) || [];
  rates = (await idb.get('rates')) || null;
  const imgs = (await idb.get('images')) || {}; Object.entries(imgs).forEach(([k, v]) => imgCache.set(k, v));
  const csvCopy = await idb.get('csv');
  if (canLinkFile) {
    fileHandle = await idb.get('fileHandle') || null;
    if (fileHandle) {
      try {
        if (await fileHandle.queryPermission({ mode:'readwrite' }) === 'granted') { await readLinkedFile(); return; }
        records = csvCopy ? parseCSV(csvCopy) : []; refreshAll();
        setStatus(`Linked file "${fileHandle.name}" needs permission — tap here to reload it.`, true); return;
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
  await idb.set('csv', csv); await idb.set('meta', meta); await idb.set('extraFields', EXTRA);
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
const saveImages = () => idb.set('images', Object.fromEntries(imgCache));
function setStatus(msg, clickable) {
  const s = $('#status');
  s.textContent = msg || `${records.length} records · ` + (fileHandle ? `file: ${fileHandle.name}` : 'stored in this browser (no file linked)');
  s.style.cursor = clickable ? 'pointer' : '';
  s.onclick = clickable ? async () => { if (await fileHandle.requestPermission({ mode:'readwrite' }) === 'granted') readLinkedFile(); } : null;
  renderReminder();
}
async function takeDailySnapshot() {
  const snaps = (await idb.get('snapshots')) || [], d = todayISO();
  if (snaps.some(s => s.date === d)) return;
  snaps.push({ date: d, at: nowISO(), count: records.length, csv: toCSV(records), meta: clone(meta) });
  while (snaps.length > snapLevels()) snaps.shift();   // 3.32
  await idb.set('snapshots', snaps);
}
// Undo levels and snapshot count (brief 3.32): default 10, 1–999.
// Each undo level holds a copy of the records in memory for this session only.
const clampLevels = v => Math.min(999, Math.max(1, Math.round(num(v) || 10)));
const undoLevels = () => clampLevels(settings.undoLevels);
const snapLevels = () => clampLevels(settings.snapLevels);
function updateUndoBtn() {
  const t = undoStack[undoStack.length - 1]; $('#btnUndo').disabled = !t;
  $('#btnUndo').textContent = t ? '↶ Undo: ' + t.label + (undoStack.length > 1 ? ` (${undoStack.length} steps)` : '') : '↶ Undo last change';
}
function checkpoint(label) {
  undoStack.push({ label, records: clone(records), meta: clone(meta), extra: [...EXTRA] });
  while (undoStack.length > undoLevels()) undoStack.shift();
  updateUndoBtn();
}
async function undo() {
  const u = undoStack.pop(); if (!u) return; records = u.records; meta = u.meta; EXTRA = u.extra; updateUndoBtn();
  await saveData(); toast('Undone: ' + u.label + (undoStack.length ? ` · ${undoStack.length} more step(s) can be undone` : ''));
}
$('#btnUndo').onclick = undo;
function renderReminder() {
  const el = $('#reminder'), last = settings.lastBackup ? Date.parse(settings.lastBackup) : 0;
  if (records.length && Date.now() - last > 14 * 864e5) {
    el.style.display = 'block';
    el.innerHTML = (last ? `No backup since ${esc(settings.lastBackup.slice(0,10))}. ` : 'No backup made yet. ') + '<button class="btn small" id="remExport">Export ZIP now</button>';
    $('#remExport').onclick = async () => { const z = await exportZip(); download(z.blob, z.name); markBackup(); };
  } else el.style.display = 'none';
}
function saveSettings() { localStorage.setItem('spt_settings', JSON.stringify(settings)); }
function markBackup() { settings.lastBackup = nowISO(); saveSettings(); renderReminder(); }

// ============================================================================
// User identity (brief 1.3: device UUID + SHA-256 of email)
// ============================================================================
function deviceUUID() { let d = localStorage.getItem('spt_device'); if (!d) { d = uuid(); localStorage.setItem('spt_device', d); } return d; }
async function computeUserId(email) {
  const data = new TextEncoder().encode(deviceUUID() + ':' + (email||'').trim().toLowerCase());
  const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', data))].map(b => b.toString(16).padStart(2,'0')).join('');
  return `${h.slice(0,8)}-${h.slice(8,12)}-5${h.slice(13,16)}-${(8|parseInt(h[16],16)&3).toString(16)}${h.slice(17,20)}-${h.slice(20,32)}`;
}

// ============================================================================
// Settings, country (3.28), currencies (3.25) and rates (3.26, 3.27)
// ============================================================================
function loadSettings() {
  try { settings = JSON.parse(localStorage.getItem('spt_settings')) || {}; } catch { settings = {}; }
  if (!settings.currency || !/^[A-Z]{3}$/.test(settings.currency)) settings.currency = 'TTD';          // brief 3.25: TTD by default
  if (!Array.isArray(settings.currencies) || !settings.currencies.length) settings.currencies = [settings.currency];
  if (!settings.country) settings.country = 'TT';          // brief 3.28: change in Settings or detect from location
  if (settings.liveRates == null) settings.liveRates = true;
}
const alertPct = () => (num(settings.alertPct) || 10) / 100;
const countryOptions = (sel, val, blank) => { sel.innerHTML = (blank ? `<option value="">${esc(blank)}</option>` : '') + COUNTRIES.map(c => `<option value="${c.cc}">${esc(c.name)}</option>`).join(''); sel.value = val || ''; };
const curLabel = c => `${c} — ${currencyName(c)} (${currencySymbol(c)})`;
// Currency pickers on the product page: ticked currencies (plus the value being shown)
function fillCurrencySelect(sel, val, blank) {
  const list = [...new Set([...settings.currencies, homeCur(), ...(val ? [val] : [])])].sort();
  sel.innerHTML = (blank ? `<option value="">${esc(blank)}</option>` : '') + list.map(c => `<option value="${esc(c)}">${esc(curLabel(c))}</option>`).join('');
  sel.value = val || (blank ? '' : homeCur());
}
let curTickedOnly = false;
function renderCurrencyList() {
  const f = $('#sCurFilter').value.trim().toLowerCase(), ticked = new Set(settings.currencies);
  $('#sCurList').innerHTML = ALL_CURRENCIES.map(c => ({ c, label: curLabel(c), where: countriesUsing(c) }))
    .filter(x => (!curTickedOnly || ticked.has(x.c)) && (!f || (x.label + ' ' + x.where.join(' ')).toLowerCase().includes(f)))
    .map(x => `<label title="${esc(x.label)} — used in ${esc(x.where.join(', '))}"><input type="checkbox" data-cur="${x.c}" ${ticked.has(x.c) ? 'checked' : ''}><b>${x.c}</b> ${esc(currencyName(x.c))} (${esc(currencySymbol(x.c))})
      <span class="muted">${esc(x.where.slice(0,3).join(', '))}${x.where.length > 3 ? ` +${x.where.length - 3}` : ''}</span>
      <span class="muted" style="margin-left:auto">${rates?.rates?.[x.c] ? fmtUnit(rates.rates[x.c]) + ' / USD' : ''}</span></label>`).join('');
}
$('#sCurList').addEventListener('change', e => {
  const c = e.target.dataset.cur; if (!c) return;
  settings.currencies = e.target.checked ? [...new Set([...settings.currencies, c])] : settings.currencies.filter(x => x !== c);
  if (!settings.currencies.length) settings.currencies = [homeCur()];
  saveSettings(); refreshCurrencyPickers();
});
$('#sCurFilter').addEventListener('input', renderCurrencyList);
$('#sCurTicked').onclick = () => { curTickedOnly = !curTickedOnly; $('#sCurTicked').textContent = curTickedOnly ? 'Show all' : 'Show ticked only'; renderCurrencyList(); };
$('#sCurNone').onclick = () => { settings.currencies = [homeCur()]; saveSettings(); renderCurrencyList(); refreshCurrencyPickers(); };
function ratesInfo() {
  $('#sRatesInfo').textContent = rates ? `Rates loaded: ${Object.keys(rates.rates).length} currencies, from ${rates.source}, dated ${rates.date || rates.fetched_at.slice(0,10)} (fetched ${rates.fetched_at.replace('T',' ').slice(0,16)} UTC).`
    : 'No exchange rates loaded yet. Generate or load currency_converter.csv, or turn on live rates.';
}
async function showSettings() {
  $('#sEmail').value = settings.email || ''; $('#sDevice').value = deviceUUID();
  $('#sUserId').value = settings.userId || await computeUserId(settings.email);
  countryOptions($('#sCountry'), settings.country);
  $('#sCurrency').innerHTML = ALL_CURRENCIES.map(c => `<option value="${c}">${esc(curLabel(c))}</option>`).join(''); $('#sCurrency').value = homeCur();
  $('#sAlertPct').value = settings.alertPct || 10; $('#sLiveRates').checked = !!settings.liveRates;
  $('#sGClient').value = settings.gClient || ''; $('#sGFolder').value = settings.gFolder || '';
  $('#sMsClient').value = settings.msClient || ''; $('#sMsFolder').value = settings.msFolder || 'ShoppingPriceTracker';
  $('#sRedirect').textContent = redirectUri(); $('#appVersion').textContent = APP_VERSION; $('#schemaVersion').textContent = SCHEMA_VERSION;
  $('#sUndoLevels').value = undoLevels(); $('#sSnapLevels').value = snapLevels();
  $('#sSynonyms').value = (meta.synonyms || []).map(g => g.join(', ')).join('\n'); $('#sSynInfo').textContent = '';
  showOcrSettings();
  renderCurrencyList(); ratesInfo(); renderInstallInfo();
}
// Synonym groups (brief 2.15): one group per line, comma separated
function parseSynonyms(text) { return text.split(/\r?\n/).map(l => [...new Set(l.split(',').map(t => t.trim()).filter(Boolean))]).filter(g => g.length > 1); }
$('#sSynSave').onclick = async () => {
  const g = parseSynonyms($('#sSynonyms').value); checkpoint('edit synonyms'); meta.synonyms = g; await saveData();
  $('#sSynonyms').value = g.map(x => x.join(', ')).join('\n'); $('#sSynInfo').textContent = `${g.length} group(s) saved`; toast('Synonyms saved');
};
$('#sEmail').addEventListener('input', async e => $('#sUserId').value = await computeUserId(e.target.value));
// Choosing a country ticks its currency
$('#sCountry').addEventListener('change', () => { const c = COUNTRY_CURRENCY[$('#sCountry').value]; if (c && !settings.currencies.includes(c)) { settings.currencies.push(c); renderCurrencyList(); toast(`${c} added to your currencies`); } });
$('#sLiveRates').addEventListener('change', () => { settings.liveRates = $('#sLiveRates').checked; saveSettings(); if (settings.liveRates) maybeLiveRates(true); });
$('#btnSaveSettings').onclick = async () => {
  settings.email = $('#sEmail').value.trim(); settings.userId = await computeUserId(settings.email);
  settings.country = $('#sCountry').value || settings.country; settings.currency = $('#sCurrency').value || 'TTD';
  if (!settings.currencies.includes(settings.currency)) settings.currencies.push(settings.currency);
  settings.alertPct = num($('#sAlertPct').value) || 10;
  settings.undoLevels = clampLevels($('#sUndoLevels').value); settings.snapLevels = clampLevels($('#sSnapLevels').value);   // 3.32
  $('#sUndoLevels').value = settings.undoLevels; $('#sSnapLevels').value = settings.snapLevels;
  while (undoStack.length > settings.undoLevels) undoStack.shift(); updateUndoBtn();
  settings.gClient = $('#sGClient').value.trim(); settings.gFolder = $('#sGFolder').value.trim();
  settings.msClient = $('#sMsClient').value.trim(); settings.msFolder = $('#sMsFolder').value.trim() || 'ShoppingPriceTracker';
  saveSettings(); toast('Settings saved'); refreshCurrencyPickers(); refreshAll();
};
// Detect country: geolocation + OpenStreetMap reverse lookup; falls back to the device language region
$('#sDetect').onclick = () => {
  $('#sDetectInfo').textContent = 'Getting location…';
  if (!navigator.geolocation) { const r = regionFromLocale(); if (r) $('#sCountry').value = r; $('#sDetectInfo').textContent = r ? `From device language: ${countryName(r)}` : 'Location not available'; return; }
  navigator.geolocation.getCurrentPosition(async p => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=3&lat=${p.coords.latitude}&lon=${p.coords.longitude}`, { headers: { 'Accept-Language': 'en' } });
      const cc = ((await res.json()).address?.country_code || '').toUpperCase();
      if (!COUNTRY_CURRENCY[cc]) throw new Error('unknown country');
      $('#sCountry').value = cc; $('#sCountry').dispatchEvent(new Event('change'));
      $('#sDetectInfo').textContent = `Detected: ${countryName(cc)} — press Save settings to keep it.`;
    } catch (e) { const r = regionFromLocale(); if (r) $('#sCountry').value = r; $('#sDetectInfo').textContent = 'Could not look up the country online' + (r ? `; using device language: ${countryName(r)}` : ''); }
  }, err => { $('#sDetectInfo').textContent = 'Location failed: ' + err.message; }, { timeout: 15000 });
};
// Rates from the internet (units per 1 USD). Two free sources, tried in order.
async function fetchRates() {
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/USD'); const j = await r.json();
    if (j.result === 'success' && j.rates) return { source: 'open.er-api.com', date: (j.time_last_update_utc ? new Date(j.time_last_update_utc).toISOString().slice(0,10) : ''), fetched_at: nowISO(), rates: j.rates };
  } catch {}
  const r = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json'); const j = await r.json();
  if (!j.usd) throw new Error('No rates received');
  return { source: 'fawazahmed0 currency-api', date: j.date || '', fetched_at: nowISO(), rates: Object.fromEntries(Object.entries(j.usd).map(([k, v]) => [k.toUpperCase(), v])) };
}
async function setRates(r) { r.rates.USD = 1; rates = r; await idb.set('rates', r); ratesInfo(); if (currentScreen === 'settings') renderCurrencyList(); updateCPU(); renderScreen(currentScreen); }
async function maybeLiveRates(force) {
  if (!settings.liveRates || !navigator.onLine) return;
  if (!force && rates && rates.source !== 'currency_converter.csv' && Date.now() - Date.parse(rates.fetched_at) < 12 * 3600e3) return;
  try { await setRates(await fetchRates()); } catch (e) { console.warn('live rates', e); }
}
function ratesCSV(r) {
  const cell = v => /[",\r\n]/.test(String(v)) ? '"' + String(v).replace(/"/g,'""') + '"' : String(v);
  return ['country,currency_name,currency_code,value_per_usd', ...COUNTRIES.map(c => [c.name, currencyName(c.cur), c.cur, r.rates[c.cur] ?? ''].map(cell).join(','))].join('\r\n') + '\r\n';
}
// Each click writes a fresh currency_converter.csv, replacing the previous one where the browser allows
$('#sGenRates').onclick = async () => {
  try {
    $('#sRatesInfo').textContent = 'Getting current rates from the internet…';
    const r = await fetchRates(); await setRates(r);
    const blob = new Blob([ratesCSV(r)], { type: 'text/csv' });
    if ('showSaveFilePicker' in window) {
      let h = await idb.get('currencyFileHandle');
      try { if (!h || (await h.requestPermission({ mode:'readwrite' })) !== 'granted') h = null; } catch { h = null; }
      if (!h) { h = await showSaveFilePicker({ suggestedName: 'currency_converter.csv', types: [{ description: 'CSV', accept: { 'text/csv': ['.csv'] } }] }); try { await idb.set('currencyFileHandle', h); } catch {} }
      const w = await h.createWritable(); await w.write(blob); await w.close();
      toast(`currency_converter.csv updated (${h.name})`);
    } else { download(blob, 'currency_converter.csv'); toast('currency_converter.csv downloaded'); }
  } catch (e) { if (e.name !== 'AbortError') { ratesInfo(); toast('Could not get rates: ' + e.message, 5000); } }
};
$('#sLoadRates').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const rows = csvRows(await f.text()), head = (rows.shift() || []).map(h => h.trim().toLowerCase());
  const ic = head.indexOf('currency_code') >= 0 ? head.indexOf('currency_code') : 2, iv = head.indexOf('value_per_usd') >= 0 ? head.indexOf('value_per_usd') : 3;
  const map = {}; rows.forEach(r => { const c = (r[ic] || '').trim().toUpperCase(), v = num(r[iv]); if (/^[A-Z]{3}$/.test(c) && v > 0) map[c] = v; });
  if (!Object.keys(map).length) return toast('No rates found in that file');
  await setRates({ source: 'currency_converter.csv', date: (f.lastModified ? new Date(f.lastModified).toISOString().slice(0,10) : ''), fetched_at: nowISO(), rates: map });
  toast(`Loaded ${Object.keys(map).length} rates from ${f.name}`);
};

// ============================================================================
// Navigation and filter bar (brief 1.5 / 3.6 / 3.8 / 3.15)
// ============================================================================
const FILTER_SCREENS = ['records','history','compare','list','spending','basket'];
let currentScreen = 'add';
function show(screen) {
  currentScreen = screen;
  $$('#menu button').forEach(b => b.dataset.screen === screen ? b.setAttribute('aria-current','page') : b.removeAttribute('aria-current'));
  $$('section.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + screen));
  $('#filters').classList.toggle('show', FILTER_SCREENS.includes(screen));
  renderScreen(screen);
  window.scrollTo(0, 0);
}
function renderScreen(screen) {
  ({ settings: showSettings, history: renderHistory, compare: renderCompare, records: renderRecords, data: renderDataInfo,
     list: renderList, spending: renderSpending, basket: renderBasket, stores: renderStores, receipt: renderReceiptPast }[screen] || (() => {}))();
}
$('#menu').onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.screen); };
const userKey = r => r.user_id || r.user_email || '';
function view() {
  const c = $('#gCategory').value, u = $('#gUser').value, cur = $('#gCurrency').value;
  return records.filter(r => (!c || (c === '(none)' ? !r.category : r.category === c)) && (!u || userKey(r) === u) && (!cur || curOf(r) === cur));
}
['#gCategory','#gUser','#gCurrency'].forEach(s => $(s).addEventListener('change', () => { refreshPickers(); renderScreen(currentScreen); }));

// ============================================================================
// Images (brief 1.3, 3.20): each photo is either embedded Base64 or a JPEG
// file (record holds "file:NAME.jpg"; the JPEG is saved to the device, kept in
// the browser, and written to images/ in ZIP exports). image_names keeps the
// original file name of each photo so a JPEG gets that name back.
// ============================================================================
const imgSrc = v => !v ? '' : v.startsWith('data:') ? v : v.startsWith('file:') ? (imgCache.get(v.slice(5)) || '') : '';
const safeName = s => String(s || '').replace(/\.[a-z0-9]+$/i, '').replace(/[^\w.-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60) || 'photo';
function dataUrlToBlob(d) { const [h, b] = d.split(','), bin = atob(b), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: (h.match(/data:([^;]+)/) || [])[1] || 'image/jpeg' }); }
const blobToDataUrl = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
function jpegNameFor(field) {
  const label = IMAGE_FIELDS.find(f => f[0] === field)[1];
  const base = editing.names[field] ? safeName(editing.names[field]) : safeName(`${form.product.value || 'product'}_${label}_${form.date.value || todayISO()}`);
  let name = base + '.jpg', i = 2; const cur = editing.images[field];
  while (imgCache.has(name) && imgCache.get(name) !== imgSrc(cur)) name = `${base}_${i++}.jpg`;
  return name;
}
function renderImgSlots() {
  $('#imgSlots').innerHTML = IMAGE_FIELDS.map(([f, label]) => { const v = editing.images[f] || '', src = imgSrc(v), isFile = v.startsWith('file:');
    return `<div class="imgslot" data-img="${f}">
      <div class="muted" style="margin-bottom:3px">${esc(label)} photo</div>
      ${src ? `<img class="photo" src="${src}" alt="${esc(label)} photo">` : `<div class="photo" role="img" aria-label="No ${esc(label)} photo"></div>`}
      <div class="mode">${v ? (isFile ? 'JPEG file: ' + esc(v.slice(5)) + (src ? '' : ' (not on this device)') : 'Base64 (in data file)' + (editing.names[f] ? ' · ' + esc(editing.names[f]) : '')) : 'No photo'}</div>
      <div class="row">
        <label class="btn" style="margin:0; padding:8px 10px" data-tip="upload" aria-label="Take ${esc(label)} photo">📷<input type="file" accept="image/*" capture="environment" hidden data-up="${f}"></label>
        <label class="btn" style="margin:0; padding:8px 10px" data-tip="browse" aria-label="Choose ${esc(label)} photo">🖼<input type="file" accept="image/*" hidden data-up="${f}" data-browse="1"></label>
        <button type="button" class="btn" style="padding:8px 8px" data-toggle="${f}" ${v ? '' : 'disabled'}>${isFile ? '⇄ Base64' : '⇄ JPEG'}</button>
        <button type="button" class="btn" style="padding:8px 10px" data-clearimg="${f}" ${v ? '' : 'disabled'} aria-label="Remove ${esc(label)} photo">✕</button>
      </div></div>`; }).join('');
  applyTips($('#imgSlots'));
}
function setImage(f, v, name) { editing.images[f] = v || ''; if (name !== undefined) { if (name) editing.names[f] = name; else delete editing.names[f]; } renderImgSlots(); }
$('#imgSlots').addEventListener('change', async e => {
  const f = e.target.dataset.up; if (!f) return; const file = e.target.files[0]; e.target.value = ''; if (!file) return;
  setImage(f, await shrinkImage(file, f.startsWith('barcode') ? 1000 : 800), file.name);
  if (f.startsWith('barcode') && 'BarcodeDetector' in window) {
    try { const codes = await new BarcodeDetector().detect(await createImageBitmap(file));
      if (codes.length) gotBarcode(codes[0].rawValue); else if (f === 'barcode_photo') toast('No barcode found in photo — type the number instead');
    } catch { toast('Barcode reading failed — type the number instead'); }
  } else if (f === 'barcode_photo' && !('BarcodeDetector' in window)) toast('This browser cannot read barcodes; photo kept — type the number');
});
let pendingImgField = null;
$('#imgSlots').addEventListener('click', async e => {
  const t = e.target.closest('[data-toggle]'), c = e.target.closest('[data-clearimg]');
  if (c) return setImage(c.dataset.clearimg, '', '');
  if (!t) return; const f = t.dataset.toggle, v = editing.images[f];
  if (v.startsWith('data:')) {           // Base64 → JPEG file (saved with its original name)
    const name = jpegNameFor(f); imgCache.set(name, v); await saveImages();
    download(dataUrlToBlob(v), name); setImage(f, 'file:' + name, editing.names[f] || name);
    toast(`Saved ${name}; the data file now refers to the JPEG`);
  } else {                               // JPEG file → Base64
    const d = imgCache.get(v.slice(5));
    if (d) { setImage(f, d); toast('Photo embedded as Base64 again'); }
    else { pendingImgField = f; toast(`Pick ${v.slice(5)} to embed it`); $('#fileImgPick').click(); }
  }
});
$('#fileImgPick').onchange = async e => {
  const file = e.target.files[0]; e.target.value = ''; if (!file || !pendingImgField) return;
  const d = /jpe?g$/i.test(file.type) && file.size < 3e6 ? await blobToDataUrl(file) : await shrinkImage(file);
  setImage(pendingImgField, d, file.name); pendingImgField = null;
};
function shrinkImage(file, max = 800) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width*s); c.height = Math.round(img.height*s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.72)); };
    img.onerror = rej; img.src = url;
  });
}

// ============================================================================
// Add / Edit form
// ============================================================================
const form = $('#entryForm');
function formRecord() {
  const o = Object.fromEntries(new FormData(form));
  for (const [f] of IMAGE_FIELDS) o[f] = editing.images[f] || '';
  o.image_names = Object.keys(editing.names).length ? JSON.stringify(editing.names) : '';
  return o;
}
function updateCPU() {
  if (form.bundle_price.dataset.auto === '1') form.bundle_price.value = '';
  const r = applyBundle(formRecord());
  if (num(form.bundle_price.value) == null && r.bundle_price) { form.bundle_price.value = r.bundle_price; form.bundle_price.dataset.auto = '1'; }
  const bundled = num(r.bundle_price) != null && num(r.bundle_qty) > 0;
  if (bundled) { form.sale_price.value = r.sale_price; form.sale_price.dataset.auto = '1'; }
  else if (form.sale_price.dataset.auto === '1') { form.sale_price.value = ''; form.sale_price.dataset.auto = ''; }
  form.sale_price.readOnly = bundled;
  const v = calcCPU(r), s = stdCost(r);
  form.cost_per_unit.value = v == null ? '' : v;
  $('#stdCostOut').value = s == null ? '' : `${fmtUnit(s)} per ${unitInfo(r.unit).per}`;
  const oc = form.other_currency.value, conv = oc ? convert(effectivePrice(r), r.currency || homeCur(), oc) : null;
  form.price_in_other_currency.value = conv == null ? '' : conv.toFixed(2);
  form.price_in_other_currency.placeholder = oc && effectivePrice(r) != null && conv == null ? 'no rate loaded' : '';
  $('#bundleInfo').textContent = bundleText(r);
  renderFormAlerts();
}
form.bundle_price.addEventListener('input', () => { form.bundle_price.dataset.auto = ''; });
['price','sale_price','bundle_price','bundle_qty','bundle_discount','quantity','unit','date','store_name','currency','other_currency'].forEach(n => form[n].addEventListener('input', updateCPU));
form.product.addEventListener('change', () => { autofillFromProduct(); renderQuickHistory(); });
form.unit.addEventListener('change', renderQuickHistory);
form.store_name.addEventListener('change', () => fillStoreFields(form.store_name.value.trim(), {
  city_town: form.store_address_city_town, address_shipping: form.store_address_shipping, country: form.store_country,
  address_receipt: form.store_address_receipt, lat: form.store_lat, lng: form.store_lng }));
// Google Maps link → latitude / longitude (brief 1.3)
function parseMapsUrl(u) {
  let s = String(u || '').trim(); try { s = decodeURIComponent(s); } catch {}
  const pats = [/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/, /@(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/,
    /[?&](?:q|query|ll|center|destination|daddr|sll)=(?:loc:)?(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/, /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/];
  for (const p of pats) { const m = s.match(p); if (m && Math.abs(+m[1]) <= 90 && Math.abs(+m[2]) <= 180) return { lat: +m[1], lng: +m[2] }; }
  return null;
}
function wireMaps(input, latEl, lngEl) {
  input.addEventListener('input', () => {
    const v = input.value.trim(); if (!v) return; const p = parseMapsUrl(v);
    if (p) { latEl.value = p.lat.toFixed(6); lngEl.value = p.lng.toFixed(6); toast('Latitude and longitude taken from the link'); }
    else if (/goo\.gl|maps\.app/.test(v)) toast('Short links cannot be read here — open the link, then copy the full address from the browser bar');
  });
}
wireMaps($('#fMapsUrl'), form.store_lat, form.store_lng);
function latestRecordFor(name) { name = (name || '').trim().toLowerCase(); return [...records].sort((a,b) => (a.date+a.updated_at).localeCompare(b.date+b.updated_at)).reverse().find(x => x.product.toLowerCase() === name); }
function autofillFromProduct() {
  if (form.id.value) return; const r = latestRecordFor(form.product.value); if (!r) return;
  ['brand','category','tags','unit','barcode_value','quantity'].forEach(f => { if (!form[f].value && r[f]) form[f].value = r[f]; });
  for (const [f] of IMAGE_FIELDS.slice(0, 4).concat([['barcode_photo']])) if (!editing.images[f] && r[f]) editing.images[f] = r[f];
  try { Object.assign(editing.names, JSON.parse(r.image_names || '{}'), editing.names); } catch {}
  renderImgSlots(); updateCPU();
}
function setFormValues(v) {
  form.reset(); form.bundle_price.dataset.auto = ''; form.sale_price.dataset.auto = '';
  fillCurrencySelect(form.currency, v.currency || homeCur()); fillCurrencySelect(form.other_currency, v.other_currency || '', '(none)');
  countryOptions(form.store_country, v.store_country ?? settings.country, '(not set)');
  for (const f of FIELDS) if (form[f] && !['currency','other_currency','store_country'].includes(f) && !(form[f] instanceof RadioNodeList)) form[f].value = v[f] ?? '';
  editing = { images: {}, names: {} };
  for (const [f] of IMAGE_FIELDS) editing.images[f] = v[f] || '';
  try { editing.names = JSON.parse(v.image_names || '{}') || {}; } catch { editing.names = {}; }
  $('#fMapsUrl').value = '';
  renderImgSlots();
}
function resetForm(keep = {}) {
  setFormValues({ currency: keep.currency, store_country: keep.store_country, ...keep });
  form.id.value = ''; form.receipt_id.value = '';
  form.date.value = form.date.value || todayISO();
  form.user_email.value = form.user_email.value || settings.email || '';
  form.user_id.value = settings.userId || '';
  $('#formTitle').textContent = 'Add product price';
  $('#btnDelete').hidden = true; $('#btnCancel').hidden = true; $('#btnSave').textContent = '💾 Save';
  updateCPU(); renderQuickHistory();
}
function editRecord(id) {
  const r = records.find(x => x.id === id); if (!r) return;
  setFormValues(r);
  $('#formTitle').textContent = 'Edit record'; $('#btnSave').textContent = '💾 Save changes';
  $('#btnDelete').hidden = false; $('#btnCancel').hidden = false;
  show('add'); updateCPU(); renderQuickHistory();
  editSnapshot = JSON.stringify(formRecord());
}
// Cancel editing (brief 2.14): discard unsaved changes and go back to Records
let editSnapshot = '';
function cancelEdit() {
  if (JSON.stringify(formRecord()) !== editSnapshot && !confirm('Discard the changes to this record?')) return;
  resetForm(); show('records'); toast('Editing cancelled — no changes saved');
}
$('#btnCancel').onclick = cancelEdit;
// Duplicate (brief 3.17, 3.18): a copy of the entry as a new, unsaved record dated today
function duplicateValues(src) {
  const v = { ...src }; ['id','receipt_id','created_at','updated_at','time'].forEach(k => delete v[k]); v.date = todayISO(); return v;
}
function duplicateIntoForm(src) {
  resetForm(duplicateValues(src));
  $('#formTitle').textContent = 'Duplicate — edit and save as a new record'; show('add');
  toast('Copy ready: change the date, price or store, then Save');
}
form.onsubmit = async e => {
  e.preventDefault();
  const o = formRecord(); const existing = records.find(r => r.id === o.id);
  if (!o.user_id && o.user_email) o.user_id = await computeUserId(o.user_email);
  const rec = normalise({ ...(existing || {}), ...o, id: o.id || uuid(), created_at: existing?.created_at, updated_at: nowISO() });
  await takeDailySnapshot();
  if (existing) records[records.indexOf(existing)] = rec; else records.push(rec);
  storeFromRecord(rec);
  await saveData();
  const al = alertsFor(rec).map(a => a.text).join(' · ');
  toast((existing ? 'Record updated' : 'Price saved') + (al ? ' — ' + al : ''), al ? 5000 : 2600);
  if (existing) editRecord(rec.id);
  else resetForm({ store_name: rec.store_name, store_address_city_town: rec.store_address_city_town, store_address_shipping: rec.store_address_shipping,
    store_country: rec.store_country, store_address_receipt: rec.store_address_receipt, store_lat: rec.store_lat, store_lng: rec.store_lng,
    date: rec.date, time: rec.time, currency: rec.currency, other_currency: rec.other_currency });
};
// New: blank entry, keeps store, date and currency · Clear: everything empty · Duplicate: copy of this entry
$('#btnNew').onclick = () => { const r = formRecord(); resetForm({ store_name: r.store_name, store_address_city_town: r.store_address_city_town, store_address_shipping: r.store_address_shipping,
  store_country: r.store_country, store_address_receipt: r.store_address_receipt, store_lat: r.store_lat, store_lng: r.store_lng, date: r.date, currency: r.currency, other_currency: r.other_currency }); };
$('#btnClear').onclick = () => resetForm();
$('#btnDup').onclick = () => { const r = formRecord(); if (!r.product && !r.price) return toast('Nothing to duplicate yet'); duplicateIntoForm(r); };
$('#btnDelete').onclick = async () => {
  if (!confirm('Delete this record?')) return;
  checkpoint('delete record'); await takeDailySnapshot();
  records = records.filter(r => r.id !== form.id.value); await saveData(); resetForm();
  toast('Record deleted', 7000, { label:'Undo', fn: undo });
};
function gotBarcode(code) { form.barcode_value.value = code; toast('Barcode read: ' + code); lookupBarcode(code); }
form.barcode_value.addEventListener('change', () => lookupBarcode(form.barcode_value.value));
function lookupBarcode(code) {
  if (!code || form.product.value) return;
  const r = [...records].reverse().find(x => x.barcode_value === code.trim());
  if (r) { form.product.value = r.product; autofillFromProduct(); renderQuickHistory(); toast('Known product: ' + r.product); }
}
// ---- Live camera scanning (brief 3.9) ----
let scanStream = null, scanTimer = null;
$('#btnLiveScan').onclick = async () => {
  if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) { toast('Live scanning is not supported here — take a barcode photo instead'); return $('[data-up="barcode_photo"]').click(); }
  try {
    scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    const v = $('#scanVideo'); v.srcObject = scanStream; await v.play(); $('#scanDialog').showModal();
    const det = new BarcodeDetector();
    scanTimer = setInterval(async () => {
      if (v.readyState < 2) return;
      try { const codes = await det.detect(v); if (!codes.length) return;
        const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0);
        setImage('barcode_photo', c.toDataURL('image/jpeg', 0.7), `barcode_${codes[0].rawValue}.jpg`); stopScan(); gotBarcode(codes[0].rawValue);
      } catch {}
    }, 300);
  } catch (e) { toast('Camera not available: ' + e.message); stopScan(); }
};
function stopScan() { clearInterval(scanTimer); scanTimer = null; scanStream?.getTracks().forEach(t => t.stop()); scanStream = null; if ($('#scanDialog').open) $('#scanDialog').close(); }
$('#scanClose').onclick = stopScan; $('#scanDialog').addEventListener('cancel', stopScan);

// ---- Geotag with nearest known store (brief 1.3, 3.11) ----
function geotag(onPos) {
  if (!navigator.geolocation) return toast('Location is not available in this browser');
  toast('Getting location…');
  navigator.geolocation.getCurrentPosition(p => onPos(p.coords.latitude, p.coords.longitude), err => toast('Location failed: ' + err.message), { enableHighAccuracy:true, timeout:15000 });
}
function distM(a, b, c, d) { const R = 6371000, r = x => x * Math.PI / 180, dLat = r(c-a), dLng = r(d-b); const h = Math.sin(dLat/2)**2 + Math.cos(r(a))*Math.cos(r(c))*Math.sin(dLng/2)**2; return 2 * R * Math.asin(Math.sqrt(h)); }
function nearestStore(lat, lng, maxM = 300) {
  let best = null;
  for (const s of storeNames()) { const loc = storeLocation(s); if (!loc) continue; const d = distM(lat, lng, +loc.lat, +loc.lng); if (d <= maxM && (!best || d < best.d)) best = { name: s, d }; }
  return best;
}
function suggestStore(lat, lng, input) {
  const n = nearestStore(lat, lng);
  if (!n) return toast('Location added');
  const use = () => { input.value = n.name; input.dispatchEvent(new Event('change')); };
  if (!input.value.trim()) { use(); toast(`Location added — nearest known store: ${n.name} (${Math.round(n.d)} m)`); }
  else if (input.value.trim() !== n.name) toast(`Nearest known store: ${n.name} (${Math.round(n.d)} m)`, 7000, { label:'Use it', fn: use });
  else toast('Location added');
}
$('#btnGeo').onclick = () => geotag((la, ln) => { form.store_lat.value = la.toFixed(6); form.store_lng.value = ln.toFixed(6); suggestStore(la, ln, form.store_name); });

// ============================================================================
// Price alerts (2.6) and shrinkflation (2.7)
// ============================================================================
function alertsFor(r) {
  const out = [];
  const s = stdCost(r); if (s == null || !r.date) return out;
  const EPS = 1e-9;   // brief 10.1: a change of exactly the threshold still alerts (floating-point tolerance)
  const k = productKey(r), t = Date.parse(r.date), pct = alertPct();
  const target = num(meta.targets[k]);
  const prev = records.filter(x => x.id !== r.id && productKey(x) === k && x.date && Date.parse(x.date) <= t && Date.parse(x.date) > t - 90*864e5).map(stdCost).filter(v => v != null);
  const avg = prev.length ? prev.reduce((a,b) => a+b, 0) / prev.length : null;
  if (target != null && s <= target + EPS) out.push({ cls:'good', text:`At or below target (${fmtUnit(target)})` });
  else if (avg != null && s <= avg * (1 - pct) + EPS) out.push({ cls:'good', text:`Good price: ${pctText(s, avg)} vs 90-day average` });
  if (avg != null && s >= avg * (1 + pct) - EPS) out.push({ cls:'bad', text:`Price rise: ${pctText(s, avg)} vs 90-day average` });
  const sh = shrinkFor(r); if (sh) out.push({ cls:'', text:`Pack size reduced: ${sh.oldQty} → ${sh.newQty} ${r.unit} (real cost ${pctText(sh.newStd, sh.oldStd)})` });
  return out;
}
function shrinkFor(r) {
  const idOf = x => x.barcode_value ? 'b:' + x.barcode_value : 'n:' + x.product.trim().toLowerCase() + '|' + (x.brand||'').trim().toLowerCase();
  const fam = unitInfo(r.unit).family, me = idOf(r);
  const prev = records.filter(x => x.id !== r.id && idOf(x) === me && unitInfo(x.unit).family === fam && x.date && (x.date < r.date || (x.date === r.date && x.created_at < r.created_at)))
    .sort((a,b) => (b.date + b.created_at).localeCompare(a.date + a.created_at))[0];
  if (!prev) return null;
  const a = stdQty(prev), b = stdQty(r);
  return (a != null && b != null && b < a - 1e-9) ? { oldQty: prev.quantity, newQty: r.quantity, oldStd: stdCost(prev), newStd: stdCost(r) } : null;
}
const badges = list => list.map(a => `<span class="pill ${a.cls}">${esc(a.text)}</span>`).join(' ');
function renderFormAlerts() {
  const r = formRecord();
  if (!r.product || !r.price || !r.quantity) { $('#formAlerts').innerHTML = ''; return; }
  const tmp = normalise({ ...r, id: r.id || '__new__', created_at: nowISO() });
  $('#formAlerts').innerHTML = badges(alertsFor(tmp));
}
function renderQuickHistory() {
  const box = $('#quickHistory'); const k = productKey({ product: form.product.value, unit: form.unit.value });
  const list = records.filter(r => productKey(r) === k && r.id !== form.id.value).sort((a,b) => b.date.localeCompare(a.date)).slice(0, 6);
  if (!form.product.value || !list.length) { box.hidden = true; return; }
  const cur = stdCost(applyBundle(formRecord())); const best = Math.min(...list.map(stdCost).filter(v => v != null));
  box.hidden = false;
  box.innerHTML = `<h2>Past prices: ${esc(form.product.value)}</h2>` +
    (cur != null && isFinite(best) ? `<p class="${cur > best ? 'up' : 'down'}">This entry ${fmtUnit(cur)} vs best seen ${fmtUnit(best)} per ${esc(unitInfo(form.unit.value).per)} (${pctText(cur, best)})</p>` : '') +
    `<div class="tablewrap"><table><tr><th>Date</th><th>Store</th><th class="num">Price</th><th class="num">Size</th><th class="num">Std cost</th><th></th></tr>` +
    list.map(r => `<tr><td>${esc(r.date)} ${esc(r.time)}</td><td>${esc(r.store_name)}</td><td class="num">${money(effectivePrice(r), curOf(r))}${isDiscounted(r) ? ` <span class="pill sale">${r.bundle_qty ? 'bundle' : 'sale'}</span>` : ''}</td><td class="num">${esc(r.quantity)} ${esc(r.unit)}</td><td class="num">${fmtUnit(stdCost(r))}</td>
      <td><button type="button" class="btn small" data-qdup="${r.id}">⧉ Duplicate</button></td></tr>`).join('') + '</table></div>';
}
$('#quickHistory').addEventListener('click', e => { const b = e.target.closest('[data-qdup]'); if (b) duplicateIntoForm(records.find(r => r.id === b.dataset.qdup)); });
function pctText(a, b) { if (a == null || b == null || !b) return '—'; const d = (a - b) / b * 100; return (d > 0 ? '+' : '') + d.toFixed(1) + '%'; }
function pctCell(a, b) { if (a == null || b == null || !b) return '<td class="num flat">—</td>'; const d = (a-b)/b*100; return `<td class="num ${d > 0.05 ? 'up' : d < -0.05 ? 'down' : 'flat'}">${pctText(a,b)}</td>`; }

// ============================================================================
// Receipt screen (brief 3.10)
// ============================================================================
let receiptPhoto = '';
const RC_COLS = [['product','Product','text'],['brand','Brand','text'],['category','Category','text'],['price','Price','number'],['sale_price','Sale','number'],['bundle_price','Bundle price','number'],['bundle_qty','Bundle qty','number'],['quantity','Size','number'],['unit','Unit','text'],['qty_bought','Packs','number']];
let pendingOcr = null;   // 3.33: OCR text/method kept with the receipt when it is saved
function rcAddRow(v = {}) {
  const tr = document.createElement('tr');
  tr.innerHTML = RC_COLS.map(([f, l, t]) => `<td><input data-f="${f}" type="${t}" ${t === 'number' ? 'step="any" min="0"' : ''} aria-label="${l}" title="${l}" value="${esc(v[f] ?? (f === 'qty_bought' ? 1 : ''))}" ${f === 'product' ? 'list="dlProducts"' : f === 'unit' ? 'list="dlUnits"' : f === 'category' ? 'list="dlCategories"' : ''} style="min-width:${f === 'product' ? 140 : 70}px"></td>`).join('') +
    '<td><button class="btn small danger" data-rm aria-label="Remove item" title="Remove this item">✕</button></td>';
  $('#rcTable').append(tr);
}
function rcHeader() { $('#rcTable').innerHTML = '<tr>' + RC_COLS.map(c => `<th>${c[1]}</th>`).join('') + '<th></th></tr>'; }
function rcRows() { return $$('#rcTable tr').slice(1).map(tr => Object.fromEntries($$('input', tr).map(i => [i.dataset.f, i.value.trim()]))); }
function rcTotal() { $('#rcTotal').textContent = money(rcRows().reduce((s, r) => s + (effectivePrice(applyBundle({ ...r })) || 0) * (num(r.qty_bought) ?? 1), 0), $('#rcCurrency').value); }
$('#rcTable').addEventListener('click', e => { if (e.target.closest('[data-rm]')) { e.target.closest('tr').remove(); rcTotal(); } });
$('#rcTable').addEventListener('input', rcTotal);
$('#rcTable').addEventListener('change', e => {
  if (e.target.dataset.f !== 'product') return; const tr = e.target.closest('tr'), r = latestRecordFor(e.target.value); if (!r) return;
  ['brand','category','quantity','unit'].forEach(f => { const i = $(`[data-f="${f}"]`, tr); if (!i.value && r[f]) i.value = r[f]; });
});
function rcReset() { rcHeader(); for (let i = 0; i < 3; i++) rcAddRow(); $('#rcDate').value = todayISO(); $('#rcTime').value = ''; fillCurrencySelect($('#rcCurrency'), homeCur()); receiptPhoto = ''; pendingOcr = null; $('#imgReceipt').removeAttribute('src');
  $('#rcAddress').value = $('#rcCity').value = ''; countryOptions($('#rcCountry'), '', '(store / Settings default)'); rcTotal(); }
$('#rcAddRow').onclick = () => rcAddRow();
$('#rcClear').onclick = () => { if (confirm('Clear this receipt?')) { rcReset(); $('#rcStore').value = $('#rcLat').value = $('#rcLng').value = ''; } };
const rcStoreEls = () => ({ lat: $('#rcLat'), lng: $('#rcLng'), city_town: $('#rcCity'), address_receipt: $('#rcAddress'), country: $('#rcCountry') });
$('#fileReceipt').onchange = $('#fileReceiptBrowse').onchange = async e => {   // 3.31: camera or gallery
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; receiptPhoto = await shrinkImage(f, 1200); $('#imgReceipt').src = receiptPhoto; };
$('#rcGeo').onclick = () => geotag((la, ln) => { $('#rcLat').value = la.toFixed(6); $('#rcLng').value = ln.toFixed(6); suggestStore(la, ln, $('#rcStore')); });
$('#rcStore').addEventListener('change', () => fillStoreFields($('#rcStore').value.trim(), rcStoreEls()));
$('#rcSave').onclick = async () => {
  const store = $('#rcStore').value.trim(), date = $('#rcDate').value, time = $('#rcTime').value;
  const rows = rcRows().filter(r => r.product);
  if (!store || !date) return toast('Store and date are needed');
  if (!rows.length) return toast('Add at least one item');
  const bad = rows.find(r => num(r.price) == null || !num(r.quantity) || !r.unit);
  if (bad) return toast(`"${bad.product}" needs a price, size and unit`);
  const id = uuid(), cur = $('#rcCurrency').value || homeCur(), si = meta.stores[store] || {};
  await takeDailySnapshot();
  const now = nowISO();
  const newRecs = rows.map(r => { const last = latestRecordFor(r.product) || {};
    return normalise({ ...r, brand: last.brand, barcode_value: last.barcode_value, tags: last.tags, category: r.category || last.category,
      store_name: store, date, time, currency: cur, store_lat: $('#rcLat').value, store_lng: $('#rcLng').value, receipt_id: id,
      store_address_city_town: $('#rcCity').value.trim() || si.city_town, store_address_shipping: si.address_shipping, store_country: $('#rcCountry').value || si.country || settings.country, store_address_receipt: $('#rcAddress').value.trim() || si.address_receipt,
      user_email: settings.email || '', user_id: settings.userId || '', created_at: now, updated_at: now }); });
  records.push(...newRecs); storeFromRecord(newRecs[0]);
  meta.receipts[id] = { id, store, date, time, currency: cur, photo: receiptPhoto, items: newRecs.length,
    total: +newRecs.reduce((s, r) => s + effectivePrice(r) * (num(r.qty_bought) ?? 1), 0).toFixed(2), created_at: now,
    ...(pendingOcr ? { ocr: pendingOcr } : {}) };   // 3.33: method, raw text, printed total
  await saveData();
  const alerts = newRecs.flatMap(r => alertsFor(r).map(a => r.product + ': ' + a.text));
  toast(`Receipt saved: ${newRecs.length} items` + (alerts.length ? ' — ' + alerts.slice(0, 2).join(' · ') : ''), alerts.length ? 6000 : 2600);
  rcReset();
};
// ============================================================================
// OCR receipt scan (brief 3.33)
// Photo → text (on-device Tesseract.js, or AI vision with the user's own key)
// → editable review dialog → fills the Receipt form. Nothing is saved here.
// ============================================================================
const TESSERACT_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';
const OCR_MODEL_DEFAULT = 'claude-opus-5-5';
const ocrMode = () => settings.ocrMode === 'ai' ? 'ai' : 'device';
// System prompt for AI vision (also recorded in the brief proposals, 3.33)
const OCR_SYSTEM = `You read photographs of shop receipts and return their contents as structured data for a personal
shopping price tracker. Accuracy matters more than completeness: the user will review every field
before saving, so a missing value is better than a wrong one.

Rules:
- Copy what is printed. Never invent a store, address, product, price or date that is not on the receipt.
- If a value is missing, unreadable or cut off, use null and say why in "notes".
- Dates: ISO format YYYY-MM-DD. If the receipt's date order is ambiguous (03/04/26), use the store's
  country to decide and add a note.
- Times: 24-hour HH:MM.
- Money: plain numbers with a dot for decimals, no currency symbols or thousands separators
  ("1,299.50" -> 1299.50). Give the currency as an ISO 4217 code. The "$" sign is used by several
  currencies (TTD, USD, JMD, ...), so decide from the country, the address or the printed text, and
  lower "confidence" when you are guessing.
- Items: one entry per product line. Expand shop abbreviations into a plain product name in
  "product" (for example "PPR TWL 2PK" -> "Paper Towel") and keep the printed text in "printed_text".
  Put the pack size and unit (400 sheets, 1.5 kg, 2 L) in "quantity" and "unit" when printed or
  clearly part of the name.
- Discounts: if a discount, coupon or "you saved" line belongs to an item, set that item's
  "sale_price" (price paid for one pack after the discount) and leave "price" as the shelf price.
  Multi-buy deals (2 for 39.98) go in "bundle_qty" and "bundle_price".
- Leave out lines that are not products: subtotal, tax, total, change, payment, loyalty points.
  Put the receipt's subtotal, tax and total in their own fields.
- confidence: "high" when clearly printed, "medium" when partly unclear or inferred,
  "low" when it is mostly a guess.`;
const nul = t => ({ type: [t, 'null'] });
const OCR_SCHEMA = { type: 'object', additionalProperties: false, required: ['store', 'items', 'subtotal', 'tax', 'total', 'notes'], properties: {
  store: { type: 'object', additionalProperties: false, required: ['store_name','store_address_receipt','store_address_city_town','store_country','date','time','currency','confidence'], properties: {
    store_name: nul('string'), store_address_receipt: nul('string'), store_address_city_town: nul('string'),
    store_country: { ...nul('string'), description: 'ISO 3166-1 alpha-2, e.g. TT' }, date: { ...nul('string'), description: 'YYYY-MM-DD' },
    time: { ...nul('string'), description: 'HH:MM, 24 h' }, currency: { ...nul('string'), description: 'ISO 4217, e.g. TTD' }, confidence: { type: 'string', enum: ['high','medium','low'] } } },
  items: { type: 'array', items: { type: 'object', additionalProperties: false,
    required: ['printed_text','product','brand','quantity','unit','qty_bought','price','sale_price','bundle_qty','bundle_price','line_total','confidence'], properties: {
    printed_text: { type: 'string' }, product: nul('string'), brand: nul('string'), quantity: { ...nul('number'), description: 'pack size, e.g. 400' },
    unit: { ...nul('string'), description: 'sheets, g, kg, ml, L, each ...' }, qty_bought: nul('number'), price: { ...nul('number'), description: 'shelf price of one pack' },
    sale_price: { ...nul('number'), description: 'price paid for one pack after discount' }, bundle_qty: nul('number'), bundle_price: nul('number'),
    line_total: nul('number'), confidence: { type: 'string', enum: ['high','medium','low'] } } } },
  subtotal: nul('number'), tax: nul('number'), total: nul('number'), notes: { type: 'array', items: { type: 'string' } } } };

// ---- AI vision: one Messages API call; the JSON schema makes the reply always parse ----
async function aiReadReceipt(dataUrl) {
  if (!settings.ocrKey) { show('settings'); throw new Error('Add your Anthropic API key in Settings → Receipt scan'); }
  if (!settings.ocrConsent) {
    if (!confirm('AI vision sends this receipt photo to Anthropic (Claude) to be read, using your API key.\n\nOK = send it (and remember this choice) · Cancel = use on-device OCR instead')) throw Object.assign(new Error('Not sent'), { useDevice: true });
    settings.ocrConsent = true; saveSettings();
  }
  const known = uniq(records.map(r => r.product)).slice(0, 300).join('; ') || '(none yet)';
  const body = { model: settings.ocrModel || OCR_MODEL_DEFAULT, max_tokens: 8000, system: OCR_SYSTEM, fallbacks: 'default',
    output_config: { effort: 'medium', format: { type: 'json_schema', schema: OCR_SCHEMA } },
    messages: [{ role: 'user', content: [
      { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: dataUrl.split(',')[1] } },
      { type: 'text', text: `Extract this receipt. The user's home country is ${settings.country || 'unknown'} and home currency is ${homeCur()}.\nKnown product names in the user's records (use the exact spelling when an item clearly matches one): ${known}` }] }] };
  let res;
  try { res = await fetch(ANTHROPIC_URL, { method: 'POST', body: JSON.stringify(body), headers: { 'content-type': 'application/json', 'x-api-key': settings.ocrKey,
    'anthropic-version': '2023-06-01', 'anthropic-beta': 'server-side-fallback-2026-07-01', 'anthropic-dangerous-direct-browser-access': 'true' } }); }
  catch (e) { throw new Error('No connection to the AI service'); }
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(res.status === 401 ? 'The API key was not accepted (check it in Settings)' : (j.error?.message || 'AI service error ' + res.status));
  if (j.stop_reason === 'refusal') throw new Error('The AI service declined this photo');
  if (j.stop_reason === 'max_tokens') throw new Error('The receipt was too long for one reply');
  const t = (j.content || []).find(b => b.type === 'text'); if (!t) throw new Error('The AI reply had no text');
  const out = JSON.parse(t.text); out.raw = rawFromResult(out); out.method = 'AI vision (' + (j.model || body.model) + ')'; return out;
}
function rawFromResult(o) { return [o.store?.store_name, o.store?.store_address_receipt, o.store?.date, ...(o.items || []).map(i => `${i.printed_text}  ${i.line_total ?? ''}`), 'TOTAL ' + (o.total ?? '')].filter(Boolean).join('\n'); }

// ---- On-device: Tesseract.js text lines, then the rule-based parser below ----
async function deviceReadReceipt(dataUrl) {
  await loadScript(TESSERACT_URL);
  const { data } = await Tesseract.recognize(dataUrl, 'eng', { logger: m => { if (m.status) $('#ocrStatus').textContent = `Reading on this device: ${m.status} ${m.progress ? Math.round(m.progress * 100) + '%' : ''}`; } });
  const lines = (data.lines && data.lines.length ? data.lines.map(l => ({ text: l.text.trim(), confidence: l.confidence })) : String(data.text || '').split(/\r?\n/).map(t => ({ text: t.trim(), confidence: data.confidence ?? 70 }))).filter(l => l.text);
  const out = parseReceiptText(lines); out.method = 'On-device (Tesseract.js)'; return out;
}
const confOf = c => c == null ? 'medium' : c >= 80 ? 'high' : c >= 60 ? 'medium' : 'low';
const MONEY_RE = /(-?\d{1,6}(?:,\d{3})*[.,]\d{2})(?!\d)/g;
const toNum = s => s == null ? null : +String(s).replace(/,(?=\d{3}\b)/g, '').replace(',', '.');
const NON_ITEM = /\b(sub\s*-?\s*total|total|tax|vat|change|cash|card|visa|master|debit|credit|tender|balance|paid|amount due|points|loyalty|thank|receipt|invoice|cashier|register|tel|phone|www|vat no|items?\s+sold)\b/i;
const DISCOUNT = /\b(disc(ount)?|saving|you saved|coupon|promo|less|off)\b/i;
const SIZE_RE = /(\d+(?:\.\d+)?)\s*(kg|g|gm|mg|ml|l|ltr|lb|lbs|oz|fl\s*oz|sheets?|shts?|rolls?|ct|pk|pack|each|ea)\b/i;
const UNIT_MAP = { gm:'g', ltr:'L', l:'L', lbs:'lb', sht:'sheets', shts:'sheets', sheet:'sheets', roll:'rolls', ct:'each', ea:'each', pk:'pack' };
// parseReceiptText(): [{text, confidence}] → the same shape as the AI reply
function parseReceiptText(lines) {
  const notes = [], items = [], raw = lines.map(l => l.text).join('\n'), text = raw.toUpperCase();
  let subtotal = null, tax = null, total = null, date = null, time = null;
  // date: 2026-12-05 · 05/12/2026 · 12/05/26 · 05-DEC-2026
  const M = { JAN:1, FEB:2, MAR:3, APR:4, MAY:5, JUN:6, JUL:7, AUG:8, SEP:9, OCT:10, NOV:11, DEC:12 };
  const pad = n => String(n).padStart(2, '0'), yr = y => +y < 100 ? 2000 + +y : +y;
  let m;
  if ((m = text.match(/\b(20\d\d)[-/.](\d{1,2})[-/.](\d{1,2})\b/))) date = `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
  else if ((m = text.match(/\b(\d{1,2})[-/ ]?(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)[A-Z]*[-/ ,]*(\d{2,4})\b/))) date = `${yr(m[3])}-${pad(M[m[2]])}-${pad(m[1])}`;
  else if ((m = text.match(/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})\b/))) {
    let a = +m[1], b = +m[2]; const us = (settings.country || '') === 'US';
    let d = us ? b : a, mo = us ? a : b; if (mo > 12 && d <= 12) [d, mo] = [mo, d];
    if (a <= 12 && b <= 12 && a !== b) notes.push(`Date ${m[0]} could be day/month or month/day; read as ${us ? 'month/day' : 'day/month'} — please check.`);
    if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) date = `${yr(m[3])}-${pad(mo)}-${pad(d)}`;
  }
  if ((m = text.match(/\b(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?\b/))) { let hh = +m[1]; if (m[3] === 'PM' && hh < 12) hh += 12; if (m[3] === 'AM' && hh === 12) hh = 0; if (hh < 24) time = `${pad(hh)}:${m[2]}`; }
  const curM = text.match(/\b(TTD|USD|JMD|BBD|XCD|GYD|EUR|GBP|CAD)\b/) || (/TT\$/.test(text) ? ['', 'TTD'] : null);
  const currency = curM ? curM[1] : homeCur(); if (!curM) notes.push(`Currency not printed; ${currency} (your home currency) assumed.`);
  // header: first lines before the first price line
  const firstPrice = lines.findIndex(l => (l.text.match(MONEY_RE) || []).length && !/\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}/.test(l.text));
  const head = lines.slice(0, firstPrice < 0 ? 4 : Math.min(firstPrice, 5)).filter(l => /[A-Za-z]{2}/.test(l.text) && !/\b(tel|phone|vat|www|receipt|invoice|cashier|date|time)\b/i.test(l.text) && !/\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}|\d{1,2}:\d{2}/.test(l.text));
  const storeLine = head[0], addrLines = head.slice(1, 3);
  const address = addrLines.map(l => l.text).join(', ') || null;
  const city = address ? (address.split(',').map(s => s.trim()).filter(s => /^[A-Za-z .'-]{3,}$/.test(s)).pop() || null) : null;
  for (let i = Math.max(firstPrice, 0); i < lines.length; i++) {
    const l = lines[i], t = l.text, amounts = [...t.matchAll(MONEY_RE)].map(a => toNum(a[1]));
    if (!amounts.length) continue;
    const last = amounts[amounts.length - 1];
    if (/sub\s*-?\s*total/i.test(t)) { subtotal = last; continue; }
    if (/\b(tax|vat)\b/i.test(t) && !/total/i.test(t)) { tax = last; continue; }
    if (/\b(total|amount due|balance due)\b/i.test(t)) { if (total == null) total = last; continue; }
    const qtyAt = t.match(/(\d+(?:\.\d+)?)\s*(?:@|[xX×])\s*(\d+[.,]\d{2})/);
    const name = t.replace(MONEY_RE, '').replace(/(\d+(?:\.\d+)?)\s*(?:@|[xX×])\s*/, '').replace(/\s+[A-Z]$/, '').replace(/[*#$]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (DISCOUNT.test(t) || last < 0) {   // a discount line belongs to the item above it
      const it = items[items.length - 1]; if (it) { const q = it.qty_bought || 1, off = Math.abs(last); it.sale_price = +(((it.line_total ?? it.price * q) - off) / q).toFixed(4); it.line_total = +((it.line_total ?? it.price * q) - off).toFixed(2); }
      continue;
    }
    if (NON_ITEM.test(t)) continue;
    if (!/[A-Za-z]{2}/.test(name)) {   // "2 @ 5.99   11.98" on its own line: quantity for the item above
      const it = items[items.length - 1]; if (it && qtyAt) { it.qty_bought = +qtyAt[1]; it.price = toNum(qtyAt[2]); it.line_total = last; } continue;
    }
    const sizes = [...name.matchAll(new RegExp(SIZE_RE.source, 'gi'))], size = sizes[sizes.length - 1];   // "2PK 400SHT" → 400 sheets
    const unit = size ? (UNIT_MAP[size[2].toLowerCase().replace(/\s+/g, ' ')] || size[2].toLowerCase()) : null;
    const qb = qtyAt ? +qtyAt[1] : 1, price = qtyAt ? toNum(qtyAt[2]) : +(last / qb).toFixed(2);
    items.push({ printed_text: t, product: name.replace(new RegExp(SIZE_RE.source, 'gi'), '').replace(/\s+/g, ' ').trim() || name, brand: null, quantity: size ? +size[1] : null, unit,
      qty_bought: qb, price, sale_price: null, bundle_qty: null, bundle_price: null, line_total: last, confidence: confOf(l.confidence) });
  }
  if (!items.length) notes.push('No item lines were recognised; add them by hand or try a sharper photo.');
  return { store: { store_name: storeLine ? storeLine.text.replace(/[^A-Za-z0-9&'. -]/g, '').trim() : null, store_address_receipt: address, store_address_city_town: city,
    store_country: settings.country || null, date, time, currency, confidence: storeLine ? confOf(storeLine.confidence) : 'low' },
    items, subtotal, tax, total, notes, raw };
}

// ---- Matching scanned names to known products and synonyms (2.15) ----
function ocrCandidates(name) {
  const known = uniq(records.map(r => r.product)); if (!name) return [];
  return known.map(k => ({ k, s: normName(k) === normName(name) ? 3 : namesSimilar(name, k) ? 2 : matchScore(name, k) + matchScore(k, name) * 0.5 }))
    .filter(x => x.s >= 0.75).sort((a, b) => b.s - a.s).slice(0, 5).map(x => x.k);
}

// ---- Review dialog ----
const OC_COLS = [['printed_text','Printed','text'],['product','Product','text'],['match','Matched to','match'],['brand','Brand','text'],['quantity','Size','number'],['unit','Unit','text'],
  ['qty_bought','Packs','number'],['price','Price','number'],['sale_price','Sale','number'],['bundle_price','Bundle price','number'],['bundle_qty','Bundle qty','number'],['line_total','Line total','number']];
let ocrResult = null;
function ocAddLine(it = {}) {
  const low = it.confidence && it.confidence !== 'high', cands = ocrCandidates(it.product || it.printed_text);
  const tr = document.createElement('tr'); if (it.confidence) tr.dataset.conf = it.confidence;
  tr.innerHTML = OC_COLS.map(([f, l, t]) => {
    if (t === 'match') return `<td><select data-o="match" aria-label="${l}" title="Known product with a similar name (brief 2.15)"><option value="">(new product)</option>${cands.map((c, i) => `<option value="${esc(c)}" ${i === 0 ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></td>`;
    const v = it[f] ?? (f === 'qty_bought' ? 1 : ''), unsure = low && v !== '' && f !== 'printed_text';
    return `<td><input data-o="${f}" type="${t}" ${t === 'number' ? 'step="any" min="0"' : ''} ${f === 'printed_text' ? 'readonly' : ''} aria-label="${l}" title="${l}" value="${esc(v)}" class="${unsure || (low && f === 'product') ? 'lowconf' : ''}" style="min-width:${f === 'product' || f === 'printed_text' ? 130 : 64}px"></td>`; }).join('') +
    '<td><button type="button" class="btn small danger" data-ocrm aria-label="Delete line" title="Delete this line">✕</button></td>';
  const sel = $('[data-o=match]', tr); if (sel.value) $('[data-o=product]', tr).value = sel.value;
  $('#ocrItems').append(tr);
}
function ocRows() { return $$('#ocrItems tr').slice(1).map(tr => Object.fromEntries($$('input,select', tr).map(i => [i.dataset.o, i.value.trim()]))); }
function ocCheckTotals() {
  const rows = ocRows().filter(r => r.product || r.line_total), sum = +rows.reduce((s, r) => s + (num(r.line_total) ?? (effectivePrice(applyBundle({ ...r })) || 0) * (num(r.qty_bought) ?? 1)), 0).toFixed(2);
  const tot = ocrResult?.total, cur = $('#ocCurrency').value, el = $('#ocTotals');
  if (tot == null) { el.textContent = `Lines add up to ${money(sum, cur)}. No total was read from the receipt.`; el.style.color = 'var(--warn)'; return; }
  const ok = Math.abs(sum - tot) < 0.015 || (ocrResult.tax != null && Math.abs(sum + ocrResult.tax - tot) < 0.015);
  el.textContent = ok ? `✓ Lines add up to the receipt total (${money(tot, cur)}).` : `⚠ Lines add up to ${money(sum, cur)} but the receipt total is ${money(tot, cur)} (difference ${money(Math.abs(sum - tot), cur)}). Check for a missing or misread line.`;
  el.style.color = ok ? 'var(--good)' : 'var(--bad)'; el.dataset.ok = ok ? '1' : '0';
}
function openOcrReview(res) {
  ocrResult = res; const s = res.store || {}, low = s.confidence && s.confidence !== 'high';
  $('#ocrSource').textContent = 'Read by: ' + res.method;
  $('#ocStore').value = s.store_name || ''; $('#ocAddress').value = s.store_address_receipt || ''; $('#ocCity').value = s.store_address_city_town || '';
  countryOptions($('#ocCountry'), (s.store_country || settings.country || '').toUpperCase(), '(not set)');
  $('#ocDate').value = /^\d{4}-\d\d-\d\d$/.test(s.date || '') ? s.date : ''; $('#ocTime').value = /^\d\d:\d\d$/.test(s.time || '') ? s.time : '';
  fillCurrencySelect($('#ocCurrency'), normCurrency(s.currency) || homeCur());
  ['#ocStore','#ocAddress','#ocCity','#ocDate','#ocTime'].forEach(id => $(id).classList.toggle('lowconf', !!low || !$(id).value));
  $('#ocrItems').innerHTML = '<tr>' + OC_COLS.map(c => `<th>${c[1]}</th>`).join('') + '<th></th></tr>';
  (res.items || []).forEach(ocAddLine);
  $('#ocRaw').textContent = res.raw || ''; $('#ocNotes').innerHTML = (res.notes || []).map(n => `<li>${esc(n)}</li>`).join('');
  ocCheckTotals(); applyTips($('#ocrDialog')); $('#ocrDialog').showModal();
}
$('#ocrItems').addEventListener('click', e => { if (e.target.closest('[data-ocrm]')) { e.target.closest('tr').remove(); ocCheckTotals(); } });
$('#ocrItems').addEventListener('input', e => { e.target.classList.remove('lowconf'); ocCheckTotals(); });
$('#ocrItems').addEventListener('change', e => { if (e.target.dataset.o === 'match' && e.target.value) $('[data-o=product]', e.target.closest('tr')).value = e.target.value; });
$('#ocrDialog').addEventListener('input', e => { if (e.target.closest('.grid')) e.target.classList.remove('lowconf'); });
$('#ocAddLine').onclick = () => { ocAddLine({}); ocCheckTotals(); };
$('#ocCancel').onclick = () => $('#ocrDialog').close();
// Fill the Receipt form with the reviewed values (the user then presses Save receipt)
$('#ocFill').onclick = () => {
  const rows = ocRows().filter(r => r.product);
  $('#rcStore').value = $('#ocStore').value.trim(); $('#rcAddress').value = $('#ocAddress').value.trim(); $('#rcCity').value = $('#ocCity').value.trim();
  $('#rcCountry').value = $('#ocCountry').value; if ($('#ocDate').value) $('#rcDate').value = $('#ocDate').value; $('#rcTime').value = $('#ocTime').value;
  fillCurrencySelect($('#rcCurrency'), $('#ocCurrency').value);
  fillStoreFields($('#rcStore').value, rcStoreEls());
  rcHeader();
  rows.forEach(r => { const last = latestRecordFor(r.product) || {}, q = num(r.qty_bought) ?? 1;
    const price = num(r.price) ?? (num(r.line_total) != null ? +(num(r.line_total) / q).toFixed(2) : null);
    rcAddRow({ product: r.product, brand: r.brand || last.brand || '', category: last.category || '', price: price ?? '', sale_price: r.sale_price, bundle_price: r.bundle_price, bundle_qty: r.bundle_qty,
      quantity: r.quantity || last.quantity || '', unit: r.unit || last.unit || '', qty_bought: q }); });
  if (!rows.length) rcAddRow();
  pendingOcr = { method: ocrResult.method, text: ocrResult.raw || '', printed_total: ocrResult.total ?? null, at: nowISO() };
  $('#ocrDialog').close(); rcTotal();
  toast(`${rows.length} item(s) filled in — check sizes and units, then press Save receipt`, 5000);
};
async function runOcr(file) {
  const st = $('#ocrStatus'); st.textContent = 'Preparing the photo…';
  const photo = await shrinkImage(file, 1600); receiptPhoto = await shrinkImage(file, 1200); $('#imgReceipt').src = receiptPhoto;
  let res = null;
  if (ocrMode() === 'ai') {
    st.textContent = 'Sending the photo to AI vision…';
    try { res = await aiReadReceipt(photo); }
    catch (e) { if (!e.useDevice) toast('AI scan failed: ' + e.message + ' — trying on-device OCR', 6000); }
  }
  if (!res) {
    st.textContent = 'Reading on this device (the first time downloads the OCR engine)…';
    try { res = await deviceReadReceipt(photo); }
    catch (e) { st.textContent = 'OCR could not run: ' + e.message + '. Enter the items by hand.'; return; }
  }
  st.textContent = `Read ${res.items?.length || 0} line(s). Check them in the review screen.`;
  openOcrReview(res);
}
$('#ocrCam').onchange = $('#ocrPick').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) runOcr(f); };
function renderOcrInfo() { $('#ocrInfo').textContent = `Method: ${ocrMode() === 'ai' ? 'AI vision (Claude' + (settings.ocrKey ? '' : ' — add your API key in Settings') + ')' : 'On-device'} · change in Settings → Receipt scan. You check every field before anything is saved.`; }
// Settings → Receipt scan
function showOcrSettings() { $('#sOcrMode').value = ocrMode(); $('#sOcrKey').value = settings.ocrKey || ''; $('#sOcrModel').value = settings.ocrModel || OCR_MODEL_DEFAULT; $('#sOcrConsent').checked = !!settings.ocrConsent; $('#sOcrInfo').textContent = ''; }
$('#sOcrSave').onclick = () => {
  settings.ocrMode = $('#sOcrMode').value; settings.ocrKey = $('#sOcrKey').value.trim(); settings.ocrModel = $('#sOcrModel').value.trim() || OCR_MODEL_DEFAULT; settings.ocrConsent = $('#sOcrConsent').checked;
  saveSettings(); renderOcrInfo(); $('#sOcrInfo').textContent = settings.ocrMode === 'ai' && !settings.ocrKey ? 'AI vision needs an API key' : 'Saved'; toast('OCR settings saved');
};
$('#sOcrForget').onclick = () => { delete settings.ocrKey; settings.ocrConsent = false; saveSettings(); showOcrSettings(); renderOcrInfo(); toast('API key removed from this browser'); };
function renderReceiptPast() {
  const list = Object.values(meta.receipts).sort((a,b) => (b.date + b.created_at).localeCompare(a.date + a.created_at));
  renderOcrInfo();
  $('#rcPast').innerHTML = list.length ? '<tr><th></th><th>Date</th><th>Store</th><th class="num">Items</th><th class="num">Total</th><th></th></tr>' +
    list.map(r => `<tr><td>${r.photo ? `<a href="${r.photo}" target="_blank" rel="noopener"><img src="${r.photo}" alt="Receipt" style="width:40px;height:40px;object-fit:cover;border-radius:5px"></a>` : ''}</td>
      <td>${esc(r.date)} ${esc(r.time || '')}</td><td>${esc(r.store)}</td><td class="num">${records.filter(x => x.receipt_id === r.id).length}</td><td class="num">${money(r.total, r.currency)}</td>
      <td><button class="btn small" data-rcview="${esc(r.id)}">Show items</button></td></tr>`).join('') : '<tr><td class="muted">No receipts yet.</td></tr>';
}
$('#rcPast').onclick = e => { const b = e.target.closest('[data-rcview]'); if (!b) return; show('records'); $('#recSearch').value = 'receipt:' + b.dataset.rcview; renderRecords(); };

// ============================================================================
// Records list (brief 1.4, 3.17)
// ============================================================================
function isIncomplete(r) { return FILLABLE.some(f => !r[f]); }
function renderRecords() {
  const raw = $('#recSearch').value.trim().toLowerCase(), mode = $('#recFilter').value;
  const rcId = raw.startsWith('receipt:') ? raw.slice(8) : null, q = rcId ? '' : raw;
  const list = view().filter(r => (mode !== 'incomplete' || isIncomplete(r)) && (!rcId || r.receipt_id === rcId) &&
    (!q || [r.product, r.brand, r.store_name, r.barcode_value, r.notes, r.tags, r.category, r.store_address_city_town, countryName(r.store_country)].some(v => (v||'').toLowerCase().includes(q))))
    .map(r => ({ r, al: alertsFor(r) })).filter(x => mode !== 'alerts' || x.al.length)
    .sort((a,b) => (b.r.date + b.r.time).localeCompare(a.r.date + a.r.time) || b.r.updated_at.localeCompare(a.r.updated_at));
  $('#recCount').textContent = `${list.length} of ${records.length} records` + (list.length > 500 ? ' (first 500 shown)' : '');
  recShown = list.slice(0, 500).map(x => x.r.id);
  $('#recTable').innerHTML = '<tr><th><span class="sr-only">Select</span></th><th></th><th>Date</th><th>Product</th><th>Store</th><th class="num">Price</th><th class="num">Size</th><th class="num">Std cost</th><th></th></tr>' +
    list.slice(0, 500).map(({ r, al }) => { const src = imgSrc(r.product_photo); return `<tr>
      <td><input type="checkbox" data-sel="${r.id}" ${recSelected.has(r.id) ? 'checked' : ''} aria-label="Select ${esc(r.product)} ${esc(r.date)}" title="Tick to include this record's photos when saving"></td>
      <td>${src ? `<img src="${src}" alt="" style="width:36px;height:36px;object-fit:cover;border-radius:5px">` : ''}</td>
      <td>${esc(r.date)}${r.time ? `<div class="muted">${esc(r.time)}</div>` : ''}${r.receipt_id ? ' <span title="From a receipt">🧾</span>' : ''}</td>
      <td>${esc(r.product)}<div class="muted">${esc([r.brand, r.category, r.tags].filter(Boolean).join(' · '))}</div>
        ${isIncomplete(r) ? `<span class="pill" title="Missing: ${FILLABLE.filter(f => !r[f]).join(', ')}">fill in</span>` : ''} ${badges(al)}</td>
      <td>${esc(r.store_name)}<div class="muted">${esc([r.store_address_city_town, countryName(r.store_country)].filter(Boolean).join(', '))}</div></td>
      <td class="num">${money(num(r.price), curOf(r))}${isDiscounted(r) ? `<div style="color:var(--sale)">${money(num(r.sale_price), curOf(r))} ${r.bundle_qty ? `(bundle ${esc(r.bundle_qty)})` : 'sale'}</div>` : ''}${r.qty_bought ? `<div class="muted">× ${esc(r.qty_bought)}</div>` : ''}</td>
      <td class="num">${esc(r.quantity)} ${esc(r.unit)}</td>
      <td class="num">${fmtUnit(stdCost(r))}<div class="muted">per ${esc(unitInfo(r.unit).per)}</div></td>
      <td><div class="row" style="flex-wrap:nowrap"><button class="btn small" data-view="${r.id}">👁 View</button><button class="btn small" data-edit="${r.id}">Edit</button><button class="btn small" data-dup="${r.id}">⧉ Duplicate</button></div></td></tr>`; }).join('');
  applyTips($('#recTable')); updateSelUI();
}
$('#recSearch').oninput = renderRecords; $('#recFilter').onchange = renderRecords;
$('#recTable').onclick = e => {
  const b = e.target.closest('[data-edit]'), d = e.target.closest('[data-dup]'), v = e.target.closest('[data-view]');
  if (v) viewRecord(v.dataset.view); if (b) editRecord(b.dataset.edit); if (d) duplicateIntoForm(records.find(r => r.id === d.dataset.dup));
};
// ---- Select records and save their photos to a folder (brief 3.30) ----
const recSelected = new Set(); let recShown = [];
$('#recTable').addEventListener('change', e => { const id = e.target.dataset.sel; if (!id) return; e.target.checked ? recSelected.add(id) : recSelected.delete(id); updateSelUI(); });
function updateSelUI() {
  for (const id of [...recSelected]) if (!records.some(r => r.id === id)) recSelected.delete(id);
  const all = recShown.length && recShown.every(id => recSelected.has(id)), n = recSelected.size;
  $('#recSelAll').textContent = all ? '☐ Select none' : '☑ Select all shown';
  const imgs = n ? selectedImages().length : 0;
  $('#recSaveImgs').textContent = `🖼 Save photos of ticked (${n})`; $('#recSaveImgs').disabled = !n;
  $('#recSelInfo').textContent = n ? `${n} record(s) ticked · ${imgs} photo(s)` : '';
}
$('#recSelAll').onclick = () => {
  const all = recShown.length && recShown.every(id => recSelected.has(id));
  recShown.forEach(id => all ? recSelected.delete(id) : recSelected.add(id)); renderRecords();
};
// Short description for a file name: product_brand_store_date_photo-type, underscores for spaces
const descPart = s => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9.-]+/g, '_').replace(/^_+|_+$/g, '');
function imageFileName(r, field) {
  const label = IMAGE_FIELDS.find(f => f[0] === field)[1];
  return [r.product, r.brand, r.store_name, r.date, label].map(descPart).filter(Boolean).join('_').slice(0, 120) + '.jpg';
}
function selectedImages() {
  const out = [], used = new Set();
  for (const r of records.filter(x => recSelected.has(x.id))) for (const [f] of IMAGE_FIELDS) {
    const v = r[f]; if (!v) continue; const src = imgSrc(v);
    const base = imageFileName(r, f).slice(0, -4); let name = base + '.jpg', i = 2; while (used.has(name)) name = `${base}_${i++}.jpg`; used.add(name);
    out.push({ name, src, missing: !src });
  }
  return out;
}
$('#recSaveImgs').onclick = async () => {
  const list = selectedImages(), ok = list.filter(x => !x.missing), miss = list.length - ok.length;
  if (!ok.length) return toast(list.length ? 'The photos of the ticked records are JPEG files that are not on this device' : 'The ticked records have no photos');
  try {
    if ('showDirectoryPicker' in window) {
      // The folder picker lets you browse to a folder or make a new one
      const dir = await showDirectoryPicker({ id: 'spt-photos', mode: 'readwrite', startIn: 'pictures' });
      for (const x of ok) { const fh = await dir.getFileHandle(x.name, { create: true }); const w = await fh.createWritable(); await w.write(dataUrlToBlob(x.src)); await w.close(); }
      toast(`Saved ${ok.length} photo(s) to "${dir.name}"` + (miss ? ` · ${miss} not on this device` : ''), 5000);
    } else {
      // Browsers without a folder picker get one ZIP of the photos
      const files = []; for (const x of ok) files.push({ name: x.name, data: new Uint8Array(await dataUrlToBlob(x.src).arrayBuffer()) });
      download(makeZip(files), `ShoppingPriceTracker_Photos_${fileStamp()}.zip`);
      toast(`This browser cannot pick a folder — ${ok.length} photo(s) downloaded as a ZIP` + (miss ? ` · ${miss} not on this device` : ''), 6000);
    }
  } catch (e) { if (e.name !== 'AbortError') toast('Could not save the photos: ' + e.message, 5000); }
};

// ============================================================================
// View one record (brief 2.13): every field and every photo, large
// ============================================================================
const VIEW_GROUPS = [['Product', ['product','brand','category','tags','barcode_value','quantity','unit']],
  ['Price', ['price','currency','sale_price','bundle_price','bundle_qty','bundle_discount','cost_per_unit','qty_bought','other_currency','price_in_other_currency']],
  ['Store and time', ['store_name','store_address_city_town','store_country','store_address_shipping','store_address_receipt','store_lat','store_lng','date','time']],
  ['Other', ['user_email','user_id','receipt_id','notes','created_at','updated_at','id']]];
const fieldLabel = f => ({ store_country:'Country', store_address_city_town:'City / town', store_address_shipping:'Shipping address', store_address_receipt:'Address on receipt',
  store_lat:'Latitude', store_lng:'Longitude', qty_bought:'Packs bought', other_currency:'Shown in', price_in_other_currency:'Price in other currency', barcode_value:'Barcode' }[f] || (f[0].toUpperCase() + f.slice(1)).replace(/_/g, ' '));
let viewingId = null;
function viewRecord(id) {
  const r = records.find(x => x.id === id); if (!r) return; viewingId = id;
  let names = {}; try { names = JSON.parse(r.image_names || '{}') || {}; } catch {}
  const val = f => f === 'store_country' ? countryName(r[f]) : ['price','sale_price','bundle_price'].includes(f) && r[f] !== '' ? money(num(r[f]), curOf(r)) : r[f];
  $('#viewTitle').textContent = `${r.product}${r.brand ? ' · ' + r.brand : ''}`;
  const photos = IMAGE_FIELDS.filter(([f]) => r[f]).map(([f, label]) => { const src = imgSrc(r[f]);
    return `<figure style="margin:0"><figcaption class="muted">${esc(label)}${names[f] ? ' · ' + esc(names[f]) : ''}</figcaption>
      ${src ? `<a href="${src}" target="_blank" rel="noopener" title="Open full size"><img src="${src}" alt="${esc(label)} photo of ${esc(r.product)}" style="width:100%; max-height:260px; object-fit:contain; border:1px solid var(--line); border-radius:8px; background:var(--bg)"></a>`
        : `<p class="muted">JPEG file ${esc(r[f].slice(5))} is not on this device.</p>`}</figure>`; }).join('');
  $('#viewBody').innerHTML = (photos ? `<h3 style="margin-top:0">Photos</h3><div class="imgslots" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">${photos}</div>` : '<p class="muted">No photos for this record.</p>') +
    (bundleText(r) ? `<p style="color:var(--sale)">${esc(bundleText(r))}</p>` : '') + badges(alertsFor(r)) +
    VIEW_GROUPS.map(([g, fs]) => `<h3>${g}</h3><table>${fs.filter(f => r[f] !== '' && r[f] != null).map(f => `<tr><th style="width:40%">${esc(fieldLabel(f))}</th><td>${esc(val(f))}</td></tr>`).join('')}</table>`).join('') +
    `<p class="muted">Standard cost: ${fmtUnit(stdCost(r))} per ${esc(unitInfo(r.unit).per)}</p>`;
  $('#viewDialog').showModal(); $('#viewClose').focus();
}
$('#viewClose').onclick = () => $('#viewDialog').close();
$('#viewEdit').onclick = () => { $('#viewDialog').close(); editRecord(viewingId); };
$('#viewDup').onclick = () => { $('#viewDialog').close(); duplicateIntoForm(records.find(r => r.id === viewingId)); };
$('#btnBulk').onclick = async () => {
  const k = $('#bulkProduct').value, f = $('#bulkField').value, v = $('#bulkValue').value.trim();
  if (!k || !v) return toast('Pick a product and type a value');
  checkpoint('bulk fill ' + f); await takeDailySnapshot();
  let n = 0; records.forEach(r => { if (productKey(r) === k && !r[f]) { r[f] = v; r.updated_at = nowISO(); n++; } });
  records = records.map(normalise); await saveData(); toast(`Filled ${f} on ${n} record(s)`, 7000, { label:'Undo', fn: undo });
};

// ============================================================================
// Shared pickers
// ============================================================================
function uniq(arr) { return [...new Set(arr.filter(Boolean))].sort((a,b) => String(a).localeCompare(String(b))); }
function productKeys(list = view()) { return uniq(list.map(productKey)).sort((a,b) => productLabel(a).localeCompare(productLabel(b))); }
function fillSelect(sel, opts, keep = true, first) {
  const old = sel.value;
  sel.innerHTML = (first != null ? `<option value="">${esc(first)}</option>` : '') + opts.map(([v,l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('');
  if (keep && opts.some(([v]) => v === old)) sel.value = old;
}
function refreshCurrencyPickers() {
  fillCurrencySelect(form.currency, form.currency.value || homeCur()); fillCurrencySelect(form.other_currency, form.other_currency.value, '(none)');
  fillCurrencySelect($('#rcCurrency'), $('#rcCurrency').value || homeCur()); updateCPU();
}
function refreshPickers() {
  const cats = uniq(records.map(r => r.category)); fillSelect($('#gCategory'), [...cats.map(c => [c,c]), ...(records.some(r => !r.category) ? [['(none)','(no category)']] : [])], true, 'All');
  const users = new Map(); records.forEach(r => { const k = userKey(r); if (k && !users.has(k)) users.set(k, r.user_email || k.slice(0, 8)); });
  fillSelect($('#gUser'), [...users].map(([k,l]) => [k,l]), true, 'All');
  fillSelect($('#gCurrency'), uniq(records.map(curOf)).map(c => [c,c]), true, 'All');
  $('#gUser').parentElement.hidden = users.size < 2; $('#gCurrency').parentElement.hidden = uniq(records.map(curOf)).length < 2;
  const keys = productKeys().map(k => [k, productLabel(k)]);
  ['#hProduct','#cProduct','#bulkProduct','#bProduct'].forEach(s => fillSelect($(s), keys));
  const dl = (id, vals) => $(id).innerHTML = uniq(vals).map(v => `<option value="${esc(v)}">`).join('');
  dl('#dlProducts', records.map(r => r.product)); dl('#dlBrands', records.map(r => r.brand));
  dl('#dlStores', storeNames()); dl('#dlUnits', ['sheets','rolls','g','kg','oz','lb','ml','L','fl oz','each','pack', ...records.map(r => r.unit)]);
  dl('#dlCategories', [...DEFAULT_CATEGORIES, ...meta.categories, ...records.map(r => r.category)]);
}

// ============================================================================
// Charts — dependency-free SVG line and stacked-bar charts
// ============================================================================
const PALETTE = ['#1f6feb','#d1495b','#2a9d8f','#e9a23b','#7b5ea7','#3d405b','#43aa8b','#f3722c','#577590','#b5179e'];
const SALE_COLOR = '#d9480f';
const SVG_TXT = 'font-size="11" fill="currentColor" opacity=".75"';
function lineChart(el, legendEl, series, yLabel, extraLegend = []) {
  const pts = series.flatMap(s => s.points);
  if (!pts.length) { el.innerHTML = '<p class="muted">No data for this selection yet.</p>'; legendEl.innerHTML = ''; return; }
  const W = 860, H = 340, L = 84, R = 16, T = 16, B = 44;
  const xs = pts.map(p => p.t), ys = pts.map(p => p.y);
  let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x0 === x1) { x0 -= 864e5; x1 += 864e5; }
  let y0 = Math.min(...ys), y1 = Math.max(...ys); const pad = (y1 - y0) * 0.1 || Math.abs(y1) * 0.1 || 1; y0 = Math.max(0, y0 - pad); y1 += pad;
  const sx = t => L + (t - x0) / (x1 - x0) * (W - L - R), sy = v => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
  let g = '';
  for (let i = 0; i <= 5; i++) { const v = y0 + (y1 - y0) * i / 5, y = sy(v);
    g += `<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".12"/><text x="${L-6}" y="${y+4}" text-anchor="end" ${SVG_TXT}>${fmtUnit(v)}</text>`; }
  for (let i = 0; i <= 5; i++) { const t = x0 + (x1 - x0) * i / 5;
    g += `<text x="${sx(t)}" y="${H-B+18}" text-anchor="${i === 0 ? 'start' : i === 5 ? 'end' : 'middle'}" ${SVG_TXT}>${new Date(t).toISOString().slice(0,10)}</text>`; }
  g += `<text x="14" y="${(H-B)/2}" transform="rotate(-90 14 ${(H-B)/2})" text-anchor="middle" ${SVG_TXT}>${esc(yLabel)}</text>`;
  series.forEach((s, i) => {
    const c = s.color || PALETTE[i % PALETTE.length], p = s.points.slice().sort((a,b) => a.t - b.t);
    if (p.length > 1) g += `<polyline fill="none" stroke="${c}" stroke-width="${s.width || 2.2}" ${s.dash ? 'stroke-dasharray="6 5"' : ''} ${s.opacity ? `opacity="${s.opacity}"` : ''} points="${p.map(q => sx(q.t)+','+sy(q.y)).join(' ')}"/>`;
    if (!s.noDots) g += p.map(q => `<circle cx="${sx(q.t)}" cy="${sy(q.y)}" r="${q.color ? 5 : 4}" fill="${q.color || c}" ${q.color ? 'data-sale="1"' : ''}><title>${esc(s.name)}\n${new Date(q.t).toISOString().slice(0,10)}: ${fmtUnit(q.y)}${q.note ? '\n' + esc(q.note) : ''}</title></circle>`).join('');
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(yLabel)} chart">${g}</svg>`;
  legendEl.innerHTML = series.map((s, i) => `<span><i style="background:${s.color || PALETTE[i % PALETTE.length]}"></i>${esc(s.name)}${s.points.length && !s.noCount ? ` (${s.points.length})` : ''}</span>`).join('') +
    extraLegend.map(x => `<span><i style="background:${x.color}; border-radius:50%; width:10px; height:10px"></i>${esc(x.name)}</span>`).join('');
}
function barChart(el, legendEl, labels, stacks, yLabel) {
  const totals = labels.map((_, i) => stacks.reduce((s, k) => s + (k.values[i] || 0), 0));
  if (!labels.length || !Math.max(...totals)) { el.innerHTML = '<p class="muted">No data for this selection yet.</p>'; legendEl.innerHTML = ''; return; }
  const W = 860, H = 320, L = 70, R = 10, T = 14, B = 52, y1 = Math.max(...totals) * 1.1;
  const bw = (W - L - R) / labels.length, sy = v => T + (1 - v / y1) * (H - T - B);
  let g = '';
  for (let i = 0; i <= 4; i++) { const v = y1 * i / 4, y = sy(v); g += `<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".12"/><text x="${L-6}" y="${y+4}" text-anchor="end" ${SVG_TXT}>${v.toFixed(0)}</text>`; }
  const every = Math.ceil(labels.length / 12);
  labels.forEach((lab, i) => {
    let base = 0; const x = L + i * bw + bw * 0.15, w = bw * 0.7;
    stacks.forEach((s, j) => { const v = s.values[i] || 0; if (!v) return; const y = sy(base + v), h = sy(base) - y;
      g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${PALETTE[j % PALETTE.length]}"><title>${esc(lab)} · ${esc(s.name)}: ${v.toFixed(2)}</title></rect>`; base += v; });
    if (i % every === 0) g += `<text x="${x + w/2}" y="${H-B+16}" text-anchor="middle" ${SVG_TXT}>${esc(lab)}</text>`;
  });
  g += `<text x="14" y="${(H-B)/2}" transform="rotate(-90 14 ${(H-B)/2})" text-anchor="middle" ${SVG_TXT}>${esc(yLabel)}</text>`;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(yLabel)} chart">${g}</svg>`;
  legendEl.innerHTML = stacks.map((s, j) => `<span><i style="background:${PALETTE[j % PALETTE.length]}"></i>${esc(s.name)}</span>`).join('');
}
const tOf = r => Date.parse(r.date + 'T' + (r.time || '00:00') + ':00Z');
function selectRecords(key, { store, from, to, lastN, similar }) {
  const inKey = keyMatcher(key, similar);   // 2.15: optionally include similar products
  let list = view().filter(r => inKey(r) && r.date && (!store || r.store_name === store) && (!from || r.date >= from) && (!to || r.date <= to))
    .sort((a,b) => (a.date + a.time).localeCompare(b.date + b.time));
  if (lastN > 0) list = list.slice(-lastN);
  return list;
}
function fmtMeasure(v, m, cur) { return v == null ? '—' : isMoneyMeasure(m) ? money(v, cur) : fmtUnit(v); }

// ============================================================================
// Price history (2.1, 2.2, 2.4, 2.6, 2.10) — discounted prices in their own colour (3.24)
// ============================================================================
function renderHistory() {
  const key = $('#hProduct').value, sim = $('#hSimilar').checked, inKey = keyMatcher(key, sim);
  const stores = uniq(view().filter(inKey).map(r => r.store_name));
  $('#hSimNote').textContent = similarNote(key, sim);
  fillSelect($('#hStore'), stores.map(s => [s, s]), true, 'All stores');
  const m = $('#hMeasure').value, mName = $('#hMeasure').selectedOptions[0].text;
  const opt = { store: $('#hStore').value, from: $('#hFrom').value, to: $('#hTo').value, lastN: +$('#hLastN').value || 0, similar: sim };
  const list = key ? selectRecords(key, opt) : [];
  const per = key ? unitInfo((list[0] || records.find(r => productKey(r) === key) || {}).unit).per : '';
  $('#hTargetLabel').textContent = `Target standard cost (per ${per || 'unit'})`; $('#hTarget').value = key && meta.targets[key] != null ? meta.targets[key] : '';
  const pts = list.filter(r => measureOf(r, m) != null);
  const series = key ? [{ name: productLabel(key) + (sim ? ' + similar' : '') + (opt.store ? ' @ ' + opt.store : '') + (m === 'price' ? '' : ' — price paid'),
    points: pts.map(r => ({ t: tOf(r), y: measureOf(r, m), color: m !== 'price' && isDiscounted(r) ? SALE_COLOR : null,
      note: (sim ? r.product + ' · ' : '') + r.store_name + (isDiscounted(r) ? ` · ${r.bundle_qty ? 'bundle' : 'sale'} (regular ${fmtMeasure(regularOf(r, m), m, curOf(r))})` : '') })) }] : [];
  // 2.16: products picked from the search are drawn as extra lines
  const picked = [...hPicked].filter(k => k !== key && productKeys().includes(k)).map(k => ({ name: productLabel(k),
    points: selectRecords(k, { ...opt, similar: false }).filter(r => measureOf(r, m) != null).map(r => ({ t: tOf(r), y: measureOf(r, m), note: r.product + ' · ' + r.store_name })) }));
  series.push(...picked);
  renderHistoryFound();
  const anySale = m !== 'price' && pts.some(isDiscounted);
  if (anySale) series.push({ name: 'Regular price (no discount)', color: '#8a94a6', dash: true, width: 1.6, noDots: true, noCount: true, points: pts.map(r => ({ t: tOf(r), y: regularOf(r, m) })).filter(p => p.y != null) });
  const tgt = num(meta.targets[key]);
  if (m === 'std' && tgt != null && series[0]?.points.length) { const ts = series[0].points.map(p => p.t); series.push({ name: 'Target', color: '#16702f', dash: true, noDots: true, noCount: true, points: [{ t: Math.min(...ts), y: tgt }, { t: Math.max(...ts), y: tgt }] }); }
  lineChart($('#hChart'), $('#hLegend'), series, mName, anySale ? [{ name: 'Discounted (sale / bundle) price', color: SALE_COLOR }] : []);
  let prev = null;
  $('#hTable').innerHTML = '<tr><th>Date</th><th>Store</th><th class="num">Price</th><th class="num">Size</th><th class="num">' + esc(mName) + '</th><th class="num">vs previous</th><th>Alerts</th></tr>' +
    list.map(r => { const v = measureOf(r, m); const row = `<tr><td>${esc(r.date)} ${esc(r.time)}</td><td>${esc(r.store_name)}${sim ? ' · <span class="muted">' + esc(r.product) + '</span>' : ''}</td><td class="num">${money(effectivePrice(r), curOf(r))}${isDiscounted(r) ? ` <span class="pill sale" title="${esc(bundleText(r) || 'Regular ' + money(num(r.price), curOf(r)))}">${r.bundle_qty ? 'bundle' : 'sale'}</span>` : ''}</td><td class="num">${esc(r.quantity)} ${esc(r.unit)}</td><td class="num" ${isDiscounted(r) && m !== 'price' ? 'style="color:var(--sale)"' : ''}>${fmtMeasure(v, m, curOf(r))}</td>${pctCell(v, prev)}<td>${badges(alertsFor(r))}</td></tr>`; prev = v; return row; }).reverse().join('');
  renderPeriods(key, opt, m);
  renderSales(key, opt);
}
$('#hTargetSave').onclick = async () => {
  const k = $('#hProduct').value, v = num($('#hTarget').value); if (!k) return;
  if (v == null) delete meta.targets[k]; else meta.targets[k] = v;
  await saveData(); renderHistory(); toast(v == null ? 'Target removed' : 'Target saved');
};
function renderPeriods(key, opt, m) {
  const end = Date.parse((opt.to || todayISO()) + 'T23:59:59Z');
  const inKey = keyMatcher(key, opt.similar), all = key ? view().filter(r => inKey(r) && (!opt.store || r.store_name === opt.store) && measureOf(r, m) != null) : [];
  const avg = (a, b) => { const v = all.filter(r => tOf(r) > a && tOf(r) <= b).map(r => measureOf(r, m)); return v.length ? { v: v.reduce((x,y) => x+y, 0) / v.length, n: v.length } : null; };
  const D = 864e5, periods = [['Day on day',1],['Week on week',7],['Month on month',30],['Year on year',365],['5 years on 5 years',1826]];
  $('#hPeriods').innerHTML = '<tr><th>Comparison</th><th class="num">Previous period</th><th class="num">Latest period</th><th class="num">Change</th></tr>' +
    periods.map(([name, d]) => { const cur = avg(end - d*D, end), prev = avg(end - 2*d*D, end - d*D);
      return `<tr><td>${name}</td><td class="num">${fmtMeasure(prev?.v, m)} <span class="muted">${prev ? '(' + prev.n + ')' : ''}</span></td><td class="num">${fmtMeasure(cur?.v, m)} <span class="muted">${cur ? '(' + cur.n + ')' : ''}</span></td>${pctCell(cur?.v, prev?.v)}</tr>`; }).join('');
}
function renderSales(key, opt) {
  const list = key ? selectRecords(key, { from: opt.from, to: opt.to, similar: opt.similar }) : [];
  const by = {}; list.forEach(r => (by[r.store_name] ||= []).push(r));
  const rows = Object.entries(by).map(([s, rs]) => { const sales = rs.filter(isDiscounted);
    const disc = sales.map(r => (num(r.price) - num(r.sale_price)) / num(r.price) * 100);
    return { s, n: rs.length, k: sales.length, b: sales.filter(r => r.bundle_qty).length, avg: disc.length ? disc.reduce((a,b) => a+b, 0) / disc.length : null, max: disc.length ? Math.max(...disc) : null, last: sales.length ? sales[sales.length-1].date : '' }; });
  $('#hSales').innerHTML = rows.length ? '<tr><th>Store</th><th class="num">Records</th><th class="num">On sale</th><th class="num">Bundles</th><th class="num">Avg discount</th><th class="num">Deepest</th><th>Last sale</th></tr>' +
    rows.map(r => `<tr><td>${esc(r.s)}</td><td class="num">${r.n}</td><td class="num">${(r.k / r.n * 100).toFixed(0)}% (${r.k})</td><td class="num">${r.b}</td><td class="num">${r.avg == null ? '—' : r.avg.toFixed(1) + '%'}</td><td class="num">${r.max == null ? '—' : r.max.toFixed(1) + '%'}</td><td>${esc(r.last) || '—'}</td></tr>`).join('')
    : '<tr><td class="muted">No data.</td></tr>';
}
['#hProduct','#hStore','#hMeasure','#hFrom','#hTo','#hLastN','#hSimilar'].forEach(s => $(s).addEventListener('input', renderHistory));

// ============================================================================
// Compare stores (2.3), optionally in the home currency (3.25)
// ============================================================================
let excludedStores = new Set();
function renderCompare() {
  const key = $('#cProduct').value, m = $('#cMeasure').value, mName = $('#cMeasure').selectedOptions[0].text;
  const sim = $('#cSimilar').checked, inKey = keyMatcher(key, sim);   // 2.15
  const opt = { from: $('#cFrom').value, to: $('#cTo').value, similar: sim }, lastN = +$('#cLastN').value || 0;
  const stores = key ? uniq(view().filter(inKey).map(r => r.store_name)) : [];
  const curs = key ? uniq(view().filter(inKey).map(curOf)) : [];
  $('#cSimNote').textContent = similarNote(key, sim);
  const conv = $('#cConvert').checked, home = homeCur();
  $('#cConvertLabel').textContent = `Show all prices in my home currency (${home})`;
  const val = r => { const v = measureOf(r, m); return conv ? convert(v, curOf(r), home) : v; };
  let missing = 0;
  $('#cStores').innerHTML = stores.map(s => `<button class="btn small ${excludedStores.has(s) ? '' : 'primary'}" aria-pressed="${!excludedStores.has(s)}" data-store="${esc(s)}">${esc(s)}</button>`).join('') || '<span class="muted">No stores yet</span>';
  const series = stores.filter(s => !excludedStores.has(s)).map(s => {
    const all = selectRecords(key, { ...opt, store: s, lastN }).filter(r => measureOf(r, m) != null);
    const list = all.filter(r => val(r) != null); missing += all.length - list.length;
    return { name: s, list, points: list.map(r => ({ t: tOf(r), y: val(r), color: isDiscounted(r) ? SALE_COLOR : null, note: (sim ? r.product + ' · ' : '') + (isDiscounted(r) ? 'discounted · ' : '') + money(effectivePrice(r), curOf(r)) })) };
  });
  $('#cNote').textContent = (curs.length > 1 && !conv ? `These stores use different currencies (${curs.join(', ')}) — tick the box to compare in ${home}. ` : '') + (missing ? `${missing} price(s) left out: no exchange rate loaded (Settings → Currencies).` : '');
  lineChart($('#cChart'), $('#cLegend'), series, mName + (conv ? ` (${home})` : ''), series.some(s => s.list.some(isDiscounted)) ? [{ name: 'Discounted price', color: SALE_COLOR }] : []);
  const fm = v => conv && isMoneyMeasure(m) ? money(v, home) : fmtMeasure(v, m);
  const rows = series.filter(s => s.list.length).map(s => { const v = s.list.map(val); const last = s.list[s.list.length - 1];
    return { name: s.name, latest: val(last), date: last.date, avg: v.reduce((a,b) => a+b, 0) / v.length, min: Math.min(...v), max: Math.max(...v), n: v.length, cur: curOf(last) }; })
    .sort((a,b) => a.latest - b.latest);
  const cheapest = rows[0]?.latest;
  $('#cTable').innerHTML = '<tr><th>Store</th><th>Currency</th><th class="num">Latest</th><th>Date</th><th class="num">vs cheapest</th><th class="num">Average</th><th class="num">Low</th><th class="num">High</th><th class="num">Points</th></tr>' +
    rows.map(r => `<tr><td>${esc(r.name)}</td><td>${esc(conv ? home : r.cur)}</td><td class="num">${fm(r.latest)}</td><td>${esc(r.date)}</td>${pctCell(r.latest, cheapest)}<td class="num">${fm(r.avg)}</td><td class="num">${fm(r.min)}</td><td class="num">${fm(r.max)}</td><td class="num">${r.n}</td></tr>`).join('');
}
$('#cStores').onclick = e => { const b = e.target.closest('[data-store]'); if (!b) return; const s = b.dataset.store; excludedStores.has(s) ? excludedStores.delete(s) : excludedStores.add(s); renderCompare(); };
['#cProduct','#cMeasure','#cFrom','#cTo','#cLastN','#cConvert','#cSimilar'].forEach(s => $(s).addEventListener('input', () => { if (s === '#cProduct') excludedStores.clear(); renderCompare(); }));

// ============================================================================
// Shopping list (2.5) and cheapest by country (2.12)
// ============================================================================
function latestByStore(key) { const by = {}; view().filter(r => productKey(r) === key && stdCost(r) != null).forEach(r => { const p = by[r.store_name]; if (!p || (r.date + r.time + r.updated_at) > (p.date + p.time + p.updated_at)) by[r.store_name] = r; }); return by; }
function keyForName(name) { const r = latestRecordFor(name); return r ? productKey(r) : null; }
const countryOf = r => r.store_country || meta.stores[r.store_name]?.country || settings.country || '';
$('#lAdd').onclick = async () => {
  const name = $('#lProduct').value.trim(), qty = num($('#lQty').value) || 1; if (!name) return toast('Type a product');
  meta.list.push({ id: uuid(), name, key: keyForName(name), qty, done: false });
  $('#lProduct').value = ''; $('#lQty').value = 1; await saveData(); renderList();
};
function renderList() {
  const items = meta.list.map(it => { const key = it.key || keyForName(it.name); const by = key ? latestByStore(key) : {};
    const stores = Object.values(by).sort((a,b) => stdCost(a) - stdCost(b)); const last = stores.slice().sort((a,b) => (b.date + b.time + b.updated_at).localeCompare(a.date + a.time + a.updated_at))[0];
    return { ...it, key, by, best: stores[0], last }; });
  $('#lTable').innerHTML = items.length ? '<tr><th>✓</th><th>Item</th><th class="num">Packs</th><th>Cheapest store</th><th class="num">Std cost</th><th class="num">Pack price</th><th>Last paid</th><th></th></tr>' +
    items.map(i => `<tr class="${i.done ? 'done' : ''}"><td><input type="checkbox" data-done="${i.id}" ${i.done ? 'checked' : ''} aria-label="Got ${esc(i.name)}" title="Tick when you have it"></td>
      <td>${esc(i.name)}${i.key ? `<div class="muted">${esc(productLabel(i.key))}</div>` : '<div class="muted">no price yet</div>'}</td>
      <td class="num">${esc(i.qty)}</td>
      <td>${i.best ? esc(i.best.store_name) + `<div class="muted">${esc(i.best.date)}</div>` : '—'}</td>
      <td class="num">${i.best ? fmtUnit(stdCost(i.best)) : '—'}</td>
      <td class="num">${i.best ? money(effectivePrice(i.best), curOf(i.best)) : '—'}</td>
      <td>${i.last ? money(effectivePrice(i.last), curOf(i.last)) + `<div class="muted">${esc(i.last.date)} · ${esc(i.last.store_name)}</div>` : '—'}</td>
      <td><button class="btn small danger" data-lrm="${i.id}" aria-label="Remove ${esc(i.name)}">✕</button></td></tr>`).join('')
    : '<tr><td class="muted">The list is empty.</td></tr>';
  const open = items.filter(i => !i.done), stores = uniq(open.flatMap(i => Object.keys(i.by)));
  const rows = stores.map(s => { const have = open.filter(i => i.by[s]); return { s, n: have.length, total: have.reduce((t, i) => t + effectivePrice(i.by[s]) * i.qty, 0), cur: curOf(have[0].by[s]) }; })
    .sort((a,b) => b.n - a.n || a.total - b.total);
  const split = open.filter(i => i.best).reduce((t, i) => t + effectivePrice(i.best) * i.qty, 0), priced = open.filter(i => i.best).length;
  $('#lStores').innerHTML = open.length ? '<tr><th>Store</th><th class="num">Items priced</th><th class="num">Total</th></tr>' +
    rows.map(r => `<tr><td>${esc(r.s)}</td><td class="num">${r.n} of ${open.length}</td><td class="num">${money(r.total, r.cur)}</td></tr>`).join('') +
    `<tr><td><b>Split basket</b> <span class="muted">(each item at its cheapest store)</span></td><td class="num">${priced} of ${open.length}</td><td class="num"><b>${money(split)}</b></td></tr>`
    : '<tr><td class="muted">Nothing left to buy.</td></tr>';
  renderByCountry(open);
}
// 2.12: country → store → product, cheapest store per country for each open list item
function renderByCountry(open) {
  const home = homeCur(), out = [];
  for (const i of open) { if (!i.key) continue;
    const byCountry = {}; Object.values(i.by).forEach(r => { const c = countryOf(r) || '—'; (byCountry[c] ||= []).push(r); });
    for (const [c, rs] of Object.entries(byCountry)) { const best = rs.sort((a,b) => stdCost(a) - stdCost(b))[0]; out.push({ c, cname: c === '—' ? '(country not set)' : countryName(c), i, r: best }); } }
  out.sort((a,b) => a.cname.localeCompare(b.cname) || a.r.store_name.localeCompare(b.r.store_name) || a.i.name.localeCompare(b.i.name));
  let lastC = '';
  $('#lCountry').innerHTML = out.length ? `<tr><th>Country</th><th>Store</th><th>Product</th><th class="num">Std cost</th><th class="num">Pack price</th><th class="num">In ${esc(home)}</th></tr>` +
    out.map(x => { const v = convert(effectivePrice(x.r), curOf(x.r), home), first = x.cname !== lastC; lastC = x.cname;
      return `<tr><td>${first ? '<b>' + esc(x.cname) + '</b>' : ''}</td><td>${esc(x.r.store_name)}</td><td>${esc(x.i.name)}</td><td class="num">${fmtUnit(stdCost(x.r))} <span class="muted">${esc(curOf(x.r))}</span></td><td class="num">${money(effectivePrice(x.r), curOf(x.r))}</td><td class="num">${v == null ? '<span class="muted">no rate</span>' : money(v, home)}</td></tr>`; }).join('')
    : '<tr><td class="muted">Add priced items to the list to see the cheapest store in each country.</td></tr>';
}
$('#lTable').onclick = async e => {
  const d = e.target.closest('[data-done]'), rm = e.target.closest('[data-lrm]');
  if (d) { const it = meta.list.find(i => i.id === d.dataset.done); it.done = d.checked; }
  else if (rm) meta.list = meta.list.filter(i => i.id !== rm.dataset.lrm); else return;
  await saveData(); renderList();
};
$('#lClearDone').onclick = async () => { meta.list = meta.list.filter(i => !i.done); await saveData(); renderList(); };
$('#lClearAll').onclick = async () => { if (!confirm('Clear the whole list?')) return; checkpoint('clear list'); meta.list = []; await saveData(); renderList(); toast('List cleared', 7000, { label:'Undo', fn: undo }); };

// ============================================================================
// Spending (2.8)
// ============================================================================
function periodOf(date, g) {
  if (g === 'year') return date.slice(0,4); if (g === 'month') return date.slice(0,7);
  const d = new Date(date + 'T00:00:00Z'), day = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - day); return d.toISOString().slice(0,10);
}
function renderSpending() {
  const from = $('#sFrom').value, to = $('#sTo').value, g = $('#sGroup').value, split = $('#sSplit').value;
  const list = view().filter(r => num(r.qty_bought) > 0 && effectivePrice(r) != null && r.date && (!from || r.date >= from) && (!to || r.date <= to));
  const curs = uniq(list.map(curOf));
  $('#sNote').textContent = curs.length > 1 ? `Mixed currencies (${curs.join(', ')}): pick one in the Currency filter for correct totals.` : `${list.length} purchases counted.`;
  const keyOf = r => split === 'store_country' ? (countryName(countryOf(r)) || '(none)') : (r[split] || '(none)');
  const periods = uniq(list.map(r => periodOf(r.date, g))), keys = uniq(list.map(keyOf));
  const val = {}; list.forEach(r => { const p = periodOf(r.date, g), k = keyOf(r); val[p + '|' + k] = (val[p + '|' + k] || 0) + effectivePrice(r) * num(r.qty_bought); });
  barChart($('#sChart'), $('#sLegend'), periods, keys.map(k => ({ name: k, values: periods.map(p => val[p + '|' + k] || 0) })), 'Spend' + (curs.length === 1 ? ' (' + curs[0] + ')' : ''));
  const cur = curs.length === 1 ? curs[0] : undefined, colTot = keys.map(k => periods.reduce((s, p) => s + (val[p + '|' + k] || 0), 0));
  $('#sTable').innerHTML = periods.length ? `<tr><th>${g[0].toUpperCase() + g.slice(1)}</th>${keys.map(k => `<th class="num">${esc(k)}</th>`).join('')}<th class="num">Total</th></tr>` +
    periods.slice().reverse().map(p => { const vs = keys.map(k => val[p + '|' + k] || 0); return `<tr><td>${esc(p)}</td>${vs.map(v => `<td class="num">${v ? money(v, cur) : ''}</td>`).join('')}<td class="num"><b>${money(vs.reduce((a,b) => a+b, 0), cur)}</b></td></tr>`; }).join('') +
    `<tr><td><b>Total</b></td>${colTot.map(v => `<td class="num"><b>${money(v, cur)}</b></td>`).join('')}<td class="num"><b>${money(colTot.reduce((a,b) => a+b, 0), cur)}</b></td></tr>`
    : '<tr><td class="muted">No purchases with "Packs bought" in this range.</td></tr>';
}
['#sFrom','#sTo','#sGroup','#sSplit'].forEach(s => $(s).addEventListener('input', renderSpending));

// ============================================================================
// Basket index (2.9)
// ============================================================================
$('#bAdd').onclick = async () => { const k = $('#bProduct').value; if (!k || meta.basket.includes(k)) return; meta.basket.push(k); await saveData(); renderBasket(); };
$('#bItems').onclick = async e => { const b = e.target.closest('[data-brm]'); if (!b) return; meta.basket = meta.basket.filter(k => k !== b.dataset.brm); await saveData(); renderBasket(); };
function median(a) { const s = a.slice().sort((x,y) => x-y); return s.length ? s[Math.floor(s.length / 2)] : null; }
function renderBasket() {
  $('#bItems').innerHTML = meta.basket.length ? meta.basket.map(k => `<span class="pill" style="font-size:13px; padding:4px 10px">${esc(productLabel(k))} <button class="btn small" data-brm="${esc(k)}" aria-label="Remove ${esc(productLabel(k))}">✕</button></span>`).join('') : '<span class="muted">Add products to build your basket.</span>';
  const items = meta.basket.map(k => { const rs = view().filter(r => productKey(r) === k && stdCost(r) != null && r.date); return { k, rs, ref: median(rs.map(stdQty).filter(v => v)) }; }).filter(i => i.rs.length && i.ref);
  if (!items.length) { lineChart($('#bChart'), $('#bLegend'), [], ''); $('#bTable').innerHTML = ''; return; }
  const first = items.map(i => i.rs.map(r => r.date.slice(0,7)).sort()[0]).sort().pop();
  const months = []; for (let d = new Date(first + '-01T00:00:00Z'), end = todayISO().slice(0,7); d.toISOString().slice(0,7) <= end; d.setUTCMonth(d.getUTCMonth() + 1)) months.push(d.toISOString().slice(0,7));
  const last = {}; items.forEach(i => { const before = i.rs.filter(r => r.date.slice(0,7) < first); if (!before.length) return;
    const mo = before.map(r => r.date.slice(0,7)).sort().pop(), v = before.filter(r => r.date.startsWith(mo)).map(stdCost); last[i.k] = v.reduce((a,b) => a+b, 0) / v.length; });
  const values = months.map(mo => { let total = 0;
    for (const i of items) { const v = i.rs.filter(r => r.date.startsWith(mo)).map(stdCost); if (v.length) last[i.k] = v.reduce((a,b) => a+b, 0) / v.length; total += last[i.k] * i.ref; }
    return total; });
  lineChart($('#bChart'), $('#bLegend'), [{ name: `Basket (${items.length} items)`, points: months.map((mo, i) => ({ t: Date.parse(mo + '-01T00:00:00Z'), y: values[i] })) }], 'Basket cost');
  $('#bTable').innerHTML = '<tr><th>Month</th><th class="num">Basket cost</th><th class="num">Month on month</th><th class="num">Year on year</th></tr>' +
    months.map((mo, i) => `<tr><td>${mo}</td><td class="num">${money(values[i])}</td>${pctCell(values[i], i > 0 ? values[i-1] : null)}${pctCell(values[i], i >= 12 ? values[i-12] : null)}</tr>`).reverse().join('') +
    `<tr><td colspan="4" class="muted">Typical pack per item: ${items.map(i => esc(productLabel(i.k)) + ' = ' + fmtUnit(i.ref) + ' × ' + esc(unitInfo(i.rs[0].unit).per)).join('; ')}</td></tr>`;
}

// ============================================================================
// Stores (2.11, 3.11): add a store on its own, with address, country and location
// ============================================================================
function storeNames() { return uniq([...records.map(r => r.store_name), ...Object.keys(meta.stores)]); }
function storeInfo(name) {
  const m = meta.stores[name] || {}, r = [...records].sort((a,b) => (b.date + b.updated_at).localeCompare(a.date + a.updated_at)).filter(x => x.store_name === name);
  const pick = (mf, rf) => m[mf] || (r.find(x => x[rf]) || {})[rf] || '';
  return { city_town: pick('city_town','store_address_city_town'), address_shipping: m.address_shipping || m.address || (r.find(x => x.store_address_shipping) || {}).store_address_shipping || '',
    country: pick('country','store_country'), address_receipt: pick('address_receipt','store_address_receipt'), ...(storeLocation(name) || { lat:'', lng:'' }) };
}
function storeLocation(name) {
  const m = meta.stores[name]; if (m && m.lat !== '' && m.lat != null && m.lng !== '' && m.lng != null) return { lat: m.lat, lng: m.lng };
  const r = [...records].sort((a,b) => (b.date + b.updated_at).localeCompare(a.date + a.updated_at)).find(x => x.store_name === name && x.store_lat !== '' && x.store_lng !== '');
  return r ? { lat: r.store_lat, lng: r.store_lng } : null;
}
// Fill blank form fields from what is known about a store
function fillStoreFields(name, els) {
  if (!name || !storeNames().includes(name)) return; const s = storeInfo(name);
  for (const [k, el] of Object.entries(els)) if (el && !el.value && s[k]) el.value = s[k];
}
// A saved record teaches the store list its details (blanks only)
function storeFromRecord(r) {
  if (!r.store_name) return; const s = meta.stores[r.store_name] ||= {};
  const map = { city_town:'store_address_city_town', address_shipping:'store_address_shipping', country:'store_country', address_receipt:'store_address_receipt', lat:'store_lat', lng:'store_lng' };
  for (const [k, f] of Object.entries(map)) if (!s[k] && r[f]) s[k] = r[f];
}
let stEditing = null;
function stLoad(name) {
  stEditing = name || null; const s = name ? storeInfo(name) : { country: settings.country };
  $('#stFormTitle').textContent = name ? `Edit store: ${name}` : 'Add a store';
  $('#stName').value = name || ''; $('#stName').readOnly = !!name; $('#stCity').value = s.city_town || ''; countryOptions($('#stCountry'), s.country || '', '(not set)');
  $('#stShip').value = s.address_shipping || ''; $('#stReceipt').value = s.address_receipt || ''; $('#stLat').value = s.lat ?? ''; $('#stLng').value = s.lng ?? ''; $('#stMaps').value = '';
}
wireMaps($('#stMaps'), $('#stLat'), $('#stLng'));
$('#stNew').onclick = () => stLoad(null);
$('#stGeo').onclick = () => geotag((la, ln) => { $('#stLat').value = la.toFixed(6); $('#stLng').value = ln.toFixed(6); const n = nearestStore(la, ln); toast(n && n.name !== $('#stName').value.trim() ? `Location added — ${n.name} is ${Math.round(n.d)} m away` : 'Location added'); });
$('#stSave').onclick = async () => {
  const name = $('#stName').value.trim(); if (!name) return toast('Type the store name');
  if (!stEditing && storeNames().includes(name) && !confirm(`"${name}" already exists. Update its details?`)) return;
  meta.stores[name] = { ...(meta.stores[name] || {}), city_town: $('#stCity').value.trim(), country: $('#stCountry').value, address_shipping: $('#stShip').value.trim(),
    address_receipt: $('#stReceipt').value.trim(), lat: $('#stLat').value.trim(), lng: $('#stLng').value.trim() };
  delete meta.stores[name].address;
  await saveData(); stLoad(null); renderStores(); toast(`Store "${name}" saved`);
};
function renderStores() {
  if (!stEditing && !$('#stName').value) stLoad(null);
  const names = storeNames();
  $('#stTable').innerHTML = names.length ? '<tr><th>Store</th><th>City / town</th><th>Country</th><th>Location</th><th class="num">Records</th><th>Last visit</th><th></th></tr>' +
    names.map(n => { const s = storeInfo(n), rs = records.filter(r => r.store_name === n);
      return `<tr data-st="${esc(n)}"><td>${esc(n)}${s.address_shipping ? `<div class="muted">${esc(s.address_shipping)}</div>` : ''}</td><td>${esc(s.city_town)}</td><td>${esc(countryName(s.country))}</td>
        <td class="muted">${s.lat !== '' ? esc(fmtUnit(+s.lat) + ', ' + fmtUnit(+s.lng)) : '—'}</td>
        <td class="num">${rs.length}</td><td>${esc(rs.map(r => r.date).sort().pop() || '')}</td>
        <td><div class="row" style="flex-wrap:nowrap"><button class="btn small" data-sact="edit">Edit</button><button class="btn small" data-sact="map">Map</button><button class="btn small" data-sact="rename">Rename</button>${rs.length ? '' : '<button class="btn small danger" data-sact="delete">Delete</button>'}</div></td></tr>`; }).join('')
    : '<tr><td class="muted">No stores yet — add one above, or save a price.</td></tr>';
  applyTips($('#stTable'));
}
$('#stTable').onclick = async e => {
  const b = e.target.closest('[data-sact]'); if (!b) return; const name = b.closest('tr').dataset.st;
  if (b.dataset.sact === 'edit') { stLoad(name); $('#storeForm').scrollIntoView({ behavior:'smooth' }); }
  if (b.dataset.sact === 'map') showMap(name);
  if (b.dataset.sact === 'delete') { if (!confirm(`Delete store "${name}"?`)) return; checkpoint('delete store'); delete meta.stores[name]; await saveData(); renderStores(); toast('Store deleted', 7000, { label:'Undo', fn: undo }); }
  if (b.dataset.sact === 'rename') {
    const nn = (prompt(`New name for "${name}"`, name) || '').trim(); if (!nn || nn === name) return;
    checkpoint('rename store');
    records.forEach(r => { if (r.store_name === name) { r.store_name = nn; r.updated_at = nowISO(); } });
    if (meta.stores[name]) { meta.stores[nn] = { ...meta.stores[name], ...(meta.stores[nn] || {}) }; delete meta.stores[name]; }
    Object.values(meta.receipts).forEach(r => { if (r.store === name) r.store = nn; });
    await saveData(); renderStores(); toast(`Renamed to ${nn}`, 7000, { label:'Undo', fn: undo });
  }
};
function showMap(name) {
  const loc = storeLocation(name); if (!loc) return toast('This store has no location yet — edit it to add one');
  const pts = storeNames().map(storeLocation).filter(Boolean).map(l => [+l.lat, +l.lng]);
  const lats = pts.map(p => p[0]), lngs = pts.map(p => p[1]), padd = 0.01;
  const bbox = [Math.min(...lngs) - padd, Math.min(...lats) - padd, Math.max(...lngs) + padd, Math.max(...lats) + padd].join(',');
  $('#stMapTitle').textContent = 'Map: ' + name;
  $('#stMap').innerHTML = `<iframe class="map" title="Map of ${esc(name)}" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${loc.lat},${loc.lng}"></iframe>
    <p><a href="https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}" target="_blank" rel="noopener">Open in Google Maps</a> · <a href="https://www.openstreetmap.org/?mlat=${loc.lat}&mlon=${loc.lng}#map=17/${loc.lat}/${loc.lng}" target="_blank" rel="noopener">Open in OpenStreetMap</a></p>`;
  $('#stMap').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================================
// ZIP — minimal writer (stored) and reader (stored + deflate)
// ============================================================================
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC_TABLE[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function makeZip(files) {
  const enc = new TextEncoder(), parts = [], central = []; let offset = 0;
  const d = new Date(), dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  for (const f of files) {
    const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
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
async function readZip(buf) {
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
const fileStamp = () => new Date().toISOString().replace(/\.\d+Z$/, 'Z').replace(/:/g, '-');
async function exportZip() {
  const stamp = fileStamp();
  const names = new Set(records.flatMap(r => IMAGE_FIELDS.map(([f]) => r[f]).filter(v => v && v.startsWith('file:')).map(v => v.slice(5))));
  const images = [];
  for (const n of names) { const d = imgCache.get(n); if (d) images.push({ name: 'images/' + n, data: new Uint8Array(await dataUrlToBlob(d).arrayBuffer()) }); }
  const manifest = { app: 'Shopping Price Tracker', file: 'shopping_price_checker.html', version: APP_VERSION, schema_version: SCHEMA_VERSION, copyright: COPYRIGHT,
    exported_utc: nowISO(), records: records.length, fields: allFields(), files: ['data.csv','data.xml','meta.json', ...images.map(i => i.name)] };
  return { name: `ShoppingPriceTracker_Export_${stamp}.zip`,
    blob: makeZip([{ name:'data.csv', data: toCSV(records) }, { name:'data.xml', data: toXML(records) },
                   { name:'meta.json', data: JSON.stringify(meta) }, { name:'manifest.json', data: JSON.stringify(manifest, null, 2) }, ...images]) };
}
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }

// ============================================================================
// Data screen — file, export, import, merge (3.1–3.5), snapshots (3.13)
// ============================================================================
async function renderDataInfo() {
  $('#fileInfo').textContent = canLinkFile
    ? (fileHandle ? `Linked to "${fileHandle.name}". Every save writes this file, and it is re-loaded when the app opens. Lists, targets, stores, receipts and JPEG-file photos are kept in the browser and in ZIP exports.` : 'No file linked. Data is kept in this browser. Create or open a CSV file to keep the live data in a file on this device.')
    : 'This browser cannot keep a file linked. Data is kept in this browser; use "Load CSV/XML" and "Download CSV" to work with a file.';
  if (isAndroid) $('#fileInfo').textContent += ' Android: if a file cannot be tapped in the picker, or permission to edit it is refused, use "Load CSV/XML…" (it reads any .csv/.xml) and "Download CSV" to save.';
  ['#btnLinkNew','#btnLinkOpen','#btnUnlink'].forEach(s => $(s).hidden = !canLinkFile);
  $('#btnUnlink').disabled = !fileHandle; $('#snapN').textContent = snapLevels(); $('#undoN').textContent = undoLevels();
  const snaps = (await idb.get('snapshots')) || [];
  $('#snapTable').innerHTML = snaps.length ? '<tr><th>Day</th><th>Taken (UTC)</th><th class="num">Records</th><th></th></tr>' +
    snaps.slice().reverse().map(s => `<tr><td>${esc(s.date)}</td><td>${esc(s.at.slice(11,19))}</td><td class="num">${s.count}</td><td><button class="btn small" data-snap="${esc(s.at)}">Restore</button></td></tr>`).join('')
    : '<tr><td class="muted">No snapshots yet.</td></tr>';
  applyTips($('#snapTable'));
}
$('#snapTable').onclick = async e => {
  const b = e.target.closest('[data-snap]'); if (!b) return;
  const s = ((await idb.get('snapshots')) || []).find(x => x.at === b.dataset.snap); if (!s) return;
  if (!confirm(`Replace current data (${records.length} records) with the snapshot from ${s.date} (${s.count} records)?`)) return;
  checkpoint('restore snapshot'); records = parseCSV(s.csv); meta = normaliseMeta(clone(s.meta)); await saveData(); renderDataInfo();
  toast('Snapshot restored', 7000, { label:'Undo', fn: undo });
};
const pickerTypes = [{ description:'Price data (CSV or XML)', accept:{ 'text/csv':['.csv'], 'text/comma-separated-values':['.csv'], 'application/csv':['.csv'], 'text/xml':['.xml'], 'application/xml':['.xml'] } }];
// Brief 11.1: Android's file picker filters by MIME type, and phones often label a
// .csv as text/comma-separated-values or application/octet-stream, so with a
// text/csv filter the file is greyed out and cannot be tapped. That is a filter
// problem, not a permission problem: on Android the picker opens unfiltered and
// the file name is checked afterwards.
const isAndroid = /Android/i.test(navigator.userAgent);
const openPickerOptions = () => isAndroid ? {} : { types: pickerTypes, excludeAcceptAllOption: false };
// Ask for permission to save into the chosen file; explain and ask again once.
async function ensureWritePermission(h) {
  const ask = async () => { try { return (await h.queryPermission({ mode:'readwrite' })) === 'granted' || (await h.requestPermission({ mode:'readwrite' })) === 'granted'; } catch (e) { console.warn(e); return false; } };
  if (await ask()) return true;
  if (!confirm(`Permission to save changes into "${h.name}" was not given.\n\nWhen the browser asks, tap "Allow" / "Edit files". On Android, keep the file in a folder you can write to (Downloads or Documents); files inside another app's folder or a read-only cloud folder cannot be edited.\n\nOK = ask again\nCancel = load the data without linking the file`)) return false;
  return ask();
}
$('#btnLinkNew').onclick = async () => {
  try { fileHandle = await showSaveFilePicker({ suggestedName:'shopping-price-tracker-data.csv', types: pickerTypes });
    await idb.set('fileHandle', fileHandle); await saveData(); renderDataInfo(); toast('Data file created'); } catch (e) { if (e.name !== 'AbortError') toast(e.message); }
};
$('#btnLinkOpen').onclick = async () => {
  if (!('showOpenFilePicker' in window)) return $('#fileOpenFallback').click();
  try { const [h] = await showOpenFilePicker(openPickerOptions());
    if (!/\.(csv|xml)$/i.test(h.name)) return toast('Only a .csv or .xml file can be linked as the data file', 5000);
    const file = await h.getFile();
    if (!(await ensureWritePermission(h))) { toast('Loaded without linking — use "Download CSV" to save a copy', 6000); return importData(h.name, await file.arrayBuffer()); }
    const text = await file.text();
    const incoming = text.trim() ? (h.name.toLowerCase().endsWith('.xml') ? parseXML(text) : parseCSV(text)) : [];
    if (records.length && incoming.length) { pendingImport = { records: incoming, linkHandle: h }; openImportDialog(`"${h.name}" has ${incoming.length} records; you have ${records.length} now.`); }
    else { fileHandle = h; await idb.set('fileHandle', h); records = incoming.length ? incoming : records; await saveData(); renderDataInfo(); toast('Data file linked'); }
  } catch (e) { if (e.name !== 'AbortError') { toast(`Could not open the file (${e.message}). Use "Load CSV/XML…" instead.`, 6000); console.warn(e); } }
};
$('#btnUnlink').onclick = async () => { fileHandle = null; await idb.del('fileHandle'); setStatus(); renderDataInfo(); toast('File unlinked (data kept in browser)'); };
$('#fileOpenFallback').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) importData(f.name, await f.arrayBuffer()); };
$('#btnDlCsv').onclick = () => download(new Blob([toCSV(records)], { type:'text/csv' }), `ShoppingPriceTracker_${fileStamp()}.csv`);
$('#btnDlXml').onclick = () => download(new Blob([toXML(records)], { type:'text/xml' }), `ShoppingPriceTracker_${fileStamp()}.xml`);
$('#btnExport').onclick = async () => { const z = await exportZip(); download(z.blob, z.name); markBackup(); toast('Exported ' + z.name); };
$('#fileImport').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) importData(f.name, await f.arrayBuffer()); };
async function parseImport(name, buf) {
  const n = name.toLowerCase(), dec = new TextDecoder();
  if (n.endsWith('.zip')) {
    const files = await readZip(buf), find = ext => Object.keys(files).find(k => k.toLowerCase().endsWith(ext) && !k.startsWith('images/'));
    let manifest = {}; try { if (files['manifest.json']) manifest = JSON.parse(dec.decode(files['manifest.json'])); } catch {}
    if ((manifest.schema_version || 1) > SCHEMA_VERSION) toast(`This export is from a newer app (schema ${manifest.schema_version}); extra fields will be kept.`, 5000);
    const csv = find('.csv'), xml = find('.xml');
    const recs = csv ? parseCSV(dec.decode(files[csv])) : xml ? parseXML(dec.decode(files[xml])) : null;
    if (!recs) throw new Error('No data.csv or data.xml inside the ZIP');
    let m = null; try { if (files['meta.json']) m = normaliseMeta(JSON.parse(dec.decode(files['meta.json']))); } catch {}
    const images = {}; for (const [k, v] of Object.entries(files)) if (k.startsWith('images/') && v.length) images[k.slice(7)] = await blobToDataUrl(new Blob([v], { type: 'image/jpeg' }));
    return { records: recs, meta: m, images };
  }
  if (!importable(n)) throw new Error('only .csv, .xml and .zip files can be imported');
  const text = dec.decode(buf);
  return { records: n.endsWith('.xml') ? parseXML(text) : parseCSV(text), meta: null, images: {} };
}
async function addImages(images) { let n = 0; for (const [k, v] of Object.entries(images || {})) if (!imgCache.has(k)) { imgCache.set(k, v); n++; } if (n) await saveImages(); }
const IMPORT_TYPES = ['.csv', '.xml', '.zip'];   // brief 10.2: anything else is refused
const importable = name => IMPORT_TYPES.some(x => String(name).toLowerCase().endsWith(x));
async function importData(name, buf) {
  if (!importable(name)) return toast(`"${name}" was not imported: only .csv, .xml and .zip files can be imported`, 5000);
  try {
    const imp = await parseImport(name, buf);
    if (!records.length) { await takeDailySnapshot(); records = imp.records; if (imp.meta) meta = imp.meta; await addImages(imp.images); await saveData(); return toast(`Imported ${imp.records.length} records`); }
    pendingImport = imp;
    openImportDialog(`"${name}" has ${imp.records.length} records; you have ${records.length} now.`);
  } catch (e) { toast('Import failed: ' + e.message, 4500); }
}
let importText = '';
function updateImportSummary() {
  const p = mergeInto(records, pendingImport.records, $('#importPreferNew').checked, true);
  $('#importSummary').innerHTML = esc(importText) + `<br><span class="muted">Merge would add ${p.added} new, fill blanks in ${p.filled}, and find ${p.same} already present.</span>`;
}
function openImportDialog(text) { importText = text; updateImportSummary(); $('#importDialog').showModal(); }
function sig(r) { return [productKey(r), (r.store_name||'').toLowerCase(), r.date, num(r.price)].join('|'); }
function mergeInto(base, incoming, preferNew, dryRun) {
  const out = dryRun ? base.map(r => ({ ...r })) : base, byId = new Map(out.map(r => [r.id, r])), bySig = new Map(out.map(r => [sig(r), r]));
  let added = 0, filled = 0, same = 0;
  for (const inc of incoming) {
    const ex = byId.get(inc.id) || bySig.get(sig(inc));
    if (!ex) { const c = { ...inc }; out.push(c); added++; byId.set(c.id, c); bySig.set(sig(c), c); continue; }
    let changed = false;
    for (const f of allFields()) { if (f === 'id' || f === 'created_at' || f === 'updated_at') continue;
      if (!ex[f] && inc[f]) { ex[f] = inc[f]; changed = true; }
      else if (preferNew && inc[f] && ex[f] !== inc[f]) { ex[f] = inc[f]; changed = true; } }
    if (changed) { ex.updated_at = nowISO(); Object.assign(ex, normalise(ex)); filled++; } else same++;
  }
  return { added, filled, same };
}
function mergeMeta(base, inc, preferNew) {
  for (const [k, v] of Object.entries(inc.targets)) if (base.targets[k] == null || preferNew) base.targets[k] = v;
  inc.basket.forEach(k => { if (!base.basket.includes(k)) base.basket.push(k); });
  inc.list.forEach(i => { if (!base.list.some(x => x.id === i.id || (x.name.toLowerCase() === i.name.toLowerCase() && !x.done))) base.list.push(i); });
  for (const [n, s] of Object.entries(inc.stores)) { const b = base.stores[n] ||= {}; for (const f in s) if (!b[f] || preferNew) b[f] = s[f]; }
  for (const [id, r] of Object.entries(inc.receipts)) if (!base.receipts[id]) base.receipts[id] = r;
  inc.categories.forEach(c => { if (!base.categories.includes(c)) base.categories.push(c); });
  (inc.synonyms || []).forEach(g => { if (!base.synonyms.some(x => x.join('|') === g.join('|'))) base.synonyms.push(g); });   // 2.15
}
$('#importPreferNew').onchange = () => pendingImport && updateImportSummary();
async function finishImport(mode) {
  $('#importDialog').close(); const imp = pendingImport; pendingImport = null; if (!imp || mode === 'cancel') return;
  await takeDailySnapshot(); let msg;
  if (mode === 'overwrite') { if (!confirm(`Replace all ${records.length} current records with ${imp.records.length} imported records?`)) return;
    checkpoint('overwrite import'); records = imp.records; if (imp.meta) meta = imp.meta; msg = `Replaced with ${records.length} records`; }
  else { checkpoint('merge import'); const pn = $('#importPreferNew').checked, r = mergeInto(records, imp.records, pn); if (imp.meta) mergeMeta(meta, imp.meta, pn); msg = `Merged: ${r.added} added, ${r.filled} filled in, ${r.same} unchanged`; }
  await addImages(imp.images);
  if (imp.linkHandle) { fileHandle = imp.linkHandle; await idb.set('fileHandle', fileHandle); }
  await saveData(); renderDataInfo(); toast(msg, 7000, { label:'Undo', fn: undo });
}
$('#impMerge').onclick = () => finishImport('merge'); $('#impOverwrite').onclick = () => finishImport('overwrite'); $('#impCancel').onclick = e => { e.preventDefault(); finishImport('cancel'); };

// ============================================================================
// Cloud backup (3.3) and restore (3.14)
// ============================================================================
function redirectUri() { return location.origin + location.pathname; }
const info = t => $('#backupInfo').textContent = t;
// Brief 10.3: a script that fails to load is removed, so the next try loads it again
function loadScript(src) { return new Promise((res, rej) => {
  const old = [...document.scripts].find(s => s.src === src);
  if (old && old.dataset.loaded === '1') return res();
  if (old && old.dataset.loading === '1') { old.addEventListener('load', res, { once: true }); old.addEventListener('error', () => rej(new Error('Could not load ' + src)), { once: true }); return; }
  old?.remove();
  const s = document.createElement('script'); s.src = src; s.dataset.loading = '1';
  s.onload = () => { s.dataset.loaded = '1'; delete s.dataset.loading; res(); };
  s.onerror = () => { s.remove(); rej(new Error('Could not load ' + src + ' — check the connection and try again')); };
  document.head.append(s); }); }
let gTok = null, gExp = 0;
async function googleToken() {
  if (gTok && Date.now() < gExp) return gTok;
  if (!settings.gClient) { show('settings'); throw new Error('Add your Google OAuth client ID in Settings'); }
  await loadScript('https://accounts.google.com/gsi/client');
  const r = await new Promise((res, rej) => google.accounts.oauth2.initTokenClient({ client_id: settings.gClient, scope: 'https://www.googleapis.com/auth/drive.file',
    callback: r => r.error ? rej(new Error(r.error)) : res(r), error_callback: e => rej(new Error(e.message || e.type)) }).requestAccessToken());
  gTok = r.access_token; gExp = Date.now() + ((r.expires_in || 3600) - 60) * 1000; return gTok;
}
$('#btnGDrive').onclick = async () => {
  try {
    info('Signing in to Google…'); const token = await googleToken();
    const z = await exportZip(), m = { name: z.name, mimeType: 'application/zip', ...(settings.gFolder ? { parents: [settings.gFolder] } : {}) };
    const body = new FormData(); body.append('metadata', new Blob([JSON.stringify(m)], { type: 'application/json' })); body.append('file', z.blob);
    info('Uploading…');
    const r = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name', { method:'POST', headers:{ Authorization:'Bearer ' + token }, body });
    if (!r.ok) throw new Error('Drive said ' + r.status + ' ' + await r.text());
    markBackup(); info(`Backed up to Google Drive as ${z.name}`); toast('Google Drive backup done');
  } catch (e) { info('Google Drive backup failed: ' + e.message); }
};
$('#btnGRestore').onclick = async () => {
  try {
    info('Signing in to Google…'); const token = await googleToken();
    const q = encodeURIComponent("name contains 'ShoppingPriceTracker_Export_' and trashed = false");
    const r = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&orderBy=createdTime desc&pageSize=50&fields=files(id,name,createdTime,size)`, { headers:{ Authorization:'Bearer ' + token } });
    if (!r.ok) throw new Error('Drive said ' + r.status);
    const files = (await r.json()).files || []; info('');
    pickCloudFile(files.map(f => ({ name: f.name, when: f.createdTime, size: f.size,
      get: async () => { const d = await fetch(`https://www.googleapis.com/drive/v3/files/${f.id}?alt=media`, { headers:{ Authorization:'Bearer ' + token } }); if (!d.ok) throw new Error('Download failed ' + d.status); return d.arrayBuffer(); } })));
  } catch (e) { info('Google Drive restore failed: ' + e.message); }
};
const b64url = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
let msTok = null, msExp = 0;
async function msToken() {
  if (msTok && Date.now() < msExp) return msTok;
  if (!settings.msClient) { show('settings'); throw new Error('Add your Microsoft app client ID in Settings'); }
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(32))), state = uuid();
  const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  const scope = 'Files.ReadWrite offline_access';
  const url = 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize?' + new URLSearchParams({ client_id: settings.msClient, response_type:'code',
    redirect_uri: redirectUri(), scope, state, code_challenge: challenge, code_challenge_method:'S256', response_mode:'query' });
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
  msTok = tok.access_token; msExp = Date.now() + ((tok.expires_in || 3600) - 60) * 1000; return msTok;
}
const msFolder = () => (settings.msFolder || 'ShoppingPriceTracker').replace(/^\/|\/$/g, '');
const graphPath = p => p.split('/').map(encodeURIComponent).join('/');
$('#btnOneDrive').onclick = async () => {
  try {
    info('Signing in to Microsoft…'); const token = await msToken();
    const z = await exportZip(), path = msFolder() + '/' + z.name; info('Uploading…');
    const r = await fetch(`https://graph.microsoft.com/v1.0/me/drive/root:/${graphPath(path)}:/content`, { method:'PUT', headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/zip' }, body: z.blob });
    if (!r.ok) throw new Error('OneDrive said ' + r.status);
    markBackup(); info(`Backed up to OneDrive: /${path}`); toast('OneDrive backup done');
  } catch (e) { info('OneDrive backup failed: ' + e.message); }
};
$('#btnMsRestore').onclick = async () => {
  try {
    info('Signing in to Microsoft…'); const token = await msToken();
    const r = await fetch(`https://graph.microsoft.com/v1.0/me/drive/root:/${graphPath(msFolder())}:/children?$top=200`, { headers:{ Authorization:'Bearer ' + token } });
    if (!r.ok) throw new Error('OneDrive said ' + r.status);
    const files = ((await r.json()).value || []).filter(f => /\.zip$/i.test(f.name)).sort((a,b) => b.name.localeCompare(a.name)); info('');
    pickCloudFile(files.map(f => ({ name: f.name, when: f.createdDateTime, size: f.size,
      get: async () => { const d = await fetch(f['@microsoft.graph.downloadUrl']); if (!d.ok) throw new Error('Download failed ' + d.status); return d.arrayBuffer(); } })));
  } catch (e) { info('OneDrive restore failed: ' + e.message); }
};
(function handleOAuthRedirect() {
  const p = new URLSearchParams(location.search);
  if (window.opener && (p.get('code') || p.get('error')) && p.get('state')) {
    window.opener.postMessage({ type:'spt-oauth', code: p.get('code'), state: p.get('state'), error: p.get('error_description') || p.get('error') }, location.origin);
    window.close();
  }
})();
let cloudFiles = [];
function pickCloudFile(files) {
  cloudFiles = files;
  $('#cloudList').innerHTML = files.length ? files.map((f, i) => `<button class="btn" style="width:100%; justify-content:space-between; margin-bottom:6px" data-cf="${i}" title="Restore ${esc(f.name)}"><span>${esc(f.name)}</span><span class="muted">${f.size ? Math.round(f.size / 1024) + ' KB' : ''}</span></button>`).join('') : '<p class="muted">No backups found.</p>';
  $('#cloudDialog').showModal();
}
$('#cloudList').onclick = async e => {
  const b = e.target.closest('[data-cf]'); if (!b) return; const f = cloudFiles[+b.dataset.cf]; $('#cloudDialog').close();
  try { info('Downloading ' + f.name + '…'); const buf = await f.get(); info(''); importData(f.name, buf); } catch (err) { info('Restore failed: ' + err.message); }
};
$('#cloudClose').onclick = () => $('#cloudDialog').close();
$('#btnShare').onclick = async () => {
  const z = await exportZip(), file = new File([z.blob], z.name, { type:'application/zip' });
  if (navigator.canShare?.({ files:[file] })) { try { await navigator.share({ files:[file], title: z.name }); markBackup(); } catch (e) { if (e.name !== 'AbortError') info(e.message); } }
  else { download(z.blob, z.name); markBackup(); info('Sharing files is not supported here; the ZIP was downloaded instead.'); }
};

// ============================================================================
// Installable / offline (3.12)
// ============================================================================
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('#btnInstall').hidden = false; });
$('#btnInstall').onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; $('#btnInstall').hidden = true; };
// Brief 3.29: show whether the app runs installed, and the web address to go back to
const isInstalled = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: window-controls-overlay)').matches || navigator.standalone === true;
function renderInstallInfo() {
  const url = location.href.split(/[?#]/)[0];
  $('#appUrl').href = $('#btnOpenWeb').href = url; $('#appUrl').textContent = url;
  $('#installState').textContent = isInstalled() ? 'Running as an installed app. To go back to the website, uninstall it (steps below) or use "Open in the browser".'
    : 'Running in the browser' + (installEvt ? ' — "Install app" above adds it to your device.' : '.');
}
window.addEventListener('appinstalled', () => { toast('App installed'); renderInstallInfo(); });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW', e));
window.addEventListener('online', () => maybeLiveRates());

// ============================================================================
// Accessibility (4.11) and tooltips on every field and button (3.19)
// ============================================================================
const TIPS = {
  product:'Product name, e.g. Paper Towel. Known names fill brand, size and photos from the last record.', brand:'Brand on the pack. Can be filled in later.',
  category:'Pick or type a category (Household, Dairy, …).', tags:'Extra words to search by, separated by commas.',
  quantity:'Pack size as printed, e.g. 400 for 400 sheets or 1.5 for 1.5 kg. Use the arrows or type.', unit:'Unit of the pack size: sheets, g, kg, oz, lb, ml, L, each…',
  barcode_value:'Number under the barcode. Scan it or type it; a known barcode fills the product.',
  price:'Shelf price of one pack.', currency:'Currency of this price (ticked currencies from Settings).',
  sale_price:'Price you paid for one pack on sale. Filled in automatically when a bundle is entered.',
  bundle_price:'Price for the whole bundle, e.g. 39.98 for 2 packs. Filled in from the discount if you leave it empty.',
  bundle_qty:'How many items are in the bundle deal, e.g. 2.', bundle_discount:'Bundle saving as an amount (5 = 5.00 off the bundle) or a percentage (10%).',
  qty_bought:'How many packs you bought, for the Spending screen.', cost_per_unit:'Worked out: price paid ÷ pack size.',
  stdCostOut:'Worked out: price paid per 100 g, per 100 ml or per unit, so different pack sizes compare fairly.',
  other_currency:'Show the price paid in another currency (needs exchange rates, see Settings).', price_in_other_currency:'Worked out from the exchange rates.',
  store_name:'Store or supermarket name. Known stores fill the address and location.', store_address_city_town:'City or town of the store.',
  store_country:'Country of the store. Defaults to the country in Settings.', store_address_shipping:'Street / delivery address of the store.',
  store_address_receipt:'Address as printed on the receipt.', fMapsUrl:'Paste a Google Maps link to fill the latitude and longitude.', stMaps:'Paste a Google Maps link to fill the latitude and longitude.',
  store_lat:'Latitude of the store (from Geotag or a Maps link).', store_lng:'Longitude of the store (from Geotag or a Maps link).',
  date:'Date of purchase or price check.', time:'Time printed on the receipt, 24-hour clock.', user_email:'Your email; used for the user ID.', user_id:'Worked out from this device and your email.',
  notes:'Anything else worth remembering.', btnSave:'Save this price (Enter also saves).', btnGeo:'Fill latitude and longitude from your current location and suggest the nearest known store.',
  btnLiveScan:'Scan a barcode with the camera.', btnNew:'Start a new entry, keeping the store, date and currency.', btnClear:'Empty every field.',
  btnDup:'Make a copy of this entry as a new record, dated today, ready to edit and save.', btnDelete:'Delete this record (Undo is offered).',
  sCurrency:'Your home currency, used for totals and conversions.', sCountry:'Your default country; new stores use it.', sGenRates:'Get current rates from the internet and save currency_converter.csv (replaces the previous file).',
  sLoadRates:'Use rates from a currency_converter.csv file on this device.', sLiveRates:'When online, refresh exchange rates automatically.', sDetect:'Detect your country from your location.',
  cConvert:'Convert every store\'s prices to your home currency before comparing.', upload:'Take a photo with the camera.', browse:'Choose a photo already on this device (gallery or files).',
  hSearch:'Type a product name, part of one or an abbreviation (e.g. "ppr twl"), then tap results to add them to the graph.',
  ocrCam:'Take a photo of the receipt and read it with OCR. You check everything before it is saved.', ocrPick:'Read a receipt photo already on this device.',
  sOcrMode:'On-device: free and private, less accurate. AI vision: more accurate, needs internet and your API key.', sOcrKey:'Your Anthropic API key. Stored only in this browser; never included in exports or backups.',
  sOcrModel:'Claude model used for AI vision.', sOcrConsent:'Allow receipt photos to be sent to Anthropic for reading.', sOcrSave:'Save the OCR settings.', sOcrForget:'Delete the API key from this browser.',
  ocFill:'Copy these values into the Receipt form. Nothing is saved until you press Save receipt.', ocCancel:'Close without using the scan.', ocAddLine:'Add a line the OCR missed.',
  rcAddress:'Store address as printed on the receipt.', rcCity:'City or town of the store.', rcCountry:'Country of the store (blank = the store\'s or Settings default).',
  hSimilar:'Also show products with similar names or synonyms (different barcode / SKU) on the graph and tables.', cSimilar:'Also compare products with similar names or synonyms (different barcode / SKU).',
  sSynonyms:'One group per line, names separated by commas.', sSynSave:'Save the synonym groups.',
  sUndoLevels:'How many changes Undo can step back (1–999). Each step keeps a copy of your records in memory; with many thousands of records keep it at 50 or less.',
  sSnapLevels:'How many daily snapshots to keep (1–999). Each snapshot is a full copy of the data in the browser.',
  btnCancel:'Stop editing without saving and go back to Records.', recSelAll:'Tick or untick every record shown by the current search and filters.',
  recSaveImgs:'Save all photos of the ticked records into a folder you choose (you can make a new one). File names describe the product.',
  btnOpenWeb:'Open the app\'s web address in the browser.', viewEdit:'Edit this record.', viewDup:'Copy this record as a new entry.', viewClose:'Close this view.',
};
function tipFor(el) {
  const key = el.name || el.id || el.dataset.tip;
  if (key && TIPS[key]) return TIPS[key];
  if (el.dataset.toggle) return el.textContent.includes('JPEG') ? 'Save this photo as a JPEG file (using its original file name) and keep only the file name in the data file' : 'Embed this photo in the data file as Base64 again';
  if (el.dataset.up) return el.dataset.browse ? 'Choose a photo from the gallery or files' : 'Take a photo with the camera';
  const lab = el.id && $(`label[for="${CSS.escape(el.id)}"]`);
  return (lab && lab.textContent.trim()) || el.getAttribute('aria-label') || el.placeholder || el.textContent.trim() || '';
}
function applyTips(root = document) {
  $$('input:not([type=hidden]), select, textarea, button, label.btn, a.btn', root).forEach(el => { if (el.dataset.toggle || !el.title) { const t = tipFor(el); if (t) el.title = t; } });
}
function linkLabels() {
  $$('label + input, label + select, label + textarea').forEach((el, i) => {
    const l = el.previousElementSibling; if (!el.id) el.id = 'fld_' + i + '_' + (el.name || 'x'); if (l.tagName === 'LABEL' && !l.htmlFor) l.htmlFor = el.id;
  });
}

// ============================================================================
// Start-up
// ============================================================================
const COPYRIGHT = 'Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)';
function refreshAll() { refreshPickers(); setStatus(); if (currentScreen !== 'add' && currentScreen !== 'settings') renderScreen(currentScreen); }
(async function init() {
  loadSettings(); linkLabels();
  if (settings.email && !settings.userId) settings.userId = await computeUserId(settings.email);
  await loadData();
  await takeDailySnapshot();
  resetForm(); rcReset(); applyTips();
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && applyTips(n.parentElement || n)))).observe(document.body, { childList: true, subtree: true });
  maybeLiveRates();
})();
// ============================================================================
// END OF SCRIPT — Version 1.0.4 — 2026-12-16T17:21:27Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
</script>
</body>
</html>
<!-- FILE END: 2026-12-19T21:57:31Z — shopping_price_checker.html v1.0.6 · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
```

<!-- FILE END: 2026-12-19T21:57:31Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
