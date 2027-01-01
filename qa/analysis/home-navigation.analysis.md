# Requirement Analysis — Sign-in, Home and Navigation (HOME)

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/home-navigation.md` (background: `qa/automation-plan.md` §4.3, §4.5, §4.8, §7) |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline (observed in QA on 2026-12-09, read-only); no document version |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
The brief describes the sign-in page, the dynamic top navbar and user menu, the "My Pomodo Dashboard" home page with
quick tiles, module landing pages, the CWC-only Virtual Terminal page, and session behaviour (Inactivity Warning,
concurrent sessions). Navbar items and tiles differ per company: Cake & Wedding Cottage (CWC, `tech_user` /
`non_tech_user`), Distribu-HQ (`master_retailer`) and Evolve (`sub_retailer_1`). Error behaviour for invalid sign-in,
inactivity timeout length and the "Keep me logged in" effect were not observed and are open questions. Processing a card in
the Virtual Terminal is out of scope.

## 2. Requirements Inventory
| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-HOME-001 | The sign-in page at `LOGIN_PATH` shows the headings "Welcome back" and "Log in to your Pomodo Cloud account", the fields "Email Address" and "Password", a show-password icon button, the checkbox "Keep me logged in", the button "Log in", and the links "Forgot password?" and "Contact support". | §1.1, §1.2 | P1 | unauthenticated (all roles) |
| REQ-HOME-002 | Valid credentials sign the user in and open the role's landing page: retailer users land on "My Pomodo Dashboard" at `/`; the Super User lands on "System Administration" (Super User portal itself is covered in the SU analysis). A user whose login requires company selection (`sub_retailer_1`) reaches `/` after choosing the company on "Select a Company". | §1.3; plan §4.1, §4.5 | P0 | tech_user, non_tech_user, master_retailer, sub_retailer_1, super_user |
| REQ-HOME-003 | A user of an inactive company stays on the login page and sees a message beginning "Your company's account is inactive…". (Detail in the multi-retailer analysis.) | §1.4 | P2 | sub_retailer_2 |
| REQ-HOME-004 | (Implicit, checklist C-series) Invalid credentials or an empty form do not authenticate the user; the user stays on the sign-in page. The message text is not specified (Q-HOME-001, Q-HOME-002). | §1.5, §7.1 | P1 | unauthenticated |
| REQ-HOME-005 | The "Forgot password?" link navigates to `/Account/ForgotPassword`. | §1.2 | P2 | unauthenticated |
| REQ-HOME-006 | The "Contact support" link on the sign-in page leads to an external site (outside the application). | §1.2 | P3 | unauthenticated |
| REQ-HOME-007 | The show-password icon button is available next to the Password field. (Implicit: the password is masked by default; toggle behaviour not described, Q-HOME-007.) | §1.2 | P2 | unauthenticated |
| REQ-HOME-008 | The "Keep me logged in" checkbox is present on the sign-in page. Its effect on session duration is not specified (Q-HOME-004). | §1.2, §7.3 | P3 | unauthenticated |
| REQ-HOME-009 | **Superseded 2026-12-10 (QA decision):** fixed per-company module lists are not tested — Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. | §2.1 | P0 | tech_user, non_tech_user (CWC) |
| REQ-HOME-010 | **Superseded 2026-12-10 (QA decision):** fixed per-company module lists are not tested — Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. | §2.1 | P1 | master_retailer (Distribu-HQ) |
| REQ-HOME-011 | **Superseded 2026-12-10 (QA decision):** fixed per-company module lists are not tested — Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. | §2.1 | P1 | sub_retailer_1 (Evolve) |
| REQ-HOME-012 | Navbar links navigate to: Home → `/`, Reports → `/MyHub/Index`, Customers → `/Customers/Index`, Inventory → `/Inventory/Index`, Orders → `/Orders/Index`, Virtual Terminal → `/VirtualTerminal/ProcessCCTransaction`, Configuration → `/Configuration/Index`. | §2.2 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-HOME-013 | **Out of scope 2026-12-10 (QA decision):** "Support" opens the external Pomodo resources site (Google Sites) outside the application; the Support module and its external link are not automated. | §2.3 | P2 | all retailer roles |
| REQ-HOME-014 | The user menu shows "<user name> <company name>", the user's e-mail, a "Profile" link (`/Manage/Index`) and "Sign out". | §2.4 | P1 | all retailer roles |
| REQ-HOME-015 | "Sign out" ends the session: the user is returned to the sign-in page and protected pages are no longer accessible without signing in again. (Redirect target and back-button behaviour: implicit, Q-HOME-008.) | §2.4 | P0 | all retailer roles |
| REQ-HOME-016 | The Home page shows the current date and time as a heading (format e.g. "Wednesday, December 9th, 2:08:57 AM") and the signed-in user's name. | §3.1 | P2 | tech_user, non_tech_user, master_retailer |
| REQ-HOME-017 | **Superseded 2026-12-10 (QA decision):** fixed per-company module lists are not tested — Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. | §3.2 | P1 | tech_user, non_tech_user, master_retailer, sub_retailer_1 |
| REQ-HOME-018 | Tile targets: Dashboard → `/Home/Dashboard`, Purchase Orders → `/Inventory/PurchaseOrders`, Product Quick Add → `/Inventory/ProductQuickAdd`, POS Z Reports → `/MyHub/ZReports`, User Configuration → `/Configuration/Employees`. | §3.3 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-HOME-019 | Module landing pages open from the navbar: Inventory (`/Inventory/Index`, lists available inventory sub-modules as links), Customers (`/Customers/Index`, page "My Customers"), Configuration (`/Configuration/Index`, collapsible sections), Reports (`/MyHub/Index`, report categories). Content of each is verified in the INV, CUS, CFG and RPT analyses. | §4.1–§4.4 | P1 | tech_user, non_tech_user, master_retailer |
| REQ-HOME-020 | **Updated 2026-12-10 (live):** the Virtual Terminal page "Pomodo Virtual Credit Card Terminal" (opened from the **Orders** dropdown) starts with * Transaction Type, * Dollar Amount, Other Charge Rate (%), and the values Other Charge and Total Amount, with buttons **Process** (disabled until a type is chosen) and **Close**; Cardholder Name, Address, Zip Code, Gratuity Amount, Manual, Swipe and Override Duplicate appear only after Process. Automation deferred (QA decision 2026-12-10). | §5.1 | P2 | tech_user, non_tech_user (CWC) |
| REQ-HOME-024 | A session-health overlay (`#health-warning-modal`) shows "Request Taking Too Long" with **Wait** and **Log Out** when the session check fails while a request is pending, and "Connection Problem" with **Close** only when the server cannot be reached; neither changes the page or ends the session unless Log Out is chosen. | §6.3 | P3 | all retailer roles |
| REQ-HOME-021 | Before automatic logout the "Inactivity Warning" dialog appears with the text "You will be logged out in 1 minute due to inactivity. Any unsaved data will be lost." and the buttons Resume and Log Out. | §6.1 | P2 | all retailer roles |
| REQ-HOME-022 | Concurrent sessions for the same user are allowed (a second login does not end the first session). | §6.2 | P2 | all roles |
| REQ-HOME-023 | "Profile" opens the page "My Profile" at `/Manage/Index`. (Page content not explored, Q-HOME-009.) | §2.4 | P3 | all retailer roles |

