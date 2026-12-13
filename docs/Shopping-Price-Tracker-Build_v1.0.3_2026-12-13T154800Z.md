<!-- FILE START: 2026-12-13T15:48:00Z -->
<!-- Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
# Shopping Price Tracker — Build v1.0.3 (full code)
Prepared for WanderingCloudAI · 2026-12-13T15:48:00Z
Version 1.0.3 · Version history: 1.0.3 (2026-12-13T15:48:00Z) build notes for brief v1.0.3; 1.0.2 (2026-12-08T11:25:00Z) previous build.

## Brief v1.0.3 — items processed
| Item | Result | Where |
|---|---|---|
| 1.3 New fields: store city/town, shipping and receipt addresses, receipt time, bundle price and quantity | ✅ | ➕ Add, 🧾 Receipt, CSV/XML |
| 1.3 Lat/long from a Google Maps link | ✅ full links; short maps.app.goo.gl links need opening first | ➕ Add, 🧾 Receipt |
| 3.15 Several currencies (code and symbol) and shoppers | ✅ TTD $ and USD $ told apart by the code | form, Settings, filter bar |
| 3.16 Unit conversion | ✅ (from 1.0.2) | standard cost |
| 3.17 Duplicate a record for another date at the same store | ✅ | 📋 Records, form menu |
| 3.18 New / Clear / Duplicate button | ✅ one button with a menu | ➕ Add |
| 3.19 Hover / touch tooltips on all fields, buttons, spinners | ✅ long-press on touch | all screens |
| 3.20 Image toggle Base64 ⇄ JPEG with file name | ✅ product, barcode and receipt photos | ➕ Add, 🧾 Receipt |
| 3.21 17 categories | ✅ | category picker |
| 3.22 Bundle deal ($ or % off a bundle) | ✅ | ➕ Add |
| 3.23 Sale price = bundle price ÷ bundle quantity, in price history | ✅ | form, import, 📈 History |
| 3.24 Discounted price in its own colour | ✅ sale green, bundle orange, dashed shelf line | 📈 History |
| 4.2 / 4.9 GitHub, review before live | ✅ pull request, not merged | GitHub |
| 4.3–4.5 Drive copy, versioned names, ISO stamps, full code | ✅ | this file, releases/ |
| 4.6 Tests | ✅ 84 checks pass (39 new) | tests/e2e.test.js |
| 4.7 Changelog | ✅ | CHANGELOG.md |
| 4.10 Data format version | ✅ schema_version 3 | ZIP manifest, XML |
| 4.11 Phone-friendly, accessible | ✅ checked at 360 px | all screens |
| 6.1–6.3 Copyright label | ✅ brief's wording; a better label proposed | all files, page footer |
| 2.x.x / 3.x.x / 4.x.x Proposals | ✅ 11 new proposals | Brief-Proposals_v1.0.3_2026-12-13T154800Z.md |

## Assumptions to add to the brief
- **5.5** Currency is stored as an ISO code. A "$" saved by version 1.0.2 is read as the default currency in Settings, which is TTD unless changed.
- **5.6** When a bundle quantity and bundle price are both filled, the sale price is always bundle price ÷ bundle quantity, rounded to 4 decimal places.

## Full code — shopping_price_checker.html v1.0.3

