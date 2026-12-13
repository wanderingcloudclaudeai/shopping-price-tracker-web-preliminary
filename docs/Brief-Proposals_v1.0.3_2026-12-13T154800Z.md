<!-- FILE START: 2026-12-13T15:48:00Z -->
<!-- Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
# Proposed additions to the brief (v1.0.3)
Prepared for WanderingCloudAI · 2026-12-13T15:48:00Z
Version 1.0.3 · Version history: 1.0.3 (2026-12-13T15:48:00Z) first version of this proposal set.

Brief 1.0.3 items 1.3, 3.15, 3.17–3.24 and 6.1–6.3 are now built. Earlier proposals 2.11–2.15, 3.17–3.22 (old numbering) and 4.12–4.16 are still open; the brief has reused 3.17–3.22 for new items, so those older ideas would need new numbers if kept. Below is the next set. Each item has its purpose, then the **brief wording** to paste under the matching section.

---

## Use cases (section 2)

**2.16 Bundle worth-it check**
Purpose: know whether a bundle deal is really cheaper than the best single price.
> 2.16) When a bundle deal is entered, compare its unit price with the lowest single-pack price for the same product in the last 90 days at any store, and show "Bundle saves X" or "Cheaper single at Store Y".

**2.17 Spending by currency and shopper**
Purpose: keep totals honest when several currencies and shoppers share one file.
> 2.17) On the Spending screen, never add amounts in different currencies together. Show one total per currency, and allow a split by shopper (user_email).

**2.18 Trip view by receipt time**
Purpose: see each shopping trip as one visit.
> 2.18) Group records with the same store, date and time into a "trip", and list trips with their total, item count and time of day, so the user can see which visits cost the most.

## Product features (section 3)

**3.25 Exchange rates (optional)**
Purpose: compare prices across currencies.
> 3.25) Let the user type an exchange rate per currency pair with its date (no automatic download). Comparisons may then show a converted price marked "converted at rate R on date D". Stored amounts never change.

**3.26 Short Google Maps links**
Purpose: accept the links that the Maps app shares on phones.
> 3.26) When a short Maps link (maps.app.goo.gl) is pasted, explain how to open it and paste the full link, since the app works offline and cannot follow the link itself.

**3.27 Photo folder export**
Purpose: keep pictures as files next to the data.
> 3.27) In the ZIP export, add an option to save every embedded photo as a JPEG file under its file name in a photos/ folder, and keep only the file names in the CSV. Import reads them back.

**3.28 Duplicate a whole receipt**
Purpose: repeat a regular shop quickly.
> 3.28) On the Receipt screen, add "Repeat this receipt" for a past receipt: it fills a new receipt with the same store and items, dated today, ready for new prices.

**3.29 Bundle deal on the Receipt screen**
Purpose: enter multi-buy deals from a receipt without going item by item.
> 3.29) Add optional "Bundle qty" and "Bundle price" columns to the Receipt item table, using the same rule as 3.23.

## Coding requirements (section 4)

**4.17 Data migration tests**
Purpose: make sure old files keep working.
> 4.17) Keep one sample data file per schema version in tests/fixtures, and test that each imports into the current version with no data lost.

**4.18 Tooltip text in one table**
Purpose: keep help text consistent and easy to translate.
> 4.18) Keep every tooltip and help text in one table in the code, checked by a test that every field and button has one.

## Recommended copyright label (6.1)
The brief asks for a better label. Suggested wording:
> © 2026 Naresh Seegobin · www.nareshseegobin.com · Built with help from Claude (Anthropic)

Why: "©" is the standard sign, the dots keep it short on a phone, and "Built with help from Claude" reads more naturally than "ClaudeAI assisted created". Version 1.0.3 uses the brief's exact wording until this is approved. The repository's LICENSE file still names wanderingcloudclaudeai and has not been changed.

<!-- FILE END: 2026-12-13T15:48:00Z -->
<!-- Copyright 2026 Naresh Seegobin www.nareshseegobin.com (ClaudeAI assisted created) -->
