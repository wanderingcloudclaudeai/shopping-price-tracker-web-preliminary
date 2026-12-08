<!-- FILE START: 2026-12-08T02:35:00Z -->
# Shopping Price Tracker — Build Summary v1.0.0
Prepared for WanderingCloudAI · 2026-12-08T02:35:00Z

## Access checks
| Target | Read | Write |
|---|---|---|
| GitHub `wanderingcloudclaudeai/shopping-price-tracker-web-preliminary` | ✅ | ✅ pushed to `claude/sweet-brown-mtn9sg` |
| Google Drive folder `2026-12-December-Shopping-Price-tracker-webApp` | ✅ read the brief | ✅ can add new files (this summary was uploaded there). The connector cannot edit the existing brief doc, since it didn't create it. |

## What was built
A single-file HTML app (`index.html`) with no outside libraries.

| Brief item | Done | Where |
|---|---|---|
| 1.2 / 1.3 Add product with all listed fields | ✅ | Add / Edit screen |
| 1.3 cost_per_unit auto | ✅ (21.99 ÷ 400 = 0.054975 checked) | form |
| 1.3 user_id from device UUID + SHA-256 of email | ✅ | Settings |
| 1.3 geotag, photos, barcode | ✅ (barcode reading needs a supporting browser) | form |
| 1.4 Edit, delete, fill-in | ✅ | Records screen |
| 1.5 / 3.6 Menus and screens | ✅ 6 screens | top menu |
| 2.1 Price history | ✅ | Price History |
| 2.2 Graph with date range / last-N points | ✅ | Price History |
| 2.3 Compare stores | ✅ | Compare |
| 2.4 Day / week / month / year / 5-year comparison | ✅ | Price History |
| 3.1 / 3.2 CSV/XML flat file on device, auto-loaded | ✅ Chrome/Edge; other browsers keep an in-browser copy | Data & Backup |
| 3.3 Google Drive / OneDrive backup | ⚠️ coded, needs your OAuth client IDs; not tested live | Data & Backup |
| 3.4 ZIP export with Windows-safe UTC stamp | ✅ | Data & Backup |
| 3.5.1 / 3.5.2 Import with overwrite / merge, fill blanks | ✅ | Data & Backup |
| 4.2 Upload to GitHub | ✅ | branch `claude/sweet-brown-mtn9sg` |

## Testing
An automated browser run added 5 prices across 2 stores, checked the graph, period table and store table, exported a ZIP (`data.csv`, `data.xml`, `manifest.json`), imported it back with Merge, edited, deleted and reloaded. There were no errors. The merge fill-in and the CSV/XML round trip were also checked.

## Assumptions to confirm
1. Cost per unit uses the sale price when one is entered.
2. Products are grouped by name + unit for history and comparisons.
3. "Month" = 30 days, "Year" = 365 days, "5 years" = 1826 days, counted back from the To date (or today).

## Next steps
- Turn on GitHub Pages (or merge to `main`) so the app has an https address for cloud backup.
- Create the Google and Microsoft client IDs (steps are in README.md).

## Version history
- 1.0.0 (2026-12-08T02:30:00Z) First build.

<!-- FILE END: 2026-12-08T02:35:00Z -->
