# Requirement Analysis — Pomodo Cloud: Role-Based Access and Permission Cascade

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/rbac-cascade.md` (derived baseline); background `qa/automation-plan.md` §2.2, §4.3, §4.4, §4.8, §7 |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline, 2026-12-09 (no external version; git: untracked) |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
Access is meant to cascade: the Super User enables modules per company, the Tech User of a company sees all enabled
modules and controls what each Non-Tech User sees, and the Non-Tech User sees only what was granted. The brief records the
observed per-company module baseline (CWC, Distribu-HQ, Evolve), the observed Tech vs Non-Tech difference (Configuration
only, plus Inventory Snapshot), direct-URL denial messages, the user record with its role/permission groups (Configuration
> Users), and session behaviour. The cascade *effects* (changing a role and seeing the menu change, timing, role-to-menu
mapping) are not observed and stay open.

**QA answers 2026-12-09 (plan §7.7–7.8):** Super User module enablement **does** control visibility (Modules tab →
Save), so the first level of the cascade is testable in serial `@cascade` tests. Cake & Wedding Cottage, Distribu-HQ and
Evolve are safe for stateful tests with restore. After the setup prerequisites SETUP-01 (Orders for CWC) and SETUP-02
(operational modules for Evolve) the expected navbar baseline changes (REQ-RBAC-002, -004, -005).


**QA decision 2026-12-10 (Slice 3 review):** `05-RBAC-CAS-*` may temporarily modify the `non_tech_user` roles at Cake & Wedding Cottage only inside the `@cascade` (`serial-state`) phase, restoring the baseline (**User Roles** = **Manager** only, no Menu/Specific Roles) in a guaranteed `try/finally` / `afterEach` cleanup verified by `04-RBAC-USR-13`.
## 2. Requirements Inventory
Priority: P0 = release-blocking smoke, P1 = core flow, P2 = secondary, P3 = low. Company scope: CWC = Cake & Wedding Cottage
(`tech_user`, `non_tech_user`), Distribu-HQ (`master_retailer`), Evolve (`sub_retailer_1`).

| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-RBAC-001 | Cascade model: Super User enables top-level modules per company; the Tech User of a company sees every module enabled for the company; a Non-Tech User sees only what the Tech User granted. **QA-confirmed 2026-12-09:** the Super User Modules tab controls company visibility (Q-RBAC-004 answered); the first level is testable in serial `@cascade` tests on the safe companies with restore. **QA decision 2026-12-10:** the module set is dynamic per company; tests change and restore a module (`05-RBAC-CAS-01`) instead of asserting fixed lists. | §1.1-1.3 | P1 | super_user, tech_user, non_tech_user |
| REQ-RBAC-002 | **Superseded 2026-12-10 (QA decision):** fixed per-company module lists are not tested — Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. | §2.1 | P1 | tech_user, non_tech_user |
| REQ-RBAC-003 | **Superseded 2026-12-10 (QA decision):** fixed per-company module lists are not tested — Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. | §2.2 | P1 | master_retailer |
| REQ-RBAC-004 | **Superseded 2026-12-10 (QA decision):** fixed per-company module lists are not tested — Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. | §2.3 | P1 | sub_retailer_1 |
| REQ-RBAC-005 | **Superseded 2026-12-10 (QA decision):** fixed per-company module lists are not tested — Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. | §2.4 | P2 | tech_user, non_tech_user, master_retailer, sub_retailer_1 |
| REQ-RBAC-006 | In CWC, whatever navbar entries, Home tiles, Reports categories and Customers sub-modules are enabled for the company are identical for `tech_user` and `non_tech_user` (dynamic comparison, no fixed set; revised 2026-12-10). | §3.1 | P1 | tech_user, non_tech_user |
| REQ-RBAC-007 | In CWC, Configuration for `tech_user` shows 9 sections including **Tech Control** (Tech User Config Options, Product Import, Product Pricing Import, Product Markup Import, Vendor Import, Customer Import) and **R2R Copy Products**; for `non_tech_user` it shows 8 sections without Tech Control and without R2R Copy Products. | §3.2 | P0 (smoke: tech vs non-tech Configuration diff) | tech_user, non_tech_user |
| REQ-RBAC-008 | In CWC the Inventory menu of `non_tech_user` shows **Inventory Snapshot**; the `tech_user` menu does not. (Visibility is per user, not a strict superset; role granting it unknown, Q-RBAC-002.) **Live since 2026-12-11:** the `tech_user` menu also lists Inventory Snapshot (`inventory.locators.md:29`); PO intent pending (Q-RBAC-002, Q-INV-022). | §3.3 | P2 | tech_user, non_tech_user |
| REQ-RBAC-009 | When `non_tech_user` opens `/Configuration/TechUserOptions` or `/Configuration/ProductImport` directly, the page shows "This option is not valid for current user." and none of the page's controls. | §3.4, §5.2 | P1 | non_tech_user |
| REQ-RBAC-010 | **Observed:** a retailer user opening `/Admin/Index` is redirected to the login page (`ReturnUrl=%2FAdmin%2FIndex`) and the retailer session stays valid. Intended behaviour (redirect vs access-denied) unconfirmed (Q-RBAC-005; same as REQ-SU-003). | §5.1 | P1 | all retailer roles |
| REQ-RBAC-011 | For Distribu-HQ, company-scoped routes that are not valid for an HQ company (Price Check/Change, Bumpbar Configuration) show "This option is not valid for HQ". | §5.3 | P2 | master_retailer |
| REQ-RBAC-012 | **Configuration > Users** (`/Configuration/Employees`) lists the company's users with filters First Name, Last Name, User Name, User Number, Web Login Enabled, POS Login Enabled, Active, Roles; buttons **Add User**, **Search**, **Reset**; grid columns Last Name, First Name, User Name, User Number, Active, Web Login Enabled, POS Login Enabled, Last Activity Time. | §4.1 | P1 | tech_user (company users) |
| REQ-RBAC-013 | **Observed:** at CWC the signed-in tech user is not listed among the company's users (7 users seen). | §4.2 | P3 | tech_user |
| REQ-RBAC-014 | A user record has **User Roles**: Admin, Manager, Associate Manager, Sales Rep, Shipping Rep, Cashier, Purchasing. | §4.3 | P1 | tech_user |
| REQ-RBAC-015 | A user record has **Menu Roles**: Customers, Products, Reporting, Purchase Order. | §4.3 | P1 | tech_user |
| REQ-RBAC-016 | A user record has **Specific Roles**: Accounting, Price Change, Price Check, AR, Edit Physical Inventory, Commit Physical Inventory, Cloud Credit Cards, Cloud Credit Card Transaction Report, Edit Time Clock, Print Bar Code. | §4.3 | P1 | tech_user |
| REQ-RBAC-017 | A user record has **Special Permissions**: Orders (Only Show My Orders, Allow Manual Discount On Order, Allow Changing Customer Price Level on Cloud Order, Allow Changing Customer Payment Term on Cloud Order), Customers (Allow Editing Account Numbers for Existing Customers), Purchase Orders (Allow Purchase Order Imports), Inventory (Allow Kit Price/Cost Changes, Allow User to Edit Other User's Line-Item on Transfer). | §4.3 | P1 | tech_user |
| REQ-RBAC-018 | A user record has **Pomodo Cloud Logon** (Username, Cloud Password, **Enable Web Login**) and an **Active** setting. | §4.3 | P1 | tech_user |
| REQ-RBAC-019 | The user dialog has **Save**, **Save & Add** and **Cancel**; **Cancel** closes the dialog without saving. | §4.3 | P1 | tech_user |
| REQ-RBAC-020 | At CWC the user dialog shows the tabs **Details**, **Cloud User Roles/Permissions**, **POS User Options**, **Home Widgets**. | §4.4 | P2 | tech_user |
| REQ-RBAC-021 | Expected cascade rule: removing a Menu Role or Specific Role from a non-tech user hides the related menu entries and denies direct URL access for that user. Role-to-menu mapping and timing are unknown (Q-RBAC-001, Q-RBAC-003); **no assertions beyond the rule can be written yet**. | §4.5, §7.1, §7.3 | P1 (clarification needed) | tech_user, non_tech_user |
| REQ-RBAC-022 | The same user may be signed in from several browsers at once; earlier sessions stay valid (verified for `super_user`). | §6.1 | P2 | super_user (others unverified) |
| REQ-RBAC-023 | An **Inactivity Warning** dialog ("You will be logged out in 1 minute due to inactivity...", **Resume** / **Log Out**) exists in the layout. | §6.2 | P2 | all retailer roles |
| REQ-RBAC-024 | A **Connection Issue** dialog (**Wait** / **Log Out**) exists in the layout. | §6.2 | P3 | all retailer roles |

## 3. Testable Scenarios
Scenarios that change state are marked **[stateful]** and need a restore step (see §7). All other scenarios are read-only.

### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RBAC-006 | REQ-RBAC-006 | Compare, for tech vs non-tech, the navbar entries and Home tiles shown and — when the module is shown — Reports categories and Customers sub-modules. | Identical sets. |
| SC-RBAC-007 | REQ-RBAC-007 | **Smoke.** Open Configuration as `tech_user` and `non_tech_user`; list sections and Tech Control links. | tech: 9 sections incl. Tech Control (6 links) and R2R Copy Products; non-tech: 8 sections, neither present. |
| SC-RBAC-008 | REQ-RBAC-008 | Open the Inventory menu as `tech_user` then `non_tech_user`. | Inventory Snapshot appears only for non_tech_user. |
| SC-RBAC-009 | REQ-RBAC-012 | As `tech_user`, open Configuration > Users. | Filters, buttons and grid columns as listed; users listed; `tech_user` not listed. |
| SC-RBAC-010 | REQ-RBAC-014..018 | As `tech_user`, open a non-tech user's record (do not save). | User Roles (7), Menu Roles (4), Specific Roles (10), Special Permissions (groups and items), Pomodo Cloud Logon (Username, Cloud Password, Enable Web Login), Active are present with the listed labels. |
| SC-RBAC-011 | REQ-RBAC-019 | Open a user record, change a field, click **Cancel**; reopen. | Dialog closes; change not saved. |
| SC-RBAC-012 | REQ-RBAC-020 | Open the user dialog at CWC. | Tabs Details, Cloud User Roles/Permissions, POS User Options, Home Widgets are present and open. |
| SC-RBAC-013 | REQ-RBAC-021 | **[stateful, blocked by Q-RBAC-001/003]** As `tech_user`, remove one Menu Role from the non-tech user, save; as `non_tech_user` (fresh page) check menu and direct URL; restore the role. (CWC is QA-safe, Q-RBAC-012 answered.) | Related menu entries hidden and URL denied (mapping TBD); the original state restored and verified. |
| SC-RBAC-014 | REQ-RBAC-001 | **[stateful, @cascade]** Super User disables a module (not part of SETUP-01) for CWC and saves; tech_user and non_tech_user (fresh pages) check the navbar; Super User re-enables it. | The module disappears for both users and reappears after re-enabling (QA 2026-12-09). Timing per Q-RBAC-001. Restore verified. |
| SC-RBAC-015 | REQ-RBAC-022 | Open two isolated contexts as `super_user`; use both. | Both sessions stay valid. Repeat for tech_user, non_tech_user, master_retailer (unverified; behaviour recorded, Q-RBAC-013). |
| SC-RBAC-016 | REQ-RBAC-023 | Stay idle until the Inactivity Warning appears; click **Resume**; repeat and click **Log Out**. | Resume keeps the session; Log Out ends it and shows the login page. Timing unknown (Q-RBAC-010). |
| SC-RBAC-017 | REQ-RBAC-024 | Simulate a connection loss (offline) in a page. | Connection Issue dialog with **Wait** / **Log Out** appears (trigger unknown, Q-RBAC-010). Log Out ends the session. |
| SC-RBAC-018 | REQ-RBAC-011 | As `master_retailer`, open Price Check/Change and Bumpbar Configuration routes. | Each shows "This option is not valid for HQ"; no page controls rendered. |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RBAC-019 | REQ-RBAC-009 | As `non_tech_user`, open `/Configuration/TechUserOptions` directly. | "This option is not valid for current user."; no Tech User Config Options controls rendered. |
| SC-RBAC-020 | REQ-RBAC-009 | As `non_tech_user`, open `/Configuration/ProductImport` directly. | Same message; no import controls. |
| SC-RBAC-021 | REQ-RBAC-009 | As `non_tech_user`, open the other Tech Control and R2R Copy Products routes (Product Pricing / Markup / Vendor / Customer Import; route paths from live exploration). | Same message or documented outcome (observed only for 2 routes, Q-RBAC-006); no controls rendered. |
| SC-RBAC-022 | REQ-RBAC-010 | As `tech_user` then `non_tech_user`, `master_retailer`, `sub_retailer_1`, open `/Admin/Index`. | Observed: redirect to login with `ReturnUrl=%2FAdmin%2FIndex`; portal not shown; session valid afterwards (open `/`). |
| SC-RBAC-023 | REQ-RBAC-010 | (implicit C2) Not signed in, open `/Configuration/Employees`. | Redirect to login (assumed standard); no data shown. Behaviour recorded. |
| SC-RBAC-024 | REQ-RBAC-004 | As `sub_retailer_1`, open `/MyHub/Index`, `/Customers/Index`, `/Configuration/Index`, `/Orders/Index` (routes not in Evolve's navbar). | Observed unknown (only `/Inventory/Index` -> HTTP 500, suspected D1, recorded). Expected: not-found/denied; record each response, no assertion on 500 as a valid outcome. |
| SC-RBAC-025 | REQ-RBAC-002, REQ-RBAC-003 | As `tech_user` (CWC), open `/Orders/Index`; as `master_retailer`, open the Virtual Terminal route. | Page not usable (message/redirect not defined, Q-RBAC-007); no working Orders/Virtual Terminal page. |
| SC-RBAC-026 | REQ-RBAC-012 | (implicit C1/C3) As `non_tech_user`, open `/Configuration/Employees` and a user record. | Access allowed or denied is unknown (Q-RBAC-009); outcome recorded. A non-tech user must not be able to grant permissions to themselves (check Save is not available). |
| SC-RBAC-027 | REQ-RBAC-018 | **[stateful]** Set Enable Web Login off (or Active off) for a `QA-AUTO-` user in CWC; try to sign in as that user; restore. | Expected: login refused (unknown message; Q-RBAC-015). Restore verified. |
| SC-RBAC-028 | REQ-RBAC-012 | Search users with a name that does not exist. | Empty grid with empty state; no error. |
| SC-RBAC-029 | REQ-RBAC-012 | (implicit A6) Search users with `<script>alert(1)</script>` in First Name. | Escaped, no script, no HTTP 500. |
| SC-RBAC-030 | REQ-RBAC-019 | (implicit A1/A9) **[stateful risk]** In Add User, click Save with empty required fields; do not create a user. | Per-field required messages; no user created (required fields unknown, Q-RBAC-014). |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-RBAC-031 | REQ-RBAC-008, REQ-RBAC-006 | Open the Inventory Snapshot page by URL as `tech_user` although absent from the menu (route path to be taken from live exploration). | Plan notes the page opens by URL for tech; recorded as observed, hidden-vs-denied inconsistency raised in Q-RBAC-002. |
| SC-RBAC-032 | REQ-RBAC-021 | **[stateful, blocked]** Remove all Menu Roles of a user; then add all back. | Behaviour at the boundary (no visible modules; empty Home) recorded; restore verified. |
| SC-RBAC-033 | REQ-RBAC-021 | **[stateful, blocked]** Permission change while the affected user is signed in (same session), then reload / navigate / new session. | Records when the change takes effect (immediate / reload / re-login); Q-RBAC-001. |
| SC-RBAC-034 | REQ-RBAC-014, REQ-RBAC-015, REQ-RBAC-016 | **[stateful, blocked]** Select combinations: only Admin; Admin + all Menu Roles removed; Cashier + Price Change. | Effect on menus documented; no assertion until Q-RBAC-003 and Q-RBAC-011 answered. |
| SC-RBAC-035 | REQ-RBAC-012 | Users grid with the filters Active (Yes/No), Web Login Enabled, POS Login Enabled, Roles combined; Reset. | Result is the intersection; Reset clears filters. |
| SC-RBAC-036 | REQ-RBAC-007, REQ-RBAC-009 | As `tech_user`, open each of the 6 Tech Control links and R2R Copy Products (open only, no submit). | Each page renders its own controls and never "This option is not valid for current user." (positive counterpart of SC-RBAC-019..021). |
| SC-RBAC-037 | REQ-RBAC-010 | (implicit C4) Sign out from a retailer user; press browser Back. | Sign out lands on the **Welcome** page (`/`, **Login** link top-right; QA decision 2026-12-10); Back does not reveal the protected page. |
| SC-RBAC-038 | REQ-RBAC-022 | (implicit C8) Change a permission as tech_user in tab 1; in tab 2 as the same tech_user keep using the app. | No logout; no data corruption; recorded. |
| SC-RBAC-039 | REQ-RBAC-023 | (implicit F5) Inactivity Warning dialog: keyboard focus, Esc, Tab trap. | Focus stays on the dialog, its buttons or the document body and never reaches a control behind the dialog; buttons keyboard operable; Esc behaviour recorded. |
| SC-RBAC-040 | REQ-RBAC-019 | (implicit A10) Change a field in the user dialog and press Esc/click outside. | Unsaved-change behaviour recorded (silent discard or warning). |
| SC-RBAC-041 | REQ-RBAC-019 | (implicit A8) **[stateful]** Double-click **Save** on a `QA-AUTO-` user in CWC. | One save; no duplicate; state restored afterwards. |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields | Yes (user dialog) | No | SC-RBAC-030, Q-RBAC-014 |
| A2 Format validation | Yes (e-mail, username) | No | Q-RBAC-014 |
| A3 Length limits | Yes | No | Q-RBAC-014 |
| A5 Whitespace | Yes (filters, username) | No | Q-RBAC-014 |
| A6 Special characters | Yes (user filters) | No | SC-RBAC-029 |
| A8 Double-submit | Yes (Save user) | No | SC-RBAC-041 |
| A9 Server-side validation errors | Yes | No | SC-RBAC-030, Q-RBAC-014 |
| A10 Unsaved-changes warning | Yes | No | SC-RBAC-040 |
| B1 Empty state | Yes (user search) | No | SC-RBAC-028 |
| B3 Error state | Yes (Evolve 500, suspected D1) | No | SC-RBAC-024, Q-RBAC-007 |
| B6 Success feedback | Yes (Save user) | No | SC-RBAC-013, Q-RBAC-001 |
| B7 Disabled vs hidden controls | **Yes (core)** | Yes (REQ-RBAC-007, -009) | SC-RBAC-007, -019, -031; Q-RBAC-006 |
| C1 Each role sees permitted menus | **Yes (core)** | Yes (REQ-RBAC-006..008; modules dynamic per company) | SC-RBAC-006..008 |
| C2 Direct URL blocked | **Yes (core)** | Partly (REQ-RBAC-009..011) | SC-RBAC-019..025; Q-RBAC-005, -006, -007 |
| C3 IDOR / privilege escalation | Yes | No | SC-RBAC-026, Q-RBAC-009 |
| C4 Logout / back button | Yes | No | SC-RBAC-037 |
| C5 Session timeout | Yes | Yes (REQ-RBAC-023) | SC-RBAC-016, Q-RBAC-010 |
| C6 Login lockout | Out of scope here | No | Auth brief, not this document |
| C7 Passwords masked | Yes (Cloud Password) | No | Q-RBAC-014 |
| C8 Concurrent sessions | Yes | Yes (REQ-RBAC-022) | SC-RBAC-015, -038; Q-RBAC-013 |
| D1 Back/forward | Yes | No | SC-RBAC-037 |
| D2 Deep links / refresh | Yes (direct URL) | Yes (REQ-RBAC-009) | SC-RBAC-019..021 |
| D3 404 for unknown routes | Partly | No | SC-RBAC-024 |
| D4 Active nav item | Low | No | Covered in HOME analysis |
| E1-E5 Responsive/browsers | Unknown | No | Q-RBAC-016 |
| F1 Keyboard | Yes (user dialog, inactivity dialog) | No | SC-RBAC-039 |
| F2 Labels | Yes (role checkboxes) | No | SC-RBAC-010 (labels as listed) |
| F5 Dialog focus | Yes | Partly (REQ-RBAC-023, -024) | SC-RBAC-039 |
| G1 Create/update/delete | Yes (Add User) | No | Scheduled after Stage 3 (Add User form); `QA-AUTO-` users in CWC (Q-RBAC-012 answered) |
| G2 Search | Yes (Users) | Yes (REQ-RBAC-012) | SC-RBAC-009, -028, -035 |
| G3 Sort/filter | Yes (Users grid) | Yes (REQ-RBAC-012) | SC-RBAC-035 |
| G4 Persistence | Yes (saved permissions) | Partly (REQ-RBAC-021) | SC-RBAC-013, -033 |
| G5 Date format | Yes (Last Activity Time) | No | Not scheduled |
| I3 Offline | Yes (Connection Issue dialog) | Yes (REQ-RBAC-024) | SC-RBAC-017 |
| I4 Console errors | Yes | No | Not scheduled (known noise, see plan §4.5) |
| J1 Spelling | Yes ("Associate Manager", messages) | No | Not scheduled |
| J4 Notifications | Unknown (new user e-mail?) | No | Q-RBAC-014 |

## 5. Ambiguities & Missing Details  ⚠️
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-RBAC-001 | REQ-RBAC-021 | Are permission changes applied immediately, after reload, or only after the affected user signs in again? | Wrong wait/re-login in cascade tests gives flaky or false results; cached permissions would be a security issue. | None; to be measured by serial `@cascade` tests. | PO / Dev | Open |
| Q-RBAC-002 | REQ-RBAC-008 | Which roles does `non_tech_user` hold, and which role grants Inventory Snapshot (menu)? Why can `tech_user` open the Snapshot page by URL when the menu entry is absent (hidden but not denied)? | Matrix baseline may encode an accident; hidden-but-open routes are a C2 weakness. | Baseline recorded as observed. | PO | Open |
| Q-RBAC-003 | REQ-RBAC-021 | Mapping of each Menu Role / Specific Role / User Role / Special Permission to menu entries and routes. | Without it no cascade assertion can be written. | None. | PO | Open |
| Q-RBAC-004 | REQ-RBAC-001 | Can the Super User "all modules" override be turned off for a test company? What currently drives per-company modules (CWC, Distribu-HQ, Evolve differ)? | First level of the cascade is untestable; suspected D6 (Evolve has no modules). | Answered: Modules tab toggles control visibility; SC-RBAC-014 unblocked (serial, restore). | PO / DevOps | Answered 2026-12-09 |
| Q-RBAC-005 | REQ-RBAC-010 | For retailer users on `/Admin/Index`: redirect to login (observed) or access-denied? Same for other `/Admin/*` routes? | Observed outcome could be a defect or intended; test asserts on the wrong behaviour. | Observation asserted; flagged. | PO / Dev | Open |
| Q-RBAC-006 | REQ-RBAC-009 | Do all Tech Control and R2R Copy Products routes show "This option is not valid for current user."? Which route paths? HTTP status of the denied page (200 vs 403)? | Only 2 routes observed; status code tells whether "denied" is a soft denial. | Assert message only; do not assert status. | Dev | Answered 2026-12-30 (QA audit): denied Tech Control / R2R routes all show the same message with HTTP 200 (`configuration.locators.md:179-181`) |
| Q-RBAC-007 | REQ-RBAC-002..004 | What should happen when a user opens a module that is not in their navbar (Orders for CWC, Virtual Terminal for HQ, any route for Evolve)? Evolve `/Inventory/Index` returns HTTP 500 (suspected D1). | No definition of correct denial; 500 could be mistaken for "blocked". | Not asserted as correct; recorded. | PO | Open |
| Q-RBAC-008 | REQ-RBAC-002..005 | Is the per-company module set (navbar/tiles) the intended baseline or a transient QA configuration? | The matrix may break when QA data changes. | Baseline = state after SETUP-01/02 (plan §2.4); re-recorded in Stage 3. Observed 2026-12-09 values kept as history. | PO | Decided 2026-12-10 (QA): superseded — fixed per-company module lists (REQ-RBAC-002..005) are not tested; the baseline is the state after SETUP-01/02 |
| Q-RBAC-009 | REQ-RBAC-012 | Can a non-tech user open Configuration > Users or edit permissions? Which role is needed? | Privilege escalation (a non-tech user granting themselves Tech Control). | None; SC-RBAC-026 records outcome. | PO | Open: observed 2026-12-30 that non_tech_user can open another user with Save enabled; server-side save not tested (`drift-report-2026-12-30-audit.md`); PO to confirm |
| Q-RBAC-010 | REQ-RBAC-023, -024 | Idle time before the Inactivity Warning, total timeout, what triggers the Connection Issue dialog, behaviour of Wait? | Scenarios cannot be timed or triggered reliably; waiting minutes slows the suite. | Not scheduled in the default run; use a manual or simulated trigger. | Dev | Answered 2026-12-30 (QA audit): warning at 239 idle minutes, logout at 240 (Q-HOME-003; Q-HOME-017); variation per role or company not verified |
| Q-RBAC-011 | REQ-RBAC-014 | Effect of each User Role (Admin, Manager...) and how they combine with Menu Roles. | Matrix per user cannot be derived. | None. | PO | Open |
| Q-RBAC-012 | REQ-RBAC-021 | Which user and company may be modified in cascade tests? `non_tech_user` ("Cathy C") is shared with other tests, and CWC has 7 real-looking users. Is a dedicated sandbox user available? | Stateful tests change a shared account; a failed restore breaks the whole suite. | Answered: Cake & Wedding Cottage is safe; stateful tests may change `non_tech_user` with a verified restore, or use `QA-AUTO-` users created and removed by the test. | PO | Answered 2026-12-09 |
| Q-RBAC-013 | REQ-RBAC-022 | Are concurrent sessions allowed for every role (verified only for `super_user`)? Is there a limit? | Parallel same-role tests may log each other out. | Treat as allowed for `super_user` only; others to be verified. | Dev | Partly answered 2026-12-30 (QA audit): a second session left the first signed in for non_tech_user, sub_retailer_1 and master_retailer (company selection of the second master context not confirmed); session limit and sub_retailer_2 not checked (`drift-report-2026-12-30-audit.md`) |
| Q-RBAC-014 | REQ-RBAC-018 | Validation rules of the user record: required fields, Username/Cloud Password rules (length, complexity, masking), uniqueness, e-mail format, whether a notification is sent. | No negative tests for Add/Edit User; risk of creating real users. | None. | PO | Partly answered 2027-01-01: required markers and field limits recorded; no client-side validation on empty Save. Server rules: Skipped—needs approval (user records) (`drift-report-2027-01-01-validation.md`) |
| Q-RBAC-015 | REQ-RBAC-018 | Effect of **Enable Web Login** off and **Active** off on sign-in (message, session termination of a logged-in user)? | Common security expectation; not in the brief. | None; SC-RBAC-027 records outcome. | PO | Open 2027-01-01: Skipped—needs approval (needs a user record to be switched off and restored) |
| Q-RBAC-016 | NFR | Are tablets/mobile and Firefox/WebKit in scope for these screens? | Responsive/cross-browser scope. | Desktop Chromium only. | PO | Closed 2026-12-21: mobile/tablet — duplicate of Q-HOME-015; Firefox/WebKit — see Q-HOME-022 |
| Q-RBAC-017 | REQ-RBAC-008 | Is module/menu/page visibility for every role (Customers, Orders, Reports, Bumpbar, Inventory Snapshot, Configuration → Tech Control) driven by each user record (Menu Roles, Specific Roles, Special Permissions) rather than by a role tier? Is "baseline per named user" the intended model? | Every RBAC/visibility TC asserts per-user baselines; a tier model would invalidate them. | Baseline per named user (as observed). QA first verifies the claim from the user records (read-only); PM only confirms intent if a record contradicts it. Closes Q-BMP-003, Q-CFG-006, Q-CUS-014, Q-ORD-017, Q-RPT-010 together. | QA / PO | Open |

## 6. Out of Scope / Not Testable
- Role-to-menu mapping and cascade timing — not observed (Q-RBAC-001, -003); scenarios exist but cannot assert.
- Modules and routes not available to any `.env` company (e.g. Customers sub-modules other than Customer List) — out of scope per QA decision (features are per company).
- Per-module behaviour (Inventory, Customers, Orders, Reports, ...) — covered in their own briefs; this document covers only visibility and permissions.
- Creation/deletion of users — allowed in Cake & Wedding Cottage only as `QA-AUTO-` users with cleanup (QA 2026-12-09); scheduled after Stage 3 explores the Add User form.
- Suspected defects D1-D6 (plan §4.6) are not drafted as bugs; relevant here: D1 (Evolve `/Inventory/Index` 500), D5 (Select without role), D6 (Evolve has no modules).

## 7. Risks & Test Approach Notes
1. **Stateful cascade tests (`@cascade`, serial):** changing roles or permissions on `non_tech_user`, or saving a user record, alters shared QA data. Each scenario must record the original role set, restore it in `finally`/`afterEach`, and verify the restore. A failed restore would affect every test that uses `non_tech_user`; run in the `serial-state` project only. QA 2026-12-09: Cake & Wedding Cottage is safe for these changes (Q-RBAC-012). `Cancel`-only checks are safe.
2. **Visibility matrix baseline is observation-only and per user** (Inventory Snapshot proves it is not a strict hierarchy). The matrix must be data-driven from one table so that a change in QA data is a one-row update; never hard-code company-wide assumptions.
3. **"Hidden but open" and redirect-to-login behaviours (Snapshot by URL, `/Admin/Index`)** may be intended or defects; assert the observed result, flag the question, and do not invent acceptance criteria.
4. **Evolve (`sub_retailer_1`):** before SETUP-02 only Home and Support, and `/Inventory/Index` returns HTTP 500 (suspected D1/D2). After SETUP-02 its matrix row is re-recorded in Stage 3; the select-company step (`/Account/SelectRetailer`) must be handled by login.
5. **Idle-timeout scenarios are slow:** the warning appears after an unknown idle period; do not run in the default suite.
6. **Concurrent sessions:** only `super_user` verified; same-role parallel tests for other roles may interfere.
7. **Environment:** expired TLS certificate (`ignoreHTTPSErrors`), MiniProfiler overlay, console noise.
