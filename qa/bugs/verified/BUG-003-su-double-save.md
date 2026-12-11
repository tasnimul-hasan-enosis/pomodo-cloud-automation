**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (footer "Version: 1.0.7.1" on the signed-out Welcome page)
- **Browser & Version:** `Google Chrome 158.0.8127.108`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Super User double-click on Save Modules in a company's Modules tab saves the module selection twice

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Click **Login**, sign in as the Super User with valid credentials and click **Log in**
3. On the **Company Listing**, type "Cake & Wedding Cottage" in **Name**, click **Search** and click the company name "Cake & Wedding Cottage"
4. Click the **Modules** tab and wait until the module sections (Reports, Core Modules, …) are shown
5. Open the browser's developer tools → **Network** and filter by "SaveRetailerModules"
6. Without changing any module selection, scroll to the bottom and double-click **Save Modules**
7. Observe the **Network** list and the page that opens
8. Open "Cake & Wedding Cottage" → **Modules** again and observe the selection

**Observed Behavior:**

One double-click on **Save Modules** sends two save requests for the same company, and both finish successfully (status
200). The page then opens the **Company Listing** without any message. The button is not disabled after the first click,
so the second click saves the same selection a second time. The selection stays the same after reopening the
**Modules** tab (69 selected items before and after), and no error is shown.

**Expected Behavior:**

One double-click on **Save Modules** saves the module selection once. The button ignores further clicks while the save
is running (for example it is disabled or shows that it is saving), so only one save request is sent. The selection is
unchanged after reopening the **Modules** tab, and no error is shown.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-003/BUG-003-1.png` (automated re-run: Modules tab after the double save, selection unchanged)
- `qa/bugs/attachments/BUG-003/BUG-003-2.png` (manual check 2026-12-10: **Save Modules** button at the bottom of the Modules tab)

Video(s): `qa/bugs/attachments/BUG-003/BUG-003.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-SU-020 (P1) — qa/requirements/super-user-portal.md §5.3 (Save Modules saves the module selection) via scenario SC-SU-045 (qa/analysis/super-user-portal.analysis.md, implicit coverage checklist A8 "Double-submit"). No written rule on double-click; expected behaviour from the checklist and common web conventions.
- Linked test case / run: 04-SU-MOD-05 · `tests/features/super-user/modules-tab.spec.ts:141` (project serial-state, tag @cascade, annotation `bug: BUG-003`; test "04-SU-MOD-05: Double-click on Save Modules saves once"; asserts one POST /Admin/SaveRetailerModules and stays failing while the defect exists) · failed in RUN-20261210T130204 and in every earlier recorded run · triage verify-run 2026-12-10 (`--project serial-state`): failed 3/3; finalize verification re-run 2026-12-10: failed 3/3 again ("Expected: 1, Received: 2"; selection unchanged, no server error). Playwright MCP 2026-12-10: 2 POST requests to /Admin/SaveRetailerModules/191, both 200; selection identical before/after (69 items). No trace attached (QA instruction: traces contain cookies/sign-in traffic).
- Environment and build: qa · https://qa.pomodocloud.com · 1.0.7.1 · Google Chrome 158.0.8127.108 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale: duplicate submission of the same data; in all checks the stored selection stayed correct and no error appeared. A workaround exists (click once). Risk: duplicate server work, and if the two saves ever differ in content or order the last one wins.
- Confidence Score: 85%. Re-run 3/3 twice and steps UI-walked verbatim on 2026-12-10; expected behaviour inferred from checklist A8 (double-submit), no written rule on double-click.
- Steps UI walk-through: walked verbatim by super_user on 2026-12-10 (Cake & Wedding Cottage, no module selection changed). Step 7: Network list showed two POST SaveRetailerModules/191 requests, both 200, then the Company Listing with no message. Step 8: selection unchanged (69 selected items before and after, identical list); no error shown.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-10
- Promoted from: BUG-DRAFT-003 on 2026-12-10 → BUG-003
