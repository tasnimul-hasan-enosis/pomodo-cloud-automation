**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `Unknown`
- **Browser & Version:** `Google Chrome 159.0.8154.108`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Tech User's Inventory Products search freezes with no error message when the search request fails to reach the server, and Search stays disabled

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as the Tech User of Cake & Wedding Cottage with valid credentials
3. Open **Inventory → Products** and wait until **Search** is enabled
4. Cut the connection for the product search (for example, block the product search request in the browser developer tools, or go offline)
5. Click **Search**
6. Wait about 30 seconds and observe the page
7. Restore the connection and observe **Search** again

**Observed Behavior:**

No error message appears. The grid still shows "Click search to find the matching products." and the **Search** button stays greyed out and cannot be clicked, even after the connection is restored. The user cannot retry until the page is reloaded.

By comparison, when the server answers but reports a failure, the page shows "Unexpected error while fetching product data."

**Expected Behavior:**

When the search cannot reach the server, a friendly error message is shown and the grid is not left half-loaded. After the connection is restored, **Search** is enabled and a new search loads the grid.

**Attachment(s):**

Screenshot(s): `./BUG-DRAFT-018-1.png` (Products about 8 seconds after the blocked search: no message, "Click search to find the matching products.")

Video(s): none yet (the failing automated run has a video in `test-results/`; convert with `npm run videos:convert` before finalizing)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-INV-009 — qa/requirements/inventory.md (search failure handling); expected "friendly error, no half-rendered grid, recoverable" from TC 02-INV-PRD-18. Wording of the message is not specified.
- Linked test case / run: 02-INV-PRD-18 `tests/features/inventory/products.spec.ts:182` · verify run 2026-12-21 (`node scripts/verify-run.mjs …products.spec.ts:182 --repeat-each=3 --workers=1`): failed 3/3 waiting for "Unexpected error while fetching product data." · live reproduction 2026-12-21 (Playwright MCP, request aborted: no toast, Search disabled; still disabled ~30 s later with the route removed). Not a test-vs-app mismatch: the same toast does appear for an HTTP 200 `Success:false` response (inventory.locators.md), so the expected message exists; only the aborted-request path lacks it. Possible root cause: the page's `activelyFetching` flag (Search `disabled` binding) is cleared only in the success/`Success:false` handlers, not on transport failure.
- Environment and build: qa · https://qa.pomodocloud.com · build Unknown · Google Chrome 159.0.8154.108 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: the user is stuck on the page with no feedback, but a page reload restores Search (workaround); no data is lost. Real network drops are less common than server errors.
- Confidence Score: 80%. Reproduced 3/3 by the automated test and once live by one role (Tech User) with a screenshot; failure was simulated by aborting the request, not by a real outage; no video converted yet.
- Steps UI walk-through: steps 4–7 walked on 2026-12-21 via request blocking in Playwright MCP (tech_user); a real offline switch was not tried.
- Verification status: Draft
