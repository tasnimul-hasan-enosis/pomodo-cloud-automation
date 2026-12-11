**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (footer "Version: 1.0.7.1" on the signed-out Welcome page)
- **Browser & Version:** `Google Chrome 158.0.8127.108`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** After a retailer user (Cake & Wedding Cottage tech user) clicks Sign out, the old sign-in cookie still signs the browser back in when it is put back

**Severity:** S2 - High

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Click **Login**, sign in as the Cake & Wedding Cottage tech user (Tech Support Cake & Wedding Cottage) with valid credentials and click **Log in**
3. Observe that **My Pomodo Dashboard** opens with the user menu "Tech Support Cake & Wedding Cottage"
4. Open the browser's developer tools → **Application** → **Cookies** → `https://qa.pomodocloud.com` and copy the value of the sign-in cookie `.AspNet.ApplicationCookie` (keep it private; do not paste it into any report)
5. Open the user menu "Tech Support Cake & Wedding Cottage" and click **Sign out**
6. Observe that the Welcome page ("Welcome to Your Pomodo Cloud!") with the **Login** button opens, and that `.AspNet.ApplicationCookie` is no longer listed in developer tools
7. (Control) In the browser address bar, open https://qa.pomodocloud.com/Customers/Index and observe that the sign-in page opens; go back
8. In developer tools → **Application** → **Cookies**, add the cookie `.AspNet.ApplicationCookie` again with the value copied in step 4 (domain `qa.pomodocloud.com`, path `/`)
9. In the browser address bar, open https://qa.pomodocloud.com/Customers/Index again (the Customers page has no link on the signed-out Welcome page, so it is opened by its address)
10. Observe the page that opens

**Observed Behavior:**

After **Sign out** the browser deletes the sign-in cookie, and without it the Customers address correctly opens the sign-in page.
When the same cookie is put back, the app accepts it: the sign-in page is not shown. The browser opens the page with the
tab title "Select a Company", the signed-in navbar (Home, Support and an unnamed user menu), an empty company grid with
the columns "Code" and "Name", and the red message "An unexpected error occurred.". Clicking **Home** opens the same
page again. The server still treats the signed-out cookie as a valid sign-in. In this check no company data was shown,
because the selected company is cleared at sign out.

**Expected Behavior:**

**Sign out** ends the sign-in on the server, not only in the browser. A sign-in cookie from before **Sign out** must no
longer be accepted: opening any page with it sends the user to the sign-in page, and no page for signed-in users
(Select a Company or a module page) is shown until the user signs in again.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-002/BUG-002-1.png` (automated re-run: page shown after the cookie was put back)
- `qa/bugs/attachments/BUG-002/BUG-002-2.png` (manual check 2026-12-10: "Select a Company" with "An unexpected error occurred.")

Video(s): `qa/bugs/attachments/BUG-002/BUG-002.mp4` (dashboard → Sign out → Welcome page → cookie put back → Customers address → "Select a Company"; no developer tools or cookie values are shown)

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-HOME-015 (P0) — qa/requirements/home-navigation.md §2.4 ("Sign out" ends the session; protected pages are no longer accessible without signing in again); QA decision Q-HOME-008 (2026-12-10, qa/analysis/home-navigation.analysis.md): the server must invalidate the sign-in cookie. Observation OBS-017 (qa/observations/observations-log.md), suspected defect in qa/exploration/drift-report-2026-12-10.md.
- Linked test case / run: 02-HOME-NAV-21 · `tests/features/home-navigation/session-cookies.spec.ts:57` (test "02-HOME-NAV-21: Sign-in cookie is not accepted after sign out", tag @security, annotation `bug: BUG-002`; asserts the requirement and stays failing while the defect exists) · failed in RUN-20261210T130204 and in every earlier recorded run · triage verify-run 2026-12-10: failed 3/3; finalize verification re-run 2026-12-10: failed 3/3 again (expected the sign-in page with ReturnUrl=/Customers/Index, received /Account/SelectRetailer). No trace attached: tracing is off for this spec and QA instructed not to attach traces (they record the cookie and sign-in traffic). The cookie is described only by its name; its value appears nowhere in this report, its screenshots, video or logs.
- Environment and build: qa · https://qa.pomodocloud.com · 1.0.7.1 · Google Chrome 158.0.8127.108 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale (security): Sign out does not end the sign-in on the server, so a copied or stolen cookie keeps working after the user signs out (until it expires; 48 h when **Keep me logged in** is checked). Not S1: in every check the company context was cleared and no company data was served ("An unexpected error occurred."); data exposure was not demonstrated.
- Confidence Score: 92%. Re-run 3/3 twice (triage and finalize verification, 2026-12-10) and steps UI-walked on 2026-12-10; expected behaviour explicit in REQ-HOME-015 and QA decision Q-HOME-008.
- Steps UI walk-through: walked verbatim by tech_user on 2026-12-10 in a fresh isolated Playwright MCP context (steps 1-3, 5-7, 9-10 through the UI; steps 4 and 8 — copying the cookie and putting it back — done with the browser-context cookie API instead of developer tools, value never printed or stored). Step 7 (control without the cookie) opened the sign-in page; step 10 showed "Select a Company", empty grid (Code, Name), navbar Home/Support and "An unexpected error occurred.".
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-10
- Promoted from: BUG-DRAFT-002 on 2026-12-10 → BUG-002