## 3. Testable Scenarios
### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-HOME-001 | REQ-HOME-001 | Open `LOGIN_PATH` unauthenticated. | Headings "Welcome back" and "Log in to your Pomodo Cloud account", fields "Email Address" and "Password", show-password button, checkbox "Keep me logged in", button "Log in", links "Forgot password?" and "Contact support" are visible. |
| SC-HOME-002 | REQ-HOME-002 | Sign in as `tech_user` (CWC) with valid credentials. | Lands on `/` with the heading "My Pomodo Dashboard". |
| SC-HOME-003 | REQ-HOME-002 | Sign in as `non_tech_user` (CWC). | Lands on `/` with "My Pomodo Dashboard". |
| SC-HOME-004 | REQ-HOME-002 | Sign in as `master_retailer` (Distribu-HQ). | Lands on `/` with "My Pomodo Dashboard". |
| SC-HOME-005 | REQ-HOME-002 | Sign in as `sub_retailer_1` (Evolve); on "Select a Company" choose the company. | After selection the user reaches `/` (My Pomodo Dashboard). |
| SC-HOME-006 | REQ-HOME-002 | Sign in as `super_user`. | Lands on "System Administration" (`/Admin/Index`); detail covered by SU. |
| SC-HOME-007 | REQ-HOME-005 | Click "Forgot password?". | Browser navigates to `/Account/ForgotPassword`. |
| SC-HOME-008 | REQ-HOME-006 | Activate "Contact support" (check href / new tab only; no third-party interaction). | Link targets an external site; the app session is not affected. |
| SC-HOME-009 | REQ-HOME-007 | Click the show-password icon button after typing a password. | Password field reveals/hides the typed value (behaviour to confirm, Q-HOME-007). |
| SC-HOME-014 | REQ-HOME-012 | Click each navbar link as `tech_user` (Home, Reports, Customers, Inventory, Virtual Terminal, Configuration). | URL matches the mapped route and the page renders without an error page. |
| SC-HOME-015 | REQ-HOME-012 | As `master_retailer`, click Orders. | URL is `/Orders/Index`, page title "Orders". |
| SC-HOME-017 | REQ-HOME-014 | Open the user menu as `tech_user`. | Shows "Tech Support" + "Cake & Wedding Cottage", the e-mail, "Profile" and "Sign out". |
| SC-HOME-018 | REQ-HOME-014 | Open the user menu as `non_tech_user` and `master_retailer`. | Shows the user name + company ("Cathy C" / Cake & Wedding Cottage; "Tech Support" / Distribu-HQ), e-mail, Profile, Sign out. |
| SC-HOME-019 | REQ-HOME-015 | Click "Sign out". | Session ends; sign-in page is shown. |
| SC-HOME-020 | REQ-HOME-016 | Open Home as `tech_user`. | A date/time heading in the observed format and the user's name are shown (assert pattern, not an exact time). |
| SC-HOME-024 | REQ-HOME-018 | Click each tile as `tech_user` (Dashboard, Purchase Orders, Product Quick Add, POS Z Reports, User Configuration). | Navigates to `/Home/Dashboard`, `/Inventory/PurchaseOrders`, `/Inventory/ProductQuickAdd`, `/MyHub/ZReports`, `/Configuration/Employees` respectively. |
| SC-HOME-025 | REQ-HOME-019 | Open each module landing page (Inventory, Customers, Configuration, Reports) as `tech_user`. | Each opens at its route; Customers shows the title "My Customers"; Configuration shows collapsible sections; Reports shows report categories; Inventory lists sub-module links. |
| SC-HOME-026 | REQ-HOME-019 | Open Inventory, Customers, Configuration, Reports as `master_retailer`. | Each opens at its route without an error page. |
| SC-HOME-027 | REQ-HOME-020 | Open Virtual Terminal as `tech_user` (do NOT press Process). | The heading and all listed fields and buttons are visible; fields Transaction Type and Dollar Amount are marked with *. |
| SC-HOME-028 | REQ-HOME-021 | Trigger/wait for the Inactivity Warning (or force via test hook if available), click Resume. | Dialog closes, session continues, current page is unchanged. |
| SC-HOME-029 | REQ-HOME-021 | Trigger the Inactivity Warning, click Log Out. | User is signed out and sent to the sign-in page. |
| SC-HOME-030 | REQ-HOME-022 | Sign in as the same user in two isolated browser contexts. | Both sessions remain usable (second login does not log out the first). |
| SC-HOME-031 | REQ-HOME-023 | Click Profile in the user menu. | Opens `/Manage/Index` with the page title "My Profile". |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-HOME-040 | REQ-HOME-004 | Sign in with a valid e-mail and a wrong password. | User is not authenticated and stays on the sign-in page. Message text: Q-HOME-001 (not asserted until answered). |
| SC-HOME-041 | REQ-HOME-004 | Sign in with an unknown e-mail. | Not authenticated; stays on the sign-in page. The message must not reveal whether the account exists (to confirm, Q-HOME-001). |
| SC-HOME-042 | REQ-HOME-004 | Submit the sign-in form with both fields empty (implicit, A1). | Not authenticated; message/focus behaviour per Q-HOME-002. |
| SC-HOME-043 | REQ-HOME-004 | Submit with only the e-mail filled, then only the password filled. | Not authenticated; per-field behaviour per Q-HOME-002. |
| SC-HOME-044 | REQ-HOME-003 | Sign in as `sub_retailer_2` while Distribu-Houston is inactive. | Stays on the login page with "Your company's account is inactive. If you feel this is incorrect, please call tech support." |
| SC-HOME-045 | REQ-HOME-015 | After "Sign out", press the browser Back button and also open `/` directly. | Protected content is not shown; the user is redirected to sign-in (C4). |
| SC-HOME-046 | REQ-HOME-012 | Unauthenticated, open `/Customers/Index` and `/Configuration/Index` directly. | Page is not shown; redirect to sign-in (observed pattern: `ReturnUrl` parameter, Q-HOME-010). |
| SC-HOME-048 | REQ-HOME-004 | Sign in with a special-character / script payload in the e-mail field (A6), e.g. `<script>` text. | Not authenticated; the payload is not executed or rendered unescaped in any message. |
| SC-HOME-049 | REQ-HOME-012 | Open an unknown route (e.g. `/DoesNotExist`) while signed in (D3). | A non-working-page response is shown; exact 404 content not specified (Q-HOME-011). |
| SC-HOME-050 | REQ-HOME-011 | As `sub_retailer_1`, open `/Inventory/Index` directly. | Baseline today is an HTTP 500 (suspected defect D1, risk only). Expected behaviour per Q-HOME-006; do not assert a pass until answered. |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-HOME-060 | REQ-HOME-002 | Double-click "Log in" with valid credentials (A8). | A single successful sign-in; no error or duplicate-session problem. |
| SC-HOME-061 | REQ-HOME-004 | E-mail with leading/trailing spaces and different letter case (A5, G2). | Behaviour per Q-HOME-012 (trim / case-insensitivity not specified). |
| SC-HOME-062 | REQ-HOME-008 | Sign in with "Keep me logged in" checked vs unchecked, then reuse the session after a browser restart / past the inactivity period. | Session lifetime difference per Q-HOME-004; scenario is exploratory until answered. |
| SC-HOME-063 | REQ-HOME-021 | Leave the app idle until the warning appears and then until the logout countdown ends. | After the countdown the user is logged out (timeout length: Q-HOME-003). Slow; run once, mark manual/serial. |
| SC-HOME-064 | REQ-HOME-012 | Refresh (F5) on Home, a module landing page and the Virtual Terminal (D2). | The same page re-renders; the session stays valid. |
| SC-HOME-065 | REQ-HOME-012 | Navigate Home → Inventory → Customers, then Back / Forward (D1). | Each step shows the expected page and the navbar reflects the current location (D4, to confirm active-item styling in Q-HOME-013). |
| SC-HOME-066 | REQ-HOME-016 | Observe the Home date/time heading for a few seconds (G5). | The time value updates (heading shows a running clock) and the format matches the observed pattern; timezone source per Q-HOME-014. |
| SC-HOME-067 | REQ-HOME-014 | Long user/company name in the user menu (B4). | Text wraps or truncates without breaking the navbar layout (needs a record with a long name; confirm test data). |
| SC-HOME-068 | REQ-HOME-001, REQ-HOME-009 | Complete sign-in and operate the navbar by keyboard only; check labels (F1, F2). | All fields have programmatic labels; focus order is logical; the user menu and navbar items are operable with the keyboard. |
| SC-HOME-070 | REQ-HOME-012 | Sign in through a deep link of a protected page when unauthenticated (C5). | After sign-in the user lands per the return-URL behaviour (Q-HOME-010). |
| SC-HOME-071 | REQ-HOME-002 | Slow login (Super User portal took about 6.5 s; first click exceeded 5 s in discovery). | Sign-in completes; the UI shows no duplicate submission; automation uses an extended navigation timeout. |
| SC-HOME-072 | REQ-HOME-004 | Enter an invalid e-mail format and submit. | "The Email field is not a valid e-mail address." is shown; the form is not posted. |
| SC-HOME-073 | REQ-HOME-015 | Replay the pre-sign-out sign-in cookie after Sign out and open a protected page. | Redirect to the sign-in page; no application page is served. |
| SC-HOME-074 | REQ-HOME-018 | Check the New Order tile on Home without clicking it. | The tile is visible when shown for the company. |
| SC-HOME-075 | REQ-HOME-018 | Click the Dashboard tile. | `/Home/Dashboard` opens with the widget panels. |
| SC-HOME-076 | REQ-HOME-024 | Make the server unreachable (client-side route abort) while a request is pending. | "Connection Problem" with Close only; Close keeps the page. |
| SC-HOME-077 | REQ-HOME-024 | Make the session check fail while a request is pending. | "Request Taking Too Long" with Wait and Log Out; Wait keeps the session. |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields | Yes (sign-in) | No | SC-HOME-042, SC-HOME-043; Q-HOME-002 |
| A2 Format validation | Partly (e-mail field) | No | Q-HOME-002 |
| A3 Length limits | Low value | No | Not scheduled; add if limits are documented |
| A5 Whitespace | Yes (e-mail) | No | SC-HOME-061; Q-HOME-012 |
| A6 Special characters | Yes | No | SC-HOME-048 |
| A7 Paste, autofill, password managers | Yes (sign-in) | No | Not scheduled (manual check); noted in Risks |
| A8 Double-submit | Yes (Log in) | No | SC-HOME-060 |
| A9 Server-side validation errors | Yes | No | SC-HOME-040, SC-HOME-041; Q-HOME-001 |
| A10 Unsaved-changes warning | Not applicable here (Inactivity Warning says unsaved data is lost) | Partially (REQ-HOME-021) | Covered in CFG/CUS forms |
| B1 Empty state | Not applicable on Home | — | — |
| B2 Loading state | Yes (slow login) | No | SC-HOME-071 |
| B3 Error state | Yes | No | SC-HOME-049, SC-HOME-050; Q-HOME-011 |
| B4 Long text | Yes (user menu) | No | SC-HOME-067 |
| B6 Success feedback | Not applicable | — | — |
| B7 Disabled vs hidden controls | Yes (module items hidden per company) | Dynamic per company (QA 2026-12-10) | Module visibility is tested by toggle-and-restore (RBAC `05-RBAC-CAS-01`, SU `04-SU-MOD-07`) |
| C1 Role sees permitted menus | Yes | Dynamic per company (QA 2026-12-10) | No fixed list; Tech vs Non-Tech parity in RBAC (SC-RBAC-006) |
| C2 Direct URL to forbidden pages | Yes | No | SC-HOME-046, SC-HOME-050; RBAC analysis |
| C3 IDOR | Not applicable | — | — |
| C4 Logout clears session, back button | Yes | Partially (REQ-HOME-015) | SC-HOME-045; Q-HOME-008 |
| C5 Session timeout / return URL | Yes | Partially (REQ-HOME-021) | SC-HOME-063, SC-HOME-070; Q-HOME-003, Q-HOME-010 |
| C6 Login lockout / rate limiting | Yes | No | Q-HOME-005 (not tested: would lock shared accounts) |
| C7 Password masking, sensitive data | Yes | Partially (REQ-HOME-007) | SC-HOME-009; Q-HOME-007 |
| C8 Concurrent sessions | Yes | Yes (REQ-HOME-022) | SC-HOME-030 |
| D1 Back/forward | Yes | No | SC-HOME-065 |
| D2 Deep links / refresh | Yes | No | SC-HOME-064, SC-HOME-070 |
| D3 404 page | Yes | No | SC-HOME-049; Q-HOME-011 |
| D4 Active nav item | Yes | No | SC-HOME-065; Q-HOME-013 |
| D5 External links safe | Yes (Contact support; Support is out of scope) | Partially (REQ-HOME-006) | SC-HOME-008 (check new tab and `rel`) |
| E1–E4 Responsive | No (desktop web application; out of scope, Q-HOME-015) | — | Not scheduled |
| E5 Cross-browser | Yes (critical flows) | No | Execution-level concern; sign-in and navbar on Chromium/Firefox/WebKit if projects are enabled |
| F1 Keyboard | Yes | No | SC-HOME-068 |
| F2 Labels | Yes | Partially (REQ-HOME-001) | SC-HOME-068; D3/D5 already note label/role defects elsewhere |
| F5 Dialogs trap focus, Esc | Yes (Inactivity Warning) | No | Add to SC-HOME-028/029 as secondary checks; Q-HOME-003 for timing |
| F6 Errors announced | Yes (sign-in errors) | No | Part of SC-HOME-040; not specified |
| F7 Page titles / headings | Yes | Partially | Assert titles in SC-HOME-025, SC-HOME-031 |
| G4 Persistence after refresh / re-login | Partly | No | SC-HOME-062, SC-HOME-064 |
| G5 Date/time formatting | Yes (Home heading) | Partially (REQ-HOME-016) | SC-HOME-066; Q-HOME-014 |
| I1 Page load time | Yes (login observed slow) | No | SC-HOME-071; no numeric target (Q-HOME-016) |
| I2 Slow network | Yes | No | Not scheduled; low priority |
| I3 Offline / network drop | Yes ("Connection Issue" modal exists with Wait / Log Out) | No | Q-HOME-017 |
| I4 Console errors | Yes | No | Known baseline noise: "unload is not allowed" permissions-policy message and MiniProfiler 500; see Risks |
| J1 Spelling / consistency | Yes (labels "Log in", "Sign out", "Log Out") | No | Q-HOME-018 |
| J3 Legal links | Yes | No | None observed on the sign-in page; Q-HOME-018 |

