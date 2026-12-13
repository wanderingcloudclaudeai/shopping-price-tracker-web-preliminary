<!-- FILE START: 2026-12-13T15:48:00Z -->
<!-- Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
# Shopping Price Tracker (web, preliminary)

Version 1.0.3 · single-file HTML app (`shopping_price_checker.html`), no libraries, no server.

Open `shopping_price_checker.html` (`index.html` just redirects to it) in Chrome or Edge, on desktop or Android, for the full feature set. Once GitHub Pages is on, the app is at `https://wanderingcloudclaudeai.github.io/shopping-price-tracker-web-preliminary/` and can be installed from the browser menu.

## Screens
| Menu | What it does | Brief |
|---|---|---|
| ➕ Add | One price: photos (Base64 ⇄ JPEG toggle), live barcode scan, geotag or Google Maps link, store addresses, receipt time, bundle deals, category, tags, currency, packs bought, alerts; one New / Clear / Duplicate button | 1.2, 1.3, 2.6, 2.7, 3.8, 3.9, 3.17–3.20, 3.22, 3.23 |
| 🧾 Receipt | Many items from one shop at once, with receipt time, addresses, Maps link and a receipt photo | 1.3, 3.10 |
| 📋 Records | Search, edit, duplicate, delete, fill in blanks, bulk fill-in, alerts filter | 1.4, 3.17 |
| 📈 History | Graph (date range / last N points) with sale and bundle points in their own colours and a dashed shelf-price line, target line, period comparisons, sale tracking | 2.1, 2.2, 2.4, 2.6, 2.10, 3.24 |
| 🏪 Compare | One product across stores | 2.3 |
| 📝 List | Shopping list with the cheapest store per item and store totals | 2.5 |
| 💵 Spending | Spend by week/month/year, split by store or category | 2.8 |
| 🧺 Basket | Your own basket price index | 2.9 |
| 📍 Stores | Store addresses, locations, map, rename | 3.11 |
| 💾 Data | Linked data file, CSV/XML, ZIP export/import/merge, cloud backup and restore, snapshots, undo | 3.1–3.6, 3.13, 3.14 |
| ⚙️ Settings | Email → user ID, currency, alert %, cloud IDs, install | 1.3, 3.3, 3.12 |

## Rules used
- **Bundle deal**: sale price = bundle price ÷ bundle quantity, e.g. 2 for 38.98 → 19.49 each. The "$ off" / "% off" helper fills the bundle price from price × quantity.
- **Currency**: stored as an ISO code (TTD, USD, EUR …) and shown with its symbol, e.g. `TTD $21.99`, because TTD and USD both use $. A "$" saved by 1.0.2 is read as the default currency in Settings (TTD unless changed).
- **Google Maps link**: the place marker (`!3d…!4d…`) is used first, then `@lat,lng`, then `?q=lat,lng`. Short `maps.app.goo.gl` links hide the location, so open them first and paste the full address.
- **Image toggle**: "Save as JPEG file" downloads the picture under its saved file name and can then keep only the name in the record; "Load JPEG as Base64" puts a JPEG back into the record.
- **Cost per unit** (record field) = (sale price if given, otherwise price) ÷ quantity. For example, 21.99 ÷ 400 = 0.054975.
- **Standard cost** (graphs and comparisons): grams, kilograms, ounces and pounds → per 100 g; millilitres, litres and fluid ounces → per 100 ml; any other unit stays per unit as entered.
- **Grouping**: by product name + unit type, so sheets and rolls are never mixed, but 500 g and 1 kg are.
- **Alerts**: compared with the same product's average over the previous 90 days; the threshold is set in Settings (default 10%).
- **User ID** = SHA-256 of (device UUID + ":" + email in lower case), with the first 128 bits written as a UUID.
- **Live data file**: in Chrome or Edge you can create or open a `.csv` or `.xml` file. Every save writes to it, and it is reloaded when the app opens. Lists, targets, basket, store details and receipt photos are kept in the browser and in ZIP exports (`meta.json`).
- **Export name**: `ShoppingPriceTracker_Export_YYYY-MM-DDTHH-MM-SSZ.zip` (UTC, valid on Windows). It contains `data.csv`, `data.xml`, `meta.json` and `manifest.json` (`schema_version` 3).
- **Import**: ZIP, CSV or XML; you choose **Merge** or **Overwrite**. Merge fills your blank fields, and Undo is offered afterwards. Columns the app doesn't know are kept.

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
- Live and photo barcode reading need the browser's BarcodeDetector (Chrome on Android, ChromeOS, macOS). In other browsers, type the number.
- Cloud backup and restore haven't been tried against live Google or Microsoft accounts, because they need your client IDs.
- The map uses OpenStreetMap and needs a connection.

## Copyright (brief 6.1–6.3)
Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created). The label is in a comment at the start and end of each code and text file and at the foot of every page. JSON files (`package.json`, `manifest.webmanifest`) can't hold comments, so they have none.

## Files
- `shopping_price_checker.html`: the app
- `index.html`: redirects to the app
- `manifest.webmanifest`, `sw.js`, `icon.svg`: install and offline support
- `releases/`: versioned copies, `shopping_price_checker_vX.Y.Z_YYYY-MM-DDTHHMMSSZ.html`
- `docs/`: build notes with the full code, and the proposals for the brief
- `tests/e2e.test.js`: browser tests
- `CHANGELOG.md`: version history

<!-- FILE END: 2026-12-13T15:48:00Z -->
<!-- Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
