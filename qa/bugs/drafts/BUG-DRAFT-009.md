**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (start page footer, read 2026-12-11 14:07 UTC)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Master Retailer searching Inventory Location Quantities gets "An unexpected error occurred while fetching the location quantities products grid data." and no stock is shown

**Severity:** S2 - High

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Click **Login**, sign in as the Master Retailer with valid credentials and click **Log in**
3. On **Select a Company**, click **Select** in the **Distribu-HQ** row
4. Click **Inventory** → **Location Quantities**
5. Leave every filter empty and click **Search**
6. Wait about 30 seconds and observe the page

**Observed Behavior:**

After about 25–30 seconds a red message appears: "An unexpected error occurred while fetching the location quantities products grid data." The **Product Search** grid stays on "Click search to find the matching products." and shows no products, so the stock of Distribu-HQ, Distribu-Houston and Evolve cannot be viewed. The error is intermittent: earlier on 2026-12-11 most searches failed this way, but later the same day the same search returned rows.

**Expected Behavior:**

The search returns the products with their **Qty on Hand** and **Qty Committed** for each location (Distribu-HQ, Distribu-Houston and Evolve), without an error message. On 2026-12-10 the same search returned rows after about 20–25 seconds.

**Attachment(s):**

Screenshot(s): `qa/bugs/attachments/BUG-DRAFT-009/BUG-DRAFT-009-1.png`

Video(s): none attached

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-INV-038 (Location Quantities shows per-location quantities) and REQ-INV-040 — qa/analysis/inventory.analysis.md; Q-INV-016 answered 2026-12-11 (HQ sees Distribu-Houston and Evolve columns). Suspected defect INV-D2 in qa/exploration/drift-report-2026-12-11.md (HQ 3/3, Evolve 1/1 failed during exploration). Grid GRID-RTL-02 in qa/standards/grid-register.md. Not a duplicate of BUG-005 (same screen, but BUG-005 is the wrong order after the first sort click, seen when searches still returned rows).
- Linked test case / run: 12-INV-LQT-01 · `tests/features/inventory/location-quantities-physical.spec.ts:24` (annotation "Suspected defect INV-D2") · RUN-20261211T131159: flaky (failed first, passed on retry) · verify run 2026-12-11 ~13:28–13:40 UTC: 0/3 passed (2 × error toast visible, 1 × page load timeout while the server was under load) · UI walk-through 2026-12-11 13:43 UTC: `POST /Inventory/LocationQuantitiesProductsGridData` → HTTP 200 with `Success:false` and the same message after ≈25 s · trace: not attached (test-results cleared by the next verification run). · Re-verification 2026-12-11 ~14:05–14:10 UTC: verify run 1/3 passed, **0/3 reproduced the error toast** (the 2 failures were `TimeoutError: locator.click` on **Search** after 10 s because the grid's `ajax-loader` overlay intercepted the click in `LocationQuantitiesPage.submitSearch`, i.e. a test-timing problem, not this defect; the passing run returned rows in 27 s) · UI walk-through 14:09 UTC plus 2 more searches: 3/3 `Success:true`, TotalCount 1054, ≈20–21 s, no error message. Recommend `/triage-failures` for the Search-click timing in the page object.
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.7.1 · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: the Master Retailer cannot see sub-retailer stock, which is the main purpose of the page; there is no workaround in the UI (Products at Distribu-HQ fails too, suspected INV-D1).
- Confidence Score: 40%. Not reproduced on re-verification (verify run 0/3 showed the error, 3/3 manual searches succeeded); earlier evidence (exploration, 13:28 verify run 2/3, 13:43 MCP walk) suggests an intermittent, possibly load-related server failure. Keep as draft; expected behaviour is stated in REQ-INV-038.
- Steps UI walk-through: walked verbatim by master_retailer on 2026-12-11 (Playwright MCP); step 3 used the **Select** button in the Distribu-HQ row (the QA-only MiniProfiler panel was blocked, as in the test fixtures, because it intercepts that click). Bug not reproduced on this walk.
- Verification status: Draft