```html
<!DOCTYPE html>
<!--
  ============================================================================
  FILE START: 2026-12-13T15:48:00Z
  Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created)
  Shopping Price Tracker — single-file HTML web app
  File name: shopping_price_checker.html (brief 3.7)
  Version: 1.0.3   ·   Data schema version: 3
  Author: WanderingCloudAI (built with Claude Code)
  ============================================================================
  VERSION HISTORY
  - 1.0.3 (2026-12-13T15:48:00Z) Brief v1.0.3:
          * 1.3  New record fields: store_address_city_town,
                 store_address_shipping, store_address_receipt, time (24-hour
                 receipt time), bundle_price, bundle_qty, photo file names
          * 1.3  Paste a Google Maps link to fill store latitude/longitude
          * 3.15 Currency list by ISO code with symbol (TTD $ and USD $ are
                 told apart by the code); old "$" records read as the default
          * 3.17 Duplicate any record (form menu and Records list), keeping
                 the store, so it can be edited for another purchase date
          * 3.18 One "New / Clear / Duplicate" button with a small menu
          * 3.19 Tooltips on every field, button and spinner (mouse hover,
                 and long-press on touch screens)
          * 3.20 Image toggle: embedded Base64 <-> JPEG file, keeping the file
                 name so the JPEG is saved under its original name
          * 3.21 Category list from the brief (17 categories)
          * 3.22 Bundle deals: bundle price and bundle quantity, with a
                 "$ off" / "% off" helper
          * 3.23 Sale price = bundle_price / bundle_qty, worked out automatically
          * 3.24 Price history colours: sale and bundle points, plus a dashed
                 shelf-price line to compare against
          * 6.1–6.3 Copyright label in every file and at the foot of the page
  - 1.0.2 (2026-12-08T11:25:00Z) Brief v1.0.2:
          * 2.5  Shopping List screen: cheapest store per item, store totals,
                 split-basket total, tick-off
          * 2.6  Target prices + "Good price" / "Price rise" alerts vs 90-day
                 average (threshold in Settings, default 10%)
          * 2.7  "Pack size reduced" warning (shrinkflation)
          * 2.8  Spending screen: packs-bought field, totals by week/month/year
                 split by store or category, stacked bar chart + table
          * 2.9  Basket Index screen: monthly basket cost, MoM and YoY change
          * 2.10 Sale tracking table on Price History
          * 3.8  category + tags fields, filter bar
          * 3.9  Live camera barcode scanning
          * 3.10 Receipt screen: many items at once, shared store/date/photo
          * 3.11 Stores screen with map, nearest-store suggestion, rename
          * 3.12 Installable/offline (manifest.webmanifest + sw.js)
          * 3.13 Daily snapshots (last 10), Undo, 14-day backup reminder
          * 3.14 Restore from Google Drive / OneDrive
          * 3.15 Per-record currency, shopper filter
          * 3.16 Unit conversion (g/kg/oz/lb, ml/L/fl oz) to per 100 g / 100 ml
          * 4.10 schema_version in exports; unknown columns kept on import
          * 4.11 44 px touch targets, linked labels, focus outlines, 360 px
  - 1.0.1 (2026-12-08T02:55:00Z) Renamed to shopping_price_checker.html;
          assumptions 5.1–5.3 shown in Settings > About.
  - 1.0.0 (2026-12-08T02:30:00Z) First build: add/edit, records, history graph,
          store comparison, period comparison, CSV/XML file, ZIP export/import
          with merge, Google Drive / OneDrive backup.
  ============================================================================
  NOTES
  - No external libraries. ZIP, CSV/XML and charts are built in.
  - Cost per unit (record field) = (sale price if given, else price) / quantity.
  - Standard cost (used for grouping and graphs) converts mass to per 100 g and
    volume to per 100 ml; other units stay per unit as entered.
-->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#1f6feb">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<title>Shopping Price Tracker</title>
<style>
  /* ---------- Theme (light/dark follow the device; WCAG AA contrast) ---------- */
  :root { --bg:#f6f7f9; --card:#fff; --ink:#1d2330; --muted:#5b6474; --line:#d0d5dd;
          --accent:#1a5fd0; --good:#16702f; --bad:#b42318; --warn:#8a5a00; }
  @media (prefers-color-scheme: dark) {
    :root { --bg:#12151b; --card:#1b2029; --ink:#e6e9ef; --muted:#a3acbb; --line:#323a47;
            --accent:#6aa6ff; --good:#5ccf78; --bad:#ff7b72; --warn:#e3b341; } }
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
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th, td { text-align:left; padding:6px 8px; border-bottom:1px solid var(--line); vertical-align:middle; }
  th { color:var(--muted); font-weight:600; }
  td.num, th.num { text-align:right; font-variant-numeric:tabular-nums; }
  td input, td select { min-height:40px; padding:5px; font-size:13px; }
  .up { color:var(--bad); } .down { color:var(--good); } .flat { color:var(--muted); }
  .muted { color:var(--muted); font-size:12px; }
  .pill { display:inline-block; font-size:11px; padding:1px 7px; border-radius:10px; border:1px solid var(--warn); color:var(--warn); white-space:nowrap; }
  .pill.good { border-color:var(--good); color:var(--good); } .pill.bad { border-color:var(--bad); color:var(--bad); }
  .done td { text-decoration:line-through; opacity:.6; }
  .tablewrap { overflow-x:auto; }
  .chart svg { width:100%; height:auto; display:block; }
  .legend { display:flex; gap:12px; flex-wrap:wrap; font-size:12px; margin-top:6px; }
  .legend i { display:inline-block; width:12px; height:8px; vertical-align:middle; margin-right:4px; border-radius:2px; }
  dialog { border:1px solid var(--line); border-radius:12px; background:var(--card); color:var(--ink); max-width:540px; width:94%; }
  dialog::backdrop { background:rgba(0,0,0,.5); }
  #toast { position:fixed; left:50%; bottom:18px; transform:translateX(-50%); background:var(--ink); color:var(--bg); padding:8px 12px; border-radius:8px; font-size:13px; opacity:0; transition:opacity .25s; pointer-events:none; z-index:20; display:flex; gap:10px; align-items:center; max-width:92vw; }
  #toast.show { opacity:.96; } #toast.action { pointer-events:auto; }
  #toast button { background:none; border:1px solid var(--bg); color:var(--bg); border-radius:6px; padding:6px 10px; min-height:36px; cursor:pointer; font:inherit; }
  .sr-only { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); }
  iframe.map { width:100%; height:320px; border:1px solid var(--line); border-radius:8px; }
  /* ---------- 1.0.3: New / Clear / Duplicate menu (3.18) ---------- */
  .menuwrap { position:relative; display:inline-block; }
  .popmenu { position:absolute; z-index:8; left:0; top:calc(100% + 4px); min-width:250px; max-width:calc(100vw - 24px); background:var(--card); border:1px solid var(--line); border-radius:9px; box-shadow:0 6px 22px rgba(0,0,0,.18); padding:4px; }
  .popmenu .menuitem { display:block; width:100%; min-height:44px; text-align:left; border:0; background:none; color:var(--ink); padding:8px 12px; border-radius:6px; font:inherit; cursor:pointer; }
  .popmenu .menuitem:hover, .popmenu .menuitem:focus-visible { background:var(--bg); }
  /* ---------- 1.0.3: touch tooltip bubble (3.19) ---------- */
  #tip { position:fixed; left:0; top:0; z-index:30; max-width:min(320px, 90vw); background:var(--ink); color:var(--bg); font-size:13px; padding:6px 9px; border-radius:7px; pointer-events:none; opacity:0; transition:opacity .15s; }
  #tip.show { opacity:.96; }
  /* ---------- 1.0.3: photo file name, bundle box, copyright footer ---------- */
  .fname { font-size:11px; color:var(--muted); max-width:170px; overflow-wrap:anywhere; margin-top:3px; }
  fieldset.bundle { border:1px dashed var(--line); border-radius:8px; margin:12px 0 0; padding:8px 12px 12px; min-width:0; }
  fieldset.bundle legend { font-size:12px; color:var(--muted); padding:0 4px; }
  footer#copyright { max-width:1000px; margin:0 auto; padding:10px 14px 70px; font-size:12px; color:var(--muted); text-align:center; overflow-wrap:anywhere; }
  footer#copyright a { color:var(--muted); }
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
  <!-- Filter bar for the analysis screens (brief 3.8 / 3.15) -->
  <div id="filters" aria-label="Filters">
    <label>Category <select id="gCategory"></select></label>
    <label>Shopper <select id="gUser"></select></label>
    <label>Currency <select id="gCurrency"></select></label>
  </div>
</header>

<main>
<!-- ================= Add / Edit one price (brief 1.2, 1.3, 1.4) ================= -->
<section id="screen-add" class="screen active">
  <form id="entryForm" class="card" autocomplete="off">
    <h2 id="formTitle">Add product price</h2>
    <input type="hidden" name="id"><input type="hidden" name="receipt_id">
    <div class="grid">
      <div><label>Product *</label><input name="product" list="dlProducts" required placeholder="Paper Towel"></div>
      <div><label>Brand</label><input name="brand" list="dlBrands"></div>
      <div><label>Category</label><input name="category" list="dlCategories"></div>
      <div><label>Tags (comma separated)</label><input name="tags"></div>
      <div><label>Store name *</label><input name="store_name" list="dlStores" required placeholder="Xtra Foods Chaguanas"></div>
      <div><label>Store city / town</label><input name="store_address_city_town" list="dlTowns" placeholder="Chaguanas"></div>
      <div><label>Store shipping address</label><input name="store_address_shipping" placeholder="Street address of the store"></div>
      <div><label>Store address on receipt</label><input name="store_address_receipt" placeholder="As printed on the receipt"></div>
      <div><label>Date *</label><input name="date" type="date" required></div>
      <div><label>Time on receipt (24-hour)</label><input name="time" type="time" step="60"></div>
      <div><label>Price *</label><input name="price" type="number" step="0.01" min="0" required></div>
      <div><label>Sale price (auto for bundles)</label><input name="sale_price" type="number" step="0.01" min="0"></div>
      <div><label>Currency (code and symbol)</label><select name="currency"></select></div>
      <div><label>Quantity (pack size) *</label><input name="quantity" type="number" step="any" min="0" required></div>
      <div><label>Unit *</label><input name="unit" list="dlUnits" required placeholder="sheets"></div>
      <div><label>Packs bought (for spending)</label><input name="qty_bought" type="number" step="any" min="0"></div>
      <div><label>Cost per unit (auto)</label><input name="cost_per_unit" readonly></div>
      <div><label>Standard cost (auto)</label><input id="stdCostOut" readonly></div>
      <div><label>Barcode value</label><input name="barcode_value" inputmode="numeric"></div>
      <div><label>Store latitude</label><input name="store_lat" type="number" step="any"></div>
      <div><label>Store longitude</label><input name="store_lng" type="number" step="any"></div>
      <div><label>Google Maps link (fills lat/long)</label><input id="mapsUrl" type="url" inputmode="url" placeholder="Paste a Google Maps link"></div>
      <div><label>User email</label><input name="user_email" type="email"></div>
      <div><label>User ID (auto)</label><input name="user_id" readonly></div>
    </div>
    <!-- Bundle deal (brief 3.22 / 3.23): sale price = bundle price ÷ bundle quantity -->
    <fieldset class="bundle">
      <legend>Bundle deal (e.g. 2 for $39.98, or $5.00 off 2)</legend>
      <div class="grid">
        <div><label>Bundle quantity (items in the deal)</label><input name="bundle_qty" type="number" step="1" min="0"></div>
        <div><label>Bundle price (total for the bundle)</label><input name="bundle_price" type="number" step="0.01" min="0"></div>
        <div><label>Discount type</label><select id="bundleDiscType"><option value="amount">$ off the bundle</option><option value="percent">% off the bundle</option></select></div>
        <div><label>Discount (fills bundle price)</label><input id="bundleDisc" type="number" step="any" min="0"></div>
        <div><label>Bundle saving (auto)</label><input id="bundleSaving" readonly></div>
      </div>
    </fieldset>
    <input type="hidden" name="product_photo_name"><input type="hidden" name="barcode_photo_name">
    <div style="margin-top:10px"><label>Notes</label><textarea name="notes" rows="2"></textarea></div>
    <div id="formAlerts" class="row" style="margin-top:10px" aria-live="polite"></div>

    <!-- Photos: stored as compressed base64 JPEG inside the record -->
    <div class="row" style="margin-top:12px; align-items:flex-start">
      <div>
        <div class="muted" style="margin-bottom:3px">Product photo</div>
        <img id="imgProduct" class="photo" alt="Product photo">
        <div class="fname" id="nameProduct"></div>
        <div class="row" style="margin-top:6px">
          <label class="btn" style="margin:0" title="Take or choose a product photo">📷 Photo<input id="fileProduct" type="file" accept="image/*" capture="environment" hidden></label>
          <button type="button" class="btn" data-clear="product_photo" aria-label="Remove product photo">✕</button>
        </div>
        <button type="button" class="btn" style="margin-top:6px" data-imgtoggle="product_photo">⇄ JPEG</button>
      </div>
      <div>
        <div class="muted" style="margin-bottom:3px">Barcode photo</div>
        <img id="imgBarcode" class="photo" alt="Barcode photo">
        <div class="fname" id="nameBarcode"></div>
        <div class="row" style="margin-top:6px">
          <button type="button" class="btn" id="btnLiveScan">🎥 Scan</button>
          <label class="btn" style="margin:0" title="Take or choose a barcode photo; the number is read from it where the browser can">📷 Photo<input id="fileBarcode" type="file" accept="image/*" capture="environment" hidden></label>
          <button type="button" class="btn" data-clear="barcode_photo" aria-label="Remove barcode photo">✕</button>
        </div>
        <button type="button" class="btn" style="margin-top:6px" data-imgtoggle="barcode_photo">⇄ JPEG</button>
      </div>
    </div>

    <div class="row" style="margin-top:14px">
      <button class="btn primary" type="submit" id="btnSave">💾 Save</button>
      <button class="btn" type="button" id="btnGeo">📍 Geotag store</button>
      <div class="menuwrap">
        <button class="btn" type="button" id="btnNCD" aria-haspopup="menu" aria-expanded="false" aria-controls="ncdMenu">➕ New / Clear / Duplicate ▾</button>
        <div id="ncdMenu" class="popmenu" role="menu" hidden>
          <button type="button" class="menuitem" role="menuitem" id="btnNew">➕ New entry (keeps store, date and time)</button>
          <button type="button" class="menuitem" role="menuitem" id="btnClear">✕ Clear all fields</button>
          <button type="button" class="menuitem" role="menuitem" id="btnDup">⧉ Duplicate this entry (same store, edit and save)</button>
        </div>
      </div>
      <button class="btn danger" type="button" id="btnDelete" hidden>🗑 Delete</button>
    </div>
    <p class="muted">Fields marked * are required. Blanks (e.g. brand) can be filled in later from Records.</p>
  </form>
  <div class="card" id="quickHistory" hidden></div>
</section>

<!-- ================= Receipt: many items at once (brief 3.10) ================= -->
<section id="screen-receipt" class="screen">
  <div class="card">
    <h2>New receipt</h2>
    <div class="grid">
      <div><label>Store name *</label><input id="rcStore" list="dlStores"></div>
      <div><label>Date *</label><input id="rcDate" type="date"></div>
      <div><label>Time on receipt (24-hour)</label><input id="rcTime" type="time" step="60"></div>
      <div><label>Currency (code and symbol)</label><select id="rcCurrency"></select></div>
      <div><label>Store city / town</label><input id="rcTown" list="dlTowns"></div>
      <div><label>Store shipping address</label><input id="rcShip"></div>
      <div><label>Store address on receipt</label><input id="rcAddr"></div>
      <div><label>Store latitude</label><input id="rcLat" type="number" step="any"></div>
      <div><label>Store longitude</label><input id="rcLng" type="number" step="any"></div>
      <div><label>Google Maps link (fills lat/long)</label><input id="rcMapsUrl" type="url" inputmode="url" placeholder="Paste a Google Maps link"></div>
    </div>
    <div class="row" style="margin-top:10px; align-items:flex-start">
      <div><div class="muted" style="margin-bottom:3px">Receipt photo</div><img id="imgReceipt" class="photo" alt="Receipt photo"><div class="fname" id="nameReceipt"></div></div>
      <div class="row">
        <label class="btn" style="margin:0" title="Take or choose a photo of the receipt">📷 Receipt photo<input id="fileReceipt" type="file" accept="image/*" capture="environment" hidden></label>
        <button type="button" class="btn" data-imgtoggle="receipt_photo">⇄ JPEG</button>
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

<!-- ================= Records: edit, delete, fill-in (brief 1.4) ================= -->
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
        <option>store_address_city_town</option><option>store_address_shipping</option><option>store_address_receipt</option>
      </select></div>
      <div><label>Value</label><input id="bulkValue"></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="btn" id="btnBulk">Fill blanks</button></div>
  </div>
</section>

<!-- ================= Price history (2.1, 2.2, 2.4, 2.6, 2.10) ================= -->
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
  <div class="card">
    <h2>Sale tracking</h2>
    <div class="tablewrap"><table id="hSales"></table></div>
  </div>
  <div class="card"><h2>All prices in range</h2><div class="tablewrap"><table id="hTable"></table></div></div>
</section>

<!-- ================= Compare stores (2.3) ================= -->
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
    <div style="margin-top:10px"><label>Stores (tap to include/exclude)</label><div id="cStores" class="row"></div></div>
  </div>
  <div class="card chart"><div id="cChart"></div><div id="cLegend" class="legend"></div></div>
  <div class="card"><h2>Store summary</h2><div class="tablewrap"><table id="cTable"></table></div></div>
</section>

<!-- ================= Shopping list (2.5) ================= -->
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
      <div><label>Split by</label><select id="sSplit"><option value="store_name">Store</option><option value="category">Category</option></select></div>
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

<!-- ================= Stores with map (3.11) ================= -->
<section id="screen-stores" class="screen">
  <div class="card">
    <h2>Stores</h2>
    <div class="tablewrap"><table id="stTable"></table></div>
  </div>
  <div class="card"><h2 id="stMapTitle">Map</h2><div id="stMap"><p class="muted">Pick "Map" on a store with a location.</p></div></div>
</section>

<!-- ================= Data file, export/import, backup (3.1–3.6, 3.13, 3.14) ================= -->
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
    <p class="muted">Export makes <code>ShoppingPriceTracker_Export_YYYY-MM-DDTHH-MM-SSZ.zip</code> (UTC, Windows-safe) holding data.csv, data.xml, meta.json (list, targets, basket, stores, receipts) and manifest.json (with schema_version). Import accepts that ZIP, or a CSV/XML file.</p>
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
    <p class="muted">A snapshot of your data is kept automatically once per day the app is used (last 10).</p>
    <div class="row" style="margin-bottom:8px"><button class="btn" id="btnUndo" disabled>↶ Undo last change</button></div>
    <div class="tablewrap"><table id="snapTable"></table></div>
  </div>
</section>

<!-- ================= Settings ================= -->
<section id="screen-settings" class="screen">
  <div class="card">
    <h2>User</h2>
    <div class="grid">
      <div><label>Email</label><input id="sEmail" type="email" placeholder="you@example.com"></div>
      <div><label>Device UUID</label><input id="sDevice" readonly></div>
      <div><label>User ID = SHA-256(device UUID + email), UUID-formatted</label><input id="sUserId" readonly></div>
      <div><label>Default currency (code and symbol)</label><select id="sCurrency"></select></div>
      <div><label>Price alert threshold (%)</label><input id="sAlertPct" type="number" min="1" max="90"></div>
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
  <div class="card" style="margin-top:14px">
    <h2>About</h2>
    <p class="muted">shopping_price_checker.html · version <span id="appVersion"></span> · data schema <span id="schemaVersion"></span></p>
    <ul class="muted" style="margin:0; padding-left:18px">
      <li>Cost per unit uses the sale price when one is entered (brief 5.1).</li>
      <li>Prices are grouped by product name plus unit type, so per-sheet and per-roll prices are not mixed (5.2). Grams/kilograms/ounces/pounds count as one type, shown per 100 g; millilitres/litres/fluid ounces as one type, shown per 100 ml.</li>
      <li>Month = 30 days, Year = 365 days, 5 years = 1,826 days, counted back from the chosen end date or today (5.3).</li>
      <li>Price alerts compare a new price with the average of the previous 90 days for the same product.</li>
      <li>Bundle deals: sale price = bundle price ÷ bundle quantity, worked out automatically (3.22, 3.23). The price history shows sale points and bundle points in their own colours, with a dashed shelf-price line (3.24).</li>
      <li>Currencies are stored by ISO code (TTD, USD …). TTD and USD both use "$", so the code is shown with the amount (3.15). Records from 1.0.2 saved as "$" are read as your default currency.</li>
    </ul>
  </div>
</section>
</main>

<!-- Pickers shared by inputs -->
<datalist id="dlProducts"></datalist><datalist id="dlBrands"></datalist><datalist id="dlStores"></datalist>
<datalist id="dlUnits"></datalist><datalist id="dlCategories"></datalist><datalist id="dlTowns"></datalist>
<!-- Image toggle (3.20): picks a JPEG to turn back into embedded Base64 -->
<input id="fileImgToggle" type="file" accept="image/jpeg,.jpg,.jpeg" hidden>

<!-- Import choice dialog (brief 3.5.1) -->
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

<!-- Live barcode scanner (brief 3.9) -->
<dialog id="scanDialog" aria-labelledby="scanTitle">
  <h3 id="scanTitle" style="margin-top:0">Scan barcode</h3>
  <video id="scanVideo" playsinline muted style="width:100%; border-radius:8px; background:#000"></video>
  <p class="muted" id="scanMsg">Point the camera at the barcode.</p>
  <div class="row" style="justify-content:flex-end"><button class="btn" id="scanClose">Close</button></div>
</dialog>

<!-- Cloud file picker (brief 3.14) -->
<dialog id="cloudDialog" aria-labelledby="cloudTitle">
  <h3 id="cloudTitle" style="margin-top:0">Pick a backup</h3>
  <div id="cloudList" style="max-height:50vh; overflow:auto"></div>
  <div class="row" style="justify-content:flex-end; margin-top:10px"><button class="btn" id="cloudClose">Cancel</button></div>
</dialog>

<div id="toast" role="status" aria-live="polite"><span></span></div>
<div id="tip" role="tooltip" aria-hidden="true"></div>

<!-- Copyright label at the bottom of every page (brief 6.1 / 6.3) -->
<footer id="copyright"><span id="copyrightText">Copyright 2026 Naresh Seegobin</span> <a href="https://www.nareshseegobin.com" target="_blank" rel="noopener">www.nareshseegobin.com</a> <span>(ClaudeAI assisted created)</span> · v<span id="footVersion"></span></footer>

<script>
// ============================================================================
// Shopping Price Tracker — application script
// Version 1.0.3 — 2026-12-13T15:48:00Z (see version history at top of file)
// Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created)
// ============================================================================
'use strict';
const APP_VERSION = '1.0.3';
const SCHEMA_VERSION = 3;   // brief 4.10 — bump when record fields change (3: addresses, time, bundle, photo names)
// One copyright label used in the page footer and exports (brief 6.1 / 6.3)
const COPYRIGHT = 'Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created)';

// ---- Record schema: brief 1.3 fields plus additions ----
// 1.0.3 adds the store addresses, receipt time, bundle deal and photo file names
// (brief 1.3, 3.20, 3.22). New fields go at the end so older files still line up.
const FIELDS = ['id','product','brand','category','tags','product_photo','barcode_value','barcode_photo','store_name',
  'store_lat','store_lng','price','quantity','unit','sale_price','cost_per_unit','currency','qty_bought','date',
  'user_email','user_id','receipt_id','notes','created_at','updated_at',
  'store_address_city_town','store_address_shipping','store_address_receipt','time','bundle_price','bundle_qty',
  'product_photo_name','barcode_photo_name'];
const NUMERIC = ['store_lat','store_lng','price','quantity','sale_price','cost_per_unit','qty_bought','bundle_price','bundle_qty'];
const FILLABLE = ['brand','category','barcode_value','product_photo','store_lat','store_lng','user_email'];
// Brief 3.21 category list (alphabetical, "Other" kept in its place)
const DEFAULT_CATEGORIES = ['Baby','Bakery','Beverages','Dairy','Electrical','Frozen','Hardware','Household','Meat & Fish','Other','Pantry',
  'Personal Care','Pet','Plumbing','Produce','Stationery','Vehicle'];
// Brief 3.15 currencies: ISO code, symbol and name. Several share "$" (TTD and USD),
// so amounts are always shown with the code, e.g. "TTD $21.99".
const CURRENCIES = [
  ['TTD','$','Trinidad and Tobago dollar'], ['USD','$','US dollar'], ['CAD','$','Canadian dollar'], ['JMD','$','Jamaican dollar'],
  ['BBD','$','Barbados dollar'], ['XCD','$','East Caribbean dollar'], ['GYD','$','Guyana dollar'], ['BSD','$','Bahamian dollar'],
  ['BZD','$','Belize dollar'], ['AUD','$','Australian dollar'], ['NZD','$','New Zealand dollar'], ['SRD','$','Surinamese dollar'],
  ['EUR','€','Euro'], ['GBP','£','Pound sterling'], ['INR','₹','Indian rupee'], ['CNY','¥','Chinese yuan'], ['JPY','¥','Japanese yen'],
  ['MXN','$','Mexican peso'], ['BRL','R$','Brazilian real'], ['VES','Bs.','Venezuelan bolívar'], ['AWG','ƒ','Aruban florin'],
  ['ANG','ƒ','Netherlands Antillean guilder'], ['CHF','Fr','Swiss franc'], ['ZAR','R','South African rand'], ['NGN','₦','Nigerian naira']
].map(([code, symbol, name]) => ({ code, symbol, name }));
const CUR_BY_CODE = Object.fromEntries(CURRENCIES.map(c => [c.code, c]));
// Symbols that belong to one currency only can be turned into a code safely
const CUR_BY_SYMBOL = { '€':'EUR', '£':'GBP', '₹':'INR', 'R$':'BRL', '₦':'NGN', 'TT$':'TTD', 'US$':'USD', 'J$':'JMD', 'EC$':'XCD', 'BDS$':'BBD', 'CA$':'CAD', 'C$':'CAD' };
let EXTRA = [];            // unknown columns found on import, kept on export (brief 4.10)
const allFields = () => FIELDS.concat(EXTRA);

// ---- App state ----
let records = [];
let meta = emptyMeta();    // list, targets, basket, stores, receipts (saved beside the records)
let settings = {};
let fileHandle = null;
let pendingImport = null;
let undoState = null;
let editingPhotos = { product_photo:'', barcode_photo:'' };
let editingNames = { product_photo:'', barcode_photo:'' };   // file names for the image toggle (3.20)
function emptyMeta() { return { list:[], targets:{}, basket:[], stores:{}, receipts:{}, categories:[] }; }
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
// ---- Currencies (3.15) ----
// defaultCur(): the default code from Settings; a 1.0.2 default of "$" reads as TTD
function defaultCur() { const c = String(settings.currency || '').trim().toUpperCase(); return !c || c === '$' ? 'TTD' : (CUR_BY_SYMBOL[c] || c); }
// normCur(): turns what was saved ("$", "ttd", "€", "TTD") into a code; unknown codes are kept
function normCur(c) {
  c = String(c ?? '').trim(); if (!c) return '';
  const u = c.toUpperCase(); if (CUR_BY_CODE[u]) return u;
  if (c === '$') return defaultCur();
  return CUR_BY_SYMBOL[c] || CUR_BY_SYMBOL[u] || u.slice(0, 6);
}
const curOf = r => normCur(r && r.currency) || defaultCur();
const curLabel = code => { const c = CUR_BY_CODE[code]; return c ? `${c.code} (${c.symbol}) ${c.name}` : code; };
// money(): amount with code and symbol, e.g. "TTD $21.99", "EUR €5.00"
function money(v, cur) { if (v == null || isNaN(v)) return ''; cur = normCur(cur) || defaultCur(); const c = CUR_BY_CODE[cur]; return (c ? c.code + ' ' + c.symbol : cur + ' ') + (+v).toFixed(2); }
// fillCurrencySelect(): codes from the list plus any found in the records
function fillCurrencySelect(sel, value) {
  const codes = [...CURRENCIES.map(c => c.code)]; records.forEach(r => { const k = curOf(r); if (!codes.includes(k)) codes.push(k); });
  const v = normCur(value) || defaultCur(); if (!codes.includes(v)) codes.push(v);
  sel.innerHTML = codes.map(k => `<option value="${esc(k)}">${esc(curLabel(k))}</option>`).join(''); sel.value = v;
}
// ---- Bundle deals (3.22, 3.23): sale price = bundle price ÷ bundle quantity ----
function bundleUnitPrice(r) { const bp = num(r.bundle_price), bq = num(r.bundle_qty); return bp != null && bq && bq > 0 ? +(bp / bq).toFixed(4) : null; }
const isBundle = r => bundleUnitPrice(r) != null;
function fmtUnit(v) { return v == null || isNaN(v) ? '' : (+v).toPrecision(5).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); }
const effectivePrice = r => num(r.sale_price) ?? num(r.price);
function calcCPU(r) { const p = effectivePrice(r), q = num(r.quantity); return (p != null && q) ? +(p / q).toFixed(6) : null; }

// ============================================================================
// Units and standard cost (brief 3.16, assumption 5.2)
// ============================================================================
const UNIT_DEFS = { g:['mass',1], gram:['mass',1], grams:['mass',1], gm:['mass',1], kg:['mass',1000], kilo:['mass',1000], mg:['mass',0.001],
  oz:['mass',28.3495], lb:['mass',453.592], lbs:['mass',453.592],
  ml:['volume',1], l:['volume',1000], litre:['volume',1000], liter:['volume',1000], litres:['volume',1000], liters:['volume',1000],
  cl:['volume',10], 'fl oz':['volume',29.5735], floz:['volume',29.5735], gal:['volume',3785.41], qt:['volume',946.353], pt:['volume',473.176] };
function unitInfo(u) {
  const k = (u || '').trim().toLowerCase(), d = UNIT_DEFS[k];
  if (d) return { family: d[0], factor: d[1], scale: 100, per: d[0] === 'mass' ? '100 g' : '100 ml' };
  return { family: k || 'unit', factor: 1, scale: 1, per: k || 'unit' };
}
// Standard cost: price paid per 100 g / 100 ml, or per unit as entered
function stdCost(r) { const p = effectivePrice(r), q = num(r.quantity); if (p == null || !q) return null; const u = unitInfo(r.unit); return +(p / (q * u.factor) * u.scale).toFixed(6); }
// Pack size in standard units (e.g. 1 kg = 10 × 100 g)
function stdQty(r) { const u = unitInfo(r.unit), q = num(r.quantity); return q == null ? null : q * u.factor / u.scale; }
const productKey = r => (r.product || '').trim().toLowerCase() + '|' + unitInfo(r.unit).family;
function productLabel(k) {
  const [p, fam] = k.split('|'); const r = records.find(x => productKey(x) === k);
  const per = fam === 'mass' ? '100 g' : fam === 'volume' ? '100 ml' : fam;
  return (r ? r.product : p) + ` (per ${per})`;
}
const measureOf = (r, m) => m === 'std' ? stdCost(r) : m === 'price' ? num(r.price) : m === 'cost_per_unit' ? num(r.cost_per_unit) : effectivePrice(r);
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
  const f = allFields().filter(k => /^[A-Za-z_][\w.-]*$/.test(k));
  return '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Shopping Price Tracker export ' + nowISO() + ' -->\n<records version="' + APP_VERSION + '" schema_version="' + SCHEMA_VERSION + '">\n' +
    rows.map(r => '  <record>\n' + f.map(k => `    <${k}>${x(r[k])}</${k}>`).join('\n') + '\n  </record>').join('\n') + '\n</records>\n';
}
function parseXML(text) {
  const doc = new DOMParser().parseFromString(text, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('XML could not be read');
  return [...doc.getElementsByTagName('record')].map(el => normalise(Object.fromEntries([...el.children].map(c => [c.tagName, c.textContent]))));
}
// Complete and tidy a record; unknown fields are kept and remembered (brief 4.10)
function normalise(r) {
  const o = {};
  for (const k of Object.keys(r)) { if (!k) continue; if (!FIELDS.includes(k) && !EXTRA.includes(k)) EXTRA.push(k); }
  allFields().forEach(f => o[f] = r[f] == null ? '' : String(r[f]).trim());
  NUMERIC.forEach(f => { if (o[f] !== '' && isNaN(+o[f])) o[f] = ''; });
  if (o.currency) o.currency = normCur(o.currency);
  // Bundle deal wins over a typed sale price (3.23)
  const bu = bundleUnitPrice(o); if (bu != null) o.sale_price = String(bu);
  if (!o.id) o.id = uuid();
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
function setStatus(msg, clickable) {
  const s = $('#status');
  s.textContent = msg || `${records.length} records · ` + (fileHandle ? `file: ${fileHandle.name}` : 'stored in this browser (no file linked)');
  s.style.cursor = clickable ? 'pointer' : '';
  s.onclick = clickable ? async () => { if (await fileHandle.requestPermission({ mode:'readwrite' }) === 'granted') readLinkedFile(); } : null;
  renderReminder();
}
// One snapshot per day the app is used, keeping the last 10 (taken before the day's first change)
async function takeDailySnapshot() {
  const snaps = (await idb.get('snapshots')) || [], d = todayISO();
  if (snaps.some(s => s.date === d)) return;
  snaps.push({ date: d, at: nowISO(), count: records.length, csv: toCSV(records), meta: clone(meta) });
  while (snaps.length > 10) snaps.shift();
  await idb.set('snapshots', snaps);
}
// Undo: one level, taken before deletes, bulk changes, overwrites and restores
function checkpoint(label) { undoState = { label, records: clone(records), meta: clone(meta), extra: [...EXTRA] }; $('#btnUndo').disabled = false; $('#btnUndo').textContent = '↶ Undo: ' + label; }
async function undo() {
  if (!undoState) return; records = undoState.records; meta = undoState.meta; EXTRA = undoState.extra; const l = undoState.label; undoState = null;
  $('#btnUndo').disabled = true; $('#btnUndo').textContent = '↶ Undo last change';
  await saveData(); toast('Undone: ' + l);
}
$('#btnUndo').onclick = undo;
// Backup reminder after 14 days without an export
function renderReminder() {
  const el = $('#reminder'), last = settings.lastBackup ? Date.parse(settings.lastBackup) : 0;
  if (records.length && Date.now() - last > 14 * 864e5) {
    el.style.display = 'block';
    el.innerHTML = (last ? `No backup since ${esc(settings.lastBackup.slice(0,10))}. ` : 'No backup made yet. ') + '<button class="btn small" id="remExport">Export ZIP now</button>';
    $('#remExport').onclick = () => { const z = exportZip(); download(z.blob, z.name); markBackup(); };
  } else el.style.display = 'none';
}
function markBackup() { settings.lastBackup = nowISO(); localStorage.setItem('spt_settings', JSON.stringify(settings)); renderReminder(); }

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
// Settings
// ============================================================================
function loadSettings() { try { settings = JSON.parse(localStorage.getItem('spt_settings')) || {}; } catch { settings = {}; } }
const alertPct = () => (num(settings.alertPct) || 10) / 100;
async function showSettings() {
  $('#sEmail').value = settings.email || ''; $('#sDevice').value = deviceUUID();
  $('#sUserId').value = settings.userId || await computeUserId(settings.email);
  fillCurrencySelect($('#sCurrency'), defaultCur()); $('#sAlertPct').value = settings.alertPct || 10;
  $('#sGClient').value = settings.gClient || ''; $('#sGFolder').value = settings.gFolder || '';
  $('#sMsClient').value = settings.msClient || ''; $('#sMsFolder').value = settings.msFolder || 'ShoppingPriceTracker';
  $('#sRedirect').textContent = redirectUri(); $('#appVersion').textContent = APP_VERSION; $('#schemaVersion').textContent = SCHEMA_VERSION;
}
$('#sEmail').addEventListener('input', async e => $('#sUserId').value = await computeUserId(e.target.value));
$('#btnSaveSettings').onclick = async () => {
  settings.email = $('#sEmail').value.trim(); settings.userId = await computeUserId(settings.email);
  settings.currency = $('#sCurrency').value || 'TTD'; settings.alertPct = num($('#sAlertPct').value) || 10;
  settings.gClient = $('#sGClient').value.trim(); settings.gFolder = $('#sGFolder').value.trim();
  settings.msClient = $('#sMsClient').value.trim(); settings.msFolder = $('#sMsFolder').value.trim() || 'ShoppingPriceTracker';
  localStorage.setItem('spt_settings', JSON.stringify(settings)); toast('Settings saved'); refreshAll();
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
// Records visible under the filter bar
function view() {
  const c = $('#gCategory').value, u = $('#gUser').value, cur = $('#gCurrency').value;
  return records.filter(r => (!c || (c === '(none)' ? !r.category : r.category === c)) && (!u || userKey(r) === u) && (!cur || curOf(r) === cur));
}
['#gCategory','#gUser','#gCurrency'].forEach(s => $(s).addEventListener('change', () => { refreshPickers(); renderScreen(currentScreen); }));

// ============================================================================
// Add / Edit form
// ============================================================================
const form = $('#entryForm');
function formRecord() { const o = Object.fromEntries(new FormData(form)); return { ...o, ...editingPhotos }; }
// Bundle helper (3.22): "$ off" or "% off" fills the bundle price from price × quantity
function applyBundleDiscount() {
  const d = num($('#bundleDisc').value), price = num(form.price.value), q = num(form.bundle_qty.value);
  if (d == null || price == null || !q) return;
  const full = price * q, total = $('#bundleDiscType').value === 'percent' ? full * (1 - d / 100) : full - d;
  form.bundle_price.value = Math.max(0, +total.toFixed(2));
}
// Bundle sale price (3.23): fills sale price and shows the saving
function updateBundle() {
  const r = formRecord(), u = bundleUnitPrice(r), price = num(r.price), q = num(r.bundle_qty);
  // While a bundle is filled the sale price is worked out; when the bundle is cleared the worked-out value goes too
  if (u != null) { form.sale_price.value = u; form.sale_price.readOnly = true; form.sale_price.dataset.auto = '1'; }
  else { if (form.sale_price.dataset.auto) form.sale_price.value = ''; form.sale_price.readOnly = false; delete form.sale_price.dataset.auto; }
  $('#bundleSaving').value = u != null && price != null ? `${money(price * q - num(r.bundle_price), curOf(r))} off ${q} (${((1 - u / price) * 100).toFixed(1)}%)` : '';
}
function updateCPU() {
  updateBundle();
  const r = formRecord(), v = calcCPU(r), s = stdCost(r);
  form.cost_per_unit.value = v == null ? '' : v;
  $('#stdCostOut').value = s == null ? '' : `${fmtUnit(s)} per ${unitInfo(r.unit).per}`;
  renderFormAlerts();
}
['price','sale_price','quantity','unit','date','store_name','bundle_qty','bundle_price'].forEach(n => form[n].addEventListener('input', updateCPU));
form.currency.addEventListener('change', updateCPU);
['#bundleDisc','#bundleDiscType'].forEach(s => $(s).addEventListener('input', () => { applyBundleDiscount(); updateCPU(); }));
['bundle_qty','price'].forEach(n => form[n].addEventListener('input', () => { if ($('#bundleDisc').value) { applyBundleDiscount(); updateCPU(); } }));
// Google Maps link → latitude/longitude (brief 1.3)
$('#mapsUrl').addEventListener('change', e => fillFromMaps(e.target.value, form.store_lat, form.store_lng));
form.product.addEventListener('change', () => { autofillFromProduct(); renderQuickHistory(); });
form.unit.addEventListener('change', renderQuickHistory);
form.store_name.addEventListener('change', () => {
  if (!form.store_lat.value) { const loc = storeLocation(form.store_name.value.trim()); if (loc) { form.store_lat.value = loc.lat; form.store_lng.value = loc.lng; } }
  fillStoreAddress(form.store_name.value, { store_address_city_town: form.store_address_city_town, store_address_shipping: form.store_address_shipping, store_address_receipt: form.store_address_receipt });
});
// Store addresses: copied from the latest record of the same store when blank (1.3)
function fillStoreAddress(store, inputs) {
  store = (store || '').trim().toLowerCase(); if (!store) return;
  const r = [...records].sort((a,b) => (a.date+a.updated_at).localeCompare(b.date+b.updated_at)).reverse().find(x => x.store_name.toLowerCase() === store);
  if (r) Object.entries(inputs).forEach(([f, el]) => { if (!el.value && r[f]) el.value = r[f]; });
}
// parseMapsUrl(): reads latitude and longitude from a Google Maps link (or "lat, lng")
// !3d..!4d.. is the place itself, so it wins over @lat,lng (the map's centre)
function parseMapsUrl(u) {
  u = String(u || '').trim(); if (!u) return null;
  try { u = decodeURIComponent(u); } catch {}
  const pats = [/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/, /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/,
    /[?&](?:q|query|ll|center|destination|sll)=(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/, /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/];
  for (const re of pats) { const m = u.match(re); if (m) { const la = +m[1], ln = +m[2]; if (Math.abs(la) <= 90 && Math.abs(ln) <= 180) return { lat: +la.toFixed(6), lng: +ln.toFixed(6) }; } }
  return null;
}
function fillFromMaps(u, latEl, lngEl) {
  if (!u.trim()) return;
  const g = parseMapsUrl(u);
  if (g) { latEl.value = g.lat; lngEl.value = g.lng; toast(`Location set: ${g.lat}, ${g.lng}`); }
  else if (/goo\.gl|maps\.app/.test(u)) toast('Short links hide the location. Open the link, then copy the full address from the browser bar.', 5000);
  else toast('No latitude/longitude found in that link');
}
function latestRecordFor(name) { name = (name || '').trim().toLowerCase(); return [...records].sort((a,b) => (a.date+a.updated_at).localeCompare(b.date+b.updated_at)).reverse().find(x => x.product.toLowerCase() === name); }
function autofillFromProduct() {
  if (form.id.value) return; const r = latestRecordFor(form.product.value); if (!r) return;
  ['brand','category','tags','unit','barcode_value','quantity','currency'].forEach(f => { if (!form[f].value && r[f]) form[f].value = r[f]; });
  if (!editingPhotos.product_photo && r.product_photo) setPhoto('product_photo', r.product_photo, r.product_photo_name);
  if (!editingPhotos.barcode_photo && r.barcode_photo) setPhoto('barcode_photo', r.barcode_photo, r.barcode_photo_name);
  updateCPU();
}
// setPhoto(): shows a photo and keeps its file name (3.20). name undefined = keep the old name
function setPhoto(field, dataUrl, name) {
  editingPhotos[field] = dataUrl || '';
  if (name !== undefined) setPhotoName(field, name);
  else if (!dataUrl && !editingNames[field]) setPhotoName(field, '');
  const img = field === 'product_photo' ? $('#imgProduct') : $('#imgBarcode');
  if (dataUrl) img.src = dataUrl; else img.removeAttribute('src');
  updateToggles();
}
function setPhotoName(field, name) {
  editingNames[field] = name || ''; if (form[field + '_name']) form[field + '_name'].value = name || '';
  const el = field === 'product_photo' ? $('#nameProduct') : $('#nameBarcode'); if (el) el.textContent = name ? '📄 ' + name : '';
}
function resetForm(keep) {
  form.reset(); delete form.sale_price.dataset.auto; form.id.value = ''; form.receipt_id.value = ''; setPhoto('product_photo', '', ''); setPhoto('barcode_photo', '', ''); $('#mapsUrl').value = '';
  fillCurrencySelect(form.currency, keep?.currency);
  if (keep) Object.entries(keep).forEach(([k,v]) => { if (k in editingPhotos) setPhoto(k, v, keep[k + '_name'] ?? ''); else if (form[k] && k !== 'currency') form[k].value = v ?? ''; });
  form.date.value = form.date.value || todayISO();
  form.user_email.value = form.user_email.value || settings.email || '';
  form.user_id.value = settings.userId || '';
  $('#formTitle').textContent = 'Add product price';
  $('#btnDelete').hidden = true; $('#btnSave').textContent = '💾 Save';
  updateCPU(); renderQuickHistory();
}
function editRecord(id) {
  const r = records.find(x => x.id === id); if (!r) return;
  form.reset(); delete form.sale_price.dataset.auto; $('#mapsUrl').value = ''; fillCurrencySelect(form.currency, curOf(r));
  FIELDS.forEach(f => { if (form[f] && f !== 'currency') form[f].value = r[f]; });
  setPhoto('product_photo', r.product_photo, r.product_photo_name); setPhoto('barcode_photo', r.barcode_photo, r.barcode_photo_name);
  $('#formTitle').textContent = 'Edit record'; $('#btnSave').textContent = '💾 Save changes';
  $('#btnDelete').hidden = false;
  show('add'); updateCPU(); renderQuickHistory();
}
// duplicateRecord(): a copy of a record for another purchase date at the same store (3.17)
function duplicateRecord(src) {
  const keep = {}; FIELDS.forEach(f => { if (!['id','receipt_id','created_at','updated_at','cost_per_unit','time'].includes(f)) keep[f] = src[f]; });
  keep.date = todayISO(); resetForm(keep); show('add');
  $('#formTitle').textContent = 'Duplicate: new purchase of ' + (src.product || 'this product');
  toast('Copied. Change the date, price or anything else, then Save.', 3500);
}
form.onsubmit = async e => {
  e.preventDefault();
  const o = formRecord(); const existing = records.find(r => r.id === o.id);
  if (!o.user_id && o.user_email) o.user_id = await computeUserId(o.user_email);
  const rec = normalise({ ...(existing || {}), ...o, id: o.id || uuid(), created_at: existing?.created_at, updated_at: nowISO() });
  await takeDailySnapshot();
  if (existing) records[records.indexOf(existing)] = rec; else records.push(rec);
  await saveData();
  const al = alertsFor(rec).map(a => a.text).join(' · ');
  toast((existing ? 'Record updated' : 'Price saved') + (al ? ' — ' + al : ''), al ? 5000 : 2600);
  if (existing) editRecord(rec.id);
  else resetForm(storeKeep(rec));
};
// The fields a "New entry" keeps: same shop trip (store, addresses, location, date, time, currency)
function storeKeep(r) { const k = {}; ['store_name','store_address_city_town','store_address_shipping','store_address_receipt','store_lat','store_lng','date','time','currency'].forEach(f => k[f] = r[f]); return k; }
// ---- Combined New / Clear / Duplicate button (3.18) ----
function ncdMenu(open) {
  const m = $('#ncdMenu'), b = $('#btnNCD'); open = open ?? m.hidden; m.hidden = !open; b.setAttribute('aria-expanded', String(open));
  if (open) $('#btnNew').focus();
}
$('#btnNCD').onclick = e => { e.stopPropagation(); ncdMenu(); };
document.addEventListener('click', e => { if (!e.target.closest('.menuwrap')) ncdMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#ncdMenu').hidden) { ncdMenu(false); $('#btnNCD').focus(); } });
$('#btnNew').onclick = () => { ncdMenu(false); resetForm(storeKeep(formRecord())); };
$('#btnClear').onclick = () => { ncdMenu(false); resetForm(); };
$('#btnDup').onclick = () => { ncdMenu(false); const r = formRecord(); if (!r.product) return toast('Fill in or open a record first, then duplicate it'); duplicateRecord({ ...r, ...Object.fromEntries(Object.entries(editingNames).map(([k, v]) => [k + '_name', v])) }); };
$('#btnDelete').onclick = async () => {
  if (!confirm('Delete this record?')) return;
  checkpoint('delete record'); await takeDailySnapshot();
  records = records.filter(r => r.id !== form.id.value); await saveData(); resetForm();
  toast('Record deleted', 7000, { label:'Undo', fn: undo });
};
$$('[data-clear]').forEach(b => b.onclick = () => setPhoto(b.dataset.clear, '', ''));

// Photos are shrunk to max 800px JPEG so the CSV file stays a manageable size
function shrinkImage(file, max = 800) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width*s); c.height = Math.round(img.height*s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.72)); };
    img.onerror = rej; img.src = url;
  });
}
$('#fileProduct').onchange = async e => { const f = e.target.files[0]; if (f) setPhoto('product_photo', await shrinkImage(f), photoName(f, 'product_photo')); e.target.value = ''; };
// Barcode from a photo (fallback for 3.9)
$('#fileBarcode').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  setPhoto('barcode_photo', await shrinkImage(f, 1000), photoName(f, 'barcode_photo'));
  if ('BarcodeDetector' in window) {
    try { const codes = await new BarcodeDetector().detect(await createImageBitmap(f));
      if (codes.length) gotBarcode(codes[0].rawValue); else toast('No barcode found in photo — type the number instead');
    } catch { toast('Barcode reading failed — type the number instead'); }
  } else toast('This browser cannot read barcodes; photo kept — type the number');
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
  if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) { toast('Live scanning is not supported here — take a photo instead'); return $('#fileBarcode').click(); }
  try {
    scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    const v = $('#scanVideo'); v.srcObject = scanStream; await v.play(); $('#scanDialog').showModal();
    const det = new BarcodeDetector();
    scanTimer = setInterval(async () => {
      if (v.readyState < 2) return;
      try { const codes = await det.detect(v); if (!codes.length) return;
        const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0);
        setPhoto('barcode_photo', c.toDataURL('image/jpeg', 0.7), photoName(null, 'barcode_photo')); stopScan(); gotBarcode(codes[0].rawValue);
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
  if (!input.value.trim()) { input.value = n.name; toast(`Location added — nearest known store: ${n.name} (${Math.round(n.d)} m)`); }
  else if (input.value.trim() !== n.name) toast(`Nearest known store: ${n.name} (${Math.round(n.d)} m)`, 7000, { label:'Use it', fn: () => { input.value = n.name; input.dispatchEvent(new Event('input')); } });
  else toast('Location added');
}
$('#btnGeo').onclick = () => geotag((la, ln) => { form.store_lat.value = la.toFixed(6); form.store_lng.value = ln.toFixed(6); suggestStore(la, ln, form.store_name); });

// ============================================================================
// Price alerts (2.6) and shrinkflation (2.7)
// ============================================================================
function alertsFor(r) {
  const out = [], s = stdCost(r); if (s == null || !r.date) return out;
  const k = productKey(r), t = Date.parse(r.date), pct = alertPct();
  const target = num(meta.targets[k]);
  const prev = records.filter(x => x.id !== r.id && productKey(x) === k && x.date && Date.parse(x.date) <= t && Date.parse(x.date) > t - 90*864e5).map(stdCost).filter(v => v != null);
  const avg = prev.length ? prev.reduce((a,b) => a+b, 0) / prev.length : null;
  if (target != null && s <= target) out.push({ cls:'good', text:`At or below target (${fmtUnit(target)})` });
  else if (avg != null && s <= avg * (1 - pct)) out.push({ cls:'good', text:`Good price: ${pctText(s, avg)} vs 90-day average` });
  if (avg != null && s >= avg * (1 + pct)) out.push({ cls:'bad', text:`Price rise: ${pctText(s, avg)} vs 90-day average` });
  const sh = shrinkFor(r); if (sh) out.push({ cls:'', text:`Pack size reduced: ${sh.oldQty} → ${sh.newQty} ${r.unit} (real cost ${pctText(sh.newStd, sh.oldStd)})` });
  return out;
}
// Same product identity (barcode, else name + brand) with a smaller pack than its previous record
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
  const cur = stdCost(formRecord()); const best = Math.min(...list.map(stdCost).filter(v => v != null));
  box.hidden = false;
  box.innerHTML = `<h2>Past prices: ${esc(form.product.value)}</h2>` +
    (cur != null && isFinite(best) ? `<p class="${cur > best ? 'up' : 'down'}">This entry ${fmtUnit(cur)} vs best seen ${fmtUnit(best)} per ${esc(unitInfo(form.unit.value).per)} (${pctText(cur, best)})</p>` : '') +
    `<div class="tablewrap"><table><tr><th>Date</th><th>Store</th><th class="num">Price</th><th class="num">Size</th><th class="num">Std cost</th></tr>` +
    list.map(r => `<tr><td>${esc(r.date)}</td><td>${esc(r.store_name)}</td><td class="num">${money(effectivePrice(r), curOf(r))}${r.sale_price ? ' <span class="pill">sale</span>' : ''}</td><td class="num">${esc(r.quantity)} ${esc(r.unit)}</td><td class="num">${fmtUnit(stdCost(r))}</td></tr>`).join('') + '</table></div>';
}
function pctText(a, b) { if (a == null || b == null || !b) return '—'; const d = (a - b) / b * 100; return (d > 0 ? '+' : '') + d.toFixed(1) + '%'; }
function pctCell(a, b) { if (a == null || b == null || !b) return '<td class="num flat">—</td>'; const d = (a-b)/b*100; return `<td class="num ${d > 0.05 ? 'up' : d < -0.05 ? 'down' : 'flat'}">${pctText(a,b)}</td>`; }

// ============================================================================
// Receipt screen (brief 3.10)
// ============================================================================
let receiptPhoto = '';
const RC_COLS = [['product','Product','text'],['category','Category','text'],['price','Price','number'],['sale_price','Sale','number'],['quantity','Size','number'],['unit','Unit','text'],['qty_bought','Packs','number']];
function rcAddRow(v = {}) {
  const tr = document.createElement('tr');
  tr.innerHTML = RC_COLS.map(([f, l, t]) => `<td><input data-f="${f}" type="${t}" ${t === 'number' ? 'step="any" min="0"' : ''} aria-label="${l}" value="${esc(v[f] ?? (f === 'qty_bought' ? 1 : ''))}" ${f === 'product' ? 'list="dlProducts"' : f === 'unit' ? 'list="dlUnits"' : f === 'category' ? 'list="dlCategories"' : ''} style="min-width:${f === 'product' ? 140 : 70}px"></td>`).join('') +
    '<td><button class="btn small danger" data-rm aria-label="Remove item">✕</button></td>';
  $('#rcTable').append(tr);
}
function rcHeader() { $('#rcTable').innerHTML = '<tr>' + RC_COLS.map(c => `<th>${c[1]}</th>`).join('') + '<th></th></tr>'; }
function rcRows() { return $$('#rcTable tr').slice(1).map(tr => Object.fromEntries($$('input', tr).map(i => [i.dataset.f, i.value.trim()]))); }
function rcTotal() { $('#rcTotal').textContent = money(rcRows().reduce((s, r) => s + (effectivePrice(r) || 0) * (num(r.qty_bought) ?? 1), 0), $('#rcCurrency').value); }
$('#rcCurrency').addEventListener('change', rcTotal);
$('#rcTable').addEventListener('click', e => { if (e.target.closest('[data-rm]')) { e.target.closest('tr').remove(); rcTotal(); } });
$('#rcTable').addEventListener('input', rcTotal);
// Fill size/unit/category from the product's latest record
$('#rcTable').addEventListener('change', e => {
  if (e.target.dataset.f !== 'product') return; const tr = e.target.closest('tr'), r = latestRecordFor(e.target.value); if (!r) return;
  ['category','quantity','unit'].forEach(f => { const i = $(`[data-f="${f}"]`, tr); if (!i.value && r[f]) i.value = r[f]; });
});
let receiptPhotoName = '';
function setReceiptPhoto(dataUrl, name) {
  receiptPhoto = dataUrl || ''; receiptPhotoName = name || '';
  if (receiptPhoto) $('#imgReceipt').src = receiptPhoto; else $('#imgReceipt').removeAttribute('src');
  $('#nameReceipt').textContent = receiptPhotoName ? '📄 ' + receiptPhotoName : ''; updateToggles();
}
function rcReset() { rcHeader(); for (let i = 0; i < 3; i++) rcAddRow(); $('#rcDate').value = todayISO(); $('#rcTime').value = ''; fillCurrencySelect($('#rcCurrency'), defaultCur()); setReceiptPhoto('', ''); rcTotal(); }
$('#rcAddRow').onclick = () => rcAddRow();
$('#rcClear').onclick = () => { if (confirm('Clear this receipt?')) { rcReset(); ['#rcStore','#rcLat','#rcLng','#rcTown','#rcShip','#rcAddr','#rcMapsUrl'].forEach(s => $(s).value = ''); } };
$('#fileReceipt').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; setReceiptPhoto(await shrinkImage(f, 1200), photoName(f, 'receipt_photo')); };
$('#rcMapsUrl').addEventListener('change', e => fillFromMaps(e.target.value, $('#rcLat'), $('#rcLng')));
$('#rcGeo').onclick = () => geotag((la, ln) => { $('#rcLat').value = la.toFixed(6); $('#rcLng').value = ln.toFixed(6); suggestStore(la, ln, $('#rcStore')); });
$('#rcStore').addEventListener('change', () => { if (!$('#rcLat').value) { const l = storeLocation($('#rcStore').value.trim()); if (l) { $('#rcLat').value = l.lat; $('#rcLng').value = l.lng; } }
  fillStoreAddress($('#rcStore').value, { store_address_city_town: $('#rcTown'), store_address_shipping: $('#rcShip'), store_address_receipt: $('#rcAddr') }); });
$('#rcSave').onclick = async () => {
  const store = $('#rcStore').value.trim(), date = $('#rcDate').value;
  const rows = rcRows().filter(r => r.product);
  if (!store || !date) return toast('Store and date are needed');
  if (!rows.length) return toast('Add at least one item');
  const bad = rows.find(r => num(r.price) == null || !num(r.quantity) || !r.unit);
  if (bad) return toast(`"${bad.product}" needs a price, size and unit`);
  const id = uuid(), cur = $('#rcCurrency').value || defaultCur();
  await takeDailySnapshot();
  const now = nowISO();
  const newRecs = rows.map(r => { const last = latestRecordFor(r.product) || {};
    return normalise({ ...r, brand: last.brand, barcode_value: last.barcode_value, tags: last.tags, category: r.category || last.category,
      store_name: store, date, time: $('#rcTime').value, currency: cur, store_lat: $('#rcLat').value, store_lng: $('#rcLng').value, receipt_id: id,
      store_address_city_town: $('#rcTown').value.trim(), store_address_shipping: $('#rcShip').value.trim(), store_address_receipt: $('#rcAddr').value.trim(),
      user_email: settings.email || '', user_id: settings.userId || '', created_at: now, updated_at: now }); });
  records.push(...newRecs);
  meta.receipts[id] = { id, store, date, time: $('#rcTime').value, currency: cur, photo: receiptPhoto, photo_name: receiptPhotoName, items: newRecs.length,
    total: +newRecs.reduce((s, r) => s + effectivePrice(r) * (num(r.qty_bought) ?? 1), 0).toFixed(2), created_at: now };
  await saveData();
  const alerts = newRecs.flatMap(r => alertsFor(r).map(a => r.product + ': ' + a.text));
  toast(`Receipt saved: ${newRecs.length} items` + (alerts.length ? ' — ' + alerts.slice(0, 2).join(' · ') : ''), alerts.length ? 6000 : 2600);
  rcReset();
};
function renderReceiptPast() {
  const list = Object.values(meta.receipts).sort((a,b) => (b.date + b.created_at).localeCompare(a.date + a.created_at));
  $('#rcPast').innerHTML = list.length ? '<tr><th></th><th>Date</th><th>Store</th><th class="num">Items</th><th class="num">Total</th><th></th></tr>' +
    list.map(r => `<tr><td>${r.photo ? `<a href="${r.photo}" target="_blank" rel="noopener"><img src="${r.photo}" alt="Receipt" style="width:40px;height:40px;object-fit:cover;border-radius:5px"></a>` : ''}</td>
      <td>${esc(r.date)}</td><td>${esc(r.store)}</td><td class="num">${records.filter(x => x.receipt_id === r.id).length}</td><td class="num">${money(r.total, r.currency)}</td>
      <td><button class="btn small" data-rcview="${esc(r.id)}">Show items</button></td></tr>`).join('') : '<tr><td class="muted">No receipts yet.</td></tr>';
}
$('#rcPast').onclick = e => { const b = e.target.closest('[data-rcview]'); if (!b) return; show('records'); $('#recSearch').value = 'receipt:' + b.dataset.rcview; renderRecords(); };

// ============================================================================
// Records list (brief 1.4)
// ============================================================================
function isIncomplete(r) { return FILLABLE.some(f => !r[f]); }
function renderRecords() {
  const raw = $('#recSearch').value.trim().toLowerCase(), mode = $('#recFilter').value;
  const rcId = raw.startsWith('receipt:') ? raw.slice(8) : null, q = rcId ? '' : raw;
  const list = view().filter(r => (mode !== 'incomplete' || isIncomplete(r)) && (!rcId || r.receipt_id === rcId) &&
    (!q || [r.product, r.brand, r.store_name, r.barcode_value, r.notes, r.tags, r.category, r.store_address_city_town, r.store_address_receipt].some(v => (v||'').toLowerCase().includes(q))))
    .map(r => ({ r, al: alertsFor(r) })).filter(x => mode !== 'alerts' || x.al.length)
    .sort((a,b) => b.r.date.localeCompare(a.r.date) || b.r.updated_at.localeCompare(a.r.updated_at));
  $('#recCount').textContent = `${list.length} of ${records.length} records` + (list.length > 500 ? ' (first 500 shown)' : '');
  $('#recTable').innerHTML = '<tr><th></th><th>Date</th><th>Product</th><th>Store</th><th class="num">Price</th><th class="num">Size</th><th class="num">Std cost</th><th></th></tr>' +
    list.slice(0, 500).map(({ r, al }) => `<tr>
      <td>${r.product_photo ? `<img src="${r.product_photo}" alt="" style="width:36px;height:36px;object-fit:cover;border-radius:5px">` : ''}</td>
      <td>${esc(r.date)}${r.receipt_id ? ' <span title="From a receipt">🧾</span>' : ''}</td>
      <td>${esc(r.product)}<div class="muted">${esc([r.brand, r.category, r.tags].filter(Boolean).join(' · '))}</div>
        ${isIncomplete(r) ? `<span class="pill" title="Missing: ${FILLABLE.filter(f => !r[f]).join(', ')}">fill in</span>` : ''} ${badges(al)}</td>
      <td>${esc(r.store_name)}</td>
      <td class="num">${money(num(r.price), curOf(r))}${r.sale_price ? `<div class="down">${money(num(r.sale_price), curOf(r))} ${isBundle(r) ? 'bundle' : 'sale'}</div>` : ''}${isBundle(r) ? `<div class="muted">${esc(r.bundle_qty)} for ${money(num(r.bundle_price), curOf(r))}</div>` : ''}${r.qty_bought ? `<div class="muted">× ${esc(r.qty_bought)}</div>` : ''}</td>
      <td class="num">${esc(r.quantity)} ${esc(r.unit)}</td>
      <td class="num">${fmtUnit(stdCost(r))}<div class="muted">per ${esc(unitInfo(r.unit).per)}</div></td>
      <td><button class="btn small" data-edit="${r.id}">Edit</button> <button class="btn small" data-dup="${r.id}" title="Duplicate this record for another purchase date at the same store">⧉ Duplicate</button></td></tr>`).join('');
}
$('#recSearch').oninput = renderRecords; $('#recFilter').onchange = renderRecords;
$('#recTable').onclick = e => {
  const b = e.target.closest('[data-edit]'); if (b) return editRecord(b.dataset.edit);
  const d = e.target.closest('[data-dup]'); if (d) { const r = records.find(x => x.id === d.dataset.dup); if (r) duplicateRecord(r); }
};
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
function refreshPickers() {
  // Filter bar
  const cats = uniq(records.map(r => r.category)); fillSelect($('#gCategory'), [...cats.map(c => [c,c]), ...(records.some(r => !r.category) ? [['(none)','(no category)']] : [])], true, 'All');
  const users = new Map(); records.forEach(r => { const k = userKey(r); if (k && !users.has(k)) users.set(k, r.user_email || k.slice(0, 8)); });
  fillSelect($('#gUser'), [...users].map(([k,l]) => [k,l]), true, 'All');
  fillSelect($('#gCurrency'), uniq(records.map(curOf)).map(c => [c,c]), true, 'All');
  $('#gUser').parentElement.hidden = users.size < 2; $('#gCurrency').parentElement.hidden = uniq(records.map(curOf)).length < 2;
  // Product pickers
  const keys = productKeys().map(k => [k, productLabel(k)]);
  ['#hProduct','#cProduct','#bulkProduct','#bProduct'].forEach(s => fillSelect($(s), keys));
  const dl = (id, vals) => $(id).innerHTML = uniq(vals).map(v => `<option value="${esc(v)}">`).join('');
  dl('#dlProducts', records.map(r => r.product)); dl('#dlBrands', records.map(r => r.brand));
  dl('#dlStores', storeNames()); dl('#dlUnits', ['sheets','rolls','g','kg','oz','lb','ml','L','fl oz','each','pack', ...records.map(r => r.unit)]);
  dl('#dlCategories', [...DEFAULT_CATEGORIES, ...meta.categories, ...records.map(r => r.category)]);
  dl('#dlTowns', records.map(r => r.store_address_city_town));
  if (!form.id.value && $('#ncdMenu')) { const v = form.currency.value; fillCurrencySelect(form.currency, v); }
}

// ============================================================================
// Charts — dependency-free SVG line and stacked-bar charts
// ============================================================================
const PALETTE = ['#1f6feb','#d1495b','#2a9d8f','#e9a23b','#7b5ea7','#3d405b','#43aa8b','#f3722c','#577590','#b5179e'];
const SALE_COLOR = '#16a34a', BUNDLE_COLOR = '#c2410c';   // 3.24: discounted points in their own colours
const SVG_TXT = 'font-size="11" fill="currentColor" opacity=".75"';
function lineChart(el, legendEl, series, yLabel) {
  const pts = series.flatMap(s => s.points);
  if (!pts.length) { el.innerHTML = '<p class="muted">No data for this selection yet.</p>'; legendEl.innerHTML = ''; lineChart.extraLegend = null; return; }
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
    if (p.length > 1) g += `<polyline fill="none" stroke="${c}" stroke-width="2.2" ${s.dash ? 'stroke-dasharray="6 5"' : ''} points="${p.map(q => sx(q.t)+','+sy(q.y)).join(' ')}"/>`;
    if (!s.noDots) g += p.map(q => `<circle cx="${sx(q.t)}" cy="${sy(q.y)}" r="${q.color ? 5 : 4}" fill="${q.color || c}"${q.kind ? ` data-kind="${q.kind}"` : ''}><title>${esc(s.name)}\n${new Date(q.t).toISOString().slice(0,10)}: ${fmtUnit(q.y)}${q.note ? '\n' + esc(q.note) : ''}</title></circle>`).join('');
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(yLabel)} chart">${g}</svg>`;
  legendEl.innerHTML = series.map((s, i) => `<span><i style="background:${s.color || PALETTE[i % PALETTE.length]}"></i>${esc(s.name)}${s.points.length ? ` (${s.points.length})` : ''}</span>`).join('') +
    (lineChart.extraLegend || []).map(([c, n]) => `<span><i style="background:${c}"></i>${esc(n)}</span>`).join('');
  lineChart.extraLegend = null;
}
function barChart(el, legendEl, labels, stacks, yLabel) { // stacks: [{name, values[]}]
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
const tOf = r => Date.parse(r.date + 'T00:00:00Z');
function selectRecords(key, { store, from, to, lastN }) {
  let list = view().filter(r => productKey(r) === key && r.date && (!store || r.store_name === store) && (!from || r.date >= from) && (!to || r.date <= to))
    .sort((a,b) => a.date.localeCompare(b.date));
  if (lastN > 0) list = list.slice(-lastN);
  return list;
}
function fmtMeasure(v, m, cur) { return v == null ? '—' : isMoneyMeasure(m) ? money(v, cur) : fmtUnit(v); }

// ============================================================================
// Price history (2.1, 2.2, 2.4) + target (2.6) + sale tracking (2.10)
// ============================================================================
function renderHistory() {
  const key = $('#hProduct').value;
  const stores = uniq(view().filter(r => productKey(r) === key).map(r => r.store_name));
  fillSelect($('#hStore'), stores.map(s => [s, s]), true, 'All stores');
  const m = $('#hMeasure').value, mName = $('#hMeasure').selectedOptions[0].text;
  const opt = { store: $('#hStore').value, from: $('#hFrom').value, to: $('#hTo').value, lastN: +$('#hLastN').value || 0 };
  const list = key ? selectRecords(key, opt) : [];
  const per = key ? unitInfo((list[0] || records.find(r => productKey(r) === key) || {}).unit).per : '';
  $('#hTargetLabel').textContent = `Target standard cost (per ${per || 'unit'})`; $('#hTarget').value = key && meta.targets[key] != null ? meta.targets[key] : '';
  // Each point is coloured by how it was priced: regular, sale, or bundle deal (3.24)
  const kindOf = r => isBundle(r) ? 'bundle' : num(r.sale_price) != null ? 'sale' : 'regular';
  const series = key ? [{ name: productLabel(key) + (opt.store ? ' @ ' + opt.store : ''),
    points: list.filter(r => measureOf(r, m) != null).map(r => { const k = kindOf(r);
      return { t: tOf(r), y: measureOf(r, m), kind: k, color: k === 'bundle' ? BUNDLE_COLOR : k === 'sale' ? SALE_COLOR : null,
        note: r.store_name + (k === 'bundle' ? ` (bundle ${r.bundle_qty} for ${money(num(r.bundle_price), curOf(r))})` : k === 'sale' ? ' (sale)' : '') }; }) }] : [];
  // Shelf price without the discount, dashed, so the saving shows against the price (3.23)
  const shelf = r => m === 'price' ? null : m === 'std' ? (() => { const q = num(r.quantity), u = unitInfo(r.unit); return num(r.price) != null && q ? num(r.price) / (q * u.factor) * u.scale : null; })()
    : m === 'cost_per_unit' ? (num(r.price) != null && num(r.quantity) ? num(r.price) / num(r.quantity) : null) : num(r.price);
  const disc = list.filter(r => kindOf(r) !== 'regular' && shelf(r) != null);
  if (disc.length) series.push({ name: 'Shelf price (no discount)', color: '#8a8f98', dash: true, noDots: true, points: list.filter(r => shelf(r) != null).map(r => ({ t: tOf(r), y: +shelf(r).toFixed(6) })) });
  const kinds = new Set(series[0]?.points.map(q => q.kind));
  lineChart.extraLegend = [kinds.has('sale') && [SALE_COLOR, 'Sale price'], kinds.has('bundle') && [BUNDLE_COLOR, 'Bundle deal price']].filter(Boolean);
  const tgt = num(meta.targets[key]);
  if (m === 'std' && tgt != null && series[0]?.points.length) { const ts = series[0].points.map(p => p.t); series.push({ name: 'Target', color: '#16702f', dash: true, noDots: true, points: [{ t: Math.min(...ts), y: tgt }, { t: Math.max(...ts), y: tgt }] }); }
  lineChart($('#hChart'), $('#hLegend'), series, mName);
  let prev = null;
  $('#hTable').innerHTML = '<tr><th>Date</th><th>Store</th><th class="num">Price</th><th class="num">Size</th><th class="num">' + esc(mName) + '</th><th class="num">vs previous</th><th>Alerts</th></tr>' +
    list.map(r => { const v = measureOf(r, m); const row = `<tr><td>${esc(r.date)}</td><td>${esc(r.store_name)}</td><td class="num">${money(effectivePrice(r), curOf(r))}${isBundle(r) ? ` <span class="pill" style="background:${BUNDLE_COLOR};color:#fff">bundle ${esc(r.bundle_qty)} for ${money(num(r.bundle_price), curOf(r))}</span>` : r.sale_price ? ' <span class="pill">sale</span>' : ''}</td><td class="num">${esc(r.quantity)} ${esc(r.unit)}</td><td class="num">${fmtMeasure(v, m, curOf(r))}</td>${pctCell(v, prev)}<td>${badges(alertsFor(r))}</td></tr>`; prev = v; return row; }).reverse().join('');
  renderPeriods(key, opt, m);
  renderSales(key, opt);
}
$('#hTargetSave').onclick = async () => {
  const k = $('#hProduct').value, v = num($('#hTarget').value); if (!k) return;
  if (v == null) delete meta.targets[k]; else meta.targets[k] = v;
  await saveData(); renderHistory(); toast(v == null ? 'Target removed' : 'Target saved');
};
function renderPeriods(key, opt, m) {
  const end = Date.parse((opt.to || todayISO()) + 'T00:00:00Z');
  const all = key ? view().filter(r => productKey(r) === key && (!opt.store || r.store_name === opt.store) && measureOf(r, m) != null) : [];
  const avg = (a, b) => { const v = all.filter(r => tOf(r) > a && tOf(r) <= b).map(r => measureOf(r, m)); return v.length ? { v: v.reduce((x,y) => x+y, 0) / v.length, n: v.length } : null; };
  const D = 864e5, periods = [['Day on day',1],['Week on week',7],['Month on month',30],['Year on year',365],['5 years on 5 years',1826]];
  $('#hPeriods').innerHTML = '<tr><th>Comparison</th><th class="num">Previous period</th><th class="num">Latest period</th><th class="num">Change</th></tr>' +
    periods.map(([name, d]) => { const cur = avg(end - d*D, end), prev = avg(end - 2*d*D, end - d*D);
      return `<tr><td>${name}</td><td class="num">${fmtMeasure(prev?.v, m)} <span class="muted">${prev ? '(' + prev.n + ')' : ''}</span></td><td class="num">${fmtMeasure(cur?.v, m)} <span class="muted">${cur ? '(' + cur.n + ')' : ''}</span></td>${pctCell(cur?.v, prev?.v)}</tr>`; }).join('');
}
// Sale tracking per store: % of records on sale, average and deepest discount, last sale date
function renderSales(key, opt) {
  const list = key ? selectRecords(key, { from: opt.from, to: opt.to }) : [];
  const by = {}; list.forEach(r => (by[r.store_name] ||= []).push(r));
  const rows = Object.entries(by).map(([s, rs]) => { const sales = rs.filter(r => num(r.sale_price) != null && num(r.price));
    const disc = sales.map(r => (num(r.price) - num(r.sale_price)) / num(r.price) * 100);
    return { s, n: rs.length, k: sales.length, avg: disc.length ? disc.reduce((a,b) => a+b, 0) / disc.length : null, max: disc.length ? Math.max(...disc) : null, last: sales.length ? sales[sales.length-1].date : '' }; });
  $('#hSales').innerHTML = rows.length ? '<tr><th>Store</th><th class="num">Records</th><th class="num">On sale</th><th class="num">Avg discount</th><th class="num">Deepest</th><th>Last sale</th></tr>' +
    rows.map(r => `<tr><td>${esc(r.s)}</td><td class="num">${r.n}</td><td class="num">${(r.k / r.n * 100).toFixed(0)}% (${r.k})</td><td class="num">${r.avg == null ? '—' : r.avg.toFixed(1) + '%'}</td><td class="num">${r.max == null ? '—' : r.max.toFixed(1) + '%'}</td><td>${esc(r.last) || '—'}</td></tr>`).join('')
    : '<tr><td class="muted">No data.</td></tr>';
}
['#hProduct','#hStore','#hMeasure','#hFrom','#hTo','#hLastN'].forEach(s => $(s).addEventListener('input', renderHistory));

// ============================================================================
// Compare stores (2.3)
// ============================================================================
let excludedStores = new Set();
function renderCompare() {
  const key = $('#cProduct').value, m = $('#cMeasure').value, mName = $('#cMeasure').selectedOptions[0].text;
  const opt = { from: $('#cFrom').value, to: $('#cTo').value }, lastN = +$('#cLastN').value || 0;
  const stores = key ? uniq(view().filter(r => productKey(r) === key).map(r => r.store_name)) : [];
  $('#cStores').innerHTML = stores.map(s => `<button class="btn small ${excludedStores.has(s) ? '' : 'primary'}" aria-pressed="${!excludedStores.has(s)}" data-store="${esc(s)}">${esc(s)}</button>`).join('') || '<span class="muted">No stores yet</span>';
  const series = stores.filter(s => !excludedStores.has(s)).map(s => {
    const list = selectRecords(key, { ...opt, store: s, lastN }).filter(r => measureOf(r, m) != null);
    return { name: s, list, points: list.map(r => ({ t: tOf(r), y: measureOf(r, m), note: r.sale_price ? 'sale' : '' })) };
  });
  lineChart($('#cChart'), $('#cLegend'), series, mName);
  const rows = series.filter(s => s.list.length).map(s => { const v = s.list.map(r => measureOf(r, m)); const last = s.list[s.list.length - 1];
    return { name: s.name, latest: measureOf(last, m), date: last.date, avg: v.reduce((a,b) => a+b, 0) / v.length, min: Math.min(...v), max: Math.max(...v), n: v.length }; })
    .sort((a,b) => a.latest - b.latest);
  const cheapest = rows[0]?.latest;
  $('#cTable').innerHTML = '<tr><th>Store</th><th class="num">Latest</th><th>Date</th><th class="num">vs cheapest</th><th class="num">Average</th><th class="num">Low</th><th class="num">High</th><th class="num">Points</th></tr>' +
    rows.map(r => `<tr><td>${esc(r.name)}</td><td class="num">${fmtMeasure(r.latest, m)}</td><td>${esc(r.date)}</td>${pctCell(r.latest, cheapest)}<td class="num">${fmtMeasure(r.avg, m)}</td><td class="num">${fmtMeasure(r.min, m)}</td><td class="num">${fmtMeasure(r.max, m)}</td><td class="num">${r.n}</td></tr>`).join('');
}
$('#cStores').onclick = e => { const b = e.target.closest('[data-store]'); if (!b) return; const s = b.dataset.store; excludedStores.has(s) ? excludedStores.delete(s) : excludedStores.add(s); renderCompare(); };
['#cProduct','#cMeasure','#cFrom','#cTo','#cLastN'].forEach(s => $(s).addEventListener('input', () => { if (s === '#cProduct') excludedStores.clear(); renderCompare(); }));

// ============================================================================
// Shopping list (2.5)
// ============================================================================
// Latest record per store for a product key
function latestByStore(key) { const by = {}; view().filter(r => productKey(r) === key && stdCost(r) != null).forEach(r => { const p = by[r.store_name]; if (!p || (r.date + r.updated_at) > (p.date + p.updated_at)) by[r.store_name] = r; }); return by; }
function keyForName(name) { const r = latestRecordFor(name); return r ? productKey(r) : null; }
$('#lAdd').onclick = async () => {
  const name = $('#lProduct').value.trim(), qty = num($('#lQty').value) || 1; if (!name) return toast('Type a product');
  meta.list.push({ id: uuid(), name, key: keyForName(name), qty, done: false });
  $('#lProduct').value = ''; $('#lQty').value = 1; await saveData(); renderList();
};
function renderList() {
  const items = meta.list.map(it => { const key = it.key || keyForName(it.name); const by = key ? latestByStore(key) : {};
    const stores = Object.values(by).sort((a,b) => stdCost(a) - stdCost(b)); const last = stores.slice().sort((a,b) => (b.date + b.updated_at).localeCompare(a.date + a.updated_at))[0];
    return { ...it, key, by, best: stores[0], last }; });
  $('#lTable').innerHTML = items.length ? '<tr><th>✓</th><th>Item</th><th class="num">Packs</th><th>Cheapest store</th><th class="num">Std cost</th><th class="num">Pack price</th><th>Last paid</th><th></th></tr>' +
    items.map(i => `<tr class="${i.done ? 'done' : ''}"><td><input type="checkbox" data-done="${i.id}" ${i.done ? 'checked' : ''} aria-label="Got ${esc(i.name)}"></td>
      <td>${esc(i.name)}${i.key ? `<div class="muted">${esc(productLabel(i.key))}</div>` : '<div class="muted">no price yet</div>'}</td>
      <td class="num">${esc(i.qty)}</td>
      <td>${i.best ? esc(i.best.store_name) + `<div class="muted">${esc(i.best.date)}</div>` : '—'}</td>
      <td class="num">${i.best ? fmtUnit(stdCost(i.best)) : '—'}</td>
      <td class="num">${i.best ? money(effectivePrice(i.best), curOf(i.best)) : '—'}</td>
      <td>${i.last ? money(effectivePrice(i.last), curOf(i.last)) + `<div class="muted">${esc(i.last.date)} · ${esc(i.last.store_name)}</div>` : '—'}</td>
      <td><button class="btn small danger" data-lrm="${i.id}" aria-label="Remove ${esc(i.name)}">✕</button></td></tr>`).join('')
    : '<tr><td class="muted">The list is empty.</td></tr>';
  // Store totals and split-basket total (unticked items only)
  const open = items.filter(i => !i.done), stores = uniq(open.flatMap(i => Object.keys(i.by)));
  const rows = stores.map(s => { const have = open.filter(i => i.by[s]); return { s, n: have.length, total: have.reduce((t, i) => t + effectivePrice(i.by[s]) * i.qty, 0) }; })
    .sort((a,b) => b.n - a.n || a.total - b.total);
  const split = open.filter(i => i.best).reduce((t, i) => t + effectivePrice(i.best) * i.qty, 0), priced = open.filter(i => i.best).length;
  $('#lStores').innerHTML = open.length ? '<tr><th>Store</th><th class="num">Items priced</th><th class="num">Total</th></tr>' +
    rows.map(r => `<tr><td>${esc(r.s)}</td><td class="num">${r.n} of ${open.length}</td><td class="num">${money(r.total)}</td></tr>`).join('') +
    `<tr><td><b>Split basket</b> <span class="muted">(each item at its cheapest store)</span></td><td class="num">${priced} of ${open.length}</td><td class="num"><b>${money(split)}</b></td></tr>`
    : '<tr><td class="muted">Nothing left to buy.</td></tr>';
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
  const d = new Date(date + 'T00:00:00Z'), day = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - day); return d.toISOString().slice(0,10); // week starts Monday
}
function renderSpending() {
  const from = $('#sFrom').value, to = $('#sTo').value, g = $('#sGroup').value, split = $('#sSplit').value;
  const list = view().filter(r => num(r.qty_bought) > 0 && effectivePrice(r) != null && r.date && (!from || r.date >= from) && (!to || r.date <= to));
  const curs = uniq(list.map(curOf));
  $('#sNote').textContent = curs.length > 1 ? `Mixed currencies (${curs.join(', ')}): pick one in the Currency filter for correct totals.` : `${list.length} purchases counted.`;
  const periods = uniq(list.map(r => periodOf(r.date, g))), keys = uniq(list.map(r => r[split] || '(none)'));
  const val = {}; list.forEach(r => { const p = periodOf(r.date, g), k = r[split] || '(none)'; val[p + '|' + k] = (val[p + '|' + k] || 0) + effectivePrice(r) * num(r.qty_bought); });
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
  const first = items.map(i => i.rs.map(r => r.date.slice(0,7)).sort()[0]).sort().pop(); // month when every item has a price
  const months = []; for (let d = new Date(first + '-01T00:00:00Z'), end = todayISO().slice(0,7); d.toISOString().slice(0,7) <= end; d.setUTCMonth(d.getUTCMonth() + 1)) months.push(d.toISOString().slice(0,7));
  // Start each item from its average in the latest month before the first shown month (if any)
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
// Stores with map (3.11)
// ============================================================================
function storeNames() { return uniq([...records.map(r => r.store_name), ...Object.keys(meta.stores)]); }
function storeLocation(name) {
  const m = meta.stores[name]; if (m && m.lat !== '' && m.lat != null && m.lng !== '' && m.lng != null) return { lat: m.lat, lng: m.lng };
  const r = [...records].sort((a,b) => (b.date + b.updated_at).localeCompare(a.date + a.updated_at)).find(x => x.store_name === name && x.store_lat !== '' && x.store_lng !== '');
  return r ? { lat: r.store_lat, lng: r.store_lng } : null;
}
function renderStores() {
  const names = storeNames();
  $('#stTable').innerHTML = names.length ? '<tr><th>Store</th><th>Address</th><th>Latitude</th><th>Longitude</th><th class="num">Records</th><th>Last visit</th><th></th></tr>' +
    names.map(n => { const loc = storeLocation(n) || {}, rs = records.filter(r => r.store_name === n), m = meta.stores[n] || {};
      return `<tr data-st="${esc(n)}"><td>${esc(n)}</td><td><input data-sf="address" aria-label="Address of ${esc(n)}" value="${esc(m.address || '')}" style="min-width:150px"></td>
        <td><input data-sf="lat" type="number" step="any" aria-label="Latitude" value="${esc(loc.lat ?? '')}" style="min-width:95px"></td><td><input data-sf="lng" type="number" step="any" aria-label="Longitude" value="${esc(loc.lng ?? '')}" style="min-width:95px"></td>
        <td class="num">${rs.length}</td><td>${esc(rs.map(r => r.date).sort().pop() || '')}</td>
        <td class="row" style="flex-wrap:nowrap"><button class="btn small" data-sact="save">Save</button><button class="btn small" data-sact="map">Map</button><button class="btn small" data-sact="rename">Rename</button></td></tr>`; }).join('')
    : '<tr><td class="muted">Stores appear here once you save prices.</td></tr>';
}
$('#stTable').onclick = async e => {
  const b = e.target.closest('[data-sact]'); if (!b) return; const tr = b.closest('tr'), name = tr.dataset.st;
  const get = f => $(`[data-sf="${f}"]`, tr).value.trim();
  if (b.dataset.sact === 'save') { meta.stores[name] = { ...(meta.stores[name] || {}), address: get('address'), lat: get('lat'), lng: get('lng') }; await saveData(); renderStores(); toast('Store saved'); }
  if (b.dataset.sact === 'map') showMap(name);
  if (b.dataset.sact === 'rename') {
    const nn = (prompt(`New name for "${name}"`, name) || '').trim(); if (!nn || nn === name) return;
    checkpoint('rename store');
    records.forEach(r => { if (r.store_name === name) { r.store_name = nn; r.updated_at = nowISO(); } });
    if (meta.stores[name]) { meta.stores[nn] = { ...meta.stores[name], ...(meta.stores[nn] || {}) }; delete meta.stores[name]; }
    Object.values(meta.receipts).forEach(r => { if (r.store === name) r.store = nn; });
    await saveData(); renderStores(); toast(`Renamed to ${nn}`, 7000, { label:'Undo', fn: undo });
  }
};
// OpenStreetMap embed: all known store locations fit in view, chosen store marked
function showMap(name) {
  const loc = storeLocation(name); if (!loc) return toast('This store has no location yet — use Geotag or type it in');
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
function exportZip() {
  const stamp = fileStamp();
  const manifest = { app: 'Shopping Price Tracker', file: 'shopping_price_checker.html', version: APP_VERSION, schema_version: SCHEMA_VERSION,
    exported_utc: nowISO(), records: records.length, fields: allFields(), files: ['data.csv','data.xml','meta.json'] };
  return { name: `ShoppingPriceTracker_Export_${stamp}.zip`,
    blob: makeZip([{ name:'data.csv', data: toCSV(records) }, { name:'data.xml', data: toXML(records) },
                   { name:'meta.json', data: JSON.stringify(meta) }, { name:'manifest.json', data: JSON.stringify(manifest, null, 2) }]) };
}
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }

// ============================================================================
// Data screen — file, export, import, merge (3.1–3.5), snapshots (3.13)
// ============================================================================
async function renderDataInfo() {
  $('#fileInfo').textContent = canLinkFile
    ? (fileHandle ? `Linked to "${fileHandle.name}". Every save writes this file, and it is re-loaded when the app opens. Lists, targets, stores and receipts are kept in the browser and in ZIP exports.` : 'No file linked. Data is kept in this browser. Create or open a CSV file to keep the live data in a file on this device.')
    : 'This browser cannot keep a file linked. Data is kept in this browser; use "Load CSV/XML" and "Download CSV" to work with a file.';
  ['#btnLinkNew','#btnLinkOpen','#btnUnlink'].forEach(s => $(s).hidden = !canLinkFile);
  $('#btnUnlink').disabled = !fileHandle;
  const snaps = (await idb.get('snapshots')) || [];
  $('#snapTable').innerHTML = snaps.length ? '<tr><th>Day</th><th>Taken (UTC)</th><th class="num">Records</th><th></th></tr>' +
    snaps.slice().reverse().map(s => `<tr><td>${esc(s.date)}</td><td>${esc(s.at.slice(11,19))}</td><td class="num">${s.count}</td><td><button class="btn small" data-snap="${esc(s.at)}">Restore</button></td></tr>`).join('')
    : '<tr><td class="muted">No snapshots yet.</td></tr>';
}
$('#snapTable').onclick = async e => {
  const b = e.target.closest('[data-snap]'); if (!b) return;
  const s = ((await idb.get('snapshots')) || []).find(x => x.at === b.dataset.snap); if (!s) return;
  if (!confirm(`Replace current data (${records.length} records) with the snapshot from ${s.date} (${s.count} records)?`)) return;
  checkpoint('restore snapshot'); records = parseCSV(s.csv); meta = normaliseMeta(clone(s.meta)); await saveData(); renderDataInfo();
  toast('Snapshot restored', 7000, { label:'Undo', fn: undo });
};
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
$('#fileOpenFallback').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) importData(f.name, await f.arrayBuffer()); };
$('#btnDlCsv').onclick = () => download(new Blob([toCSV(records)], { type:'text/csv' }), `ShoppingPriceTracker_${fileStamp()}.csv`);
$('#btnDlXml').onclick = () => download(new Blob([toXML(records)], { type:'text/xml' }), `ShoppingPriceTracker_${fileStamp()}.xml`);
$('#btnExport').onclick = () => { const z = exportZip(); download(z.blob, z.name); markBackup(); toast('Exported ' + z.name); };
$('#fileImport').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) importData(f.name, await f.arrayBuffer()); };
// Read a ZIP / CSV / XML into { records, meta }
async function parseImport(name, buf) {
  const n = name.toLowerCase(), dec = new TextDecoder();
  if (n.endsWith('.zip')) {
    const files = await readZip(buf), find = ext => Object.keys(files).find(k => k.toLowerCase().endsWith(ext));
    let manifest = {}; try { if (files['manifest.json']) manifest = JSON.parse(dec.decode(files['manifest.json'])); } catch {}
    if ((manifest.schema_version || 1) > SCHEMA_VERSION) toast(`This export is from a newer app (schema ${manifest.schema_version}); extra fields will be kept.`, 5000);
    const csv = find('.csv'), xml = find('.xml');
    const recs = csv ? parseCSV(dec.decode(files[csv])) : xml ? parseXML(dec.decode(files[xml])) : null;
    if (!recs) throw new Error('No data.csv or data.xml inside the ZIP');
    let m = null; try { if (files['meta.json']) m = normaliseMeta(JSON.parse(dec.decode(files['meta.json']))); } catch {}
    return { records: recs, meta: m };
  }
  const text = dec.decode(buf);
  return { records: n.endsWith('.xml') ? parseXML(text) : parseCSV(text), meta: null };
}
async function importData(name, buf) {
  try {
    const imp = await parseImport(name, buf);
    if (!records.length) { await takeDailySnapshot(); records = imp.records; if (imp.meta) meta = imp.meta; await saveData(); return toast(`Imported ${imp.records.length} records`); }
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
// Merge rules (3.5.1 / 3.5.2): same id, or same product+unit type+store+date+price, is one record;
// blanks are filled from the import; "prefer imported" makes imported values win on conflicts.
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
}
$('#importPreferNew').onchange = () => pendingImport && updateImportSummary();
async function finishImport(mode) {
  $('#importDialog').close(); const imp = pendingImport; pendingImport = null; if (!imp || mode === 'cancel') return;
  await takeDailySnapshot(); let msg;
  if (mode === 'overwrite') { if (!confirm(`Replace all ${records.length} current records with ${imp.records.length} imported records?`)) return;
    checkpoint('overwrite import'); records = imp.records; if (imp.meta) meta = imp.meta; msg = `Replaced with ${records.length} records`; }
  else { checkpoint('merge import'); const pn = $('#importPreferNew').checked, r = mergeInto(records, imp.records, pn); if (imp.meta) mergeMeta(meta, imp.meta, pn); msg = `Merged: ${r.added} added, ${r.filled} filled in, ${r.same} unchanged`; }
  if (imp.linkHandle) { fileHandle = imp.linkHandle; await idb.set('fileHandle', fileHandle); }
  await saveData(); renderDataInfo(); toast(msg, 7000, { label:'Undo', fn: undo });
}
$('#impMerge').onclick = () => finishImport('merge'); $('#impOverwrite').onclick = () => finishImport('overwrite'); $('#impCancel').onclick = e => { e.preventDefault(); finishImport('cancel'); };

// ============================================================================
// Cloud backup (3.3) and restore (3.14)
// ============================================================================
function redirectUri() { return location.origin + location.pathname; }
const info = t => $('#backupInfo').textContent = t;
function loadScript(src) { return new Promise((res, rej) => { if ([...document.scripts].some(s => s.src === src)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src)); document.head.append(s); }); }
// --- Google: Identity Services token client; drive.file scope sees files this app made ---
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
    const z = exportZip(), m = { name: z.name, mimeType: 'application/zip', ...(settings.gFolder ? { parents: [settings.gFolder] } : {}) };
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
// --- Microsoft: auth code + PKCE in a popup, then Graph ---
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
    const z = exportZip(), path = msFolder() + '/' + z.name; info('Uploading…');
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
// The popup lands back on this page with ?code=…; hand it to the opener and close
(function handleOAuthRedirect() {
  const p = new URLSearchParams(location.search);
  if (window.opener && (p.get('code') || p.get('error')) && p.get('state')) {
    window.opener.postMessage({ type:'spt-oauth', code: p.get('code'), state: p.get('state'), error: p.get('error_description') || p.get('error') }, location.origin);
    window.close();
  }
})();
// Cloud file picker → normal import flow with Overwrite / Merge
let cloudFiles = [];
function pickCloudFile(files) {
  cloudFiles = files;
  $('#cloudList').innerHTML = files.length ? files.map((f, i) => `<button class="btn" style="width:100%; justify-content:space-between; margin-bottom:6px" data-cf="${i}"><span>${esc(f.name)}</span><span class="muted">${f.size ? Math.round(f.size / 1024) + ' KB' : ''}</span></button>`).join('') : '<p class="muted">No backups found.</p>';
  $('#cloudDialog').showModal();
}
$('#cloudList').onclick = async e => {
  const b = e.target.closest('[data-cf]'); if (!b) return; const f = cloudFiles[+b.dataset.cf]; $('#cloudDialog').close();
  try { info('Downloading ' + f.name + '…'); const buf = await f.get(); info(''); importData(f.name, buf); } catch (err) { info('Restore failed: ' + err.message); }
};
$('#cloudClose').onclick = () => $('#cloudDialog').close();
// Device share sheet
$('#btnShare').onclick = async () => {
  const z = exportZip(), file = new File([z.blob], z.name, { type:'application/zip' });
  if (navigator.canShare?.({ files:[file] })) { try { await navigator.share({ files:[file], title: z.name }); markBackup(); } catch (e) { if (e.name !== 'AbortError') info(e.message); } }
  else { download(z.blob, z.name); markBackup(); info('Sharing files is not supported here; the ZIP was downloaded instead.'); }
};

