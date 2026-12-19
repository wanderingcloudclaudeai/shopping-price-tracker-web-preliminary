<!-- FILE START: 2026-12-19T21:57:31Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Brief proposals — v1.0.6
Prepared for WanderingCloudAI · 2026-12-19T21:57:31Z

Numbers continue from the brief's current items (2.16, 3.33, 4.12, 11.1). Proposals from v1.0.5 that the brief hasn't taken up yet are listed again under new numbers, so nothing clashes.

## Use cases (section 2)

**2.17 Compare two records side by side**
Brief wording: "From Records, tick two items and press Compare to see their fields and photos side by side, with differences highlighted."

**2.18 Photo gallery per product**
Brief wording: "From the View page, show all photos of the same product (and its similar products, 2.15) from other records as a gallery, newest first."

**2.19 Bulk actions on ticked records**
Brief wording: "When records are ticked, offer: delete ticked, export ticked to CSV, set category/brand/tags on ticked, duplicate ticked to a new date."

**2.20 Suggested synonyms**
Purpose: help fill 2.15 from your own data.
Brief wording: "Settings → Similar products suggests possible groups (same barcode with different names, names that differ only by size or plural, OCR abbreviations matched to a product) for the user to accept or ignore."

**2.21 Save a product comparison**
Purpose: 2.16 picks products each time; save the set you use often.
Brief wording: "On Price history, save the picked products as a named comparison (e.g. 'Paper towels — all brands') and open it again from a list."

## Product features (section 3)

**3.34 Remember OCR corrections**
Purpose: make 3.33 learn from the user's edits.
Brief wording: "When a scanned line is corrected in the review screen (e.g. 'PPR TWL 2PK' → 'Paper Towel'), remember the printed text for that store and fill the same correction next time, marked as 'learned'."

**3.35 Scan several receipts in a row**
Brief wording: "After a receipt is saved, offer 'Scan next receipt' so several receipts can be scanned and reviewed one after another."

**3.36 Receipt photo crop and rotate**
Purpose: better OCR from phone photos.
Brief wording: "Before OCR, let the user rotate, crop and straighten the receipt photo, and raise the contrast."

**3.37 Unsaved changes guard**
Brief wording: "If the form has unsaved changes, ask before leaving the Add screen, closing the tab or opening another record."

**3.38 Photo file names you can choose**
Brief wording: "In Settings, choose the parts and order of photo file names (product, brand, store, date, time, photo type) and the separator."

**3.39 Redo**
Brief wording: "Next to Undo, a Redo button re-applies the change just undone, up to the same number of levels (3.32)."

**3.40 Show checksums in the app**
Brief wording: "Settings → About shows the SHA-256 of the running page and links to CHECKSUMS.sha256 on the website."

## Coding requirements (section 4)

**4.13 Checksums for every release**
Brief wording: "Every release updates CHECKSUMS.sha256 (SHA-256 of every file). The automated tests check it before upload, and the website publishes it."

**4.14 Fix process**
Brief wording: "Each item in Fixes is first confirmed with a failing test, then fixed; the test stays in the suite and the changelog says 'Confirmed' or 'Not reproduced'."

**4.15 Baseline retention**
Purpose: there are now four baselines (v1.0.2–v1.0.5).
Brief wording: "Keep the three most recent baselines on the website; older ones stay in the repository's releases folder."

**4.16 Android test run**
Brief wording: "The automated tests also run the app as Android Chrome (phone screen size and user agent), including opening and saving the data file and the receipt scan."

**4.17 AI features need consent and a fallback**
Brief wording: "Any feature that sends data to an AI service is off by default, asks before the first use, says what is sent, works with the user's own API key, and has a manual or on-device fallback."

**4.18 OCR test receipts**
Purpose: keep 3.33 accurate as it changes.
Brief wording: "Keep a set of sample receipt texts (different shops and layouts) with the expected store, date, items and total; the automated tests read each one and report how many fields match."

<!-- FILE END: 2026-12-19T21:57:31Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
