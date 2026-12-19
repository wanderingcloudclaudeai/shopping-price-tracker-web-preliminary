<!-- FILE START: 2026-12-19T21:57:31Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Shopping Price Tracker (web, preliminary)

Version 1.0.6 · single-file HTML app (`shopping_price_checker.html`), no libraries, no server.

Open `shopping_price_checker.html` (`index.html` just redirects to it) in Chrome or Edge, on desktop or Android, for the full feature set. Once GitHub Pages is on, the app is at `https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary/` and can be installed from the browser menu.

**Baselines (brief 1.0):** earlier releases the owner approved are kept unchanged, each in its own folder with its own browser storage, so they never mix with the current version's data:
- v1.0.5: `v1.0.5/` → `…/shopping-price-tracker-web-preliminary/v1.0.5/shopping_price_checker.html`
- v1.0.4: `v1.0.4/` → `…/shopping-price-tracker-web-preliminary/v1.0.4/shopping_price_checker.html`
- v1.0.3: `v1.0.3/` → `…/shopping-price-tracker-web-preliminary/v1.0.3/shopping_price_checker.html`
- v1.0.2: `v1.0.2/` → `…/shopping-price-tracker-web-preliminary/v1.0.2/shopping_price_checker.html`

To move data between versions, use ZIP export and import.

## Screens
| Menu | What it does | Brief |
|---|---|---|
| ➕ Add | One price: 6 photo slots (product, nutrition, ingredients, additional, barcode, store barcode), each with 📷 camera and 🖼 gallery/files buttons and switchable between Base64 and a JPEG file, live barcode scan, store address and country, Google Maps link → lat/long, date and 24 h time, bundle deals, price in another currency, New / Clear / Duplicate, alerts | 1.2, 1.3, 2.6, 2.7, 3.8, 3.9, 3.17–3.20, 3.22, 3.23, 3.26 |
| 🧾 Receipt | Many items from one shop at once, with a receipt photo (camera or gallery); 🔍 Scan receipt (OCR, on-device or AI vision) → review screen → fills the form; address, city/town, country, brand and bundle columns | 3.10, 3.31, 3.33 |
| 📋 Records | Search; View (all fields and photos), Edit (with Cancel), Duplicate, Delete; tick boxes with select all/none and "Save photos of ticked" to a folder; fill in blanks, bulk fill-in, alerts filter | 1.4, 2.13, 2.14, 3.17, 3.30 |
| 📈 History | Graph (date range / last N points) with sale and bundle prices in orange and a dashed regular-price line, target line, period comparisons, sale tracking; "Include similar products" (synonyms / matching names, any barcode); type a name, part of one or an abbreviation to pick more products for the graph | 2.1, 2.2, 2.4, 2.6, 2.10, 2.15, 2.16, 3.24 |
| 🏪 Compare | One product across stores, optionally converted to your home currency, optionally with similar products | 2.3, 2.15, 3.25 |
| 📝 List | Shopping list with the cheapest store per item, store totals, and the cheapest store in each country | 2.5, 2.12 |
| 💵 Spending | Spend by week/month/year, split by store, category or country | 2.8 |
| 🧺 Basket | Your own basket price index | 2.9 |
| 📍 Stores | Add a store on its own (name, city/town, country, shipping and receipt addresses, Google Maps link or geotag); edit, map, rename, delete | 2.11, 3.11 |
| 💾 Data | Linked data file, CSV/XML, ZIP export/import/merge, cloud backup and restore, daily snapshots, multi-step undo | 3.1–3.6, 3.13, 3.14, 11.1 |
| ⚙️ Settings | Email → user ID, default country (detect from location), home currency, currency checklist (TTD ticked by default), live rates, generate/load `currency_converter.csv`, alert %, undo levels and snapshots kept (default 10, max 999), synonym groups, receipt scan (OCR method, API key), cloud IDs, install | 1.3, 2.15, 3.3, 3.12, 3.25–3.28, 3.32 |

