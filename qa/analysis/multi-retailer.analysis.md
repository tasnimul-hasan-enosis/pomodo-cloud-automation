# Requirement Analysis — Pomodo Cloud: Master and Sub-Retailers

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/multi-retailer.md` (derived baseline); background `qa/automation-plan.md` §2.3, §4.1, §4.5, §4.8, §7 |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline, 2026-12-09 (no external version; git: untracked) |
| Overall readiness | 🟡 Ready with open questions (the P0 enablement requirement is confirmed by QA, but its menu path is unknown, so its steps are `[label TBD]` until exploration) |

## 1. Summary
A Master Retailer (company type **HQ**, Distribu-HQ) owns Sub-Retailers (type **Sub**: Evolve, Distribu-Houston).
By QA decision, sub-retailers are inactive by default and their users cannot sign in until the Master Retailer enables
them; this is the P0 requirement (REQ-RTL-001). The brief also covers login-time company selection for sub-retailer users
(`/Account/SelectRetailer`), the master's own-data scope (no switcher, no aggregated view observed), and sub-retailer data
isolation.

**QA answers 2026-12-09 (plan §7.7–7.9):** Evolve gets its operational modules through the Super User Modules tab
(SETUP-02); Distribu-HQ, Evolve and Cake & Wedding Cottage are safe for `QA-AUTO-` data with cleanup; the sub-retailer
enable **and** disable controls in Distribu-HQ (Q-RTL-001, Q-RTL-002) are located during Stage 3 live exploration.
Isolation is therefore testable once SETUP-02 is applied and `01-RTL-ENA-01` has enabled Distribu-Houston.

## 2. Requirements Inventory
Priority: P0 = release-blocking smoke, P1 = core flow, P2 = secondary, P3 = low. Company scope: Distribu-HQ (`master_retailer`,
code `dishq`), Evolve (`sub_retailer_1`, code `diswh`, account ends "sub2"), Distribu-Houston (`sub_retailer_2`, code `dismn`,
account ends "sub1").

| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-RTL-001 | **QA-confirmed.** When the Master Retailer (Distribu-HQ) enables a Sub-Retailer (e.g. Distribu-Houston), a user of that Sub-Retailer (`sub_retailer_2`) can then sign in successfully. The enable control in Distribu-HQ is located during Stage 3 exploration (QA 2026-12-09, Q-RTL-001); until then the enabling steps are `[label TBD]`. | §2.1, §2.3, §2.4 | **P0** | master_retailer, sub_retailer_2 |
| REQ-RTL-002 | While a Sub-Retailer is inactive, a user of that company cannot sign in: the login page shows *"Your company's account is inactive. If you feel this is incorrect, please call tech support."* and the browser stays on the login page. | §2.2 | **P0** | sub_retailer_2 (and any inactive sub's user) |
| REQ-RTL-003 | Sub-retailers are inactive by default (until enabled by the Master Retailer). Observable baseline in QA: Distribu-Houston is inactive. | §2.1 | P1 | master_retailer, super_user |
| REQ-RTL-004 | In the Super User portal an inactive sub-retailer appears in the Company Listing only with **Active?** = Inactive or Both (not with the default Active). | §2.5 | P1 | super_user |
| REQ-RTL-005 | After sign-in, a sub-retailer user is taken to **Select a Company** (`/Account/SelectRetailer`); the grid shows **Code** and **Name** (e.g. `diswh` / Evolve) with a **Select** action per row. | §3.1 | P1 | sub_retailer_1 (and sub_retailer_2 once enabled) |
| REQ-RTL-006 | Choosing **Select** opens **My Pomodo Dashboard** for that company; the user menu shows "Tech Support Evolve". | §3.2 | P1 | sub_retailer_1 |
| REQ-RTL-007 | While on Select a Company the navbar shows only Home, Support and the user menu (labelled "Tech Support Select a Company"). | §3.3 | P2 | sub_retailer_1 |
| REQ-RTL-008 | The master retailer user goes straight to the dashboard after sign-in (no company selection observed). | §3.4 | P1 | master_retailer |
| REQ-RTL-009 | The master retailer sees its own company data only: **Your Pomodo Account Details** (`/Configuration/Locations`) lists only Distribu-HQ (Code, Name, Address, City, State, # of Registers). | §4.1 | P1 | master_retailer |
| REQ-RTL-010 | **Location Quantities** (`/Inventory/LocationQuantities`, Distribu-HQ only) shows only the "Distribu-HQ Qty on Hand / Qty Committed" columns. (Whether sub columns should appear once subs are active: Q-RTL-003.) | §4.2 | P2 | master_retailer |
| REQ-RTL-011 | No in-app retailer switcher exists in the master's UI (navbar, user menu, pages); company context is chosen only at sign-in. | §4.3 | P2 | master_retailer |
| REQ-RTL-012 | A sub-retailer must not see another sub-retailer's records (lists, search, direct URL by id). Testable after SETUP-02 (Evolve modules) and `01-RTL-ENA-01` (Distribu-Houston enabled): Evolve creates `QA-AUTO-` records (QA-safe), Distribu-Houston only reads. | §4.4 | P1 | sub_retailer_1, sub_retailer_2 |
| REQ-RTL-013 | **R2R Copy Products** (Configuration) offers **Select Retailer to Copy From** for copying products between related retailers (visible for Distribu-HQ and the CWC tech user). | §4.5 | P2 | master_retailer, tech_user |
| REQ-RTL-014 | **Observed 2026-12-09 (not an acceptance criterion):** Evolve (active) had only Home and Support in the navbar; opening `/Inventory/Index` returned HTTP 500 (suspected defect D1, no bug report in this phase). After SETUP-02, Evolve's enabled modules must open without a server error. | §5.1 | P2 | sub_retailer_1 |
| REQ-RTL-015 | The hierarchy in QA is Distribu-HQ = HQ, Evolve = Sub, Distribu-Houston = Sub, with the role keys `master_retailer`, `sub_retailer_1`, `sub_retailer_2`. Evolve's account number ends "sub2" while it is `sub_retailer_1`; mapping to be confirmed (Q-RTL-005). | §1, §6.5 | P2 | all |

## 3. Testable Scenarios
Scenarios that change state are marked **[stateful]** and need a restore step (see §7). Steps with an unknown menu path are
marked `[label TBD — verify in exploration]`.

### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RTL-001 | REQ-RTL-001 | **[stateful, P0]** Precondition: Distribu-Houston inactive. As `master_retailer` enable Distribu-Houston `[menu path/control label TBD — verify in exploration]`; then sign in as `sub_retailer_2`. Restore: set Distribu-Houston back to inactive (Q-RTL-002). | Login succeeds; user lands on Select a Company or the dashboard (to record); no inactive-account message. |
| SC-RTL-002 | REQ-RTL-001, REQ-RTL-003, REQ-RTL-004 | **[stateful]** After SC-RTL-001, as `super_user` search code `dis`, Active? default. | Distribu-Houston is now listed with the default Active filter (state change is visible in the Super User portal). |
| SC-RTL-003 | REQ-RTL-002 | Precondition: Distribu-Houston inactive. Try to sign in as `sub_retailer_2`. | The inactive-account message is shown exactly as in REQ-RTL-002; URL stays `LOGIN_PATH`; no dashboard. |
| SC-RTL-004 | REQ-RTL-003, REQ-RTL-004 | As `super_user`, code `dis`: default Active vs Active? = Inactive vs Both. | Default: Distribu-HQ, Evolve; Inactive: Distribu-Houston; Both: all three. |
| SC-RTL-005 | REQ-RTL-005 | Sign in as `sub_retailer_1`. | `/Account/SelectRetailer` "Select a Company" with a grid of Code and Name: `diswh` / Evolve and a **Select** action. |
| SC-RTL-006 | REQ-RTL-006 | On Select a Company, choose **Select** for Evolve. | Dashboard "My Pomodo Dashboard" opens; user menu reads "Tech Support Evolve". |
| SC-RTL-007 | REQ-RTL-007 | Read the navbar on Select a Company. | Only Home, Support and the user menu "Tech Support Select a Company". |
| SC-RTL-008 | REQ-RTL-008 | Sign in as `master_retailer`. | The dashboard opens directly (no Select a Company). |
| SC-RTL-009 | REQ-RTL-009 | As `master_retailer`, open `/Configuration/Locations`. | Only Distribu-HQ is listed with Code, Name, Address, City, State, # of Registers. |
| SC-RTL-010 | REQ-RTL-010 | As `master_retailer`, open `/Inventory/LocationQuantities`. | Only "Distribu-HQ Qty on Hand" and "Distribu-HQ Qty Committed" quantity columns. |
| SC-RTL-011 | REQ-RTL-011 | As `master_retailer`, inspect navbar and user menu on Home, Products, Orders. | No retailer switcher control on any page. |
| SC-RTL-012 | REQ-RTL-013 | As `master_retailer`, open Configuration > R2R Copy Products (open only, no copy). | Tabs and "Select Retailer to Copy From" are shown. (CWC tech user: same page, scoped to CWC.) |
| SC-RTL-013 | REQ-RTL-015 | As `super_user` open Distribu-HQ, Evolve, Distribu-Houston details (read only). | Types HQ / Sub / Sub and codes `dishq` / `diswh` / `dismn` match; Account # endings are recorded (Q-RTL-005). |
| SC-RTL-014 | REQ-RTL-012 | **[stateful, after SETUP-02 + 01-RTL-ENA-01]** As `sub_retailer_1` (Evolve) create a `QA-AUTO-<runId>` record in a module available to both subs; as `sub_retailer_2` search for it; delete it in teardown. | Record absent from sub 2's list and search (Q-RTL-004, Q-RTL-010). |
| SC-RTL-015 | REQ-RTL-014 | As `sub_retailer_1` read the navbar and Home tiles; open `/Inventory/Index`. | Navbar Home, Support; tile Dashboard only. `/Inventory/Index` outcome is recorded (observed: HTTP 500, suspected D1); not asserted as correct. |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RTL-016 | REQ-RTL-002 | With the sub-retailer inactive, enter a correct e-mail with a wrong password, and a non-existent e-mail. | Messages are compared with the inactive-account message; the inactive-account message must not appear for a wrong password (and the difference is a possible information leak, Q-RTL-008). |
| SC-RTL-017 | REQ-RTL-002 | After a refused login as an inactive sub user, open `/` directly. | Redirected to login; no session established. |
| SC-RTL-018 | REQ-RTL-001 | As `sub_retailer_1` (Sub) and as CWC `tech_user`, look for / open the enablement control (path TBD). | Not available or denied (sub-retailers/other companies cannot enable companies). Blocked by Q-RTL-001 and Q-RTL-007. |
| SC-RTL-019 | REQ-RTL-012 | **[after SETUP-02 + 01-RTL-ENA-01]** As `sub_retailer_2` open a sub-retailer-1 `QA-AUTO-` record URL by id. | Not found or denied; no data of sub 1 shown. |
| SC-RTL-020 | REQ-RTL-012 | **[after SETUP-02 + 01-RTL-ENA-01]** As `sub_retailer_1` search for a record owned by sub 2 (Distribu-Houston is read-only; use an existing record identified in Stage 3). | No result. |
| SC-RTL-021 | REQ-RTL-005 | (implicit C2) Not signed in, open `/Account/SelectRetailer`. | Redirect to login; no company list shown. |
| SC-RTL-022 | REQ-RTL-005, REQ-RTL-006 | As `sub_retailer_1` after sign-in, open `/` without choosing a company. | Behaviour recorded (redirect to Select a Company, error or dashboard); Q-RTL-009. |
| SC-RTL-023 | REQ-RTL-009 | As `master_retailer`, search Account Details by Company Code `dis` / Name `Evolve` and `Houston`. | Only Distribu-HQ (or none for sub names); sub-retailer records are not exposed. |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RTL-024 | REQ-RTL-001 | **[stateful]** Enable Distribu-Houston, then disable it again; try to sign in as `sub_retailer_2`. | Login refused again with the inactive-account message; restore is the same operation. |
| SC-RTL-025 | REQ-RTL-001 | **[stateful]** Enable an already enabled sub-retailer (double click / repeat). | No error and no duplicate state; one enabled sub-retailer. |
| SC-RTL-026 | REQ-RTL-001, REQ-RTL-002 | **[stateful]** While `sub_retailer_2` has an open session, the master disables Distribu-Houston; user clicks a link. | Behaviour recorded (session ended, still valid or error); Q-RTL-006. |
| SC-RTL-027 | REQ-RTL-005 | (implicit F1/F2, related to suspected D5) Operate Select a Company using only the keyboard (Tab, Enter). | Select is focusable and operable; today expected to fail (anchor without `href`/role). Recorded as a risk; no bug draft. |
| SC-RTL-028 | REQ-RTL-006 | Refresh the dashboard after Select; press browser Back. | Dashboard stays on Evolve after refresh; Back behaviour is recorded. |
| SC-RTL-029 | REQ-RTL-005, REQ-RTL-011 | Sign out and sign in again as `sub_retailer_1`. | Select a Company is shown on each login (company chosen at login, no switcher). |
| SC-RTL-030 | REQ-RTL-005 | Open the same `sub_retailer_1` in two isolated contexts, select Evolve in both. | Both sessions work (concurrent sessions verified only for super_user; Q-RTL-009 records outcome). |
| SC-RTL-031 | REQ-RTL-003, REQ-RTL-001 | As `super_user` view the **Enabled** and **Active** toggles on the Details tab of Evolve (Active) and Distribu-Houston (inactive); no clicks. | Toggle states are recorded; shows which toggle represents "inactive" (Q-RTL-007). |
| SC-RTL-032 | REQ-RTL-010 | **[stateful, after SC-RTL-001]** Open Location Quantities as `master_retailer` with Distribu-Houston enabled. | Records whether a Houston quantity column appears (Q-RTL-003); no assertion until answered. |
| SC-RTL-033 | REQ-RTL-013 | Open the **Select Retailer to Copy From** list (as master and CWC tech; no copy). | The list content is recorded (related retailers only? Q-RTL-012); no copy is performed. |
| SC-RTL-034 | REQ-RTL-001 | **[stateful]** Enable Distribu-Houston then, within the same run, refresh `.auth/sub_retailer_2` session through the normal login. | Session saved after activation; later tests can reuse; the setup step handled inactive state (skip with annotation). |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields (login) | Partly (login form) | No | Covered by the auth tests; not in this brief |
| A9 Server-side validation errors | Yes (inactive message) | Yes (REQ-RTL-002) | SC-RTL-003, SC-RTL-016 |
| A8 Double-submit | Yes (enable action) | No | SC-RTL-025 |
| B1 Empty state | Partly (Select a Company with no company) | No | Q-RTL-009 |
| B2 Loading state | Low | No | Not scheduled |
| B3 Error state | Yes (Evolve 500) | Observed (REQ-RTL-014) | SC-RTL-015, Q-RTL-004 |
| B6 Success feedback after enabling | Yes | No | SC-RTL-001, Q-RTL-001 |
| B7 Disabled vs hidden controls | Yes (no switcher, Evolve navbar) | Yes (REQ-RTL-011) | SC-RTL-011, SC-RTL-015 |
| C1 Each role sees permitted menus | Yes | Yes (REQ-RTL-007, -009, -014) | SC-RTL-007, SC-RTL-009, SC-RTL-015 |
| C2 Direct URL blocked | Yes | Partly (REQ-RTL-012) | SC-RTL-017, -019, -021, -022 |
| C3 IDOR across sub-retailers | **Yes (core)** | Yes (REQ-RTL-012), after SETUP-02 + 01-RTL-ENA-01 | SC-RTL-014, -019, -020 |
| C4 Logout / back button | Yes | No | SC-RTL-028, -029 |
| C5 Session expiry | Yes (after disabling) | No | SC-RTL-026, Q-RTL-006 |
| C6 Login lockout / rate limiting | Yes (inactive login repeated) | No | Auth tests; message disclosure in Q-RTL-008 |
| C7 Passwords masked / not in URL | Out of scope here | No | Covered in auth |
| C8 Concurrent sessions | Yes | No | SC-RTL-030 |
| D1 Back/forward | Yes | No | SC-RTL-028 |
| D2 Refresh | Yes | No | SC-RTL-028 |
| D3 404 unknown route | Partly | No | SC-RTL-019 (record id not found) |
| D4 Active nav item | Low | No | Not scheduled |
| D5 External links | No | n/a | — |
| E1-E5 Responsive/browsers | Unknown | No | Q-RTL-013 |
| F1 Keyboard | Yes (Select a Company) | No | SC-RTL-027 |
| F2 Labels | Yes | No | Via role/label discovery in exploration |
| F5 Dialogs | No | n/a | — |
| F6 Errors announced | Yes (inactive message) | No | Not scheduled (inspect role="alert" in exploration) |
| F7 Page titles | Yes ("Select a Company", dashboard) | Partly | SC-RTL-005, SC-RTL-006 |
| G1 Update reflected everywhere | **Yes** (enable reflects in Super User listing) | Partly | SC-RTL-002 |
| G2 Search | Yes (Account Details filters) | No | SC-RTL-023 |
| G4 Persistence after refresh / re-login | Yes (enabled state) | No | SC-RTL-024 |
| I4 Console errors | Yes | No | Known noise (plan §4.5) |
| J1 Spelling / terminology | Yes (Master vs HQ; Sub vs Sub-Retailer) | No | Not scheduled |
| J4 Notifications | Unknown (e-mail to sub on enable) | No | Q-RTL-006 |

## 5. Ambiguities & Missing Details  ⚠️
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-RTL-001 | REQ-RTL-001 | Menu path and control (label, type) that the Master Retailer uses in Distribu-HQ to enable a sub-retailer; which master role (tech user, admin) can do it; what feedback follows. It was not found read-only in Configuration, Users, Company Details, Your Pomodo Account Details. | The P0 test cannot be automated; steps carry `[label TBD]`. If the enable action lives only in the Super User portal, the requirement itself changes. | Requirement confirmed by QA; controls located during Stage 3 exploration of Distribu-HQ (QA 2026-12-09). Steps TBD until then. | PO / QA | Scheduled — Stage 3 |
| Q-RTL-002 | REQ-RTL-001 | Restore rule: should Distribu-Houston be disabled again after the activation test? Who may toggle it back? | Leaving it active makes the next run's SC-RTL-001/003 precondition false (shared state); leaving it inactive blocks isolation tests. | Restore to inactive after each P0 run with the Distribu-HQ disable control (located in Stage 3), with a pre-check of the starting state. | PO / QA | Scheduled — Stage 3 |
| Q-RTL-003 | REQ-RTL-010 | Should the master see sub-retailer data (e.g. per-location quantities, other records) once subs are active? | Without it the roll-up test is a guess; only own-data was observed. | Own data only, as observed. | PO | Open |
| Q-RTL-004 | REQ-RTL-012, REQ-RTL-014 | Which modules should Evolve have for isolation tests? What is the expected result of `/Inventory/Index` for Evolve (HTTP 500 observed, suspected D1/D2/D6)? Does an active sub-retailer with no modules suggest a configuration gap? | Isolation tests are blocked; the 500 might be wrongly treated as "access denied". | Answered: Evolve gets operational modules via SETUP-02 (Super User Modules tab); after that a 500 on an enabled module is a failure, not "access denied". | PO / Dev | Answered 2026-12-09 |
| Q-RTL-005 | REQ-RTL-015 | Evolve's account number ends "sub2" but it is `sub_retailer_1` (Houston ends "sub1" and is `sub_retailer_2`): is the mapping intended? | Wrong role/company mapping would flip the owner/outsider roles in isolation tests. | Role key to company mapping as in the brief table. | PO | Open |
| Q-RTL-006 | REQ-RTL-001 | When is enablement effective (immediately for the next login)? Does it also change the sub's user accounts (Active / Web Login Enabled)? What happens to an open session of the sub-retailer when it is disabled? Is any notification sent? | Timing and session handling decide waits, retries and restore design. | Effective on the next login attempt. | Dev | Open |
| Q-RTL-007 | REQ-RTL-001, REQ-RTL-003 | Super User Details has two toggles, **Enabled** and **Active**. Which one means "inactive" in the login message, which one does the Master change, and can the Super User also change it (a possible shortcut for test arrangement)? | The Arrange step of the P0 test and the Super User check may use the wrong control. | None. | PO | Open |
| Q-RTL-008 | REQ-RTL-002 | Should the inactive-account message reveal that a company exists/is inactive, and what do wrong-password and unknown-user attempts show? Is the exact text final? | Account enumeration; exact-text assertions break when copy changes. | Assert the observed text. | PO / Security | Open |
| Q-RTL-009 | REQ-RTL-005 | Why does a user with one company (Evolve) still see Select a Company while the master user does not? What is listed for a user with several companies or none? What if `/` is opened before Select? Are concurrent sessions allowed for sub users? | Intended behaviour vs defect; auth setup depends on it. | As observed. | PO | Open |
| Q-RTL-010 | REQ-RTL-012 | Which entities are shared between master and subs (products, vendors, departments) and which are isolated (customers, orders, users)? | Isolation tests need the expected rule per entity. | None; only "different sub-retailers never see each other's records". | PO | Open |
| Q-RTL-011 | REQ-RTL-005 | Is the **Select** control (an anchor without `href`, no link/button role; suspected D5) expected to be keyboard accessible? | Affects locator strategy (CSS fallback) and accessibility checks. | Test uses a justified CSS locator scoped to the row. | Dev | Open |
| Q-RTL-012 | REQ-RTL-013 | Which retailers appear in "Select Retailer to Copy From" and may be copied from? Is a sandbox retailer available to test an actual copy (destructive)? | Copy changes data in the target company; cannot be reversed easily. | Target companies are QA-safe (2026-12-09); open the page and list only until a copy limited to `QA-AUTO-` products can be undone. | PO | Partly answered 2026-12-09 |
| Q-RTL-013 | NFR | Are tablets/mobile and Firefox/WebKit in scope for login and company selection? | Responsive/cross-browser scope. | Desktop Chromium only. | PO | Open |

## 6. Out of Scope / Not Testable
- Master roll-up of sub-retailer data — no aggregated view observed and the rule is not defined (Q-RTL-003).
- Actual product copy via R2R Copy Products — target companies are QA-safe (2026-12-09), but a copy cannot yet be limited to `QA-AUTO-` products and undone; list only until Stage 3 shows a selective copy (Q-RTL-012).
- Creation of new sub-retailers and their default state (REQ-RTL-003 is checked only on the existing Distribu-Houston).
- Suspected defects D1-D6 (plan §4.6) are not drafted as bugs; relevant here: D1/D2 (Evolve 500 with detailed error page), D5 (Select without role), D6 (Evolve no modules).

## 7. Risks & Test Approach Notes
1. **The P0 test changes shared state:** enabling Distribu-Houston (SC-RTL-001/024/025/026/032/034) changes a company that other tests, the Super User listing assertions (SC-RTL-004, SC-SU-006 and SC-SU-037 expect it inactive) and `auth.setup.ts` all depend on. Run it serially (`serial-state`/`@retailer-switch`), record the starting state, restore Distribu-Houston to inactive in `finally`/`afterEach` (Q-RTL-002) and verify the restore. A failed restore leaves read-only tests with a wrong precondition.
2. **P0 is automated after Stage 3 locates the controls (Q-RTL-001/002, QA 2026-12-09):** the enable and disable controls are found in Distribu-HQ during live exploration. Keep `[label TBD]` steps until then; do not guess locators.
3. **`auth.setup.ts` and `sub_retailer_2`:** login fails while the company is inactive; setup must skip it with an annotation, and the P0 test must create the session after activation. Session files for a disabled company become invalid after restore.
4. **Evolve as isolation partner:** on 2026-12-09 it had no modules and HTTP 500 on `/Inventory/Index` (suspected D1/D2), "Select" without a role (D5). After SETUP-02 Evolve is the owner side of isolation tests (creates `QA-AUTO-` records); Distribu-Houston (`sub_retailer_2`) is only the read-only outsider. Isolation TCs depend on SETUP-02 and `01-RTL-ENA-01`.
5. **Company selection at login:** the Select action is an anchor without `href` and cannot be found by `getByRole`; a CSS fallback scoped to the row is required, with a justification comment.
6. **Information disclosure:** the inactive-account text and the detailed 500 page may leak information; record, do not file.
7. **Environment:** expired TLS certificate (`ignoreHTTPSErrors`), slow Super User pages, MiniProfiler overlay, console noise.