// ============================================================================
// Installable / offline (3.12)
// ============================================================================
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('#btnInstall').hidden = false; });
$('#btnInstall').onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; $('#btnInstall').hidden = true; };
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW', e));

// ============================================================================
// Accessibility: link every label to the field after it (4.11)
// ============================================================================
// ============================================================================
// Image toggle (3.20): embedded Base64 ⇄ JPEG file, using the saved file name
// ============================================================================
// safeName(): Windows-safe file name ending in .jpg
function safeName(n) { n = String(n || 'image').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[<>:"/\\|?*\x00-\x1f]+/g, '_').replace(/\s+/g, '_').replace(/_+/g, '_').replace(/^[._]+|[._]+$/g, '').slice(0, 80) || 'image'; return n + '.jpg'; }
// photoName(): the uploaded file's own name, or a made-up one for camera shots
function photoName(file, field) {
  if (file && file.name && !/^image\.(jpe?g|png)$/i.test(file.name)) return safeName(file.name);
  const who = field === 'receipt_photo' ? ($('#rcStore').value || 'receipt') : (form.product.value || 'product');
  return safeName(`${who}_${todayISO()}_${field.replace('_photo', '')}`);
}
const imgState = field => field === 'receipt_photo' ? { data: receiptPhoto, name: receiptPhotoName } : { data: editingPhotos[field], name: editingNames[field] };
function setImg(field, data, name) { if (field === 'receipt_photo') setReceiptPhoto(data, name); else setPhoto(field, data, name); }
function updateToggles() {
  $$('[data-imgtoggle]').forEach(b => { const st = imgState(b.dataset.imgtoggle);
    b.textContent = st.data ? '⇄ Save as JPEG file' : '⇄ Load JPEG as Base64';
    b.title = st.data ? 'Download this picture as a JPEG file' + (st.name ? ' named ' + st.name : '') + ', then choose whether to keep only the file name in the record'
      : 'Pick a JPEG file' + (st.name ? ' (' + st.name + ')' : '') + ' and embed it in the record as Base64'; });
}
// toJpegBlob(): re-encodes a data URL as JPEG so the download is always a real .jpg
function toJpegBlob(dataUrl) {
  return new Promise((res, rej) => { const img = new Image();
    img.onload = () => { const c = document.createElement('canvas'); c.width = img.naturalWidth || 1; c.height = img.naturalHeight || 1;
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0); c.toBlob(b => b ? res(b) : rej(new Error('JPEG failed')), 'image/jpeg', 0.9); };
    img.onerror = rej; img.src = dataUrl; });
}
let toggleField = null;
$$('[data-imgtoggle]').forEach(b => b.onclick = async () => {
  const field = b.dataset.imgtoggle, st = imgState(field);
  if (st.data) {
    const name = safeName(st.name || photoName(null, field));
    const a = document.createElement('a'); a.href = URL.createObjectURL(await toJpegBlob(st.data)); a.download = name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    if (confirm(`Saved ${name}. Remove the embedded Base64 copy and keep only the file name (smaller data file)?`)) { setImg(field, '', name); toast('Kept the file name ' + name + '. Load the JPEG again to embed it.', 4000); }
    else setImg(field, st.data, name);
  } else { toggleField = field; $('#fileImgToggle').click(); }
});
$('#fileImgToggle').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f || !toggleField) return;
  const field = toggleField; toggleField = null;
  setImg(field, await shrinkImage(f, field === 'receipt_photo' ? 1200 : field === 'barcode_photo' ? 1000 : 800), safeName(f.name)); toast('Picture embedded as Base64');
};

