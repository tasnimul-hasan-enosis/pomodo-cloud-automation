**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0` (footer of the public home page, read 2026-12-14)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Sub Retailer at Evolve searching Customer Payments by a Payment # that contains letters gets every payment instead of "no match"

**Severity:** S4 - Low

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as Sub Retailer 1 (Evolve) with valid credentials
3. Click **Customers** → **Customer Payments**
4. Click **Search** and note the total under the grid
5. Type `99999999` in **Payment #** and click **Search**
6. Replace it with `QA-NOMATCH-99999` in **Payment #** and click **Search**
7. Observe the grid

**Observed Behavior:**

Step 4 shows "Showing 1 - 10 of 231".

Step 5 shows "There are no payments matching your search.", as expected for a number that does not exist.

Step 6 shows "Showing 1 - 10 of 231" again: all payments, as if **Payment #** were empty. The text stays in the field, so the list looks like the result of the search although nothing was filtered. No message says that the value was ignored.

**Expected Behavior:**

A **Payment #** that matches no payment returns "There are no payments matching your search.", whether it contains letters or not. If only numbers are allowed, the field does not accept letters or shows a message instead of listing every payment.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-016/BUG-016-1.png` (after step 6: Payment # "QA-NOMATCH-99999" and the grid still filled; payment rows blurred for privacy)
- `qa/bugs/attachments/BUG-016/BUG-016-2.png` (after step 5: "There are no payments matching your search.")
- `qa/bugs/attachments/BUG-016/BUG-016-3.png` (after step 4: empty Payment #, "Showing 1 - 10 of 231"; payment rows blurred for privacy)
- `qa/bugs/attachments/BUG-016/BUG-016-4.png` (after step 6, full page: "QA-NOMATCH-99999", "Showing 1 - 10 of 231"; payment rows blurred for privacy)

Video(s): `qa/bugs/attachments/BUG-016/BUG-016.mp4` (verification walk of steps 4-7 on 2026-12-14: Search, Payment # "99999999" + Search, "QA-NOMATCH-99999" + Search; payment rows blurred for privacy)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-GRID-002 (an empty result shows its informational message) — qa/standards/; grid GRID-CUS-03 (Customer Payments) in qa/standards/grid-register.md; REQ-CUS-001 / REQ-CUS-005 pattern (search returns the records matching the entered filters). Recorded at exploration in qa/exploration/drift-report-2026-12-14.md (07-CUS-PAY-01 step 3 "needs a decision at triage"); decided here as a defect: the server receives the value and silently drops the filter.
- Linked test case / run: 07-CUS-PAY-01 step 3 · `tests/features/customers/payments-ar-summary.spec.ts:21` · RUN-20261214T103401 failed ("An empty grid must show no data rows (REQ-GRID-002-a)", received 10 rows) · verify run 2026-12-14 ~11:14 UTC (`node scripts/verify-run.mjs`, 3 repeats, no retries): 0/3, same assertion · MCP walk 2026-12-14 ~11:20 UTC (sub_retailer_1, Evolve, isolated browser context): Payment # is a plain text box (no pattern or maxlength); request `GetAllCustomerPayments` with `PaymentNumber=` → TotalCount 231; `PaymentNumber=99999999` → 0 and the no-match text; `PaymentNumber=QA-NOMATCH-99999` → 231 (Success true, no message) · re-run for finalize: taken from the verify run above (0/3 passed, all 3 fail on the defect), not re-run again · finalize MCP walk 2026-12-14 13:39-13:41 UTC (sub_retailer_1, Evolve, 1440x900): steps followed verbatim; step 4 "Showing 1 - 10 of 231"; step 5 "There are no payments matching your search."; step 6 field keeps "QA-NOMATCH-99999", 10 rows, "Showing 1 - 10 of 231", no message. Screenshots and video taken with an evidence-only CSS blur on the payment data cells (customer names, amounts); the no-match message and the "Showing" footer are not blurred · no trace attached: the earlier trace's GetAllCustomerPayments responses contain customer payment records, so it was removed from the attachment list (file `BUG-016-trace.zip` still in the folder, to be deleted by the QA engineer before promotion).
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.8.0 (public home page footer, read 2026-12-14) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: a mistyped payment number shows every payment instead of "no match", which can mislead the user, but nothing is changed and searching with the correct number works.
- Confidence Score: 75%. Re-run fails 3/3 and steps UI-walked verbatim (twice); expected result for a non-numeric value inferred from the search and empty-grid standards, not written for this field (if Payment # is numeric by design, the field should still say so).
- Steps UI walk-through: walked verbatim by sub_retailer_1 on 2026-12-14.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-14
- Promoted from: BUG-DRAFT-017 on 2026-12-14 → BUG-016
