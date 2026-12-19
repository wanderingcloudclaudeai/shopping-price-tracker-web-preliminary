<!-- FILE START: 2026-12-19T21:57:31Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Changelog
All times are UTC (ISO 8601). Brief = "Shopping-Price-Tracker-ProjectSpecifications-Brief-[AlwaysUpdated]".

## 1.0.6 — 2026-12-19T21:57:31Z (brief v1.0.5, updated)
### Baseline
- **1.0** v1.0.5 copied to `v1.0.5/` and published at `/v1.0.5/`, next to `/v1.0.4/`, `/v1.0.3/` and `/v1.0.2/`. It has its own IndexedDB (`spt-v105`), settings key and offline cache.
### Added
- **2.16** History → "Find products to compare": type a product name, part of one, or a shop abbreviation ("ppr twl"). Tap results to draw those products' price histories on the same graph, and tap again to remove them. Picked products stay listed after the search is cleared.
- **3.33** OCR receipt scan on the Receipt screen (🔍 Scan receipt / 🖼 Scan a saved photo):
  - **On-device**: Tesseract.js, loaded the first time it is used, plus a rule-based reader. It picks out the store, address, city/town, date (ambiguous day/month flagged), 24 h time, currency, item lines with pack size and unit, "2 @ 6.00" quantity lines, discount lines, subtotal, tax and total.
  - **AI vision**: Claude (`claude-opus-5-5`) with your own API key, the recorded extraction prompt and a JSON schema. It asks before the first photo is sent, and if it fails (bad key, offline, declined) it falls back to on-device. The key is stored only in this browser and can be removed in Settings; it is never in data files or exports.
  - **Review screen**: every field can be edited, unsure fields are highlighted, lines can be added or deleted, names are matched to known products and synonyms (2.15), and the line totals are checked against the printed total. "Fill receipt form" copies the values in; nothing is saved until Save receipt. The raw text, method and printed total are kept with the receipt.
  - The Receipt screen gains address, city/town and country fields, and brand, bundle price and bundle qty columns.
- Tests: 187 checks. Tesseract.js and the Anthropic API are mocked, so the tests run offline and deterministically. Includes a v1.0.5 baseline smoke test.

## 1.0.5 — 2026-12-19T21:26:43Z (brief v1.0.5)
### Baseline
- **1.0** v1.0.4 copied to `v1.0.4/` and published at `/v1.0.4/`, next to `/v1.0.3/` and `/v1.0.2/`. It has its own IndexedDB (`spt-v104`), settings key and offline cache, and its footer reads "version 1.0.4 (baseline)".
### Added
- **2.15** Similar products: on History and Compare, "Include similar products" brings in records with a different barcode or SKU whose name is in the same synonym group, or whose name contains the other from a word start (≥ 3 letters). Only the same unit type is combined. Synonym groups are set in Settings → Similar products (one group per line) and saved in the data and in ZIP exports.
- **3.31** Every photo slot (6), and the receipt, now has two buttons: 📷 camera and 🖼 gallery/files (no camera forced).
- **3.32** Settings → Undo levels (default 10, 1–999) gives multi-step undo, and the button shows how many steps are left. Settings → Daily snapshots kept (default 10, 1–999). Recommendation: 999 is allowed, but each undo step keeps a copy of the records in memory, so keep it at 50 or less with many thousands of records.
- Proposals for the brief, including **3.33 OCR receipt scan** with the AI extraction prompt and JSON schema (`docs/Brief-Proposals_v1.0.5_2026-12-19T212643Z.md`).
- Tests: 150 checks, including an Android (phone user agent) run of "Open existing data file" and a smoke test for the v1.0.4 baseline.
### Fixed
- **11.1** Android "Open existing data file…": files couldn't be selected. This was not a permission problem. The picker filtered by MIME type (`text/csv`), and Android often labels `.csv` files `text/comma-separated-values` or `application/octet-stream`, so they were greyed out. On Android the picker now opens with no filter and the file name is checked afterwards (desktop keeps the filter, with more CSV/XML MIME types). After choosing, the app asks for permission to edit the file. If that is refused, it explains what to do (allow when asked; keep the file in Downloads/Documents) and loads the data without linking. The Data screen also points Android users to "Load CSV/XML…".

