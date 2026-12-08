<!-- FILE START: 2026-12-08T02:55:00Z -->
# Shopping Price Tracker (web, preliminary)

Version 1.0.1 · single-file HTML app (`shopping_price_checker.html`), no libraries, no server.

Open `shopping_price_checker.html` (`index.html` just redirects to it) in Chrome or Edge (desktop or Android) for the full feature set, or host it with GitHub Pages.

## Screens
| Menu | What it does | Brief item |
|---|---|---|
| ➕ Add / Edit | Enter a product price with photo, barcode scan, store geotag; cost per unit is worked out for you | 1.2, 1.3 |
| 📋 Records | Search, edit, delete, "fill in" filter for blank fields, bulk fill-in | 1.4 |
| 📈 Price History | Graph and table with date range and "last N points"; day/week/month/year/5-year comparison | 2.1, 2.2, 2.4 |
| 🏪 Compare | Same product across stores: graph and summary table | 2.3 |
| 💾 Data & Backup | Link a CSV file on the device, CSV/XML download, ZIP export/import with merge, cloud backup | 3.1–3.6 |
| ⚙️ Settings | Email → user ID, currency, cloud client IDs | 1.3, 3.3 |

## Rules used
- **Cost per unit** = (sale price if given, otherwise price) ÷ quantity. Example: 21.99 ÷ 400 = 0.054975.
- **User ID** = SHA-256 of (device UUID + ":" + lower-case email), first 128 bits written as a UUID.
- **Live data file**: in Chrome/Edge you can create or open a `.csv` (or `.xml`) file; every save writes it and it is reloaded when the app opens. Other browsers keep the data in the browser (IndexedDB); use Load CSV/XML and Download CSV there.
- **Export name**: `ShoppingPriceTracker_Export_YYYY-MM-DDTHH-MM-SSZ.zip` (UTC, no colons, so it is valid on Windows). Holds `data.csv`, `data.xml`, `manifest.json`.
- **Import**: ZIP, CSV or XML. You choose **Merge** or **Overwrite**. Merge treats the same id, or the same product + unit + store + date + price, as one record; your blank fields are filled from the import; a tick box makes imported values win when both differ.

## Cloud backup setup
- **Google Drive**: create an OAuth client ID (type "Web application") in Google Cloud Console, enable the Drive API, add your page's origin (for example `https://<user>.github.io`) as an authorised JavaScript origin, and paste the client ID in Settings. Uses the `drive.file` scope.
- **OneDrive**: register an app in Microsoft Entra, add a **Single-page application** platform with the redirect URI shown in Settings, allow personal and work accounts, and paste the client ID in Settings. Uses `Files.ReadWrite`.
- Both need the page served over https (not `file://`). The **Share…** button works without setup on phones.

## Versioned copies
`releases/shopping_price_checker_vX.Y.Z_YYYY-MM-DDTHHMMSSZ.html` (UTC, Windows-safe).

## Known limits
- Barcode reading from a photo needs the browser's BarcodeDetector (Chrome on Android, ChromeOS, macOS). Elsewhere, type the number.
- Photos are shrunk to 800 px JPEG to keep the CSV small.
- Cloud backup code has not been tried against live Google/Microsoft accounts yet, because it needs your client IDs.

## Version history
- 1.0.1 (2026-12-08T02:55:00Z) Renamed to shopping_price_checker.html (brief 3.7); assumptions shown in Settings > About; proposals in docs/.
- 1.0.0 (2026-12-08T02:30:00Z) First build from the project brief.

<!-- FILE END: 2026-12-08T02:55:00Z -->