// ============================================================================
// Tooltips on hover and long-press (3.19)
// ============================================================================
const TIPS = {
  product:'Product name, e.g. Paper Towel. Past details fill in when you pick a known product.', brand:'Brand on the pack, e.g. Bounty',
  category:'Shopping category (Pantry, Dairy, Hardware …)', tags:'Extra words to search and group by, separated by commas',
  store_name:'Store and branch, e.g. Xtra Foods Chaguanas', store_address_city_town:'City or town of the store, e.g. Chaguanas',
  store_address_shipping:'The store\'s street (shipping) address', store_address_receipt:'The store address exactly as printed on the receipt',
  date:'Purchase date from the receipt', time:'Time on the receipt, 24-hour (e.g. 15:01)', price:'Shelf price for one pack, before any discount',
  sale_price:'Price paid on sale. Filled in for you when a bundle deal is entered', currency:'Currency code and symbol. TTD and USD both use $, so the code is kept',
  quantity:'Pack size, e.g. 400 for 400 sheets', unit:'Unit of the pack size: g, kg, oz, lb, ml, L, sheets, each …',
  qty_bought:'How many packs you bought', cost_per_unit:'Worked out: price paid ÷ pack size', barcode_value:'Barcode number. Scan or type it',
  store_lat:'Store latitude. Geotag, paste a Google Maps link, or type it', store_lng:'Store longitude. Geotag, paste a Google Maps link, or type it',
  user_email:'Who bought it (for shared data)', user_id:'Made from the email so shoppers can be told apart', notes:'Anything else to remember',
  bundle_qty:'How many items the bundle deal needs, e.g. 2', bundle_price:'Total price for the whole bundle, e.g. 38.98 for 2',
  mapsUrl:'Paste a full Google Maps link; latitude and longitude are read from it', rcMapsUrl:'Paste a full Google Maps link; latitude and longitude are read from it',
  bundleDiscType:'Is the bundle discount an amount ($ off) or a percentage (% off)?', bundleDisc:'Discount on the whole bundle; fills the bundle price',
  bundleSaving:'What the bundle saves against the shelf price', stdCostOut:'Cost per 100 g, 100 ml or per unit, to compare pack sizes',
  btnSave:'Save this price (Enter also saves)', btnGeo:'Use this device\'s location for the store', btnNCD:'Start a new entry, clear the form, or duplicate this one',
  btnNew:'New entry that keeps the store, addresses, date and time', btnClear:'Empty every field', btnDup:'Copy this entry to save another purchase of it at the same store',
  btnDelete:'Delete this record (you can undo)', btnLiveScan:'Scan a barcode with the camera'
};
// tipFor(): the tip text for an element, from TIPS, else its label, aria-label or text
function tipFor(el) {
  const k = el.name || el.id; if (TIPS[k]) return TIPS[k];
  if (el.dataset.f && TIPS[el.dataset.f]) return TIPS[el.dataset.f];
  const lab = el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
  const t = (lab && lab.textContent) || el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.textContent || el.value || '';
  // Last resort: the field's own name, e.g. "bundle qty"
  return (t.replace(/\s+/g, ' ').trim() || String(el.name || el.id || Object.values(el.dataset)[0] || '').replace(/[_-]+/g, ' ').trim());
}
function applyTips(root = document) {
  $$('input, select, textarea, button, label.btn', root).forEach(el => { if (el.type === 'hidden' || el.title) return; const t = tipFor(el); if (t) el.title = t; });
}
let tipTimer = null;
document.addEventListener('touchstart', e => {
  const el = e.target.closest('[title]'); if (!el) return;
  clearTimeout(tipTimer); tipTimer = setTimeout(() => { const t = $('#tip'), r = el.getBoundingClientRect();
    t.textContent = el.title; t.style.left = Math.max(6, Math.min(r.left, innerWidth - 330)) + 'px'; t.style.top = Math.max(6, r.top - 40) + 'px'; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2600); }, 450);
}, { passive: true });
['touchend','touchmove','scroll'].forEach(ev => document.addEventListener(ev, () => clearTimeout(tipTimer), { passive: true }));
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) applyTips(n.parentElement || n); })))
  .observe(document.body, { childList: true, subtree: true });

function linkLabels() {
  $$('label + input, label + select, label + textarea').forEach((el, i) => {
    const l = el.previousElementSibling; if (!el.id) el.id = 'fld_' + i + '_' + (el.name || 'x'); if (l.tagName === 'LABEL' && !l.htmlFor) l.htmlFor = el.id;
  });
}

// ============================================================================
// Start-up
// ============================================================================
function refreshAll() { refreshPickers(); setStatus(); if (currentScreen !== 'add' && currentScreen !== 'settings') renderScreen(currentScreen); }
(async function init() {
  loadSettings(); linkLabels(); applyTips(); updateToggles();
  $('#footVersion').textContent = APP_VERSION;
  if (settings.email && !settings.userId) settings.userId = await computeUserId(settings.email);
  await loadData();
  await takeDailySnapshot();
  resetForm(); rcReset();
})();
// ============================================================================
// END OF SCRIPT — Version 1.0.3 — 2026-12-13T15:48:00Z
// Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created)
// ============================================================================
</script>
</body>
</html>
<!-- FILE END: 2026-12-13T15:48:00Z — shopping_price_checker.html v1.0.3 — Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
```

<!-- FILE END: 2026-12-13T15:48:00Z -->
<!-- Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
