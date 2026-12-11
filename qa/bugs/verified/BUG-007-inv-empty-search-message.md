**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (start page footer, read on 2026-12-11 at 14:00 UTC just before the walk-through)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Tech User searching Inventory Products, Product Quick Add, Price Check/Change, Buy Down/Price Changes or Vendors with no match still sees the "click search" or "no vendors in the system yet" text instead of a no-results message

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as the Tech User of Cake & Wedding Cottage with valid credentials
3. Open **Inventory → Products**
4. Type "QA-AUTO-NOMATCH-0000" in **Item Code** and click **Search**
5. Wait until the search has finished (about 10 seconds) and observe the **Product Search** grid
6. Open **Inventory → Vendors**
7. Observe the **Vendor Search** grid before searching
8. Type "zzzz-no-such" in **Name**, keep **Active?** on "Active" and click **Search**
9. Observe the **Vendor Search** grid

**Observed Behavior:**

On **Products**, after the search the grid has no rows and still shows the text from before the search: "Click search to find the matching products." The user cannot tell whether the search ran or found nothing.

The same happens on **Product Quick Add** (an unknown code typed in **Bar Code / Item Code** followed by Enter: "Click search to find the matching products."), on **Price Check/Change** (Full Product Search with Item Code "QA-AUTO-NOMATCH-0000": "Please click the Search button to search.") and on **Buy Down/Price Changes** (**Only Show Current Buy Downs** on, then **Search**, for a company without current buy downs: "Click search to find the matching products.").

On **Vendors**, the grid shows "There are no vendors in the system yet." when the page opens and keeps it, although the company has 143 active vendors (they appear after clicking **Search** with empty filters). After the search for "zzzz-no-such" the grid has no rows and shows "There are no vendors in the system yet." again, which wrongly tells the user that no vendors exist.

A search that finds products or vendors still shows the rows normally. On **Product Quick Add**, the wrong text appears on the first lookup after the page opens. If a lookup that found products ran first, a later unknown code does show "There are no products matching your search."

**Expected Behavior:**

After a search with no match, the grid says that nothing matches the search, as these screens did earlier the same day: "There are no products matching your search." (Products, Product Quick Add, Price Check/Change, Buy Down/Price Changes) and "There are no vendors matching your search." (Vendors). The "click search" text is shown only before the first search, and "There are no vendors in the system yet." only when the company really has no vendors.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-007/BUG-007-1.png` (Products after the no-match search)
- `qa/bugs/attachments/BUG-007/BUG-007-2.png` (Vendors after the no-match search)
- `qa/bugs/attachments/BUG-007/BUG-007-3.png` (Products after the no-match search, re-checked during verification)
- `qa/bugs/attachments/BUG-007/BUG-007-4.png` (Vendors after the search for "zzzz-no-such", re-checked during verification)
- `qa/bugs/attachments/BUG-007/BUG-007-5.png` (Price Check/Change search results after the no-match Full Product Search)
- `qa/bugs/attachments/BUG-007/BUG-007-6.png` (Buy Down/Price Changes after Only Show Current Buy Downs and Search)
- `qa/bugs/attachments/BUG-007/BUG-007-7.png` (Product Quick Add after the first lookup of an unknown code)

Video(s):
- `qa/bugs/attachments/BUG-007/BUG-007.mp4` (automated run of the Products no-match search)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-GRID-002 (a, b: an empty grid shows an informational message that reflects the reason) — qa/standards/grid-standards.md; grids GRID-INV-01 (Products), GRID-INV-02 (Quick Add), GRID-INV-03 (Price Check), GRID-INV-06 (Buy Down), GRID-INV-07 (Vendors) in qa/standards/grid-register.md. Related REQ-INV-034 (Vendors). The no-match wording was recorded live on 2026-12-09 (drift-report-2026-12-09.md, 02-INV-PRD-13) and on 2026-12-11 during exploration (qa/exploration/inventory.locators.md, the "Empty (no match)" rows for each grid), so this looks like a regression between the 2026-12-11 exploration (~11:52 UTC) and RUN-20261211T131159 (13:12 UTC). Same symptom as BUG-006 (Super User Options → Retailer Groups), maybe the same shared grid code; kept separate because the screens, role and start date differ. REQ-GRID-002-b lets situations share a message, so the exact wording is the team's expectation, not a product document.
- Linked test case / run: 02-INV-PRD-13 `tests/features/inventory/products.spec.ts:173` · 03-INV-QAD-10 `tests/features/inventory/product-quick-add.spec.ts:59` · 04-INV-PRC-08 `tests/features/inventory/price-check.spec.ts:91` · 07-INV-BDN-05 `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:40` · 08-INV-VND-04 `tests/features/inventory/buy-down-vendors-manufacturers.spec.ts:74` · RUN-20261211T131159 (all 5 failed incl. retry) · verify run 2026-12-11 13:13–13:26 UTC: each failed 3/3 with no retries (grid keeps the before-search cell; VND-04 already fails waiting for the on-open grid request) · finalize verify run 2026-12-11 ~13:59–14:02 UTC (`node scripts/verify-run.mjs` with all five tests, 3 repeats, no retries): all five failed 3/3 (15/15). PRD-13, QAD-10, PRC-08 and BDN-05 fail on the no-match message cell (grid keeps the before-search text); VND-04 fails earlier on `page.waitForResponse` for the on-open grid request, so its message assertion is confirmed by the UI walk-through, not by the test · trace: in `test-results/` from that run (not copied to attachments; regenerated by the next verify run).
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.7.1 (start page footer, 2026-12-11 14:00 UTC) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: five Inventory screens give wrong or misleading feedback after a search (Vendors claims there are no vendors). No data is lost and the user can work around it by changing the filters, but the message misleads and the Vendors list no longer appears on open.
- Confidence Score: 85%. Re-run 3/3 on all five tests and steps UI-walked verbatim (plus the three screens named in Observed); every no-match request returned `Success:true` with 0 items while the grid kept the before-search text; expected wording comes from the team grid standard (REQ-GRID-002) and earlier live observations, not from a product document.
- Steps UI walk-through: walked verbatim by tech_user on 2026-12-11 (Playwright MCP, ~14:00–14:04 UTC). Steps 1–9 followed as written with no changes: Products kept "Click search to find the matching products." after the no-match search (ProductsData 0 items); Vendors showed "There are no vendors in the system yet." on open and after "zzzz-no-such" (VendorsData 0 items), and Clear Filter + Search returned 143 vendors. Also walked: Price Check/Change (Full Product Search, Item Code "QA-AUTO-NOMATCH-0000" → "Please click the Search button to search."), Buy Down/Price Changes (Only Show Current Buy Downs + Search → "Click search to find the matching products.", GetBuyDownProductsData 0 items) and Product Quick Add (first lookup on a freshly opened page → "Click search to find the matching products."). Note: on Quick Add, after an earlier lookup that returned rows, an unknown code showed the correct "There are no products matching your search."; a Quick Add code entered with a fill (no key events) is ignored and returns all 4380 products, so type it key by key.
- Additional observation (may be requirement drift, see triage log): Vendors no longer sends its grid request when the page opens (it did on 2026-12-11 during exploration, 143 rows); it now needs **Search**. If the on-open load was removed on purpose, only the "in the system yet" wording stays in this bug.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-11
- Promoted from: BUG-DRAFT-007 on 2026-12-11 → BUG-007
