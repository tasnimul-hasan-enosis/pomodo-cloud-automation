**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0` (footer of the public home page, read 2026-12-14)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Sub Retailer at Evolve opening Accounts Receivable Summary or Customer Payments is told there are no customers or payments "in the system yet" although Search then lists them

**Severity:** S4 - Low

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as Sub Retailer 1 (Evolve) with valid credentials
3. Click **Customers** → **Accounts Receivable Summary**
4. Without clicking anything, wait a few seconds and observe the grid
5. Click **Search** and observe the grid
6. Click **Customers** → **Customer Payments**
7. Without clicking anything, wait a few seconds and observe the grid
8. Click **Search** and observe the grid

**Observed Behavior:**

On **Accounts Receivable Summary** the grid says "There are no customers in the system yet." when the page opens. After **Search** it lists customers: "Showing 1 - 10 of 39".

On **Customer Payments** the grid says "There are no payments in the system yet." when the page opens. After **Search** it lists payments: "Showing 1 - 10 of 231".

The opening text tells the user that the company has no customers or no payments, which is not true.

**Expected Behavior:**

Before the first search, the grid tells the user to search (for example "Click search to find the matching customers." / "… payments."), as the Customer List does. "There are no … in the system yet." is shown only when the company really has no customers or no payments.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-012/BUG-012-1.png` (Accounts Receivable Summary on open, earlier capture)
- `qa/bugs/attachments/BUG-012/BUG-012-2.png` (Customer Payments on open, earlier capture)
- `qa/bugs/attachments/BUG-012/BUG-012-3.png` (Accounts Receivable Summary after step 4, walk-through 2026-12-14)
- `qa/bugs/attachments/BUG-012/BUG-012-4.png` (Customer Payments after step 7, walk-through 2026-12-14)

Video(s): `qa/bugs/attachments/BUG-012/BUG-012.mp4` (steps 3–8)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-GRID-002 (b: the message reflects the reason the grid is empty) — qa/standards/grid-standards.md; grids GRID-CUS-04 (Accounts Receivable Summary) and GRID-CUS-03 (Customer Payments) in qa/standards/grid-register.md. Suspected defect CUS-D4 in qa/exploration/drift-report-2026-12-14.md (AR Summary). Customer Payments added by this triage. **Related to BUG-007** (Inventory → Vendors shows "There are no vendors in the system yet." on open although 143 vendors exist — same wording pattern, probably the same shared grid code). Kept as a separate draft as instructed by the triage caller; `/finalize-bug-report` may decide to append it to BUG-007 instead. REQ-GRID-002-b lets situations share a message, so the exact wording is the team's expectation, not a product document.
- Linked test case / run: 08-CUS-ARS-01 `tests/features/customers/payments-ar-summary.spec.ts:40` (annotation "Suspected defect CUS-D4"; does not assert the pre-search text and passed) · 07-CUS-PAY-01 `tests/features/customers/payments-ar-summary.spec.ts:15` failed in RUN-20261214T072956 and 0/3 in the verify run, but on its **step 2** (10 data rows after Search, test-data precondition "no customer payment exists" no longer true; see the triage log), not on this text · MCP 2026-12-14 ~07:42–07:43 UTC (sub_retailer_1, Evolve): AR Summary on open "There are no customers in the system yet." → Search "Showing 1 - 10 of 39"; Customer Payments on open "There are no payments in the system yet." → Search `GetAllCustomerPayments` TotalCount 231 (Evolve 212, Distribu-Houston 19; dated 2022–2023), "Showing 1 - 10 of 231" · finalize verify run 2026-12-14 (`node scripts/verify-run.mjs`, 3 repeats, no retries): neither linked test asserts this defect; 08-CUS-ARS-01 (:40) passed 3/3; 07-CUS-PAY-01 (:15) failed 3/3 on "An empty grid must show no data rows (REQ-GRID-002-a)" after Search (test-data precondition, as above). Note: 07-CUS-PAY-01 step 2 expects "There are no payments in the system yet." **on load**, i.e. it encodes the text this draft reports as wrong; flag it for `sync-test-cases` / triage if this bug is accepted · UI walk-through 2026-12-14 ~08:16 UTC (sub_retailer_1, Evolve): AR Summary on open "There are no customers in the system yet." (still after 5 s) → Search "Showing 1 - 10 of 39"; Customer Payments on open "There are no payments in the system yet." (still after 5 s) → Search "Showing 1 - 10 of 231" · trace: none.
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.8.0 (footer, read 2026-12-14) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: wrong wording only; the data appears as soon as the user clicks Search, nothing is lost, but the opening text can make a user believe the company has no customers or payments.
- Confidence Score: 85%. Reproduced every time (exploration, triage and verification) and steps UI-walked verbatim; REQ-GRID-002-b requires the message to reflect the reason, but the exact before-search wording is the team's expectation, not written down.
- Steps UI walk-through: walked verbatim by sub_retailer_1 on 2026-12-14.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-14
- Promoted from: BUG-DRAFT-013 on 2026-12-14 → BUG-012