## 5. Ambiguities & Missing Details
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-HOME-001 | REQ-HOME-004 | What message is shown for a wrong password and for an unknown e-mail? | Negative sign-in tests cannot assert the message; user enumeration risk if messages differ. | None; scenarios assert only "not authenticated, stays on sign-in". | PO | Answered 2026-12-10 (live): wrong password and unknown e-mail both show "Invalid login attempt." |
| Q-HOME-002 | REQ-HOME-004 | Behaviour and message for an empty form or a single empty field; invalid e-mail format; field-level vs summary errors; focus after error. | Required-field validation (A1) and accessibility (F6) cannot be verified. | None. | PO | Answered 2026-12-10 (live): client-side "The Email field is required.", "The Password field is required.", "The Email field is not a valid e-mail address." |
| Q-HOME-003 | REQ-HOME-021 | Length of the inactivity timeout and of the warning-to-logout countdown (text says 1 minute). Is it configurable per company? | Test duration and flakiness; automated tests must not be logged out mid-run. | None; tests do not wait for the timeout except one manual/serial case. | PO | Answered 2026-12-09 (page script): warning at 239 idle minutes, logout at 240 |
| Q-HOME-004 | REQ-HOME-008 | What does "Keep me logged in" change (persistent cookie, longer inactivity limit)? | Session-persistence and security expectations are unknown. | None. | PO | Decided 2026-12-10 (QA): assert observed 48 h persistent cookie (checked) vs session cookie (unchecked) |
| Q-HOME-005 | REQ-HOME-004 | Is there lockout / rate limiting after repeated failed sign-ins (C6)? How many attempts? | Testing it could lock the shared QA accounts. | Not tested. | PO / DevOps | Decided 2026-12-10 (QA): server lockout not visible; repeated negative sign-ins use an unknown e-mail; one wrong-password attempt per run (01-HOME-SIN-13, @cascade, retries 0, then a valid sign-in) |
| Q-HOME-006 | REQ-HOME-011 | Is "Home, Support only" the intended navbar for Evolve (`sub_retailer_1`), or a defect (D6: Evolve gets no modules although the QA banner says all modules are allowed)? What should `/Inventory/Index` show for Evolve (D1 returns HTTP 500)? | Baseline for Evolve may be wrong; the 500 page also exposes a detailed error page (D2), a risk only. | Answered: Evolve's operational modules (Inventory, Customers, Orders, Reports, Configuration) are enabled by SETUP-02; its module pages must render without HTTP 500. | PO | Answered 2026-12-09 |
| Q-HOME-007 | REQ-HOME-007 | Is the password masked by default and what does the show-password button do (toggle type, accessible name/state)? | C7/F2 cannot be verified. | Masked by default (implicit). | PO | Answered 2026-12-09 (live): masked by default; the icon toggles plain text (OBS-001) |
| Q-HOME-008 | REQ-HOME-015 | Where does Sign out redirect (sign-in page URL), and is the server session invalidated (back button, reused cookie)? | C4 depends on it. | Sign-in page. | PO | Answered 2026-12-10: Sign out → Welcome page; Back → LOGIN_PATH?ReturnUrl. QA decision: the server must invalidate the sign-in cookie; live it does not (02-HOME-NAV-21, suspected defect) |
| Q-HOME-009 | REQ-HOME-023 | What does "My Profile" (`/Manage/Index`) contain and which actions are allowed (change password, e-mail)? | Not specified; Profile may be a security-relevant area. | Only the title and link are asserted. | PO | Answered 2026-12-10 (live): Personal Information (First/Last Name, Phone, Email) and Change Password |
| Q-HOME-010 | REQ-HOME-012 | Is the user returned to the originally requested URL after sign-in (`ReturnUrl` observed on redirect)? | C5 deep-link behaviour. | None. | PO | Answered 2026-12-10 (live): ReturnUrl is honoured after sign-in |
| Q-HOME-011 | REQ-HOME-012 | What is the expected response for unknown routes (custom 404 page)? | D3. | None. | PO | Decided 2026-12-10 (QA): assert HTTP 404 + "The resource cannot be found." + no stack trace |
| Q-HOME-012 | REQ-HOME-004 | Is the e-mail trimmed and case-insensitive at sign-in? | A5/G2 outcome unknown. | None. | PO | Answered 2026-12-10 (live): case-insensitive; spaces stripped by the browser |
| Q-HOME-013 | REQ-HOME-012 | Does the navbar mark the active item (class/ARIA current)? | D4 cannot be asserted accessibly. | None. | PO | Answered 2026-12-10 (live): CSS class selected-header-menu, no aria-current (OBS-018) |
| Q-HOME-014 | REQ-HOME-016 | Which timezone and locale drive the Home date/time heading (browser, company time zone from Company Details)? | G5; wrong-time bugs would be invisible. | Assert format only. | PO | Answered 2026-12-10 (live): company local time, format "dddd, MMMM Do, LTS" |
| Q-HOME-015 | REQ-HOME-009 | Is Pomodo used on tablets/mobile (is the `mobile` project in scope)? | Decides E-series coverage. | Desktop only. | PO | Closed 2026-12-11: out of scope — Pomodo is a desktop web application; mobile/tablet responsiveness and a `mobile` project are not tested (02-HOME-NAV-19 and SC-HOME-069 removed) |
| Q-HOME-016 | all | Are there page-load time targets (I1)? | "Acceptable time" is not testable otherwise. | None. | PO | Decided 2026-12-10 (QA): no timing assertions (measured sign-in 0.3–0.45 s) |
| Q-HOME-017 | REQ-HOME-021 | When does the "Connection Issue" modal (Wait / Log Out) appear and what does each button do? | It is in the layout but is not described in the brief; network-drop tests (I3) need it. | Not scheduled. | PO | Answered 2026-12-10 (live): "Request Taking Too Long" (Wait / Log Out) and "Connection Problem" (Close); REQ-HOME-024 |
| Q-HOME-018 | REQ-HOME-001 | Is the exact wording consistent ("Log in" vs "Sign out" vs "Log Out") and are legal links (privacy, terms, cookie consent) expected on the sign-in page? | J1/J3. | None. | PO | Decided 2026-12-10 (QA): no wording/legal-link assertions |
| Q-HOME-019 | REQ-HOME-017 | What does the "Dashboard" tile / `/Home/Dashboard` page show, and does "Show Dashboard / Show Quick Links on home page" (user record) change the Home tiles? | Dashboard content is not described in the brief, and the tile set may be user-configurable. | Tile set asserted per company as observed. | PO | Decided 2026-12-10 (QA): assert only that the Dashboard tile opens the widget dashboard |
| Q-HOME-020 | REQ-HOME-014 | Which user/company record with a very long name may be used as test data for the user-menu label? | Long names can break the navbar layout; no safe record is known | None | QA | Open (QA): 02-HOME-NAV-20 stays blocked |
| Q-HOME-021 | REQ-HOME-018 | May automation click the **New Order** tile (it creates a real order) and how is the order removed? | No clean-up exists. | Never clicked. | QA / PO | Decided 2026-12-10 (QA): never click; assert tile presence only (03-HOME-TIL-08) |
| Q-HOME-022 | NFR | Are Firefox and WebKit in scope for any module, or is the suite Chromium only? | Cross-browser scope for every module. | Desktop Chromium only. | PO | Closed 2027-01-01: out of scope for now; Desktop Chromium only, Firefox and WebKit are skipped |

