**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0` (footer of the public home page, read 2026-12-14)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Tech User or Sub Retailer whose first Customer List or Prospect List search finds nothing still sees "Click search or select a letter to find the matching customers." instead of a no-results message

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as the Tech User of Cake & Wedding Cottage with valid credentials
3. Click **Customers** → **Customer List**
4. Before any other search, type "QA-NOMATCH-99999" in **Company or Last Name** and click **Search**
5. Wait a few seconds and observe the **Customer Search** grid
6. Clear **Company or Last Name**, click **Search** (rows are listed), then type "QA-NOMATCH-99999" again and click **Search**
7. Observe the **Customer Search** grid
8. Sign out (user menu → **Sign out**) and login as Sub Retailer 1 (Evolve) with valid credentials
9. Click **Customers** → **Prospect List**
10. Before any other search, type "QA-NOMATCH-99999" in **Company or Last Name** and click **Search**
11. Wait a few seconds and observe the **Customer Search** grid on the **Prospects** page

**Observed Behavior:**

After step 4 the grid has no rows and still shows the text from before the search: "Click search or select a letter to find the matching customers." There is no "Showing …" label and no pager, so the user cannot tell whether the search ran or found nothing.

The same happens when the first search uses another filter that finds nothing, for example **Account #** "QA-AUTO".

After step 6, when a search that found customers ran first, the same search correctly shows "There are no customers matching your search."

On the **Prospects** page (steps 9–11) the first search for "QA-NOMATCH-99999" also leaves "Click search or select a letter to find the matching customers." on screen.

**Expected Behavior:**

After any search that finds nothing, including the first one after the page opens, the grid says that nothing matches: "There are no customers matching your search." The "Click search or select a letter…" text is shown only before the first search.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-010/BUG-010-1.png` (Customer List after the first search for "QA-NOMATCH-99999", earlier capture)
- `qa/bugs/attachments/BUG-010/BUG-010-2.png` (Prospects at Evolve after the first search for "QA-NOMATCH-99999", earlier capture)
- `qa/bugs/attachments/BUG-010/BUG-010-3.png` (Customer List after step 5, walk-through 2026-12-14)
- `qa/bugs/attachments/BUG-010/BUG-010-4.png` (Prospects after step 11, walk-through 2026-12-14)

Video(s):
- `qa/bugs/attachments/BUG-010/BUG-010.mp4` (Customer List, steps 3–7, plus the first **Account #** search)
- `qa/bugs/attachments/BUG-010/BUG-010-prospects.mp4` (Prospects, steps 9–11)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-GRID-002 (a, b: an empty grid shows an informational message that reflects the reason) — qa/standards/grid-standards.md; REQ-CUS-005 (search) — qa/analysis/customers.analysis.md. Grids GRID-CUS-01 (Customer List) and GRID-CUS-02 (Prospects) in qa/standards/grid-register.md. The no-match text "There are no customers matching your search." for `QA-NOMATCH-99999` was recorded live on 2026-12-14 (qa/exploration/customers.locators.md → "Empty (no match)", drift-report-2026-12-14.md row 02-CUS-FLT-10). **Covers CUS-D8** from the CRUD exploration (drift-report-2026-12-14.md → "CRUD exploration": first Account # `QA-AUTO` search on a fresh Customer List keeps the before-search text); same symptom, no separate draft. **Related to BUG-007** (Inventory Products / Quick Add / Price Check / Buy Down / Vendors: the same "first search after page open keeps the before-search text" symptom, probably the same shared Knockout grid code). Kept as a separate draft as instructed by the triage caller because the module, roles and screens differ; `/finalize-bug-report` may decide to append it to BUG-007 instead. Also related: BUG-006 (Super User Options), BUG-DRAFT-013 (same grid-message family).
- Linked test case / run: 02-CUS-FLT-10 `tests/features/customers/filters.spec.ts:237` · 05-CUS-PRS-03 `tests/features/customers/prospects.spec.ts:54` · RUN-20261214T072956 (both failed incl. retry: "An empty grid must show its informational message (REQ-GRID-002-a)", cell "There are no customers matching your search." not found) · verify run 2026-12-14 ~07:36–07:39 UTC: both 0/3 passing · finalize verify run 2026-12-14 ~08:13–08:16 UTC (`node scripts/verify-run.mjs`, 3 repeats, no retries): 02-CUS-FLT-10 failed 3/3, 05-CUS-PRS-03 failed 3/3, same assertion · UI walk-through 2026-12-14 ~08:13–08:16 UTC: Customer List first search → `POST /Customers/CustomersData` 200, cell still "Click search or select a letter…" after 5 s; after a search with rows the same query showed the no-match text; first Account # "QA-AUTO" search on a fresh page → same symptom; Prospects (Evolve) first search → same symptom. Other no-match tests that search after a search with rows (02-CUS-FLT-11, -13, -18) pass, consistent with the "first search only" pattern · trace removed on promotion: the Customer List responses it held carry user credential fields (see BUG-009) · RUN-20261214T103401 (triage 2026-12-14): 02-CUS-FLT-10 (now `filters.spec.ts:278`) and 05-CUS-PRS-03 failed again incl. retry, same assertion; verify run ~11:14 UTC both 0/3; MCP ~11:14 UTC (tech_user, CWC): first search on a fresh Customer List, Account # "QA-AUTO" + Status Active → 0 rows, grid kept "Click search or select a letter to find the matching customers."; the same query after a search with rows → "There are no customers matching your search.".
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.8.0 (footer, read 2026-12-14) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: the search gives misleading feedback (it looks as if nothing happened); no data is wrong or lost, and the user can work around it by running a search that finds customers first or by trying other filters.
- Confidence Score: 92%. Re-run reproduces 3/3 for both linked tests and steps UI-walked verbatim on both screens; expected message is stated in the team grid standard REQ-GRID-002 and was observed live after a prior search.
- Steps UI walk-through: walked verbatim by tech_user (steps 1–7) and sub_retailer_1 (steps 8–11) on 2026-12-14. Steps 8–11 (Prospect List) were added at verification because the Prospects symptom was described in Observed but had no steps. The QA build's MiniProfiler timing panel (top-left) is an environment artefact and does not affect the steps.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-14
- Promoted from: BUG-DRAFT-011 on 2026-12-14 → BUG-010
