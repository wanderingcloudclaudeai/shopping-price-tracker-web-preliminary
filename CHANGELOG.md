<!-- FILE START: 2026-12-08T11:45:00Z -->
# Changelog
All times are UTC (ISO 8601). Brief = "Shopping-Price-Tracker-ProjectSpecifications-Brief-[AlwaysUpdated]".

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
<!-- FILE END: 2026-12-08T11:45:00Z -->
