<!-- FILE START: 2026-12-08T02:55:00Z -->
# Proposed additions to the brief (v1.0.1)
Prepared for WanderingCloudAI · 2026-12-08T02:55:00Z

Each item has a purpose line, then the **brief wording** to paste into
"Shopping-Price-Tracker-ProjectSpecifications-Brief-[AlwaysUpdated]" under the matching section.

---

## Use cases (section 2)

**2.5 Shopping list with best store**
Purpose: turn the price history into a decision about where to buy.
> 2.5) Provide a Shopping List screen. The user adds products (from existing records or new) with a wanted quantity. For each item show the cheapest store by latest cost per unit, the last price paid, and the date it was seen. Show a total per store and a "split basket" total (each item at its cheapest store). Let the user tick items off while shopping.

**2.6 Price alerts and target prices**
Purpose: tell the user when something is a good buy.
> 2.6) Allow a target cost per unit per product. When a new price is saved at or below the target, or more than X% (default 10%) below the 90-day average, show a "Good price" badge on the form, the Records list and the history screen. Show a "Price rise" warning when the new price is more than X% above the 90-day average.

**2.7 Shrinkflation detection**
Purpose: catch smaller packs sold at the same or a higher price.
> 2.7) When a product is saved with the same name, brand and barcode but a smaller quantity than its last record, flag it as "Pack size reduced", and show the old quantity, the new quantity and the real cost-per-unit change.

**2.8 Spending summary**
Purpose: see how much is spent, where, and on what.
> 2.8) Add an optional "quantity bought" field. Provide a Spending screen with totals by week, month and year, split by store and by category, as a table and a bar chart, for a chosen date range.

**2.9 Personal inflation index**
Purpose: measure how the user's own basket changes in price.
> 2.9) Provide a Basket Index: the user picks a fixed list of products (the basket). Show the basket's total cost per period (month by default), and the percentage change month on month and year on year, using each product's average cost per unit in that period. Show it as a line graph and a table.

**2.10 Sale tracking**
Purpose: learn how often items go on sale and how deep the discount is.
> 2.10) For each product, show how often it has been on sale (% of records with a sale price), the average discount %, the deepest discount, and the date of the last sale, per store.

---

## Product features (section 3)

**3.8 Categories and tags**
Purpose: group products for filtering, spending and baskets.
> 3.8) Add a `category` field (for example Household, Dairy, Produce) with a pick list the user can extend, and optional free-text `tags`. Records, History, Compare and Spending screens can filter by category.

**3.9 Live barcode scanning with the camera**
Purpose: faster entry than taking a photo.
> 3.9) Add a "Scan with camera" button that opens a live camera view and reads the barcode continuously, using the browser's BarcodeDetector. If it is not available, fall back to taking a photo. On a match with an existing barcode, fill the product, brand, unit and quantity from the latest record.

**3.10 Receipt photo and quick multi-item entry**
Purpose: record a whole shop at once.
> 3.10) Add a Receipt screen: the user takes a photo of the receipt (stored with the trip), sets store and date once, then adds several items in a fast list (product, price, quantity, unit). All items share the store, date and location. Each item becomes a normal record linked by a `receipt_id`.

**3.11 Store list with map**
Purpose: keep store names and locations consistent.
> 3.11) Add a Stores screen listing each store with its name, address, latitude and longitude, and a link to open it in a map. When the user geotags, suggest the nearest known store within 300 m. Renaming a store updates all its records.

**3.12 Offline, installable app**
Purpose: work in shops with poor signal, launch from the home screen.
> 3.12) Make the app installable (PWA): add a web manifest and a service worker so it opens and saves offline. Keep one HTML file as the main app; the manifest and service worker can be small extra files.

**3.13 Automatic backups and undo**
Purpose: protect against mistakes and data loss.
> 3.13) Keep the last 10 automatic snapshots of the data (one per day the app is used) inside the browser, with a Restore option. Offer "Undo" for the last delete or bulk change. Remind the user to export a ZIP backup if none has been made in 14 days.

**3.14 Restore from cloud**
Purpose: complete the backup loop.
> 3.14) From Google Drive and OneDrive, list the app's backup ZIPs newest first, let the user pick one, and run the normal import with the Overwrite or Merge prompt.

**3.15 Currency and multiple shoppers**
Purpose: share data across family members and handle more than one currency.
> 3.15) Add a `currency` field per record (default from Settings). When merging data from another user, keep their `user_id` and `user_email`, and allow filtering any screen by user.

**3.16 Unit conversion**
Purpose: compare packs sold in different units.
> 3.16) Group compatible units (g/kg/oz/lb; ml/L/fl oz) and convert cost per unit to a standard base (per 100 g, per 100 ml, per sheet, per item) so that packs in different units can be compared on the same graph.

---

## Coding requirements (section 4)

**4.6 Automated tests**
Purpose: catch breakage before upload.
> 4.6) Include an automated browser test (Playwright) that adds sample records, checks cost per unit, the history and compare screens, ZIP export, import with merge, edit and delete. Run it before every upload and report the result.

**4.7 Release notes per version**
Purpose: a readable change log.
> 4.7) For every version, add a CHANGELOG.md entry with the date/time (ISO, UTC), what changed, and which brief items it covers. Keep the same notes in the file header's version history.

**4.8 Publish on GitHub Pages**
Purpose: an https address, needed for camera, location and cloud sign-in.
> 4.8) Publish the app with GitHub Pages from the `main` branch, and put the live link in the README and in the Google Drive summary file.

**4.9 Branch and pull request flow**
Purpose: review changes before they go live.
> 4.9) Work on a feature branch, open a pull request into `main` with a summary of brief items covered, and merge only after review.

**4.10 Data format version**
Purpose: let older exports import safely into newer versions.
> 4.10) Write a `schema_version` in manifest.json and in the CSV/XML header. On import, add any new fields as blank and keep unknown extra columns rather than dropping them.

**4.11 Accessibility and phone layout**
Purpose: usable in the store, one-handed.
> 4.11) All screens must work at 360 px wide, have touch targets of at least 44 px, keyboard access, and labels readable by screen readers. Keep colour contrast at WCAG AA in light and dark mode.

<!-- FILE END: 2026-12-08T02:55:00Z -->