## 6. Out of Scope / Not Testable
- Processing a card in the Virtual Terminal (Process, Swipe, Manual submit, Override Duplicate) — real payment gateway; not automated.
- The navbar **Support** link and its Google Sites "pomodo-resources" site — not automated (QA decision 2026-12-10).
- The external "Contact support" site content — outside the application (only the link target is checked).
- Super User portal pages after login (Company Listing, Modules, Options) — covered by the SU analysis.
- Per-role module visibility matrix, direct-URL denial and permission cascade — covered by the RBAC analysis.
- Company selection and sub-retailer activation flow beyond the sign-in step — covered by the multi-retailer (RTL) analysis.
- Customers, Orders, Inventory, Configuration and Reports page contents — covered by their own analyses.
- Brute-force / lockout testing (C6) — would lock shared QA accounts (Q-HOME-005).

## 7. Risks & Test Approach Notes
- **Inactivity timers:** the "Inactivity Warning" can appear during long runs and log the session out; long-running tests must either keep the session active or handle the dialog (Resume). Any scenario that waits for the timeout is serial/manual.
- **Sign-in is slow:** the login click took longer than 5 s in discovery; `auth.setup.ts` and the sign-in tests need extended navigation waits.
- **sub_retailer_1 (Evolve):** sign-in goes through `/Account/SelectRetailer`, where the "Select" control is an anchor without `href`/role (suspected defect D5, risk only); Evolve has Home and Support only (D6) and `/Inventory/Index` returns HTTP 500 (D1/D2). These are recorded as risks only; no bug drafts.
- **sub_retailer_2** cannot sign in until the Master Retailer enables its company (P0 `01-RTL-ENA-01`); SC-HOME-044 depends on that company being inactive at test time and must not run after the RTL test has enabled it, unless the restore step sets it back (Q-13 in the plan).
- **Shared data / state:** sign-in, navbar and Home checks are read-only. Do not press Process in the Virtual Terminal. Profile changes (if any) would alter shared accounts — not tested.
- **Dynamic content:** the date/time heading changes every second; assert a pattern, never an exact string.
- **Environment noise:** QA has an expired / mismatched TLS certificate (handled by `ignoreHTTPSErrors`), a MiniProfiler widget on every page, console messages ("unload is not allowed", MiniProfiler 500) that should be treated as known baseline when checking console errors (I4).
- **Role scoping:** features are company-specific (QA 2026-12-09). CWC covers `tech_user` / `non_tech_user`; Distribu-HQ covers `master_retailer`; Evolve covers `sub_retailer_1`. Visibility appears to be per user, not a strict role tier (non_tech_user sees an item tech_user does not elsewhere), so navbar assertions are baselines per named user.
- **External links:** verify Contact support by target and opening behaviour only (Support is out of scope); the external site is not stable test ground.
- **Recommended next step:** `/create-test-cases` for `home-navigation` (groups SIN sign-in, NAV navbar/user menu, TIL tiles, LND landing pages, VTM virtual terminal, SES session).