## Rules used
- **Bundles**: sale price = bundle price ÷ bundle quantity. If you give only a discount (`5` = 5.00 off the bundle, `10%` = 10% off), the bundle price is worked out as price × quantity minus the discount.
- **Currencies**: prices are stored with their ISO code (TTD, USD, …) because several currencies share the `$` sign. Rates are held as units per 1 USD; `price_in_other_currency` = price paid ÷ rate(from) × rate(to). Rates come from `currency_converter.csv` or, when online, from open.er-api.com (fallback: the fawazahmed0 currency API on jsDelivr), at most every 12 hours.
- **`currency_converter.csv`** columns: `country,currency_name,currency_code,value_per_usd`, one row per country. In Chrome/Edge the button keeps writing to the same file you chose the first time; elsewhere it downloads a new copy.
- **Photos**: each photo is either embedded Base64 or `file:NAME.jpg`. `image_names` (JSON) keeps each photo's original file name, and the JPEG is saved under that name. JPEG-file photos are also kept in the browser and written to `images/` in ZIP exports.
- **Cost per unit** (record field) = (sale price if given, otherwise price) ÷ quantity. For example, 21.99 ÷ 400 = 0.054975.
- **Standard cost** (graphs and comparisons): grams, kilograms, ounces and pounds → per 100 g; millilitres, litres and fluid ounces → per 100 ml; any other unit stays per unit as entered.
- **Grouping**: by product name + unit type, so sheets and rolls are never mixed, but 500 g and 1 kg are.
- **Similar products** (2.15): with "Include similar products" ticked, History and Compare also take records whose name is in the same synonym group (Settings → Similar products, one group per line, comma separated) or where one name contains the other from a word start (≥ 3 letters, e.g. "Paper Towel" / "Paper Towels 6 pack"; "tea" does not match "steak"). Same unit type only.
- **OCR receipt scan** (3.33): Receipt → 🔍 Scan receipt (camera) or 🖼 Scan a saved photo. **On-device** uses Tesseract.js (loaded from jsDelivr the first time, about 10 MB), then a rule-based reader picks out the store, address, date (day/month unless the country is US; ambiguous dates are flagged), 24 h time, currency, item lines, "2 @ 6.00" quantity lines, discount lines, subtotal, tax and total. **AI vision** sends the photo to the Claude Messages API (`claude-opus-5-5`) with your own API key and a JSON schema, so the reply always parses. It asks before the first photo is sent, and if it fails it falls back to on-device. The key is kept only in this browser's settings, never in data files or exports, and Settings has a button to remove it. Either way, a review screen shows every field (unsure ones highlighted), matches names to known products and synonyms (including shop abbreviations such as "PPR TWL"), checks the lines against the printed total, and lets you add or delete lines. "Fill receipt form" copies the values into the Receipt screen; nothing is saved until **Save receipt**. The raw text, method and printed total are kept with the receipt.
- **Product search** (2.16): History → "Find products to compare". A query word matches a name word that is the same, starts with it, or is an abbreviation of it (same first letter, letters in order).
- **Undo** (3.32): up to the "Undo levels" set in Settings (default 10, 1–999), for this session; each level holds a copy of the records in memory. Daily snapshots kept: default 10, 1–999.
- **Android data file** (11.1): Android's picker matches files by MIME type and often labels `.csv` files as `text/comma-separated-values` or `application/octet-stream`, so a `text/csv` filter greyed them out. It was not a permission problem. On Android the picker now opens without a filter and the name is checked afterwards. The app then asks for edit permission; if it is refused, the data is loaded without linking. "Load CSV/XML…" always works.
- **Alerts**: compared with the same product's average over the previous 90 days; the threshold is set in Settings (default 10%).
- **User ID** = SHA-256 of (device UUID + ":" + email in lower case), with the first 128 bits written as a UUID.
- **Live data file**: in Chrome or Edge you can create or open a `.csv` or `.xml` file. Every save writes to it, and it is reloaded when the app opens. Lists, targets, basket, store details and receipt photos are kept in the browser and in ZIP exports (`meta.json`).
- **Export name**: `ShoppingPriceTracker_Export_YYYY-MM-DDTHH-MM-SSZ.zip` (UTC, valid on Windows). It contains `data.csv`, `data.xml`, `meta.json` and `manifest.json` (`schema_version` 3) and `images/`.
- **Import**: ZIP, CSV or XML; you choose **Merge** or **Overwrite**. Merge fills your blank fields, and Undo is offered afterwards. Columns the app doesn't know are kept.

## File checksums
`CHECKSUMS.sha256` holds the SHA-256 of every file in the repository. Rebuild it after changing files, and check it at any time (GitHub Actions checks it before the tests):
```bash
npm run checksums
```
```bash
npm run checksums:check
```
It also works with the standard tool: `sha256sum -c CHECKSUMS.sha256`. The published site has a copy at `…/CHECKSUMS.sha256`.

## Tests (brief 4.6)
```bash
npm install
```
```bash
npx playwright install chromium
```
```bash
npm test
```
GitHub Actions runs the same tests on every push and pull request (`.github/workflows/test-and-pages.yml`).

## GitHub Pages (brief 4.8)
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. After that, every merge to `main` that passes the tests is published.

## Cloud backup setup
- **Google Drive**: create an OAuth client ID (type "Web application") in Google Cloud Console and enable the Drive API. Add the Pages origin `https://wanderingcloudclaudeai.github.io` as an authorised JavaScript origin, then paste the client ID in Settings. The app uses the `drive.file` scope, so it only sees backups it made.
- **OneDrive**: register an app in Microsoft Entra and add a **Single-page application** platform with the redirect URI shown in Settings. Allow personal and work accounts, then paste the client ID in Settings. The app uses `Files.ReadWrite`.
- Both need the page served over https. The **Share…** button works without setup on phones.

## Known limits
- Saving photos to a folder (3.30) needs a browser with a folder picker (Chrome or Edge on a computer). Other browsers get one ZIP of the photos instead.
- An installed app can't uninstall itself; Settings → Installed app lists the steps for each device (3.29).
- Live and photo barcode reading need the browser's BarcodeDetector (Chrome on Android, ChromeOS, macOS). In other browsers, type the number.
- Cloud backup and restore haven't been tried against live Google or Microsoft accounts, because they need your client IDs.
- The map uses OpenStreetMap and needs a connection.
- Live exchange rates and the country lookup (OpenStreetMap Nominatim) need a connection; they were tested with mocked replies only.
- Google Maps short links (`maps.app.goo.gl/…`) can't be read inside the browser; open the link and copy the full address instead.

## Files
- `shopping_price_checker.html`: the app
- `index.html`: redirects to the app
- `manifest.webmanifest`, `sw.js`, `icon.svg`: install and offline support
- `v1.0.5/`, `v1.0.4/`, `v1.0.3/`, `v1.0.2/`: baselines (own storage, own offline cache)
- `CHECKSUMS.sha256`, `tools/checksums.js`: file checksums
- `releases/`: versioned copies, `shopping_price_checker_vX.Y.Z_YYYY-MM-DDTHHMMSSZ.html`
- `docs/`: build notes with the full code, and the proposals for the brief
- `tests/e2e.test.js`: browser tests
- `CHANGELOG.md`: version history

## Copyright
Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)

<!-- FILE END: 2026-12-19T21:57:31Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
