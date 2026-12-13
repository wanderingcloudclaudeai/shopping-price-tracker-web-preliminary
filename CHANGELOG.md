<!-- FILE START: 2026-12-13T15:48:00Z -->
<!-- Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
# Changelog
All times are UTC (ISO 8601). Brief = "Shopping-Price-Tracker-ProjectSpecifications-Brief-[AlwaysUpdated]".

## 1.0.3 — 2026-12-13T15:48:00Z (brief v1.0.3)
### Added
- **1.3** New record fields: `store_address_city_town`, `store_address_shipping`, `store_address_receipt`, `time` (24-hour receipt time), `bundle_price`, `bundle_qty`. Addresses fill in from the last record of the same store.
- **1.3** "Google Maps link" box on Add and Receipt fills store latitude and longitude.
- **3.15** Currency picker by ISO code with symbol and name (TTD, USD, CAD, JMD, BBD, XCD, GYD, EUR, GBP and more). Amounts show the code, e.g. `TTD $21.99`, because TTD and USD share "$".
- **3.17** Duplicate a record from the Records list or the form menu; the copy keeps the store and is dated today.
- **3.18** One "New / Clear / Duplicate" button with a menu: New entry (keeps store, addresses, date, time, currency), Clear all, Duplicate.
- **3.19** Tooltips on every field, button and spinner; long-press shows them on touch screens.
- **3.20** Image toggle on product, barcode and receipt photos: save the embedded Base64 picture as a JPEG file under its saved name (and optionally keep only the name), or load a JPEG back as Base64. New fields `product_photo_name`, `barcode_photo_name`; receipts keep `photo_name`.
- **3.22 / 3.23** Bundle deals with a "$ off" / "% off" helper; sale price = bundle price ÷ bundle quantity, worked out on the form and on import.
- **3.24** Price history: sale points and bundle points in their own colours, a dashed "Shelf price (no discount)" line, and a "bundle N for $X" tag in the table.
- **6.1–6.3** Copyright label in a comment at the start and end of each file and at the foot of the app and `index.html`.
- **4.6** 39 new checks in `tests/e2e.test.js` (84 in all), all passing in GitHub Actions.
### Changed
- **3.21** Category list is now the brief's 17 categories (adds Electrical, Hardware, Plumbing, Stationery, Vehicle).
- **4.10** `schema_version` 3. New columns go at the end; 1.0.2 files import unchanged, and a "$" currency is read as the default currency.
- `sw.js` cache renamed `spt-1.0.3` so installed copies update.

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
<!-- FILE END: 2026-12-13T15:48:00Z -->
<!-- Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