## 1.0.4 — 2026-12-16T17:21:27Z (brief v1.0.4)
### Baseline
- **1.0** v1.0.3 copied to `v1.0.3/` and published at `/v1.0.3/`, next to `/v1.0.2/`. Its own IndexedDB (`spt-v103`), settings key and offline cache.
### Added
- **2.13** Records → 👁 View (before Edit): every field and every photo, large; Edit and Duplicate from the view.
- **2.14** ✖ Cancel editing: discards changes (asks first if anything changed) and returns to Records.
- **3.29** Settings → Installed app: whether it runs installed, the web address, "Open in the browser", and uninstall steps for Android, iPhone/iPad and computers.
- **3.30** Records tick boxes, "Select all shown / Select none" (follows the search and filters), and "Save photos of ticked" to a folder you pick or create. Names describe the photo, e.g. `Cereal_Massy_Stores_2026-12-16_Nutrition_label.jpg`. Browsers without a folder picker get a ZIP.
- **4.12** Footer: "Shopping Price Tracker · version …" on its own line under the copyright, on every page (baselines and index.html included).
- `CHECKSUMS.sha256` (SHA-256 of every file) with `npm run checksums` / `npm run checksums:check`; checked in GitHub Actions and published on the site.
- Tests: 121 checks, including smoke tests for both baselines.
### Fixed
- **10.1** Confirmed: a rise of exactly 10% gave no alert (0.05 × 1.1 = 0.05500000000000001). Comparisons now allow a 1e-9 tolerance; an exact 10% drop also counts as a good price.
- **10.2** Confirmed: a `.txt` file was imported as CSV and its first line became a new column. Only `.csv`, `.xml` and `.zip` are accepted now; a linked data file must be `.csv` or `.xml`.
- **10.3** Confirmed: after one failed load of Google's sign-in script, every retry "succeeded" without loading it. A failed script tag is now removed, so the next try loads it again.

