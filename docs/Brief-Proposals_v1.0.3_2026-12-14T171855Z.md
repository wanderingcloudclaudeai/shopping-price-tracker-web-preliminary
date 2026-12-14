<!-- FILE START: 2026-12-14T17:18:55Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · Developed with AI assistance from Claude (Anthropic) · MIT License (see LICENSE) -->
# Brief proposals — v1.0.3
Prepared for WanderingCloudAI · 2026-12-14T17:18:55Z

Each proposal gives its purpose and wording you can paste into the brief. Numbers follow on from the brief's current items (2.12, 3.28, 4.11).

## Use cases (section 2)

**2.13 Best time and place to buy**
Purpose: turn price history into advice.
Brief wording: "For each product, show which store and which week of the month have had the lowest prices over the last 12 months."

**2.14 Cross-country price comparison report**
Purpose: build on 2.12 and 3.25 to compare a whole basket between countries (e.g. Trinidad vs USA vs Jamaica).
Brief wording: "Compare the total cost of my basket in each country, converted to my home currency, using the latest price per country."

**2.15 Savings from sales and bundles**
Purpose: show the value of 3.22–3.24.
Brief wording: "Show how much I saved each month by buying on sale or in bundles, compared with the regular price."

**2.16 Travel shopping mode**
Purpose: prices abroad are entered in local currency without changing Settings.
Brief wording: "When my location is in another country, offer to switch the default store country and currency for new entries."

**2.17 Duty-free / import cost check**
Purpose: decide whether buying abroad and shipping home is cheaper.
Brief wording: "For a product priced in two countries, add optional shipping and duty amounts and show which is cheaper delivered."

## Product features (section 3)

**3.29 Short Google Maps links**
Purpose: phones share `maps.app.goo.gl` links, which a browser page can't expand.
Brief wording: "Accept short Google Maps links; if they can't be expanded, ask the user to paste the full link." (Expanding needs a small server; decide whether one is allowed.)

**3.30 Rates history**
Purpose: conversions use the rate on the purchase date, not today's.
Brief wording: "Keep each day's exchange rates and convert old prices using the rate on their purchase date."

**3.31 Photo storage choice per device**
Purpose: Base64 photos make the data file large.
Brief wording: "Settings option: save new photos as JPEG files by default, and a button to convert all existing photos at once."

**3.32 Receipt time and duplicate check**
Purpose: avoid entering the same receipt twice.
Brief wording: "Warn when a receipt with the same store, date and time already exists."

**3.33 Multi-buy shelf deals**
Purpose: cover "buy 2 get 1 free" and "second at half price" as well as bundle prices.
Brief wording: "Bundle deals can be entered as 'buy X get Y free' or 'Nth item at Z% off'; the sale price is worked out."

**3.34 Store chains**
Purpose: group branches (Massy Stores Maraval, Massy Stores Trincity) for comparisons.
Brief wording: "A store can belong to a chain; Compare and List can group by chain or by branch."

## Coding requirements (section 4)

**4.12 Baseline policy**
Purpose: make 1.0's baseline rule repeatable.
Brief wording: "Each version the owner approves as a baseline is kept in its own folder (/vX.Y.Z/) with separate storage, and tests check it still opens."

**4.13 Data migration notes**
Purpose: users know what changes when the schema version goes up.
Brief wording: "Every schema_version change lists the new and changed fields and how old files are converted, in the changelog."

**4.14 Third-party services list**
Purpose: privacy and reliability. v1.0.3 uses open.er-api.com, the fawazahmed0 currency API (jsDelivr), OpenStreetMap and Nominatim.
Brief wording: "List every online service the app calls, what is sent, and what happens when it is unavailable."

**4.15 Licence and ownership**
Purpose: match 6.4 (full ownership to transfer to a company).
Brief wording: "The licence file states the copyright owner and terms agreed by the owner; contributors assign rights to the owner."

<!-- FILE END: 2026-12-14T17:18:55Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · Developed with AI assistance from Claude (Anthropic) · MIT License (see LICENSE) -->
