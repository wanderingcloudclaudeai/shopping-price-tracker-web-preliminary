<!-- FILE START: 2026-12-08T11:25:00Z -->
# Proposed additions to the brief (v1.0.2)
Prepared for WanderingCloudAI · 2026-12-08T11:25:00Z

Items 2.5–2.10, 3.8–3.16 and 4.6–4.11 from the last round are now built. Below is the next set. Each item has its purpose, then the **brief wording** to paste under the matching section.

---

## Use cases (section 2)

**2.11 Best time to buy**
Purpose: learn when a product is usually cheapest.
> 2.11) For each product, show the average standard cost by month of the year and by day of the week, and point out the cheapest month and day. Show it only when there are at least 8 records.

**2.12 Price forecast**
Purpose: guess where a price is heading.
> 2.12) On the History screen, add an optional trend line (straight-line fit over the selected range) and a forecast for the next 3 months, shown as a dashed line and labelled "estimate".

**2.13 Substitute products**
Purpose: compare similar products, for example two brands of paper towel.
> 2.13) Allow products to be linked as substitutes (a "compare with" group). The Compare screen can then show the group's products on one graph by standard cost, and the Shopping List suggests the cheapest product in the group.

**2.14 Savings tracker**
Purpose: show how much the app has saved.
> 2.14) For each purchase (records with "packs bought"), work out the saving versus the 90-day average price at any store. Show the total saved per month and per year, and the 10 biggest savings.

**2.15 Stock and reorder reminders**
Purpose: remind the user to buy items that run out regularly.
> 2.15) From purchase dates, estimate how often each product is bought. When the usual interval has passed, add it to a "Due soon" section on the Shopping List with a one-tap "Add to list".

---

## Product features (section 3)

**3.17 Quick add from history**
Purpose: re-enter a familiar item in a couple of taps.
> 3.17) On the Add screen, show the 10 most frequently bought products as buttons. Tapping one fills product, brand, category, size, unit, barcode and the last store, leaving only the price to type.

**3.18 Price-tag photo reading (OCR)**
Purpose: less typing in the shop.
> 3.18) Add "Read price tag": the user photographs a shelf tag, the app reads the price and pack size from the text, and fills them in for the user to confirm. Use the browser's text detection where available; otherwise keep the photo and ask the user to type the values.

**3.19 Dark/light theme and text size**
Purpose: comfort and readability.
> 3.19) In Settings, add Theme (Device / Light / Dark) and Text size (Normal / Large / Extra large). Remember the choice on the device.

**3.20 Data clean-up tools**
Purpose: fix typos and duplicates that split the history.
> 3.20) Add a Clean-up screen that finds likely duplicates (same product, store, date and price) and similar names (for example "Paper towel" and "Paper Towels"), and lets the user merge them in one step, with Undo.

**3.21 Printable and shareable reports**
Purpose: share a price summary or a shopping list.
> 3.21) Add "Print / Save as PDF" to the History, Compare, List and Spending screens, with a print layout without menus. The Shopping List can also be shared as plain text (store, item, packs, price).

**3.22 Optional PIN lock**
Purpose: keep data private on a shared device.
> 3.22) Allow an optional 4–6 digit PIN that is asked for when the app opens. Store only a salted SHA-256 hash of the PIN. Offer "Forgot PIN", which wipes local data after a confirmation.

---

## Coding requirements (section 4)

**4.12 Performance limits**
Purpose: stay fast as data grows.
> 4.12) The app must stay responsive (under 300 ms for screen changes) with 10,000 records. The automated tests must include a 10,000-record load test.

**4.13 Photo storage limits**
Purpose: keep the data file a manageable size.
> 4.13) Show the size of the data file and of the photos in Settings. Offer to shrink older photos (over 6 months) to thumbnails, and to move photos out of the CSV into the ZIP export as separate image files.

**4.14 Error reporting**
Purpose: find and fix problems users hit.
> 4.14) Keep a local log of the last 50 errors with their time (UTC) and app version. Add "Copy error log" in Settings so it can be pasted into a GitHub issue.

**4.15 Language and number formats**
Purpose: correct local formats.
> 4.15) Format dates, numbers and currency with the device's locale. Keep all screen text in one table so other languages can be added later.

**4.16 Brief traceability**
Purpose: see which brief items each version covers.
> 4.16) Keep a table in README.md mapping every brief item number to its status (Done / Partly / Not started), the screen it is on, and the test that checks it.

<!-- FILE END: 2026-12-08T11:25:00Z -->