## Licence change — 2026-12-14T17:48:07Z
- `LICENSE`: replaced the MIT License with "All rights reserved, Naresh Seegobin" (brief 6.4). The copyright notice in every file and page footer now reads "All rights reserved" in place of "MIT License". `package.json` licence is `UNLICENSED` (npm's term for proprietary). No change to how the app works.

## 1.0.3 — 2026-12-14T17:18:55Z (brief v1.0.3)
### Baseline
- **1.0** v1.0.2 copied to `v1.0.2/` and published at `/v1.0.2/`. It uses its own IndexedDB (`spt-v102`), settings key and offline cache, so it can't mix with current data.
### Added
- **1.3** New fields: `product_photo_nutrition`, `product_photo_ingredients`, `product_photo_additional`, `barcode_photo_storebarcode`, `image_names`, `store_address_city_town`, `store_address_shipping`, `store_country`, `store_address_receipt`, `bundle_price`, `bundle_qty`, `bundle_discount`, `price_in_other_currency`, `other_currency`, `time`. A Google Maps link fills `store_lat`/`store_lng`.
- **2.11** Stores screen form: add or edit a store without a product (address, country, Maps link or geotag); Delete for stores with no records.
- **2.12** List screen "Cheapest by country": country → store → product, with the price in the home currency.
- **3.15/3.25/3.26** Currencies stored as ISO codes. Settings lists every currency (code, name, symbol, countries) with checkboxes; TTD is ticked by default. Ticked currencies fill the product page lists. "Show price paid in" converts the price.
- **3.17/3.18** New / Clear / Duplicate buttons. Duplicate also appears on Records rows and on the past-prices panel.
- **3.19** Tooltips on every field, button and number spinner.
- **3.20** Per-photo toggle between embedded Base64 and a JPEG file named after the original file.
- **3.21** Category list from the brief.
- **3.22/3.23** Bundle deals: sale price = bundle price ÷ bundle quantity; `$` or `%` discount fills the bundle price; savings shown.
- **3.24** Sale and bundle prices drawn in orange on History and Compare, with a dashed "regular price" line.
- **3.27** Settings button that builds `currency_converter.csv` from internet rates (overwrites the chosen file each time); a button to load one; optional live rates.
- **3.28** Default country in Settings (Trinidad & Tobago), with "Detect from my location".
- **6.1–6.3** Copyright notice in comments at the start and end of every file, and at the bottom of every page.
- **4.6** Tests: 97 checks, including a smoke test of the v1.0.2 baseline.
### Changed
- `schema_version` 3. Older files load unchanged; a `$` currency becomes the home currency code.
- Money is shown with its currency code, e.g. `TTD 21.99`.
- Spending can be split by country.
- `sw.js` keeps the baseline's offline cache; the workflow publishes `v1.0.2/`.

## Workflow fix — 2026-12-08T11:45:00Z
- GitHub Actions: replaced `actions/checkout` with `git clone`, because this repository uses SHA-256 commit IDs, which `actions/checkout` cannot fetch. The app itself is unchanged.

## 1.0.2 — 2026-12-08T11:25:00Z (brief v1.0.2)
### Added
- **2.5** Shopping List screen: cheapest store per item, totals per store, split-basket total, tick-off.
- **2.6** Target prices (History screen) and alerts: "At or below target", "Good price" and "Price rise" compared with the 90-day average (threshold in Settings, default 10%).
- **2.7** "Pack size reduced" warning when the same product (barcode, else name + brand) comes in a smaller pack.
- **2.8** Spending screen: new "Packs bought" field; totals by week / month / year, split by store or category; stacked bar chart and table.
- **2.9** Basket screen: monthly cost of one typical pack of each basket product, with month-on-month and year-on-year change.
- **2.10** Sale tracking table on History: % of records on sale, average and deepest discount, last sale date, per store.
- **3.8** `category` and `tags` fields; filter bar on analysis screens.
- **3.9** Live camera barcode scanning (photo fallback).
- **3.10** Receipt screen: one store/date/photo, many items, saved with a shared `receipt_id`; past receipts list.
- **3.11** Stores screen: address and location per store, OpenStreetMap view, rename everywhere, nearest-store suggestion within 300 m when geotagging.
- **3.12** Installable and offline: `manifest.webmanifest`, `sw.js`, `icon.svg`.
- **3.13** Daily snapshots (last 10) with restore; Undo for delete, bulk fill, rename, clear list, import and restore; reminder after 14 days without a backup.
- **3.14** Restore from Google Drive and OneDrive (pick a backup, then Merge or Overwrite).
- **3.15** `currency` per record; Shopper and Currency filters.
- **3.16** Unit conversion: g / kg / oz / lb shown per 100 g; ml / L / fl oz shown per 100 ml.
- **4.6** `tests/e2e.test.js` (45 checks), run with `npm test` and in GitHub Actions.
- **4.7** This changelog.
- **4.8** GitHub Actions workflow that publishes to GitHub Pages from `main`.
- **4.10** `schema_version` 2 in manifest.json and XML; unknown columns are kept on import and export; meta.json in ZIP exports.
- **4.11** 44 px touch targets, labels linked to fields, focus outlines, ARIA on menu and toasts, checked at 360 px wide.
### Changed
- History and Compare default to **standard cost** (per 100 g / 100 ml / unit). The record's `cost_per_unit` field is unchanged.
- Products are grouped by name + unit **type**, so 500 g and 1 kg packs are compared together (extends assumption 5.2).

## 1.0.1 — 2026-12-08T02:55:00Z (brief v1.0.1)
- Renamed the app to `shopping_price_checker.html` (3.7); `index.html` redirects to it.
- Assumptions 5.1–5.3 shown in Settings > About.

## 1.0.0 — 2026-12-08T02:30:00Z
- First build: add/edit, records, price history graph, store comparison, period comparisons, CSV/XML data file, ZIP export/import with merge, Google Drive / OneDrive backup.
<!-- FILE END: 2026-12-19T21:57:31Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
