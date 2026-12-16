<!-- FILE START: 2026-12-16T17:21:27Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Brief proposals — v1.0.4
Prepared for WanderingCloudAI · 2026-12-16T17:21:27Z

Each proposal has a purpose and wording ready to paste into the brief. The numbers follow on from the brief's current items (2.14, 3.30, 4.12, 10.3). Proposals from v1.0.3 that the brief hasn't taken up yet are still open (see Brief-Proposals_v1.0.3).

## Use cases (section 2)

**2.15 Compare two records side by side**
Purpose: build on 2.13 (View) to check two purchases of the same product, e.g. before and after a pack-size change.
Brief wording: "From Records, tick two items and press Compare to see their fields and photos side by side, with differences highlighted."

**2.16 Photo gallery per product**
Purpose: every photo of one product, from every purchase, in one place.
Brief wording: "From the View page, show all photos of the same product from other records as a gallery, newest first."

**2.17 Bulk actions on ticked records**
Purpose: reuse the 3.30 tick boxes for more than photos.
Brief wording: "When records are ticked, offer: delete ticked, export ticked to CSV, set category/brand/tags on ticked, duplicate ticked to a new date."

## Product features (section 3)

**3.31 Unsaved changes guard**
Purpose: extend 2.14 so changes aren't lost by accident.
Brief wording: "If the form has unsaved changes, ask before leaving the Add screen, closing the tab or opening another record."

**3.32 Photo file names you can choose**
Purpose: 3.30 fixes the name pattern; some users want another order.
Brief wording: "In Settings, choose the parts and order of photo file names (product, brand, store, date, time, photo type) and the separator."

**3.33 Include a CSV with saved photos**
Purpose: photos saved to a folder keep their details.
Brief wording: "When saving photos of ticked records, also write photos.csv listing each file name with its record's product, store, date and price."

**3.34 Show checksums in the app**
Purpose: let anyone confirm the page they opened is the published release.
Brief wording: "Settings → About shows the SHA-256 of the running page and links to CHECKSUMS.sha256 on the website."

## Coding requirements (section 4)

**4.13 Checksums for every release**
Purpose: formalise the "update file checksums" request.
Brief wording: "Every release updates CHECKSUMS.sha256 (SHA-256 of every file). The automated tests check it before upload, and the website publishes it."

**4.14 Fix process**
Purpose: make section 10 repeatable.
Brief wording: "Each item in Fixes is first confirmed with a failing test, then fixed; the test stays in the suite and the changelog says 'Confirmed' or 'Not reproduced'."

**4.15 Baseline retention**
Purpose: baselines add a folder each release.
Brief wording: "Keep the two most recent baselines on the website; older ones stay in the repository's releases folder."

**4.16 Footer on generated files**
Purpose: extend 4.12 and 6.2 to files the app creates.
Brief wording: "Exported CSV, XML, ZIP manifest and currency_converter.csv carry the app name, version and copyright notice."

<!-- FILE END: 2026-12-16T17:21:27Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
