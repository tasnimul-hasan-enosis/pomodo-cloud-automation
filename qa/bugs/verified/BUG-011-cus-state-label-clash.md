**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0` (footer of the public home page, read 2026-12-14)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Master Retailer at Distribu-HQ clicking the "State" label of the Customer List filters lands in the Price Level dropdown, and the State dropdown has no name for screen readers

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as the Master Retailer with valid credentials
3. On **Select a Company**, click **Select** in the **Distribu-HQ** row
4. Click **Customers** → **Customer List**
5. In the filter panel, click the label **State**
6. Observe which dropdown receives the focus
7. With a screen reader (or the browser's accessibility inspector), move to the **Price Level** and **State** dropdowns and listen to their names

**Observed Behavior:**

Clicking the label **State** puts the focus in the **Price Level** dropdown (options "All", "Base Price"), not in the **State** dropdown (options "All", "AK" … "WY").

A screen reader announces the Price Level dropdown as "Price Level State", and the State dropdown has no name at all, so a screen-reader or voice-control user cannot tell the two filters apart or reach the State filter by its name.

Selecting a state with the mouse still filters the list correctly (for example "TX" returns Texas customers and "MD" returns "There are no customers matching your search.").

**Expected Behavior:**

Each filter is tied to its own label: clicking **State** focuses the State dropdown, the Price Level dropdown is announced as "Price Level" and the State dropdown as "State".

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-011/BUG-011-1.png` (Customer List filter panel at Distribu-HQ after clicking the State label; the focus is on Price Level, earlier capture)
- `qa/bugs/attachments/BUG-011/BUG-011-2.png` (same, after step 5 of the walk-through on 2026-12-14; the focus ring is on Price Level)

Video(s): `qa/bugs/attachments/BUG-011/BUG-011.mp4` (steps 3–6, then State "TX" + Search still filters)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-CUS-003 (filters are labelled / keyboard-operable) — qa/analysis/customers.analysis.md; suspected defect CUS-D2 in qa/exploration/drift-report-2026-12-14.md (rows 02-CUS-FLT-02 a11y and CUS-D2). Cause seen in the page: both selects carry `id="price-level-filter"` and both `<label for>` point at it. Same defect family as the Inventory Products D3 label mismatch named in the drift report. Not a duplicate of any verified bug (BUG-001 … BUG-009 checked; none covers form labels on Customers).
- Linked test case / run: 02-CUS-FLT-02 `tests/features/customers/filters.spec.ts:484` and 02-CUS-FLT-20 `tests/features/customers/filters.spec.ts:539` (annotation "Suspected defect CUS-D2"; the tests find State by its options and **passed** in RUN-20261214T072956, so this draft is from exploration + live evidence, not from a failing test) · MCP 2026-12-14 ~07:44 UTC (master_retailer, Distribu-HQ): DOM has 2 × `select#price-level-filter`, `label[for=price-level-filter]` × 2 ("Price Level", "State"); accessibility snapshot: combobox "Price Level State", State combobox without a name; clicking the "State" label focused the select with options "All", "Base Price" · finalize verify run 2026-12-14 (`node scripts/verify-run.mjs`, 3 repeats, no retries): neither linked test asserts this defect, so the re-run cannot show it; 02-CUS-FLT-20 (:539) passed 3/3; 02-CUS-FLT-02 (:484) **failed** in two runs on an unrelated assertion (line 509: Created At Location options received without "dishq", "dismn", "diswh"; live the options are present, so this looks like the test reading the list before it loads, to be triaged separately) · UI walk-through 2026-12-14 ~08:17 UTC (master_retailer, Distribu-HQ): after clicking the "State" label `document.activeElement` = `select#price-level-filter` with options "All", "Base Price"; 2 × `select#price-level-filter`; both labels `for="price-level-filter"`; accessibility tree: combobox "Price Level State" and an unnamed State combobox; State "TX" + Search → "Showing 1 - 10 of 85" · trace: none.
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.8.0 (footer, read 2026-12-14) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: assistive-technology users cannot identify or reach the State filter by name and the visible label sends keyboard focus to the wrong control; mouse users are unaffected and the filter itself works, so a workaround exists.
- Confidence Score: 85%. Reproduced every time (exploration, triage and verification) and steps UI-walked verbatim; no automated test asserts it, and the "one label per control" expectation comes from common accessibility conventions rather than an explicit written rule.
- Steps UI walk-through: walked verbatim by master_retailer on 2026-12-14 (step 7 used the browser's accessibility tree, which the step allows, not a screen reader). On Select a Company, the QA build's MiniProfiler timing panel (top-left) can cover the "Select" buttons; this is an environment artefact, not part of the defect.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-14
- Promoted from: BUG-DRAFT-012 on 2026-12-14 → BUG-011
