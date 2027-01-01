# Requirement Analysis — Pomodo Cloud: Super User Portal (System Administration)

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/super-user-portal.md` (derived baseline); background `qa/automation-plan.md` §4.2, §4.4, §4.8, §7 |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline, 2026-12-09 (no external version; git: untracked) |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
The Super User (`super_user`) signs in on the normal login page and lands in a separate **System Administration**
portal (`/Admin/Index`) that manages every company globally. The brief covers the Company Listing (search, filters,
paging, letter bar, sort), the company detail page with 13 tabs, the Modules tab (module enablement and **Save
Modules**), Options (Retailer Groups, Messages) and Global Settings.

**QA answers 2026-12-09 (plan §7.7–7.8):** the Modules tab toggles **do** control module visibility
(*Super User → search retailer → Modules tab → enable → Save Modules*), despite the tab's "all modules" banner.
Cake & Wedding Cottage, Distribu-HQ and Evolve are safe companies for stateful tests and `QA-AUTO-` test data.
QA setup prerequisites SETUP-01 (Orders for Cake & Wedding Cottage) and SETUP-02 (operational modules for Evolve) are
applied through the Modules tab (REQ-SU-026).

## 2. Requirements Inventory
Priority: P0 = release-blocking smoke, P1 = core flow, P2 = secondary, P3 = low. Behaviour is scoped to the QA environment
(`BASE_URL`) and the role `super_user` unless stated.

| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-SU-001 | After a successful login as `super_user` on the standard login page (`LOGIN_PATH`), the user lands on `/Admin/Index` titled **System Administration** (not the retailer "My Pomodo Dashboard"). | §1, §2.1 | P0 | super_user |
| REQ-SU-002 | The portal navbar shows **Home**, **Options**, **Global Settings** and a user menu labelled with the signed-in user's name; each of the three links opens its page (`/Admin/Index`, `/Admin/Options`, `/Admin/GlobalSettings`). | §2.2, §6 | P1 | super_user |
| REQ-SU-003 | **Observed:** when a retailer user (tech or non-tech) opens `/Admin/Index` directly, the portal is not shown; the browser is redirected to the login page with `ReturnUrl=%2FAdmin%2FIndex` and the retailer's session stays valid. (Expected behaviour — redirect vs access-denied — is not confirmed, see Q-SU-001.) | §2.3, §8.3 | P1 | tech_user, non_tech_user |
| REQ-SU-004 | The Home page shows a **Company Listing** grid of 10 rows per page, paging links and a "Showing X - Y of N" label that matches the displayed rows and total. | §3.1 | P1 | super_user |
| REQ-SU-005 | The Company Listing offers filters **Id**, **Name**, **Account Number**, **Company Code**, **Active?** and **Group Names**, and buttons **Search**, **Reset** and **Add**. | §3.2 | P1 | super_user |
| REQ-SU-006 | Clicking **Search** returns only companies matching the entered filter values. Example (QA data): Company Code `dis` with Active? = Both returns exactly Distribu-HQ (HQ, `dishq`), Evolve (Sub, `diswh`) and Distribu-Houston (Sub, `dismn`). | §3.2, §3.6 | P1 (smoke) | super_user |
| REQ-SU-007 | **Active?** offers Active / Inactive / Both with default **Active**. With the default filter an inactive company is not listed; with Inactive or Both it is listed. (Distribu-Houston was the example until QA enabled it from Distribu-HQ on 2026-12-10; tests now read an inactive company from live data.) | §3.2, §3.6 | P1 | super_user |
| REQ-SU-008 | **Group Names** is a multi-select opened through **Select Group Names**; selected groups restrict the listing to companies in those groups. | §3.2 | P2 | super_user |
| REQ-SU-009 | A letter bar (**All**, **0-9**, **A**–**Z**) filters the listing by the first character of the company (name — see Q-SU-005). | §3.3 | P2 | super_user |
| REQ-SU-010 | The grid has the columns Name, Account Number, Type, Company Code, Available Registers, POS Version(s) Used, Last Sync Date, POS TriPOS Version(s), POS PIN Pad and Firmware Version(s), POS Standalone PIN Pad, # of Users Allotted, Purchased Space (GB); the columns are sortable. | §3.4 | P2 | super_user |
| REQ-SU-011 | The **Type** column shows one of **Single**, **HQ**, **Sub**. | §3.5 | P2 | super_user |
| REQ-SU-012 | **Reset** is available next to Search. Its effect (clearing filters / returning to defaults) is not described; see Q-SU-006. | §3.2 | P2 | super_user |
| REQ-SU-013 | A **Reset Cache** button is available on the Home page. Its effect is not described; see Q-SU-007. | §3.7 | P3 | super_user |
| REQ-SU-014 | Clicking a company name opens its detail page `/Admin/Details/<id>`; **Add** opens `/Admin/Details/0` (new company form). | §3.8 | P1 | super_user |
| REQ-SU-015 | The company detail page shows 13 tabs: **Details, Contact Info, Users, Modules, Currency, Accounting, Misc Config, Sync Account, Registers, Imports, Credit Cards, R2R Copy Product, Messages**. | §4.1 | P1 | super_user |
| REQ-SU-016 | The Details tab shows **General Information**: Account #, Name \*, Company Code \*, Description, Company Type \* (e.g. HQ Retailer / Sub), Group Names, **Enabled** and **Active** toggle buttons and a Company Image upload. Fields marked \* are required (validation behaviour not described, Q-SU-009). | §4.2 | P1 | super_user |
| REQ-SU-017 | The detail page heading shows the company name (e.g. **Distribu-HQ**). | §4.3 | P3 | super_user |
| REQ-SU-018 | The Modules tab lists modules in these sections: Reports, Core Modules, Inventory, Products & Inventory, Company Control, User Control, Order/Sales Control, Customer Control, Shipping & Delivery Control, Desktop Pos, Business Monitor, Warehouse, Support, Package Types, Cloud Credit Cards, Age Verification, E-Commerce. | §5.1 | P1 | super_user |
| REQ-SU-019 | Module items marked `*` are labelled "Module not yet available". | §5.2 | P3 | super_user |
| REQ-SU-020 | **Save Modules** saves the module selection for the company (persisted after reload). Stateful: runs on a QA-safe company (Cake & Wedding Cottage, Distribu-HQ or Evolve; QA 2026-12-09) with restore. | §5.3 | P1 | super_user |
| REQ-SU-021 | In QA the Modules tab displays the banner "For testing purposes, the system is configured to allow access to all modules. You can still save changes here, but no matter what is set, the company can access all modules." (QA 2026-12-09: the banner does not describe actual behaviour; toggles control visibility, REQ-SU-022.) | §5.4 | P2 | super_user |
| REQ-SU-022 | **QA-confirmed 2026-12-09.** Module enablement controls which top-level modules a retailer's users see: selecting a module on the Modules tab and clicking **Save Modules** makes it appear in that company's navbar; de-selecting it and saving removes it. Path: *Super User → search retailer → Modules tab → enable → Save*. Timing (reload vs next sign-in) per Q-RBAC-001. | §5.5, §8.1 | P1 | super_user, retailer users |
| REQ-SU-023 | **Options** (`/Admin/Options`) has tabs **Retailer Groups** and **Messages**. Retailer Groups offers filter **Group Name**, **Active? Enabled?**, buttons **Search**, **Clear Filter**, **Add**, and a grid with Group Name, Active, Retailer Count, Edit. | §6.1 | P2 | super_user |
| REQ-SU-024 | **Global Settings** (`/Admin/GlobalSettings`) offers one action, **Enable Gift Card Check Balance Portal**. | §6.2 | P2 | super_user |
| REQ-SU-025 | The Company Listing takes ~6.5 s server time in QA (observed). Acceptable load time is not defined (Q-SU-010); the page must show a loading/complete state without errors. | §7 | P3 | super_user |
| REQ-SU-026 | **QA setup prerequisites (QA 2026-12-09):** SETUP-01 — **Orders** is enabled for Cake & Wedding Cottage; SETUP-02 — the operational modules (Inventory, Customers, Orders, Reports, Configuration; exact Modules-tab items confirmed in Stage 3) are enabled for Evolve. Applied idempotently via the Modules tab (save only when missing) and **not restored** after a run. | §5.6; plan §2.4 | P0 (setup) | super_user, tech_user, sub_retailer_1 |
| REQ-SU-027 | The company **R2R Copy Product** tab sets the retailers that products can be copied from and to (**Products Available From** / **To**, **Retailer Search**, select, add, remove) | product-catalogue-features.md §1 | P1 | super_user |
| REQ-SU-028 | The **Discount Pricing** and **Volume Discount Pricing** modules enable the discount settings and the report for a company | product-catalogue-features.md §5 | P1 | super_user |

## 3. Testable Scenarios
Scenarios that change state are marked **[stateful]** and need a restore step (see §7).

### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-SU-001 | REQ-SU-001 | Log in as `super_user` on `LOGIN_PATH`. | URL is `/Admin/Index`; heading/title "System Administration"; retailer dashboard not shown. |
| SC-SU-002 | REQ-SU-002 | Click Home, Options, Global Settings in turn. | Each opens `/Admin/Index`, `/Admin/Options`, `/Admin/GlobalSettings`; user menu shows the user's name. |
| SC-SU-003 | REQ-SU-004 | Open Home; read the grid and label; go to next page and back. | 10 rows per page; "Showing 1 - 10 of N" on page 1, "Showing 11 - 20 of N" on page 2; row set changes. |
| SC-SU-004 | REQ-SU-005 | Inspect the filter area. | Id, Name, Account Number, Company Code, Active?, Group Names, Search, Reset, Add are present and labelled. |
| SC-SU-005 | REQ-SU-006, REQ-SU-007 | Company Code = `dis`, Active? = Both, Search. | Exactly Distribu-HQ (HQ, dishq), Evolve (Sub, diswh), Distribu-Houston (Sub, dismn). |
| SC-SU-006 | REQ-SU-007 | Company Code = `dis`, Active? default (Active), Search; then the Company Code of an inactive company (read from Active? = Inactive). | Distribu-HQ, Evolve and Distribu-Houston listed (all Active since 2026-12-10); the inactive company is not listed. |
| SC-SU-007 | REQ-SU-006 | Search by Name, Id and Account Number for a known company (one filter at a time). | Each search returns the known company; non-matching companies are absent. |
| SC-SU-008 | REQ-SU-008 | Open **Select Group Names**, select one group, Search. | Only companies in that group are listed (group chosen from live data; exact group names TBD in exploration). |
| SC-SU-009 | REQ-SU-009 | Click letter **D** on the letter bar. | Listing shows only companies whose first character is D (see Q-SU-005 for name vs code). |
| SC-SU-010 | REQ-SU-010, REQ-GRID-001 | Click each sortable column header twice (Name, Account Number, Type, Company Code, Available Registers, POS Version(s) Used, Last Sync Date, # of Users Allotted, Purchased Space (GB)). | Each click flips the column to the opposite order (asc ↔ desc); rows follow it; the result count is unchanged. Covered by 02-SU-LST-21. |
| SC-SU-011 | REQ-SU-011 | Search code `dis`, Both; read Type column. | Values are HQ, Sub, Sub; every row's Type is one of Single / HQ / Sub. |
| SC-SU-012 | REQ-SU-014, REQ-SU-017 | Click **Distribu-HQ** in the listing. | Opens `/Admin/Details/<id>`; heading shows "Distribu-HQ". |
| SC-SU-013 | REQ-SU-014 | Click **Add** (do not save). | Opens `/Admin/Details/0` with an empty General Information form. |
| SC-SU-014 | REQ-SU-015 | Open Distribu-HQ details; click each of the 13 tabs. | All 13 tabs exist in the stated order and each opens its panel without error. |
| SC-SU-015 | REQ-SU-016 | Open the Details tab of Distribu-HQ. | Account #, Name, Company Code, Description, Company Type (HQ Retailer), Group Names, Enabled, Active, Company Image are shown; Name, Company Code, Company Type marked \*. |
| SC-SU-016 | REQ-SU-018, REQ-SU-019 | Open the Modules tab. | The 17 sections are listed; items marked `*` are labelled "Module not yet available"; **Save Modules** is visible. |
| SC-SU-017 | REQ-SU-021 | Open the Modules tab. | Banner text matches REQ-SU-021 exactly. |
| SC-SU-018 | REQ-SU-020 | **[stateful]** On Cake & Wedding Cottage (QA-safe), change one module item that is not part of SETUP-01, click **Save Modules**, reload the Modules tab, then restore the original selection and save. | Save confirmed (feedback type TBD); the selection persists after reload; the restore leaves the original state. |
| SC-SU-019 | REQ-SU-023 | Open Options > Retailer Groups; filter by Group Name; Search; Clear Filter. | Grid lists matching groups with Group Name, Active, Retailer Count, Edit; Clear Filter restores the full list. |
| SC-SU-020 | REQ-SU-023 | Open Options > Messages tab. | Tab opens (content not described; assert only that it opens, see Q-SU-011). |
| SC-SU-021 | REQ-SU-024 | Open Global Settings (view only; do not click the action). | Page shows the **Enable Gift Card Check Balance Portal** action. |
| SC-SU-022 | REQ-SU-012 | Enter filter values, click **Reset**. | Filters are cleared (exact behaviour to confirm, Q-SU-006). |
| SC-SU-023 | REQ-SU-013 | **[stateful, scope unknown]** Click **Reset Cache** on Home. | Action completes without error; effect unknown (Q-SU-007). Not run until answered. |
| SC-SU-024 | REQ-SU-022 | **[stateful, @cascade]** Disable a module (not part of SETUP-01) for Cake & Wedding Cottage and save; as `tech_user` (fresh page / re-login) check the navbar; re-enable and save; check it again. | The module disappears from the CWC navbar after disabling and reappears after re-enabling (QA 2026-12-09). Restore verified. |
| SC-SU-025 | REQ-SU-025 | Open Home and record load time. | Page renders the grid without error; timing recorded (no threshold until Q-SU-010). |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-SU-026 | REQ-SU-003 | Signed in as `tech_user`, open `/Admin/Index` directly. | Observed: redirect to login with `ReturnUrl=%2FAdmin%2FIndex`; portal not shown; tech session still valid (open `/` afterwards). |
| SC-SU-027 | REQ-SU-003 | Same as above as `non_tech_user`. | Same as SC-SU-026. |
| SC-SU-028 | REQ-SU-003 | Signed in as `tech_user`, open `/Admin/Options`, `/Admin/GlobalSettings`, `/Admin/Details/282`. | Portal content/data never rendered (observed pattern: redirect to login; only `/Admin/Index` was observed, Q-SU-001). |
| SC-SU-029 | REQ-SU-003 | (implicit C2/C4) Not signed in, open `/Admin/Index`. | Redirect to login; after logout, browser Back does not show portal data. |
| SC-SU-030 | REQ-SU-006 | Search Company Code `zzzz-no-such` (Both). | Empty result with an empty-state message or an empty grid and "Showing 0..." label (exact wording TBD); no error. |
| SC-SU-031 | REQ-SU-006 | (implicit A6/A9) Name filter = `<script>alert(1)</script>` and `' OR 1=1 --`. | No script executes; values rendered escaped; no HTTP 500; no all-company result caused by the quote. |
| SC-SU-032 | REQ-SU-014 | Open `/Admin/Details/999999999` (non-existent id). | Defined behaviour unknown (not-found / empty form / error). Record; must not show stack trace (Q-SU-012). |
| SC-SU-033 | REQ-SU-016 | **[stateful risk]** On Add form, click save with required fields empty (only after a safe validation check is confirmed, Q-SU-009). | Per-field required messages; no company created. |
| SC-SU-034 | REQ-SU-020 | **[stateful]** Save Modules with all items of one section de-selected on Cake & Wedding Cottage (QA-safe; not a SETUP-01 section), then restore. | Save succeeds or shows a clear rule violation (unknown); restore verified. Run only on the sandbox company. |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-SU-035 | REQ-SU-004 | Go to the last page of the listing. | Rows <= 10; label "Showing X - N of N" where Y = N; Next unavailable. |
| SC-SU-036 | REQ-SU-004 | On page 1, check the "previous" paging control. | Control is disabled/absent (behaviour to record). |
| SC-SU-037 | REQ-SU-007 | Active? = Inactive, Company Code `dis`; then the inactive company's code. | `dis`: no company listed (empty state); the inactive company is listed. |
| SC-SU-038 | REQ-SU-006 | Name filter `distribu` (lower case), then `DISTRIBU`, then partial `istri`. | Case-insensitive/partial behaviour recorded; Distribu-HQ found at least for `distribu` variants. |
| SC-SU-039 | REQ-SU-006 | (implicit A5) Name = `  Distribu-HQ  ` (spaces) and whitespace only. | Leading/trailing spaces trimmed or tolerated; whitespace-only behaves like empty; behaviour recorded. |
| SC-SU-040 | REQ-SU-006, REQ-SU-007, REQ-SU-009 | Combine letter D + Active? = Both + Company Code `dis`. | Result is the intersection of all filters. If the letter bar filters by Name (Q-SU-005): Distribu-HQ and Distribu-Houston are listed and Evolve is not; if it filters by code the set differs. Confirm on live data. |
| SC-SU-041 | REQ-SU-009 | Click **0-9** on the letter bar. | Only companies starting with a digit, or an empty state. |
| SC-SU-043 | REQ-SU-006 | Search, open a company, press browser Back. | Listing returns with filters and page restored or reset (behaviour recorded). |
| SC-SU-044 | REQ-SU-016 | (implicit A10) Edit Name on Cake & Wedding Cottage (QA-safe), switch tab / click Home without saving. | Unsaved-changes handling is recorded (warning or silent discard); no data saved. |
| SC-SU-045 | REQ-SU-020 | (implicit A8) **[stateful]** Double-click **Save Modules** on Cake & Wedding Cottage (QA-safe). | One save; no duplicate error; state restored afterwards. |
| SC-SU-046 | REQ-SU-018 | (implicit F1/F2, related to suspected D4) Use only the keyboard on the Modules tab. | Module items are focusable/operable and expose a checked state; today expected to fail (D4, no role/state). Recorded as a risk; not a bug draft. |
| SC-SU-047 | REQ-SU-014 | (implicit D2) Refresh `/Admin/Details/<id>` and Home with active filters. | Page reloads without error; details page keeps the same company. |
| SC-SU-048 | REQ-SU-001 | (implicit C5) Leave the portal idle until Inactivity Warning appears (see RBAC doc). | Resume keeps the session; Log Out returns to login. Timing unknown (Q-SU-013). |
| SC-SU-049 | REQ-SU-026 | **[setup, idempotent]** For Cake & Wedding Cottage (SETUP-01) and Evolve (SETUP-02): open the Modules tab, select the required items that are not yet selected, **Save Modules**; sign in as the company's role and read the navbar. | Required modules are selected after reload; CWC navbar shows **Orders**; Evolve navbar shows the operational modules; a second run saves nothing. |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields | Yes (Add company, \* fields) | Partially (REQ-SU-016) | SC-SU-033, Q-SU-009 |
| A2 Format validation | Yes (Company Code, Account #) | No | Q-SU-009 |
| A3 Length limits | Yes (Name, Code, Description) | No | Q-SU-009 |
| A4 Numeric boundaries | Partly (Id filter) | No | SC-SU-007 (valid id); Q-SU-009 |
| A5 Whitespace | Yes (filters) | No | SC-SU-039 |
| A6 Special characters | Yes (filters) | No | SC-SU-031 |
| A7 Paste/autofill | Low | No | Not scheduled |
| A8 Double-submit | Yes (Save Modules) | No | SC-SU-045 |
| A9 Server-side validation errors | Yes | No | SC-SU-031, Q-SU-009 |
| A10 Unsaved-changes warning | Yes (company details) | No | SC-SU-044 |
| B1 Empty state | Yes (no search results) | No | SC-SU-030 |
| B2 Loading state | Yes (slow listing) | Partially (REQ-SU-025) | SC-SU-025 |
| B3 Error state | Yes | No | SC-SU-032, Q-SU-012 |
| B4 Long text | Low | No | Not scheduled |
| B5 Large data sets | Yes (370 active companies) | Yes (REQ-SU-004) | SC-SU-003, SC-SU-035 |
| B6 Success feedback | Yes (Save Modules) | No | SC-SU-018, Q-SU-003 |
| B7 Disabled vs hidden controls | Yes (paging at ends) | No | SC-SU-036 |
| C1 Role sees only permitted menus | Yes | Yes (REQ-SU-003) | SC-SU-026..028 |
| C2 Direct URL blocked | Yes | Yes (REQ-SU-003) | SC-SU-026..029, Q-SU-001 |
| C3 IDOR via URL/ID | Partly (details id) | No | SC-SU-032 |
| C4 Logout / back button | Yes | No | SC-SU-029 |
| C5 Session timeout | Yes | No | SC-SU-048, Q-SU-013 |
| C6 Login lockout | Out of scope here | No | Belongs to auth, not this brief |
| C7 Masked passwords | Out of scope here | No | Login form covered elsewhere |
| C8 Concurrent sessions | Yes | Verified (plan §4.5), RBAC brief | See RBAC analysis |
| D1 Back/forward | Yes | No | SC-SU-043 |
| D2 Deep links / refresh | Yes | No | SC-SU-047 |
| D3 404 for unknown routes | Yes (`/Admin/Details/<bad>`) | No | SC-SU-032 |
| D4 Active nav item | Yes (portal navbar) | Partially (REQ-SU-002) | SC-SU-002 |
| D5 External links | No external links in brief | n/a | — |
| E1-E5 Responsive/browsers | Uncertain (plan Q7: mobile in scope?) | No | Q-SU-014 |
| F1 Keyboard | Yes | No | SC-SU-046 |
| F2 Labels | Yes (filters) | Partially (REQ-SU-005) | SC-SU-004 |
| F4 Contrast / F5 Dialogs / F6 / F7 | Partly (titles) | Partially (REQ-SU-001 title) | Not scheduled; F7 via SC-SU-001 |
| G1 CRUD lifecycle | Yes (Add company) | No | SC-SU-013; creation not tested (Q-SU-003) |
| G2 Search | Yes | Yes (REQ-SU-006) | SC-SU-005..007, SC-SU-030, SC-SU-038 |
| G3 Sort and filter | Yes | Yes (REQ-SU-007..010) | SC-SU-010, SC-SU-040, SC-SU-022 |
| G4 Persistence | Yes (Save Modules) | Yes (REQ-SU-020) | SC-SU-018 |
| G5 Date format | Yes (Last Sync Date) | Partially (Q-SU-015 closed: `MM/dd/yyyy hh:mm:ss am/pm`) | SC-SU-010 |
| H1 Upload | Yes (Company Image) | No (console shows a 404 on company image) | Q-SU-016 |
| H2 Export | No export in brief | n/a | — |
| I1 Load time | Yes | Partially (REQ-SU-025) | SC-SU-025, Q-SU-010 |
| I2-I3 Slow/offline | Low | No | Not scheduled |
| I4 Console errors | Yes | No | Known noise (MiniProfiler 500, unload policy); Q-SU-016 |
| J1 Spelling | Yes ("Active? Enabled?" label) | No | Not scheduled |
| J2 Translations | No | n/a | — |
| J3 Legal | No | n/a | — |
| J4 Emails | No | n/a | — |

## 5. Ambiguities & Missing Details  ⚠️
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-SU-001 | REQ-SU-003 | When a retailer user opens a Super User route, is redirect-to-login (observed for `/Admin/Index`) the intended behaviour, or should it be an access-denied page? Do `/Admin/Options`, `/Admin/GlobalSettings`, `/Admin/Details/<id>` behave the same? | Test asserts on the wrong outcome; the redirect to login for a signed-in user may confuse users; unprotected routes would leak data. | Assert only "portal content not rendered"; the redirect is recorded as observed. | PO / Dev | Open |
| Q-SU-002 | REQ-SU-022 | Can the "all modules accessible" override be turned off for one test company? What is the real rule behind per-company module sets (CWC has Virtual Terminal, Distribu-HQ has Orders, Evolve has none)? | Module-enablement effect tests cannot pass or fail meaningfully; suspected D6 sits here. | Answered: Modules tab toggles control visibility (*Super User → search retailer → Modules tab → enable → Save*); SETUP-01/02 prerequisites. | PO / DevOps | Answered 2026-12-09 |
| Q-SU-003 | REQ-SU-020 | Which company/tabs are safe to change in QA (sandbox company)? Is a new company allowed to be created and removed? Is there a company delete or deactivate path? | Save Modules, Add company and toggles change shared state with no known rollback; a failed test may leave a company misconfigured. | Answered for data: Cake & Wedding Cottage, Distribu-HQ and Evolve are safe for stateful tests and `QA-AUTO-` data with cleanup. Still open: creating/deleting whole companies (not done). | PO | Partly answered 2026-12-09 |
| Q-SU-004 | REQ-SU-020 | What feedback does Save Modules give (toast, page reload, nothing)? Is a confirmation required? | Success cannot be asserted without a defined signal. | Verify persistence by reload only. | Dev | Answered 2026-12-30 (QA audit): Save Modules redirects to `/Admin/Index` with no success message or confirmation (`super-user-company-detail.locators.md:40,110`) |
| Q-SU-005 | REQ-SU-009 | Does the letter bar filter by the company Name or by Company Code? How are names starting with a space or a symbol treated? | Wrong assertion on the filter column. | Name (to confirm live). | PO | Answered 2026-12-30 (QA audit): letter bar filters by Name (`super-user-company-listing.locators.md:46`); names starting with a symbol not verified |
| Q-SU-006 | REQ-SU-012 | What does Reset do: clear all filters, restore Active? = Active, reload the grid, reset paging/sort? | Reset expected state unknown. | Clears filters and returns to defaults (unconfirmed). | PO | Answered 2026-12-30 (QA audit): Reset clears Company Code, restores Active and reloads (`super-user-company-listing.locators.md:45`); paging and sort effect not verified |
| Q-SU-007 | REQ-SU-013 | What does Reset Cache do and which cache (global or per company)? Is it safe in the shared QA environment? | Could slow or break other QA users' sessions; no assertion possible. | Not executed. | Dev | Open |
| Q-SU-008 | REQ-SU-008 | Which group names exist and how are group memberships assigned? Does Group Names filter use OR or AND for multiple groups? | Multi-select semantics unspecified. | OR (unconfirmed). | PO | Open |
| Q-SU-009 | REQ-SU-016 | Validation rules for Add/Edit company: required fields (Name, Code, Type), uniqueness of Company Code and Account #, formats, length limits, error messages. Can validation be exercised without creating a company? | Cannot write negative tests; risk of creating junk companies. | None. | PO | Partly answered 2027-01-01: Name, Company Code and Company Type required with a message each; spaces count as empty; 255 character limit. Uniqueness and server-side formats: Skipped—needs approval (no company delete) (`drift-report-2027-01-01-validation.md`) |
| Q-SU-010 | REQ-SU-025 | What is the accepted load time for the Company Listing (observed ~6.5 s)? | A hard-coded threshold would be invented. | Record only; timeout in tests relaxed for this page. | PO | Open |
| Q-SU-011 | REQ-SU-023 | Content/behaviour of Options > Messages, Retailer Groups Add/Edit (fields, rules), and of **Enable Gift Card Check Balance Portal** (toggle? confirmation? effect?). | Only presence checks are possible; clicking may change global settings. | View only; no clicks on the global action. | PO | Partly answered 2027-01-01: Retailer Group fields (Group Name, Active; no client validation) and Messages filters recorded. Group server rules: Skipped—needs approval (global records). Still open: message Add/Edit, gift card action (`drift-report-2027-01-01-validation.md`) |
| Q-SU-012 | REQ-SU-014 | Expected response for a non-existent company id in `/Admin/Details/<id>` (not-found page, empty form, error)? | Stack-trace disclosure risk (compare suspected D2 on another page). | Record only. | Dev | Answered 2027-01-01: "Could not find company with given id" over a blank form, no stack trace; the message is acceptable (`drift-report-2027-01-01-validation.md`) |
| Q-SU-013 | REQ-SU-001 | Inactivity timeout for Super User (the warning says 1 minute before logout, total idle time unknown)? | Timeout scenarios cannot be timed. | Not scheduled. | PO | Open |
| Q-SU-014 | NFR | Is the Super User portal expected to work on tablets/mobile and Firefox/WebKit? | Responsive/cross-browser scope. | Desktop Chromium only. | PO | Closed 2026-12-21: mobile/tablet — duplicate of Q-HOME-015; Firefox/WebKit — see Q-HOME-022 |
| Q-SU-015 | REQ-SU-010 | Date/number formats (Last Sync Date, Purchased Space (GB)), and sort type per column (text vs numeric vs date)? | Sort assertions on typed columns. | **Closed 2026-12-11 (QA decision):** column types are text (Name, Account Number, Type, Company Code, POS Version(s) Used), number (Available Registers, # of Users Allotted, Purchased Space (GB)) and date (Last Sync Date, `MM/dd/yyyy hh:mm:ss am/pm`); the sort follows REQ-GRID-001. Whether the order persists on the next page is not asserted (02-SU-LST-17 deleted). | PO | Closed |
| Q-SU-016 | REQ-SU-016 | Company Image upload: allowed types and size, and the observed 404 on the image on the detail page — expected for a company without image? | Console-error assertions and upload tests. | Console 404 is treated as known noise. | Dev | Partly answered 2026-12-30 (QA audit): Company Image input has `accept="image/*"`, no size text (`drift-report-2026-12-30-audit.md`); size limit and the image 404 still open |
| Q-SU-017 | REQ-SU-026 | SETUP-02 had no visible effect: Evolve already had Core Modules → Customers, Inventory, Orders, the Reports and Company Control items selected, yet `sub_retailer_1` sees only Home and Support and `/Inventory/Index` returns HTTP 500. What gives `sub_retailer_1` the Evolve modules? | Every TC depending on SETUP-02 is blocked. | Investigated 2026-12-09 read-only (`qa/exploration/q-su-017-sub-retailer-1-permissions.md`): `sub_retailer_1` is the Evolve **Tech Support** login with **no user record** at Evolve (tech accounts get modules without one, like HQ/CWC), so user-level permissions cannot explain it. Evolve's **HQ Retailer** is unset ("Select a Master"); Evolve `GetEmployees/284` errors and `/Inventory/Index` 500s ("Value cannot be null. Parameter name: source"). Suspected missing HQ link or server-side tech-login mapping — needs QA/Dev decision. | QA / PO | **Resolved 2026-12-10 (QA):** expected behaviour — a sub-retailer gets its modules once its Master Retailer (Distribu-HQ) enables it. After the enablement `sub_retailer_1` sees Home, Reports, Customers, Inventory, Orders, Configuration, Support; `/Inventory/Index` and `GetEmployees/284` work (`qa/exploration/q-su-017-developer-brief.md`). |
| Q-SU-018 | REQ-SU-028 | The Modules tab says every company can access all modules. Which pages must a switched-off module hide? Live at CWC, `/MyHub/VolumeDiscountPricing` opens with **Volume Discount Pricing** off, and that module sits under **Reports**, not Inventory. | Module on/off tests have no expected result | No assertion on module gating | PO | Open |
| Q-SU-019 | REQ-SU-027 | **Products Available From** / **To**: what does each direction grant, is it saved at once, what does **Remove Selected** undo, and which retailer may CWC use as a source? | Needed to set up and restore R2R test data (see Q-CFG-018) | None; CWC has no source retailer today | PO | Open |

## 6. Out of Scope / Not Testable
- Contents of the tabs Contact Info, Users, Currency, Accounting, Misc Config, Sync Account, Registers, Imports, Credit Cards, R2R Copy Product, Messages — the brief only records that the tabs exist; behaviour not observed.
- Creating, deactivating or deleting companies in QA — QA named only existing safe companies (Q-SU-003 partly answered); no company is created or deleted.
- MiniProfiler widget and its 500 on `/mini-profiler-resources/results` — QA-build tooling, not product behaviour.
- Reset Cache and Enable Gift Card Check Balance Portal actions — unknown effects (Q-SU-007, Q-SU-011).
- Suspected defects D1-D6 (see plan §4.6): no bug drafts in this phase. Related here: D4 (Modules items without role/state), D6 (Evolve gets no modules although override is on).

## 7. Risks & Test Approach Notes
1. **Destructive/stateful tests (Save Modules, company toggles, Add, Reset Cache, Global Settings action):** every such scenario runs on a QA-safe company (Cake & Wedding Cottage by default; Distribu-HQ, Evolve), records the original state, restores it in `afterEach`/`finally` and checks that the restore worked. Run serially (`serial-state` / `@cascade`); a failure must never leave a module disabled or a company inactive. The SETUP-01/02 selections are persistent prerequisites and are never removed by a restore.
2. **Module-enablement effect (REQ-SU-022, QA-confirmed 2026-12-09):** "disable module → menu disappears" and "enable → menu appears" are testable on the safe companies. The banner text contradicts this behaviour; Stage 3 confirms the effect and the timing (reload vs next sign-in, Q-RBAC-001) before the assertions are automated.
3. **Direct-URL behaviour is only partly known:** only `/Admin/Index` was observed; the redirect-to-login for a signed-in retailer is unconfirmed (Q-SU-001). Tests should assert "portal not rendered" plus the observed redirect as a documented observation.
4. **Slow listing (~6.5 s) and shared QA data (370 active companies):** extend navigation timeouts for the Home page and use stable, known companies (Distribu-HQ/Evolve/Distribu-Houston, code `dis`) rather than counts that change as data changes; avoid asserting the total N.
5. **Selector fragility:** the Modules items are `div`s with an icon and no role or checked state (D4); checked and unchecked both show `fa-check`. Verification of state must use a method found in live exploration, not guessed locators.
6. **Environment noise:** expired/mismatched TLS certificate (handled by `ignoreHTTPSErrors`), MiniProfiler overlay, and console 404/500 noise; console assertions must whitelist these.
7. Concurrent super_user sessions are allowed (verified), so portal read-only tests can run in parallel; stateful ones must not.
