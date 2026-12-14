**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.8.0` (footer of the public home page, read 2026-12-14)
- **Browser & Version:** `Google Chrome 159.0.8154.59`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Tech User at Cake & Wedding Cottage can save a customer whose Billing Email is not an e-mail address ("not-an-email")

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Login as Tech User (Cake & Wedding Cottage) with valid credentials
3. Click **Customers** → **Customer List** → **Add**
4. Wait until the **Billing Contact Information** fields are shown
5. Create a test record: enter a new, unused **Account Number** `QA-AUTO-<6 digits>` (for example `QA-AUTO-731401`; an Account Number can be used only once), **First Name** `QA-AUTO-F`, **Last Name** `QA-AUTO-L`
6. In **Billing Contact Information**, enter **Email** `not-an-email`
7. Click **Save & Continue** and wait until the heading "Customer: QA-AUTO-F QA-AUTO-L (QA-AUTO-…)" is shown
8. Reload the page and observe the **Billing Contact Information** → **Email** field
9. Cleanup (test record): switch **Active** off and click **Save & Continue**

**Observed Behavior:**

The customer is saved without any message about the e-mail. The page shows the new record "Customer: QA-AUTO-F QA-AUTO-L (QA-AUTO-731401)". After the reload, **Email** still shows "not-an-email".

The same happens on an existing customer: entering "not-an-email" and clicking **Save & Continue** shows "Successfully updated customer.".

The **Email Customer** button and e-mailed documents then use an address that cannot receive mail.

**Expected Behavior:**

The save is rejected with a message that the e-mail address is not valid, and the field keeps no invalid value after a reload. Only addresses in the usual name@domain form are saved.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-013/BUG-013-1.png` (Add form after step 6, before saving)
- `qa/bugs/attachments/BUG-013/BUG-013-2.png` (saved record after the reload in step 8: Email "not-an-email")
- `qa/bugs/attachments/BUG-013/BUG-013-3.png` (automated run: the record right after Save & Continue with Email "not-an-email")
- `qa/bugs/attachments/BUG-013/BUG-013-4.png` (verification walk 2026-12-14, test record QA-AUTO-731401 after the reload in step 8: Email "not-an-email")

Video(s): `qa/bugs/attachments/BUG-013/BUG-013.mp4` (verification walk of steps 3-9 on test record QA-AUTO-731401: Add, enter "not-an-email", Save & Continue, reload, cleanup)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-CUS-015 (customer create/edit rules; e-mail format not written down) and scenario SC-CUS-042 — qa/analysis/customers.analysis.md ("Expected: rejected with a validation message"); suspected defect CUS-D6 (S3) in qa/exploration/drift-report-2026-12-14.md. The field is `type=email`, but the save bypasses browser validation and the server has no check.
- Linked test case / run: 04-CUS-ADD-10 · `tests/features/customers/add-customer.spec.ts:424` in RUN-20261214T103401 (now `:429`) · the run failed earlier at step 1 on an automation issue (SaveCustomer body read after navigation, healed in this triage) · verify runs after the heal (`node scripts/verify-run.mjs`, 3 repeats, no retries): `RUN-20261214T121754` 0/3 and `RUN-20261214T125053` 2 of 3 blocked at the create step by the QA server's SaveCustomer "An unexpected error occurred." (≈30 s server timeout, environment, 12:17-13:16 UTC); the one attempt that got past the create failed at step 2 on this defect: "the invalid e-mail must not be saved" (SaveCustomer success with "not-an-email"; record QA-AUTO-248919, deactivated by triage after its cleanup hit the same server error) · verify `RUN-20261214T132433` (13:24-13:27 UTC, 1 attempt) failed on this defect · finalize verification re-run `RUN-20261214T132952` (`node scripts/verify-run.mjs tests/features/customers/add-customer.spec.ts:429 --project serial-state`, 3 repeats, no retries, 13:29-13:38 UTC): 0/3 passed, all 3 attempts fail at step 2 "the invalid e-mail must not be saved" (no server errors) · finalize MCP walk 2026-12-14 13:31-13:32 UTC (tech_user, CWC, 1440x900): test record QA-AUTO-731401 (`/Customers/Edit/134823`) saved with Email "not-an-email", no message; after the reload Email = "not-an-email"; deactivated in step 9 ("Successfully updated customer.") · earlier MCP walk 2026-12-14 ~11:15-11:17 UTC (tech_user, CWC): record QA-AUTO-611214 (`/Customers/Edit/134728`) saved via Save & Continue with Email "not-an-email" (SaveCustomer 200, no message); after the reload Email = "not-an-email" · no trace attached (SaveCustomer responses embed user records, see BUG-009).
- Test data: QA-AUTO-611214 and QA-AUTO-731401 (MCP walks) and the QA-AUTO- records of the verify runs; all deactivated (Customer List, Account # "QA-AUTO", 2026-12-14 13:41 UTC: Active 0, Inactive 97, Both 97).
- Environment and build: qa · https://qa.pomodocloud.com · build 1.0.8.0 (public home page footer, read 2026-12-14) · Google Chrome 159.0.8154.59 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: invalid contact data is stored silently, so e-mail invoices, packing slips and "Email Customer" fail for that customer; the user can correct the address by hand once they notice, so a workaround exists.
- Confidence Score: 85%. Re-run fails 3/3 on the defect and steps UI-walked verbatim; expected rejection inferred from the analysis scenario and common web conventions (field is type=email), no written product rule.
- Steps UI walk-through: walked verbatim by tech_user on 2026-12-14.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-14
- Promoted from: BUG-DRAFT-014 on 2026-12-14 → BUG-013
