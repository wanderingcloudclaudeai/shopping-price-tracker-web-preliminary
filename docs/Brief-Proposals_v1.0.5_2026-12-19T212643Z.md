<!-- FILE START: 2026-12-19T21:26:43Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
# Brief proposals — v1.0.5
Prepared for WanderingCloudAI · 2026-12-19T21:26:43Z

Each proposal gives its purpose and wording you can paste into the brief. Numbers continue from the brief's current items (2.15, 3.32, 4.12, 11.1). The brief has now used 2.15, 3.31 and 3.32 for its own items, so the v1.0.4 proposals that had those numbers and are still open appear again below under new numbers.

---

## ★ 3.33 OCR receipt scan (requested) — place in section 3, after 3.32

**Where it goes in the brief:** section 3 (other product features), as **3.33**, directly after 3.32. It extends **3.10** (Receipt screen: many items from one shop at once) and uses **2.15** (synonyms) to match the scanned lines to known products. If you'd rather keep receipt items together, put it as **3.10.1** under 3.10; the wording below works either way.

**Purpose:** typing a long receipt by hand is slow. Scan the photo once, let the app fill the store details and the item list, then check and correct everything before saving.

**Brief wording (ready to paste):**
> **3.33 OCR receipt scan.** On the Receipt screen, add a "🔍 Scan receipt" button (camera or gallery, as in 3.31). The receipt photo is read by OCR and the results fill:
> (a) store details: store name, address as printed on the receipt, city/town, country, date (YYYY-MM-DD), time (24 h) and currency;
> (b) the item list: product, brand, pack size and unit, quantity bought, shelf price, sale/discount price, bundle price and bundle quantity, and the line total.
> Before anything is saved, every field is shown in an editable review screen. Fields the OCR is unsure about are highlighted, and each line can be corrected, deleted or added. Scanned names are matched to known products and synonyms (2.15), and the user can accept or change each match. The app warns when the line totals don't add up to the receipt total. Nothing is saved until the user presses Save. The receipt photo and the raw OCR text are kept with the receipt record.
> Two OCR options in Settings: **On-device** (works offline, free, less accurate) and **AI vision** (more accurate and understands abbreviations; needs internet and the user's own API key, and sends the photo to the AI provider only after the user agrees).

**How it would work (design notes for the build):**
| Step | What happens |
|---|---|
| 1 | Receipt screen → 🔍 Scan receipt → 📷 camera or 🖼 gallery. The photo is shrunk to about 1600 px on the long side (sharp enough to read, small enough to send). |
| 2a | On-device: Tesseract.js (loaded only when first used, about 10 MB, then cached for offline use) returns text lines with confidence values. A rule-based parser picks out the store header, date, time, total and item lines (description … qty × price … amount). |
| 2b | AI vision: the photo and the prompt below are sent to the Claude API (model `claude-opus-5-5`) with a JSON schema, so the reply is always valid JSON in the shape the review screen expects. |
| 3 | Review dialog: store fields at the top, an editable item table below. ⚠ marks low-confidence fields; a "matched to" column shows the known product or synonym (2.15); the total check shows the receipt total against the sum of the lines. |
| 4 | "Fill receipt form" copies the reviewed values into the existing Receipt screen. The user saves there as today, so 3.10's rules, alerts (2.6), bundles (3.22) and currency handling (3.25) all still apply. |

**Choices and trade-offs:**
- **Privacy:** on-device keeps the photo on the phone. The AI option sends the photo to Anthropic, asks first, and can be switched off.
- **API key:** for personal use the key can be stored in this browser only (never in exports). For a shared or public site, a small server (proxy) should hold the key instead of the page.
- **Cost:** AI vision costs a small amount per receipt, paid on the user's own API account. On-device is free.
- **My recommendation:** start with AI vision for accuracy (shop abbreviations such as "PPR TWL 2PK" are hard for plain OCR), and add on-device as the offline fallback. Both share the same review screen.

### AI prompt for receipt extraction (for the records)

**System prompt:**
```text
You read photographs of shop receipts and return their contents as structured data for a personal
shopping price tracker. Accuracy matters more than completeness: the user will review every field
before saving, so a missing value is better than a wrong one.

Rules:
- Copy what is printed. Never invent a store, address, product, price or date that is not on the receipt.
- If a value is missing, unreadable or cut off, use null and say why in "notes".
- Dates: ISO format YYYY-MM-DD. If the receipt's date order is ambiguous (03/04/26), use the store's
  country to decide and add a note.
- Times: 24-hour HH:MM.
- Money: plain numbers with a dot for decimals, no currency symbols or thousands separators
  ("1,299.50" -> 1299.50). Give the currency as an ISO 4217 code. The "$" sign is used by several
  currencies (TTD, USD, JMD, ...), so decide from the country, the address or the printed text, and
  lower "confidence" when you are guessing.
- Items: one entry per product line. Expand shop abbreviations into a plain product name in
  "product" (for example "PPR TWL 2PK" -> "Paper Towel") and keep the printed text in "printed_text".
  Put the pack size and unit (400 sheets, 1.5 kg, 2 L) in "quantity" and "unit" when printed or
  clearly part of the name.
- Discounts: if a discount, coupon or "you saved" line belongs to an item, set that item's
  "sale_price" (price paid for one pack after the discount) and leave "price" as the shelf price.
  Multi-buy deals (2 for 39.98) go in "bundle_qty" and "bundle_price".
- Leave out lines that are not products: subtotal, tax, total, change, payment, loyalty points.
  Put the receipt's subtotal, tax and total in their own fields.
- confidence: "high" when clearly printed, "medium" when partly unclear or inferred,
  "low" when it is mostly a guess.
```

**User message** (the photo as an image block first, then this text):
```text
Extract this receipt. The user's home country is {COUNTRY} and home currency is {CURRENCY}.
Known product names in the user's records (use the exact spelling when an item clearly matches
one): {KNOWN_PRODUCTS}
```

**Reply format** (JSON schema sent with the request, so the reply always parses):
```json
{
  "type": "object",
  "additionalProperties": false,
  "required": ["store", "items", "subtotal", "tax", "total", "notes"],
  "properties": {
    "store": {
      "type": "object", "additionalProperties": false,
      "required": ["store_name", "store_address_receipt", "store_address_city_town", "store_country", "date", "time", "currency", "confidence"],
      "properties": {
        "store_name":              { "type": ["string", "null"] },
        "store_address_receipt":   { "type": ["string", "null"] },
        "store_address_city_town": { "type": ["string", "null"] },
        "store_country":           { "type": ["string", "null"], "description": "ISO 3166-1 alpha-2, e.g. TT" },
        "date":                    { "type": ["string", "null"], "description": "YYYY-MM-DD" },
        "time":                    { "type": ["string", "null"], "description": "HH:MM, 24 h" },
        "currency":                { "type": ["string", "null"], "description": "ISO 4217, e.g. TTD" },
        "confidence":              { "type": "string", "enum": ["high", "medium", "low"] }
      }
    },
    "items": {
      "type": "array",
      "items": {
        "type": "object", "additionalProperties": false,
        "required": ["printed_text", "product", "brand", "quantity", "unit", "qty_bought", "price", "sale_price", "bundle_qty", "bundle_price", "line_total", "confidence"],
        "properties": {
          "printed_text": { "type": "string" },
          "product":      { "type": ["string", "null"] },
          "brand":        { "type": ["string", "null"] },
          "quantity":     { "type": ["number", "null"], "description": "pack size, e.g. 400" },
          "unit":         { "type": ["string", "null"], "description": "sheets, g, kg, ml, L, each ..." },
          "qty_bought":   { "type": ["number", "null"] },
          "price":        { "type": ["number", "null"], "description": "shelf price of one pack" },
          "sale_price":   { "type": ["number", "null"], "description": "price paid for one pack after discount" },
          "bundle_qty":   { "type": ["number", "null"] },
          "bundle_price": { "type": ["number", "null"] },
          "line_total":   { "type": ["number", "null"] },
          "confidence":   { "type": "string", "enum": ["high", "medium", "low"] }
        }
      }
    },
    "subtotal": { "type": ["number", "null"] },
    "tax":      { "type": ["number", "null"] },
    "total":    { "type": ["number", "null"] },
    "notes":    { "type": "array", "items": { "type": "string" } }
  }
}
```

**Request settings for the build** (Claude Messages API):
- `model: "claude-opus-5-5"`. Leave `thinking` unset (adaptive) and set `output_config.effort: "medium"`, which is enough for reading receipts.
- The image goes in as a base64 `image` content block before the text. Use `output_config: { format: { type: "json_schema", schema: … } }` for the schema above, and `max_tokens` of about 8000.
- Check `stop_reason` before reading the reply. On `"refusal"`, `"max_tokens"` or any error, keep the photo and fall back to on-device OCR or manual entry. Enable the API's server-side fallback (`fallbacks: "default"` with beta `server-side-fallback-2026-07-01`) so a declined request is retried on another model.
- The parsed JSON fills the review screen only. Nothing is saved without the user's review.

---

## Use cases (section 2)

**2.16 Compare two records side by side** (was 2.15 in v1.0.4)
Purpose: check two purchases of the same product, e.g. before and after a pack-size change.
Brief wording: "From Records, tick two items and press Compare to see their fields and photos side by side, with differences highlighted."

**2.17 Photo gallery per product** (was 2.16)
Purpose: every photo of one product, from every purchase, in one place.
Brief wording: "From the View page, show all photos of the same product (and its similar products, 2.15) from other records as a gallery, newest first."

**2.18 Bulk actions on ticked records** (was 2.17)
Purpose: reuse the 3.30 tick boxes for more than photos.
Brief wording: "When records are ticked, offer: delete ticked, export ticked to CSV, set category/brand/tags on ticked, duplicate ticked to a new date."

**2.19 Suggested synonyms**
Purpose: building on 2.15, help the user find names that mean the same product.
Brief wording: "Settings → Similar products suggests possible groups (same barcode with different names, names that differ only by size or plural) for the user to accept or ignore."

## Product features (section 3)

**3.34 Unsaved changes guard** (was 3.31)
Brief wording: "If the form has unsaved changes, ask before leaving the Add screen, closing the tab or opening another record."

**3.35 Photo file names you can choose** (was 3.32)
Brief wording: "In Settings, choose the parts and order of photo file names (product, brand, store, date, time, photo type) and the separator."

**3.36 Include a CSV with saved photos** (was 3.33)
Brief wording: "When saving photos of ticked records, also write photos.csv listing each file name with its record's product, store, date and price."

**3.37 Show checksums in the app** (was 3.34)
Brief wording: "Settings → About shows the SHA-256 of the running page and links to CHECKSUMS.sha256 on the website."

**3.38 Redo**
Purpose: 3.32 adds many undo steps; redo covers stepping back too far.
Brief wording: "Next to Undo, a Redo button re-applies the change just undone, up to the same number of levels."

**3.39 Undo history list**
Brief wording: "The Data screen lists the undo steps (what changed and when) and lets the user go back to any one of them in a single step."

## Coding requirements (section 4)

**4.13 Checksums for every release**
Brief wording: "Every release updates CHECKSUMS.sha256 (SHA-256 of every file). The automated tests check it before upload, and the website publishes it."

**4.14 Fix process**
Brief wording: "Each item in Fixes is first confirmed with a failing test, then fixed; the test stays in the suite and the changelog says 'Confirmed' or 'Not reproduced'."

**4.15 Baseline retention**
Purpose: there are now three baselines (v1.0.2, v1.0.3, v1.0.4).
Brief wording: "Keep the three most recent baselines on the website; older ones stay in the repository's releases folder."

**4.16 Android test run**
Purpose: 11.1 came from a phone; desktop tests didn't catch it.
Brief wording: "The automated tests also run the app as Android Chrome (phone screen size and user agent), including opening and saving the data file."

**4.17 AI features need consent and a fallback**
Purpose: a general rule for 3.33 and any future AI features.
Brief wording: "Any feature that sends data to an AI service is off by default, asks before the first use, says what is sent, works with the user's own API key, and has a manual or on-device fallback."

<!-- FILE END: 2026-12-19T21:26:43Z · Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic) -->
