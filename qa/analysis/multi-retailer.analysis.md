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

**QA decisions 2026-12-10 (triage review):** activation = the sub-retailer's own Active + Enabled toggles; linking = Distribu-HQ Sub Retailers toggle (unlinking only hides it from the HQ's Select a Company); Select a Company only for a Master Retailer with ≥1 linked sub; `/Account/SelectRetailer` access by a sub user to other companies is a security defect.

**QA decisions 2026-12-10 (Slice 3 review):** (1) Q-RTL-014 — sub-retailers are enabled/disabled by the **Super User** on the HQ's company page: Distribu-HQ `/Admin/Details/282` → **Details** tab → right-hand **Sub Retailers** section → toggle the sub-retailer → **Save**; the HQ tech user (`master_retailer`) then gets **Select a Company** with Distribu-HQ and every enabled sub-retailer, each with a **Select** button. The HQ portal has no such control. (2) Q-RTL-015 — baseline is Distribu-Houston active and linked; it may be deactivated temporarily only inside `@cascade` (`serial-state`) with a guaranteed `try/finally`/`afterEach` cleanup that re-selects it and saves. (3) REQ-RTL-008..011 updated to the linked Master Retailer state. (4) RBAC cascade may change `non_tech_user` roles with a restore to Manager only (see `rbac-cascade.analysis.md`).

## 2. Requirements Inventory
Priority: P0 = release-blocking smoke, P1 = core flow, P2 = secondary, P3 = low. Company scope: Distribu-HQ (`master_retailer`,
code `dishq`), Evolve (`sub_retailer_1`, code `diswh`, account ends "sub2"), Distribu-Houston (`sub_retailer_2`, code `dismn`,
account ends "sub1").

| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-RTL-001 | **QA-confirmed (revised 2026-12-10, Q-RTL-014/016).** A sub-retailer is activated by the **Super User** on its own company page — Distribu-Houston (`/Admin/Details/283`) → **Details** → **Status** → **Active** and **Enabled** on → **Save**; then a user of that sub-retailer (`sub_retailer_2`) can sign in. Deactivation is the same two toggles off. Linking it to the Master Retailer is a separate control (REQ-RTL-017). The Distribu-HQ portal offers neither control. | §2.1, §2.3, §2.5 | **P0** | super_user, sub_retailer_2 |
| REQ-RTL-002 | While a Sub-Retailer is inactive, a user of that company cannot sign in: the login page shows *"Your company's account is inactive. If you feel this is incorrect, please call tech support."* and the browser stays on the login page. | §2.2 | **P0** | sub_retailer_2 (and any inactive sub's user) |
| REQ-RTL-003 | A sub-retailer is inactive while its own **Active**/**Enabled** toggles are off. QA baseline since 2026-12-10 (Q-RTL-015): Distribu-Houston is **active** and linked; the inactive state is created temporarily in `@cascade` only, with a guaranteed restore. | §2.1, §2.6 | P1 | super_user |
| REQ-RTL-004 | In the Super User portal an inactive sub-retailer appears in the Company Listing only with **Active?** = Inactive or Both (not with the default Active). | §2.5 | P1 | super_user |
| REQ-RTL-005 | **Revised 2026-12-10 (QA decision).** A sub-retailer user signs in straight to **My Pomodo Dashboard** for its own company; **Select a Company** (`/Account/SelectRetailer`) is not shown to sub-retailer users. | §3.3 | P1 | sub_retailer_1, sub_retailer_2 |
| REQ-RTL-006 | After sign-in the sub-retailer dashboard shows its own company: user menu "Tech Support Evolve" (`sub_retailer_1`) / "Tech Support Distribu-Houston" (`sub_retailer_2`). | §3.3 | P1 | sub_retailer_1, sub_retailer_2 |
| REQ-RTL-007 | **Superseded 2026-12-10:** sub-retailer users no longer see Select a Company, so the "Home and Support only" navbar rule has no subject. The Master Retailer's navbar on Select a Company is covered by REQ-RTL-008 (`03-RTL-SEL-04`). | §3 | — | — |
| REQ-RTL-008 | **Revised 2026-12-10 (QA decision).** **Select a Company** is shown only to a Master Retailer (HQ) user and only while at least one sub-retailer is linked to that HQ; it lists the HQ and every linked sub-retailer (today `dishq`, `dismn`, `diswh`), each with **Select**, which opens **My Pomodo Dashboard** for that company. With no linked sub-retailer the Master Retailer goes straight to the dashboard. | §3.1, §3.2 | P1 | master_retailer |
| REQ-RTL-009 | **Revised 2026-12-10 (QA decision).** With its sub-retailers linked, the Master Retailer's **Your Pomodo Account Details** (`/Configuration/Locations`) lists Distribu-HQ and its linked sub-retailers — `dismn` Distribu-Houston, `dishq` Distribu-HQ, `diswh` Evolve ('Showing 1 - 3 of 3'; columns Code, Name, Address, City, State, # of Registers); no company outside the Distribu-HQ hierarchy is shown. (Was: only Distribu-HQ.) | §4.1 | P1 | master_retailer |
| REQ-RTL-010 | **Revised 2026-12-10 (QA decision).** **Location Quantities** (`/Inventory/LocationQuantities`) shows, after the product columns, three quantity columns per linked company — '<Company> Qty on Hand', '<Company> Qty Committed', '<Company> Qty Available' for Distribu-Houston, Evolve and Distribu-HQ. (Was: only Distribu-HQ Qty on Hand / Qty Committed.) **Live 2026-12-30:** the Qty Available columns were not shown to HQ or sub_retailer_1 (Q-RTL-003 note; unconfirmed whether intended). | §4.2 | P2 | master_retailer |
| REQ-RTL-011 | **Revised 2026-12-10 (QA decision).** The Master Retailer's user menu offers **Change Location/Company**, which opens **Select a Company** (`/Account/SelectRetailer`) to switch between Distribu-HQ and its linked sub-retailers; there is no other switcher in the navbar. (Was: no switcher.) | §4.3 | P2 | master_retailer |
| REQ-RTL-012 | A sub-retailer must not see another sub-retailer's records (lists, search, direct URL by id). Testable after SETUP-02 (Evolve modules) and `01-RTL-ENA-01` (Distribu-Houston enabled): Evolve creates `QA-AUTO-` records (QA-safe), Distribu-Houston only reads. | §4.4 | P1 | sub_retailer_1, sub_retailer_2 |
| REQ-RTL-013 | **R2R Copy Products** (Configuration) offers **Select Retailer to Copy From** for copying products between related retailers (visible for Distribu-HQ and the CWC tech user). | §4.5 | P2 | master_retailer, tech_user |
| REQ-RTL-014 | **Observed 2026-12-09 (not an acceptance criterion):** Evolve (active) had only Home and Support in the navbar; opening `/Inventory/Index` returned HTTP 500 (suspected defect D1, no bug report in this phase). After SETUP-02, Evolve's enabled modules must open without a server error. | §5.1 | P2 | sub_retailer_1 |
| REQ-RTL-015 | The hierarchy in QA is Distribu-HQ = HQ, Evolve = Sub, Distribu-Houston = Sub, with the role keys `master_retailer`, `sub_retailer_1`, `sub_retailer_2`. Evolve's account number ends "sub2" while it is `sub_retailer_1`; mapping to be confirmed (Q-RTL-005). | §1, §6.5 | P2 | all |
| REQ-RTL-016 | **Security (QA 2026-12-10).** A sub-retailer user must not be able to list or select any other company (e.g. Distribu-HQ, Distribu-Houston for `sub_retailer_1`) by opening `/Account/SelectRetailer` directly. Currently violated (security defect drafted in triage). | §3.4 | **P0** | sub_retailer_1 |
| REQ-RTL-017 | **QA decision 2026-12-10 (Q-RTL-016).** Linking: Super User → Distribu-HQ (`/Admin/Details/282`) → **Details** → **Sub Retailers** toggle → **Save & Continue**/**Save** links or unlinks a sub-retailer. Unlinking only removes it from the Master Retailer's **Select a Company**; the sub-retailer stays **Active** in the Company Listing and its users can still sign in (expected). | §2.4 | P1 | super_user, master_retailer, sub_retailer_2 |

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
| SC-RTL-008 | REQ-RTL-008 | Sign in as `master_retailer`. | Select a Company lists `dishq`, `dismn`, `diswh` with **Select**; Select `dishq` opens the dashboard (revised 2026-12-10). |
| SC-RTL-009 | REQ-RTL-009 | As `master_retailer`, open `/Configuration/Locations`. | Distribu-Houston, Distribu-HQ and Evolve are listed ("Showing 1 - 3 of 3") with Code, Name, Address, City, State, # of Registers (revised 2026-12-10). |
| SC-RTL-010 | REQ-RTL-010 | As `master_retailer`, open `/Inventory/LocationQuantities`. | Qty on Hand / Qty Committed / Qty Available columns for Distribu-Houston, Evolve and Distribu-HQ (revised 2026-12-10). |
| SC-RTL-011 | REQ-RTL-011 | As `master_retailer`, inspect navbar and user menu on Home, Products, Orders. | User menu offers **Change Location/Company** (→ Select a Company) on every page; no other switcher (revised 2026-12-10). |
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
| SC-RTL-023 | REQ-RTL-009 | As `master_retailer`, search Account Details by Company Code `dis` / Name `Evolve` and `Houston`. | Only companies in the Distribu-HQ hierarchy are returned (revised 2026-12-10). |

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
| C1 Each role sees permitted menus | Yes | Yes (REQ-RTL-009, -014) | SC-RTL-009, SC-RTL-015 |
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
| Q-RTL-001 | REQ-RTL-001 | Menu path and control (label, type) that the Master Retailer uses in Distribu-HQ to enable a sub-retailer; which master role (tech user, admin) can do it; what feedback follows. It was not found read-only in Configuration, Users, Company Details, Your Pomodo Account Details. | The P0 test cannot be automated; steps carry `[label TBD]`. If the enable action lives only in the Super User portal, the requirement itself changes. | Requirement confirmed by QA; controls located during Stage 3 exploration of Distribu-HQ (QA 2026-12-09). Steps TBD until then. | PO / QA | Answered 2026-12-10 via Q-RTL-014 (Super User **Sub Retailers** toggle on Distribu-HQ; restore = re-select + Save in `try/finally`) |
| Q-RTL-002 | REQ-RTL-001 | Restore rule: should Distribu-Houston be disabled again after the activation test? Who may toggle it back? | Leaving it active makes the next run's SC-RTL-001/003 precondition false (shared state); leaving it inactive blocks isolation tests. | Restore to inactive after each P0 run with the Distribu-HQ disable control (located in Stage 3), with a pre-check of the starting state. | PO / QA | Answered 2026-12-10 via Q-RTL-014 (Super User **Sub Retailers** toggle on Distribu-HQ; restore = re-select + Save in `try/finally`) |
| Q-RTL-003 | REQ-RTL-010 | Should the master see sub-retailer data (e.g. per-location quantities, other records) once subs are active? | Without it the roll-up test is a guess; only own-data was observed. | Answered 2026-12-10 (QA decision, REQ-RTL-010 revised): with subs linked, per-company quantity columns are shown for every linked company. | PO | Answered 2026-12-10; contradicted 2026-12-30: no Qty Available column for HQ or sub_retailer_1 (`drift-report-2026-12-30-rtl.md:49`, `drift-report-2026-12-30-audit.md`); see `pm-questions.proposed.md` row 52 |
| Q-RTL-004 | REQ-RTL-012, REQ-RTL-014 | Which modules should Evolve have for isolation tests? What is the expected result of `/Inventory/Index` for Evolve (HTTP 500 observed, suspected D1/D2/D6)? Does an active sub-retailer with no modules suggest a configuration gap? | Isolation tests are blocked; the 500 might be wrongly treated as "access denied". | Answered: Evolve gets operational modules via SETUP-02 (Super User Modules tab); after that a 500 on an enabled module is a failure, not "access denied". | PO / Dev | Answered 2026-12-09 |
| Q-RTL-005 | REQ-RTL-015 | Evolve's account number ends "sub2" but it is `sub_retailer_1` (Houston ends "sub1" and is `sub_retailer_2`): is the mapping intended? | Wrong role/company mapping would flip the owner/outsider roles in isolation tests. | Role key to company mapping as in the brief table. | PO | Open |
| Q-RTL-006 | REQ-RTL-001 | When is enablement effective (immediately for the next login)? Does it also change the sub's user accounts (Active / Web Login Enabled)? What happens to an open session of the sub-retailer when it is disabled? Is any notification sent? | Timing and session handling decide waits, retries and restore design. | Effective on the next login attempt. | Dev | Open |
| Q-RTL-007 | REQ-RTL-001, REQ-RTL-003 | Super User Details has two toggles, **Enabled** and **Active**. Which one means "inactive" in the login message, which one does the Master change, and can the Super User also change it (a possible shortcut for test arrangement)? | The Arrange step of the P0 test and the Super User check may use the wrong control. | None. | PO | Answered 2026-12-10 (Q-RTL-016 decision): a company is inactive when its own **Active** and **Enabled** toggles are off; the Super User changes them. |
| Q-RTL-008 | REQ-RTL-002 | Should the inactive-account message reveal that a company exists/is inactive, and what do wrong-password and unknown-user attempts show? Is the exact text final? | Account enumeration; exact-text assertions break when copy changes. | Assert the observed text. | PO / Security | Answered 2027-01-01: any clear message is acceptable: inactive company shows the account-inactive message (recorded text), unknown user and wrong password show "Invalid login attempt." (Q-HOME-001) |
| Q-RTL-009 | REQ-RTL-005 | Why does a user with one company (Evolve) still see Select a Company while the master user does not? What is listed for a user with several companies or none? What if `/` is opened before Select? Are concurrent sessions allowed for sub users? | Intended behaviour vs defect; auth setup depends on it. | As observed. | PO | Answered 2026-12-10: only a Master Retailer with ≥1 linked sub sees Select a Company; sub users go straight to the dashboard (REQ-RTL-005, -008). |
| Q-RTL-010 | REQ-RTL-012 | Which entities are shared between master and subs (products, vendors, departments) and which are isolated (customers, orders, users)? | Isolation tests need the expected rule per entity. | None; only "different sub-retailers never see each other's records". | PO | Partly answered 2027-01-01 (QA Lead), products only: intentionally shared from the master to sub-retailers (created only at the master; subs edit quantity and limited fields). Still open: vendors, departments, customers, orders, users |
| Q-RTL-011 | REQ-RTL-005 | Is the **Select** control (an anchor without `href`, no link/button role; suspected D5) expected to be keyboard accessible? | Affects locator strategy (CSS fallback) and accessibility checks. | Test uses a justified CSS locator scoped to the row. | Dev | Open |
| Q-RTL-012 | REQ-RTL-013 | Which retailers appear in "Select Retailer to Copy From" and may be copied from? Is a sandbox retailer available to test an actual copy (destructive)? | Copy changes data in the target company; cannot be reversed easily. | Target companies are QA-safe (2026-12-09); open the page and list only until a copy limited to `QA-AUTO-` products can be undone. | PO | Partly answered 2026-12-09 |
| Q-RTL-014 | REQ-RTL-001 | Where are sub-retailers enabled/disabled, given no control exists in the Distribu-HQ UI? | P0 automation path. | — | QA | **Answered 2026-12-10:** Super User → Distribu-HQ `/Admin/Details/282` → **Details** → right-hand **Sub Retailers** toggle → **Save**; HQ tech user then sees the sub on **Select a Company** with **Select**. |
| Q-RTL-015 | REQ-RTL-002, -003, -008..-011 | Is the 2026-12-10 linked/active Distribu-Houston the intended baseline, and who owns its state? | Shared state for many TCs. | — | QA | **Answered 2026-12-10:** baseline = active and linked; temporary deactivation only inside `@cascade` with guaranteed `try/finally`/`afterEach` restore (re-select + Save). REQ-RTL-008..011 revised. |
| Q-RTL-016 | REQ-RTL-001, REQ-RTL-002 | Does saving the Distribu-HQ **Sub Retailers** toggle alone also switch Distribu-Houston's own **Status** (**Enabled**/**Active**) and therefore the `sub_retailer_2` login? | Decides whether the inactive-login assertions hold after deselecting the toggle. | TCs assert REQ-RTL-002; a mismatch is triaged. | PO / Dev | Answered 2026-12-10: no — the Sub Retailers toggle only links/unlinks for the HQ's Select a Company; activation is the sub's own Active + Enabled toggles (REQ-RTL-001, -017). |
| Q-RTL-013 | NFR | Are tablets/mobile and Firefox/WebKit in scope for login and company selection? | Responsive/cross-browser scope. | Desktop Chromium only. | PO | Closed 2026-12-21: mobile/tablet — duplicate of Q-HOME-015; Firefox/WebKit — see Q-HOME-022 |

## 6. Out of Scope / Not Testable
- Master roll-up of sub-retailer data — no aggregated view observed; per-company quantity columns are covered by REQ-RTL-010 (Q-RTL-003).
- Actual product copy via R2R Copy Products — target companies are QA-safe (2026-12-09), but a copy cannot yet be limited to `QA-AUTO-` products and undone; list only until Stage 3 shows a selective copy (Q-RTL-012).
- Creation of new sub-retailers and their default state (REQ-RTL-003 is checked only on the existing Distribu-Houston).
- Suspected defects D1-D6 (plan §4.6) are not drafted as bugs; relevant here: D1/D2 (Evolve 500 with detailed error page), D5 (Select without role), D6 (Evolve no modules).

## 7. Risks & Test Approach Notes
1. **The P0 test changes shared state:** enabling Distribu-Houston (SC-RTL-001/024/025/026/032/034) changes a company that other tests, the Super User listing assertions (SC-RTL-004, SC-SU-006 and SC-SU-037 were aligned to the Active baseline on 2026-12-10 — `02-SU-LST-05/-06` read the inactive reference company from live data) and `auth.setup.ts` all depend on. Run it serially (`serial-state`/`@retailer-switch`), record the starting state, restore Distribu-Houston to inactive in `finally`/`afterEach` (Q-RTL-002) and verify the restore. A failed restore leaves read-only tests with a wrong precondition.
2. **P0 is automated after Stage 3 locates the controls (Q-RTL-001/002, QA 2026-12-09):** the enable and disable controls are found in Distribu-HQ during live exploration. Keep `[label TBD]` steps until then; do not guess locators.
3. **`auth.setup.ts` and `sub_retailer_2`:** login fails while the company is inactive; setup must skip it with an annotation, and the P0 test must create the session after activation. Session files for a disabled company become invalid after restore.
4. **Evolve as isolation partner:** on 2026-12-09 it had no modules and HTTP 500 on `/Inventory/Index` (suspected D1/D2), "Select" without a role (D5). After SETUP-02 Evolve is the owner side of isolation tests (creates `QA-AUTO-` records); Distribu-Houston (`sub_retailer_2`) is only the read-only outsider. Isolation TCs depend on SETUP-02 and `01-RTL-ENA-01`.
5. **Company selection at login:** the Select action is an anchor without `href` and cannot be found by `getByRole`; a CSS fallback scoped to the row is required, with a justification comment.
6. **Information disclosure:** the inactive-account text and the detailed 500 page may leak information; record, do not file.
7. **Environment:** expired TLS certificate (`ignoreHTTPSErrors`), slow Super User pages, MiniProfiler overlay, console noise.
