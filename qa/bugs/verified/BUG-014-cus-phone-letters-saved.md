**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0` (footer of the public home page, read 2026-12-14)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Tech User at Cake & Wedding Cottage can type letters into a customer's Billing Phone and save them

**Severity:** S4 - Low

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as Tech User (Cake & Wedding Cottage) with valid credentials
3. Click **Customers** → **Customer List** → **Add**
4. Wait until the **Billing Contact Information** fields are shown
5. Create a test record: enter a new, unused **Account Number** `QA-AUTO-<6 digits>` (for example `QA-AUTO-731501`; an Account Number can be used only once), **First Name** `QA-AUTO-F`, **Last Name** `QA-AUTO-L`
6. In **Billing Contact Information**, type `abcxyz` in **Phone**
7. Click **Save & Continue** and wait until the heading "Customer: QA-AUTO-F QA-AUTO-L (QA-AUTO-…)" is shown
8. Reload the page and observe the **Billing Contact Information** → **Phone** field
9. Cleanup (test record): switch **Active** off and click **Save & Continue**

**Observed Behavior:**

**Phone** accepts the letters "abcxyz" as typed; no mask removes them. The customer is saved without any message. After the reload, **Phone** still shows "abcxyz".

The same happens on an existing customer: typing "abcxyz" into **Phone** and clicking **Save & Continue** shows "Successfully updated customer.".

**Expected Behavior:**

**Phone** accepts only characters used in phone numbers (digits and the usual separators), or the save is rejected with a message that the phone number is not valid. Letters are never stored as a phone number.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-014/BUG-014-1.png` (saved record after the reload in step 8: Phone "abcxyz")
- `qa/bugs/attachments/BUG-014/BUG-014-2.png` (automated run: the success message fades out after Save & Continue with Phone "abcxyz")
- `qa/bugs/attachments/BUG-014/BUG-014-3.png` (verification walk 2026-12-14, test record QA-AUTO-731501 after the reload in step 8: Phone "abcxyz")

Video(s): `qa/bugs/attachments/BUG-014/BUG-014.mp4` (verification walk of steps 3-9 on test record QA-AUTO-731501: Add, type "abcxyz" into Phone, Save & Continue, reload, cleanup)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-CUS-015 (customer create/edit rules; phone format not written down) and scenario SC-CUS-043 — qa/analysis/customers.analysis.md ("Expected: rejected or not accepted"); suspected defect CUS-D7 (S4) in qa/exploration/drift-report-2026-12-14.md. The field is `type=tel` with no mask or validation.
- Linked test case / run: 04-CUS-ADD-11 · `tests/features/customers/add-customer.spec.ts:469` in RUN-20261214T103401 (now `:474`) · the run failed earlier at step 1 on an automation issue (SaveCustomer body read after navigation, healed in this triage) · verify runs after the heal (`node scripts/verify-run.mjs`, 3 repeats, no retries): `RUN-20261214T121754` 0/3 and `RUN-20261214T125053` 2 of 3 blocked at the create step by the QA server's SaveCustomer "An unexpected error occurred." (≈30 s server timeout, environment, 12:17-13:16 UTC); the one attempt that got past the create failed at step 2 on this defect: `Phone kept "abcxyz" and the server saved it` (record QA-AUTO-460063, deactivated) · verify `RUN-20261214T132433` (13:24-13:27 UTC, 1 attempt) failed on this defect · finalize verification re-run `RUN-20261214T132952` (`node scripts/verify-run.mjs tests/features/customers/add-customer.spec.ts:474 --project serial-state`, 3 repeats, no retries, 13:29-13:38 UTC): 0/3 passed, all 3 attempts fail at step 2 `Phone kept "abcxyz" and the server saved it` (no server errors) · finalize MCP walk 2026-12-14 13:33-13:35 UTC (tech_user, CWC, 1440x900): typed character by character, Phone kept "abcxyz"; test record QA-AUTO-731501 (`/Customers/Edit/134826`) saved with no message; after the reload Phone = "abcxyz"; deactivated in step 9 ("Successfully updated customer.") · earlier MCP walk 2026-12-14 ~11:15-11:17 UTC (tech_user, CWC): record QA-AUTO-611214 (`/Customers/Edit/134728`) saved with Phone "abcxyz"; after the reload Phone = "abcxyz" (same record as BUG-DRAFT-014) · no trace attached (SaveCustomer responses embed user records, see BUG-009).
- Test data: QA-AUTO-611214 and QA-AUTO-731501 (MCP walks) and the QA-AUTO- records of the verify runs; all deactivated (Customer List, Account # "QA-AUTO", 2026-12-14 13:41 UTC: Active 0, Inactive 97, Both 97).
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.8.0 (public home page footer, read 2026-12-14) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: data-quality issue only; the user sees the wrong value on the record and in the Customer List and can correct it, and no flow is blocked.
- Confidence Score: 85%. Re-run fails 3/3 on the defect and steps UI-walked verbatim; expected behaviour inferred from the analysis scenario and common web conventions, no written product rule.
- Steps UI walk-through: walked verbatim by tech_user on 2026-12-14.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-14
- Promoted from: BUG-DRAFT-015 on 2026-12-14 → BUG-014
