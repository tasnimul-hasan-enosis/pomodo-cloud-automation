# Drift report — 2026-12-10

Scope: Slice 3 RTL + RBAC, read-only. (a) Distribu-HQ (`master_retailer`) sub-retailer enable/disable controls (Q-RTL-001, Q-RTL-002) — located only, never clicked; (b) Distribu-Houston current status; (c) Cake & Wedding Cottage Configuration → User Control per-user permission controls (`tech_user`). Nothing was saved.

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| Q-RTL-001 / REQ-RTL-001 / 01-RTL-ENA-01, -05, -06, -07, -09 | Master Retailer enables Distribu-Houston in Distribu-HQ with a control `[label TBD]` | **No enable/disable control exists in the Distribu-HQ UI** for `master_retailer`. Checked: Select a Company, Home, all 9 Configuration sections, Your Pomodo Account Details + "Update Company" dialog (address/contact fields only), Company Details (4 tabs), Tech User Config Options (4 tabs), user menu. ~~The only status controls in the app are Super User → `/Admin/Details/<id>` → Details → Status buttons **Enabled** / **Active**~~ — **superseded by the QA answer to Q-RTL-014 (below)** | Requirement drift (requirement premise does not hold in the UI) — **resolved by QA decision Q-RTL-014** | `hq-sub-retailer-controls.locators.md` | ~~Enabling path = Super User Status buttons~~ → **Super User → Distribu-HQ `/Admin/Details/282` → Details → Sub Retailers toggle + Save** (see Q-RTL-014 rows). Proposed file revised |
| Q-RTL-002 | Restore with the Distribu-HQ disable control | No such control in Distribu-HQ (see above) | Requirement drift — **resolved by Q-RTL-014** | `hq-sub-retailer-controls.locators.md` | Restore = deselect the sub-retailer in Distribu-HQ's Super User **Sub Retailers** section + **Save** |
| 03-RTL-SEL-04 / REQ-RTL-008 | Master Retailer goes straight to **My Pomodo Dashboard**; Select a Company not shown | `master_retailer` now lands on **Select a Company** with rows `dishq` Distribu-HQ, `dismn` Distribu-Houston, `diswh` Evolve (environment changed between 2026-12-09 and 2026-12-10; QA did not change it — see `q-su-017-developer-brief.md` update) | Requirement drift (environment change, needs QA/PO decision) | `hq-sub-retailer-controls.locators.md` | Proposed revision of 03-RTL-SEL-04 (Select a Company with 3 rows, then dashboard) |
| 04-RTL-MST-05 / REQ-RTL-011 | No retailer switcher in the Master Retailer UI | User menu now has link **Change Location/Company** → `/Account/SelectRetailer` | Requirement drift | `hq-sub-retailer-controls.locators.md` | Proposed revision of 04-RTL-MST-05 (record the switcher; assertion pending PO) |
| 04-RTL-MST-01 / 04-RTL-MST-02 / REQ-RTL-009 | Your Pomodo Account Details lists only Distribu-HQ | Lists **dismn Distribu-Houston, dishq Distribu-HQ, diswh Evolve** ("Showing 1 - 3 of 3") | Requirement drift | `screenshots/2026-12-10-rtl-hq-account-details-three-companies.png` | Proposed revision of 04-RTL-MST-01/02 |
| 04-RTL-MST-03 / 04-RTL-MST-04 / REQ-RTL-010 / Q-RTL-003 | Only "Distribu-HQ Qty on Hand" / "Distribu-HQ Qty Committed" | 9 quantity columns: Distribu-Houston, Evolve, Distribu-HQ × Qty on Hand / Qty Committed / Qty Available (Qty Available is new too) | Requirement drift (answers Q-RTL-003 for the current link state) | `screenshots/2026-12-10-rtl-hq-location-quantities-sub-columns.png` | Proposed revision of 04-RTL-MST-03; 04-RTL-MST-04 records the observed columns |
| 01-RBAC-VIS-03 / REQ-RBAC-003 | Navbar Home, Reports, Customers, Inventory, Orders, Configuration, Support; tiles Dashboard, Purchase Orders, Product Quick Add, POS Z Reports, User Configuration, New Order | Match (after selecting Distribu-HQ on Select a Company — see 03-RTL-SEL-04 row) | Match | `hq-sub-retailer-controls.locators.md` | none |
| 01-RTL-ENA-01 (precondition, step 1) / 01-RTL-ENA-02 / -03 / -04 / REQ-RTL-002 | Distribu-Houston inactive by default; `sub_retailer_2` login refused with "Your company's account is inactive. …" | **Distribu-Houston is active**: Super User Status **Enabled** and **Active** both on, HQ Retailer = Distribu-HQ, Distribu-HQ Sub Retailers = Distribu-Houston + Evolve. `sub_retailer_2` signs in and lands on **My Pomodo Dashboard** ("Tech Support Distribu-Houston", full navbar). Changed between 2026-12-09 and 2026-12-10 by QA (sub-retailers enabled from Distribu-HQ, confirmed by QA 2026-12-10) | Requirement drift (environment state — the default precondition no longer holds; needs QA/PO decision) | `distribu-houston-status.locators.md`, `screenshots/2026-12-10-rtl-sub-retailer-2-login-succeeds.png` | Proposed: a pre-check step that records the starting state and skips (not fails) the inactive-path TCs when Houston is active; new question Q-RTL-015 (who owns Houston's state) |
| 02-RTL-HIE-01 / REQ-RTL-004 | `dis` + Inactive → only Distribu-Houston | `dis` + Inactive → "There are no retailers matching your search." | Requirement drift (same environment change) | `screenshots/2026-12-10-rtl-su-listing-dis-inactive-empty.png` | Proposed revision of 02-RTL-HIE-01 (state-dependent) |
| 02-RTL-HIE-03 / Q-RTL-007 | Identify the toggle that differs between active Evolve and inactive Houston | Both companies now show Enabled = on, Active = on — no difference to observe | Observation (Q-RTL-007 still open) | `distribu-houston-status.locators.md` | none |
| Q-SU-017 / D6 (context) | Evolve HQ Retailer "Select a Master"; HQ Sub Retailers none | HQ Sub Retailers now = Distribu-Houston + Evolve; Evolve HQ Retailer still "Select a Master"; Houston HQ Retailer = Distribu-HQ (inconsistent link data between the two sides) | Observation | `distribu-houston-status.locators.md` | Add to Q-SU-017 developer brief question 6 |
| 04-RBAC-USR-01 / REQ-RBAC-012 | Filters include **Roles**; grid column **Last Activity Time** | CWC filters: First Name, Last Name, User Name, User Number, Web Login Enabled, POS Login Enabled, Active — **no Roles filter** (it exists only in the Super User Users tab). Column header is **Last Activity Time(Web)**. Add User, Search, Reset present; 7 users; Tech Support login not listed | Requirement drift | `cwc-users-permissions.locators.md` | Proposed revision of 04-RBAC-USR-01 |
| 04-RBAC-USR-02 / REQ-RBAC-012 | Combine Active, Web Login, POS Login **and Roles** filters | No Roles filter at CWC | Requirement drift | `cwc-users-permissions.locators.md` | Proposed revision of 04-RBAC-USR-02 (drop Roles) |
| 04-RBAC-USR-05 / REQ-RBAC-014..018 | Special Permissions → Orders includes **Allow Changing Customer Payment Term on Cloud Order** | CWC Orders group has 3 items: Only Show My Orders, Allow Manual Discount On Order, Allow Changing Customer Price Level on Cloud Order. (Distribu-HQ has the 4th item — company-dependent.) All other labels match | Requirement drift | `cwc-users-permissions.locators.md`, `q-su-017-sub-retailer-1-permissions.md` | Proposed revision of 04-RBAC-USR-05 step 4 |
| 04-RBAC-USR-06 / REQ-RBAC-020 | Tabs Details, Cloud User Roles/Permissions, POS User Options, Home Widgets | Match | Match | `cwc-users-permissions.locators.md` | Contents recorded in the locator map |
| 04-RBAC-USR-07 / REQ-RBAC-019 | **Save**, **Save & Add**, **Cancel** | Match; Cancel closes the dialog | Match | `cwc-users-permissions.locators.md` | none |
| 05-RBAC-CAS-02 / 05-RBAC-CAS-04 / REQ-RBAC-021 | Remove one **Menu Roles** entry from `non_tech_user` | `non_tech_user` baseline has **no Menu Roles** (User Roles = Manager only, no Specific Roles; Special Permission "Allow User to Edit Other User's Line-Item on Transfer"). There is nothing to remove; the user's modules come from **Manager** | Requirement drift (test design premise does not hold) | `cwc-users-permissions.locators.md` | Proposed: grant-then-revoke a Menu Role is not a removal test; revise CAS-02/04 to remove the **Manager** User Role (restore: re-select Manager) and keep Q-RBAC-003 |
| 05-RBAC-CAS-03 | Remove all Menu Roles | Already none at baseline | Requirement drift | `cwc-users-permissions.locators.md` | Proposed: deselect all **User Roles** (Manager) — the boundary case; Special Permissions note "Users must have at least one role in order to use special permissions." |
| 05-RBAC-CAS-05 | Select only **Admin** etc. | Labels exist (User Roles 7, Menu Roles 4, Specific Roles 10 with "Included in …" hints, e.g. Price Change "Included in Admin, Manager, Associate Manager, Products") | Match (labels) | `cwc-users-permissions.locators.md` | Record the inclusion hints in the TC as the documented role mapping (partial answer to Q-RBAC-003) |
| (a11y) User/Menu/Specific role items | — | `<a>` toggles without href: no role, not focusable, Tab skips them; state only by CSS class. Same pattern as D9 (SU Modules) | Observation | `cwc-users-permissions.locators.md` | OBS-014 |
| (a11y) User dialog | — | `dialog` has no accessible name; two filter comboboxes have no name; Web Login filter name concatenates 3 labels | Observation | `cwc-users-permissions.locators.md` | OBS-015 |

## Addendum — Q-RTL-014 QA decision (pass 2, read-only, ~06:57-06:59 UTC)

**QA decision (Q-RTL-014):** a sub-retailer is enabled for the HQ by the **Super User** on the HQ's company page — Distribu-HQ
`/Admin/Details/282` → **Details** tab → right-hand **Sub Retailers** section toggles (+ **Save**); the HQ tech user
(`master_retailer`) then works in the sub-retailer by choosing it on **Select a Company** with its **Select** button. This pass
located those controls only: no toggle, **Save**, **Save & Continue** or **Cancel** was clicked on the Super User page. As
`master_retailer`, **Select** (Distribu-Houston, then Distribu-HQ) and **Change Location/Company** were used; nothing was saved.

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| Q-RTL-014 / REQ-RTL-001 / 01-RTL-ENA-01, -05, -06, -07, -08, -09 | (QA decision) Super User enables the sub-retailer in Distribu-HQ's **Details** → **Sub Retailers** section | Section exists in the right-hand column of the Details tab: heading "Sub Retailers" [level=4], **122** toggle items (`<a class="btn … toggle-active\|toggle-inactive" data-bind="toggle: Selected">`, no href/role), **Save** / **Save & Continue** / **Cancel** below the list (generics). **Distribu-Houston** and **Evolve** are selected (green, check icon); the other 120 are not | Match (control located; save path not exercised) | `su-hq-sub-retailers.locators.md`, `screenshots/2026-12-10-rtl-su-hq-details-sub-retailers-houston-evolve-selected.png` | Proposed: ENA-01/-05/-06/-07/-08/-09 steps use the Sub Retailers toggle + **Save** (was: Distribu-Houston **Status**); ENA-12 gains step 3 (read the two toggles) |
| Q-RTL-014 / REQ-RTL-008 / 03-RTL-SEL-04 | (QA decision) HQ tech user sees the retailer selection screen with **Select** buttons | `master_retailer` → `/Account/SelectRetailer` (title "Select a Company") with rows `dishq` Distribu-HQ, `dismn` Distribu-Houston, `diswh` Evolve, each with a blue **Select** button — matches the two selected Sub Retailers + the HQ | Match | `hq-select-a-company.locators.md`, `screenshots/2026-12-10-rtl-hq-select-a-company-three-rows.png` | none (03-RTL-SEL-04 already proposes this) |
| Q-RTL-014 / REQ-RTL-001 / REQ-RTL-011 | (undocumented) HQ user working inside a sub-retailer | **Select** on `dismn` → `/` "My Pomodo Dashboard", user menu "Tech Support Distribu-Houston", navbar Home/Reports/Customers/Inventory/Orders/Configuration/Support, tiles Dashboard/New Order/Purchase Orders/POS Z Reports/User Configuration. **Change Location/Company** → grid with **Current Selection** in the 4th column of the active row | Requirement drift (undocumented behaviour) | `hq-select-a-company.locators.md`, `screenshots/2026-12-10-rtl-hq-selected-distribu-houston-dashboard.png` | New TC **03-RTL-SEL-11** (proposed) |
| 01-RTL-ENA-11 / REQ-RTL-001 | Absence of a Distribu-HQ control would be a defect if the PO wanted a Master Retailer control | QA decided enabling is a Super User action, so the absence is expected | Match (after decision) | `hq-sub-retailer-controls.locators.md` | Proposed: callout revised; expected result unchanged |
| Q-RTL-016 (new) / REQ-RTL-002 / Q-RTL-007 | Enabling via the Sub Retailers toggle makes `sub_retailer_2` able to sign in; disabling refuses it | **Not verified** — no Save was clicked. Unknown whether saving the HQ toggle also flips Distribu-Houston's own **Status** (**Enabled** / **Active**, both on today) or whether both controls must be set | Observation (open question; blocks the inactive-path assertions) | `su-hq-sub-retailers.locators.md`, `distribu-houston-status.locators.md` | Q-RTL-016 added to the affected TCs; confirm with QA/PO or in an approved serial-state run |
| (a11y) Sub Retailers toggles | — | Same `<a>`-without-href toggle pattern as D9 / OBS-014: no role, not focusable, state only via CSS class | Observation | `su-hq-sub-retailers.locators.md` | Covered by OBS-014 (same component); no new OBS |

## Suspected defects (for `/draft-bug-report`; none filed)

None new. Accessibility findings are logged as observations because no requirement in this slice demands keyboard operation of the role toggles (D9 remains the explicit one for the SU Modules tab).

## New questions for QA/PO

- **Q-RTL-014** (REQ-RTL-001, replaces the open part of Q-RTL-001/002): The Distribu-HQ UI has no control to enable or disable a sub-retailer. Is the Super User **Details → Status → Enabled / Active** toggle on `/Admin/Details/<id>` the intended enabling path? If yes, the P0 requirement changes from "Master Retailer enables" to "Super User enables", and the restore uses the same toggle. If no, the feature is missing.
  - **Answered by QA (2026-12-10):** the enabling path is **Super User → Distribu-HQ `/Admin/Details/282` → Details tab → right-hand Sub Retailers section toggles** (not Distribu-Houston's Status buttons); the HQ tech user then picks the sub-retailer on **Select a Company** with **Select**. Located read-only in pass 2 (see addendum). REQ-RTL-001's actor changes from "Master Retailer" to "Super User" — update `qa/analysis/multi-retailer.analysis.md` in `/sync-test-cases`.
- **Q-RTL-016** (REQ-RTL-001, REQ-RTL-002, relates to Q-RTL-007): Does saving the **Sub Retailers** toggle on Distribu-HQ by itself make a sub-retailer active (and its login accepted), i.e. does it also change the sub-retailer's own **Status → Enabled / Active**? Or must the Super User set both (HQ link + sub-retailer Status)? Which one produces "Your company's account is inactive. …" when off?
- **Q-RTL-015** (REQ-RTL-002, REQ-RTL-008, REQ-RTL-009, REQ-RTL-010, REQ-RTL-011): Between 2026-12-09 and 2026-12-10 QA intentionally activated Distribu-Houston (confirmed 2026-12-10), linked it to Distribu-HQ (HQ Retailer and Sub Retailers), and the HQ login gained Select a Company, a **Change Location/Company** menu item, sub-retailer rows in Account Details and sub-retailer columns in Location Quantities. Is this the intended baseline? Who owns Distribu-Houston's state, and should QA restore it to inactive?

## Summary
Pages/flows explored: 3 (Distribu-HQ sub-retailer controls; Distribu-Houston status; CWC Users + user dialog). Nothing was saved.
Drift: 13 Requirement drift, 4 Match, 4 Observation rows, 0 Bug, 0 ENVIRONMENT. Proposed files: `qa/test-cases/multi-retailer.test-cases.proposed.md`, `qa/test-cases/rbac-cascade.test-cases.proposed.md`. Observations: OBS-014, OBS-015.

Pass 2 (Q-RTL-014 decision, read-only): pages 2 (Super User Distribu-HQ Details → Sub Retailers; HQ Select a Company). Rows: 3 Match, 1 Requirement drift (new TC 03-RTL-SEL-11), 2 Observation (Q-RTL-016 open; a11y covered by OBS-014), 0 Bug, 0 ENVIRONMENT. Q-RTL-001 / Q-RTL-002 rows marked resolved by the decision. `multi-retailer.test-cases.proposed.md` revised (ENA-01, -05 … -12, MST-04 callout, new SEL-11). Locator maps: `su-hq-sub-retailers.locators.md`, `hq-select-a-company.locators.md`.

## Sync decisions (2026-12-10, QA review)
- **Applied** `multi-retailer.test-cases.proposed.md` and `rbac-cascade.test-cases.proposed.md` in full (proposals discarded).
- **Q-RTL-014 answered:** enable/disable = Super User → Distribu-HQ `/Admin/Details/282` → Details → **Sub Retailers** toggle → Save; HQ tech user then selects the sub on **Select a Company**.
- **Q-RTL-015 answered:** baseline = Distribu-Houston active and linked. Temporary deactivation only inside `@cascade` with guaranteed `try/finally` restore; `01-RTL-ENA-01..09`, `02-RTL-HIE-01`, `04-RTL-MST-04` run (ENA-02/03/04 and HIE-01 gained `@cascade`).
- **REQ-RTL-008..011 revised** (requirements + analysis) to the linked Master Retailer state; REQ-RTL-001/003 reworded.
- **RBAC:** `05-RBAC-CAS-*` may modify `non_tech_user` roles in `@cascade` with restore to Manager only.
- Still open: **Q-RTL-016** (does the toggle alone change Houston's Status/login).

## Slice 4 — Home & Navigation

Scope: `qa/test-cases/home-navigation.test-cases.md` (45 TCs; Support module out of scope). Live exploration 2026-12-10
~12:03–12:12 UTC, Playwright MCP, read-only for data: no setting saved, **Process** not pressed (only Transaction Type set to
"Sale" client-side), nothing toggled in Super User, no profile data changed, **New Order** tile not clicked, **Email Link** on
Forgot password not clicked. **Select** on Select a Company (Distribu-HQ, session context only) was used once. Roles used:
unauthenticated, tech_user, non_tech_user, master_retailer, sub_retailer_1, sub_retailer_2, super_user. Credential values were
typed only through MCP secret names. Exactly **one** wrong-password attempt on a real account (`tech_user`), followed by a
successful sign-in of the same account; all other negative sign-ins used `qa-auto-nonexistent@example.invalid` (5 attempts).

Pages/flows: sign-in (+ negatives), Forgot password, signed-out Welcome, Home (tech_user, non_tech_user, master_retailer,
sub_retailer_1, sub_retailer_2), navbar + Orders dropdown + user menu (5 roles), Dashboard, My Profile + Change Password,
module landing pages (3 roles), Virtual Terminal, 404, sign-out/back/ReturnUrl/cookie replay, viewports 768 and 375,
Connection modal states, concurrent sessions, Super User landing.

Locator maps: `login.locators.md` (rewritten, verified 2026-12-10), `app-shell.locators.md` (header + new "Slice 4
re-verification" section), `virtual-terminal.locators.md` (**new**), `overlays.locators.md` (Connection modal states confirmed
in a snapshot), `select-a-company.locators.md`, `hq-select-a-company.locators.md`, `retailer-module-pages.locators.md`
(Slice 4 re-check notes).

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 01-HOME-SIN-01 / REQ-HOME-001 | Welcome back, text, Email Address, Password, show-password, Keep me logged in, Log in, Forgot password?, Contact support | All present, same names | Match | `login.locators.md` | none |
| 01-HOME-SIN-02 / REQ-HOME-002 | tech_user → `/`, title My Pomodo Dashboard | Same (300–430 ms) | Match | `login.locators.md` | none |
| 01-HOME-SIN-03 / REQ-HOME-002 | non_tech_user → `/` | Same, user menu "Cathy C Cake & Wedding Cottage" | Match | `app-shell.locators.md` | none |
| 01-HOME-SIN-04 / REQ-HOME-002, REQ-RTL-008 | master_retailer → `/` My Pomodo Dashboard | Lands on `/Account/SelectRetailer` "Select a Company" with 3 rows (dishq, dismn, diswh) because sub-retailers are linked; **Select** Distribu-HQ → `/` | Requirement drift (decided baseline 2026-12-10) | `hq-select-a-company.locators.md` | Revise: step 1 expects Select a Company, step 2 Select Distribu-HQ → dashboard |
| 01-HOME-SIN-05 / REQ-HOME-002 | sub_retailer_1 → Select a Company → Select Evolve → `/` | Goes **straight to `/`** "My Pomodo Dashboard", user menu "Tech Support Evolve"; no company selection | Requirement drift (decided baseline) | `select-a-company.locators.md` | Revise title + steps (direct landing); drop the MiniProfiler/Select note |
| 01-HOME-SIN-06 / REQ-HOME-002 | super_user → System Administration `/Admin/Index` | Same (347 ms) | Match | snapshot `/Admin/Index` | none |
| 01-HOME-SIN-07 / REQ-HOME-005 | Forgot password? → `/Account/ForgotPassword` | Same; page heading "Forgot your password?" [h1], "Enter your email", field Email, button Email Link | Match | `login.locators.md` | Revise (minor): also assert heading **Forgot your password?** |
| 01-HOME-SIN-08 / REQ-HOME-006 | Contact support external | `https://pomodosoftware.com/support/`, `target=_blank`, `rel=noopener noreferrer` | Match | `login.locators.md` | none |
| 01-HOME-SIN-09 / REQ-HOME-007 | masked + toggle | Unchanged (`#togglePassword`) | Match | `login.locators.md` | none |
| 01-HOME-SIN-10 / REQ-HOME-008 | checkbox toggles | Unchanged | Match | `login.locators.md` | none |
| 01-HOME-SIN-11 / REQ-HOME-008 / Q-HOME-004 | Manual; effect unknown | Checked → `.AspNet.ApplicationCookie` persistent, expires **48 h** after sign-in; unchecked → session cookie (both HttpOnly, Secure). Inactivity script (240 min) present in both cases | Requirement drift (Q-HOME-004 answered by live app) | `login.locators.md` | Revise: automatable by reading cookie expiry with `context.cookies()`; no browser restart; PO to confirm 48 h is intended |
| 01-HOME-SIN-12 / REQ-HOME-003 | Houston inactive → "Your company's account is inactive…" | Distribu-Houston **active**; sub_retailer_2 lands on `/` "Tech Support Distribu-Houston". Earlier automation note: deselecting Houston in Distribu-HQ Sub Retailers did **not** block login → the inactive path needs Houston's own Super User **Status** off (Q-RTL-016) | Requirement drift (decided baseline: Houston active; temporary deactivation only in `@cascade`) | `distribu-houston-status.locators.md`, `retailer-module-pages.locators.md` | Revise: `@cascade` serial-state with Super User Status deactivation + `try/finally` restore; clarification Q-RTL-016 |
| 01-HOME-SIN-13 / REQ-HOME-004 / Q-HOME-001, Q-HOME-005 | Not authenticated; message unknown | "Invalid login attempt." (same as unknown e-mail); e-mail kept, password cleared; no attempts-remaining / lockout text after 1 attempt; next correct sign-in OK | Requirement drift (Q-HOME-001 answered) | `login.locators.md` | Revise: assert the message; max 1 wrong-password attempt per run, retries 0, followed by a successful sign-in |
| 01-HOME-SIN-14 / REQ-HOME-004 | "Invalid login attempt." | Same (5× with unknown e-mail, no throttling) | Match | `login.locators.md` | none |
| 01-HOME-SIN-15 / REQ-HOME-004 | required messages | Same | Match | `login.locators.md` | none (format message → new SIN-19) |
| 01-HOME-SIN-16 / REQ-HOME-004 | payload not executed | Blocked client-side: "The Email field is not a valid e-mail address."; no POST, no dialog | Requirement drift (expected result can now be concrete) | `login.locators.md` | Revise expected result |
| 01-HOME-SIN-17 / REQ-HOME-002 | double-click → single sign-in | One `POST /Account/Login`, dashboard, no error | Match | run_code evidence in this session | none |
| 01-HOME-SIN-18 / REQ-HOME-004 / Q-HOME-012 | not asserted | UPPER-CASE e-mail + correct password signs in (case-insensitive). Spaces are stripped by the `type=email` input before submit | Requirement drift (Q-HOME-012 answered) | `login.locators.md` | Revise: assert sign-in succeeds; remove clarification |
| (new) 01-HOME-SIN-19 / REQ-HOME-004 | — | Invalid format `qa-not-an-email` → "The Email field is not a valid e-mail address.", textbox `[invalid]`, no POST | Requirement drift (undocumented) | `login.locators.md` | New TC 01-HOME-SIN-19 |
| 02-HOME-NAV-06 / REQ-HOME-012 | for each entry shown: link → route | Reports, Customers, Inventory, Orders ▾ → Virtual Terminal, Configuration, Home all map correctly | Match | `app-shell.locators.md` | none (locator note: exact "Orders" matches 2 links when the dropdown is open) |
| 02-HOME-NAV-07 / REQ-HOME-012 | master_retailer Orders → `/Orders/Index` "Orders" | Same, but only after **Select** Distribu-HQ | Requirement drift (precondition) | `hq-select-a-company.locators.md` | Revise precondition |
| 02-HOME-NAV-09 / REQ-HOME-014 | Tech Support / CWC, e-mail, Profile, Sign out | Same | Match | `app-shell.locators.md` | none |
| 02-HOME-NAV-10 / REQ-HOME-014 | Cathy C / CWC | Same | Match | `app-shell.locators.md` | none |
| 02-HOME-NAV-11 / REQ-HOME-014 | Tech Support / Distribu-HQ, e-mail, Profile, Sign out | Same after Select Distribu-HQ, **plus Change Location/Company** | Requirement drift | `app-shell.locators.md` | Revise precondition + expected (extra item) |
| 02-HOME-NAV-12 / REQ-HOME-023 / Q-HOME-009 | URL + title only | `/Manage/Index` "My Profile": h2 Personal Information; side links Personal Information, Change Password (`/Manage/ChangePassword`); read-only First Name, Last Name, Phone, Email | Requirement drift (Q-HOME-009 answered) | `app-shell.locators.md` | Revise: add content step; remove clarification |
| 02-HOME-NAV-13 / REQ-HOME-015 | Welcome page, then Login → sign-in | Same (`POST /Account/LogOff` → `/`) | Match | `app-shell.locators.md` | none |
| 02-HOME-NAV-14 / REQ-HOME-015 / Q-HOME-008 | back → no protected content; `/` Welcome; `/Inventory/Index` → LOGIN_PATH + ReturnUrl | Back re-requests the page → `LOGIN_PATH?ReturnUrl=%2FInventory%2FIndex`; `/` Welcome; direct URL → login + ReturnUrl | Match (Q-HOME-008 redirect part answered) | `app-shell.locators.md` | Revise (minor): sharpen step 1 expected; remove clarification (server-side part → new NAV-21) |
| (new) 02-HOME-NAV-21 / REQ-HOME-015 | Sign out ends the session | Replayed pre-logout auth cookie is still accepted: `/Customers/Index` → `/Account/SelectRetailer` (error toast) instead of `LOGIN_PATH` | **Bug (suspected, security)** | `screenshots/2026-12-10-home-replayed-cookie-after-signout.png`, OBS-017 | New TC 02-HOME-NAV-21 (clarification: expected redirect to LOGIN_PATH); see Suspected defects |
| 02-HOME-NAV-15 / REQ-HOME-012 / Q-HOME-010 | redirect to sign-in | `LOGIN_PATH?ReturnUrl=<path>`; after sign-in the user lands on the requested URL (`/Inventory/Index` verified) | Requirement drift (Q-HOME-010 answered) | `login.locators.md` | Revise: add ReturnUrl + return step; remove clarification |
| 02-HOME-NAV-16 / REQ-HOME-012 / Q-HOME-011 | non-working page; content TBD | HTTP 404, default ASP.NET page "Server Error in '/' Application." / "The resource cannot be found." with .NET version info (no stack trace); same for `/Home/DoesNotExist`, `/Inventory/DoesNotExist` | Requirement drift (Q-HOME-011 answered as-is; custom page = PO) | `login.locators.md`, OBS-002 | Revise: assert status 404 + heading + no "Stack Trace" |
| 02-HOME-NAV-17 / REQ-HOME-012 / Q-HOME-013 | F5 + Back/Forward; active styling not asserted | F5 on Home, VT, Customers keeps the session; Back/Forward Home ↔ Inventory ↔ Customers correct. Active item = class `selected-header-menu` (no aria-current) | Match (Q-HOME-013 fully answered) | `app-shell.locators.md`, OBS-018 | Revise (minor): assert the active class |
| 02-HOME-NAV-18 / REQ-HOME-001, REQ-HOME-009 | keyboard | Tab order logo → Home … Support → user menu → page; Enter opens Orders dropdown and user menu, ArrowDown walks items, Escape closes; sign-in fields labelled | Match | `app-shell.locators.md` | none (show-password not focusable: OBS-001) |
| 02-HOME-NAV-19 / REQ-HOME-009 / Q-HOME-015 | usable at 768/375 (if in scope) | 768 and 375: **Toggle navigation** button; expanded menu lists all items, Orders dropdown and user menu work; no horizontal scroll; panel scrolls internally at 375; MiniProfiler overlaps labels | Requirement drift (behaviour answered; scope = PO) | `screenshots/2026-12-10-home-navbar-768-expanded.png`, `…-375-user-menu.png` | Revise with concrete steps; keep scope clarification |
| 02-HOME-NAV-20 / REQ-HOME-014 / Q-HOME-020 | long name | Not testable — no long-name record known | Match (unchanged, blocked) | — | none |
| 03-HOME-TIL-01 / REQ-HOME-016 / Q-HOME-014 | pattern + name; tz unknown | h4 "Thursday, December 10th, 7:05:14 AM" (moment `dddd, MMMM Do, LTS`), seeded from server `retailerTimeString` = company local time (CWC Eastern, Evolve/Houston Central; browser zone ignored). h3 greeting "Good Morning Tech Support" — prefix appears a moment after load | Requirement drift (Q-HOME-014 answered) | `app-shell.locators.md` | Revise: remove clarification; greeting assertion with auto-retry |
| 03-HOME-TIL-02 / REQ-HOME-016 | clock updates | Ticks every second | Match | snapshots 7:05:14 → 7:05:22 | none |
| 03-HOME-TIL-07 / REQ-HOME-018 | 5 tile routes | All 5 match (titles My Pomodo Dashboard, Purchase Orders, Product Quick Add, Z Reports, Users) | Match | `app-shell.locators.md` | none |
| (new) 03-HOME-TIL-08 / REQ-HOME-018 | — | **New Order** tile (`#`) → `POST /Orders/CreateOrder` → `/Orders/Edit/<id>` (creates an order) | Requirement drift (undocumented) | `app-shell.locators.md`, OBS-019 | New TC 03-HOME-TIL-08 (clarification Q-HOME-021) |
| (new) 03-HOME-TIL-09 / REQ-HOME-018, Q-HOME-019 | Dashboard content unknown | `/Home/Dashboard`: date heading, greeting, widget panels Today's Sales Total, Today's Audit Info, Register Info, Today's Top Sellers (no Quick Links tiles) | Requirement drift (Q-HOME-019 mostly answered) | `screenshots/2026-12-10-home-dashboard-widgets.png` | New TC 03-HOME-TIL-09 |
| 04-HOME-LND-01 / REQ-HOME-019 | 4 landing pages tech_user | Inventory (sub-module links), My Customers, Pomodo Configuration (9 collapsed sections), Pomodo Reports (categories) | Match | `retailer-module-pages.locators.md` | none |
| 04-HOME-LND-02 / REQ-HOME-019 | 4 landing pages master_retailer | Same, after **Select** Distribu-HQ | Requirement drift (precondition) | `hq-select-a-company.locators.md` | Revise precondition |
| 04-HOME-LND-03 / REQ-HOME-019 | Evolve pages, no 500 | `/Inventory/Index` 200; Customers, Orders, Configuration, Reports open, no error page. No company selection any more | Match (precondition wording outdated) | `retailer-module-pages.locators.md` | Revise precondition (minor) |
| 05-HOME-VTM-01 / REQ-HOME-020 | Click VT in navbar; fields Transaction Type*, Dollar Amount*, Rate (%), Gratuity Amount, Total Amount, Cardholder Name, Address, Zip Code; buttons Manual, Swipe, Process, Override Duplicate | VT is in the **Orders** dropdown. Page opens on an **invoice step**: Transaction Type* (options "", Sale), Dollar Amount*, **Other Charge Rate (%)**, **Other Charge** (display), Total Amount (display), "You are currently in Test Mode."; buttons **Process** (disabled until a type is chosen) and **Close**. Cardholder Name, Address, Zip Code, Gratuity Amount, Manual, Swipe, Override Duplicate exist but are **hidden** until Process | Requirement drift (UI changed to a two-step hosted-checkout flow) | `virtual-terminal.locators.md`, `screenshots/2026-12-10-home-vt-invoice-step-fields.png` | Revise steps/expected; PO to update REQ-HOME-020 |
| 06-HOME-SES-01 / REQ-HOME-021 | warning at 239 min, Resume | Script values unchanged (240 / 1) | Match | `overlays.locators.md` | none |
| 06-HOME-SES-02 / REQ-HOME-021 | Log Out → Welcome | Unchanged (not executed) | Match | `overlays.locators.md` | none |
| 06-HOME-SES-03 / REQ-HOME-021 | auto logout at 240 | Unchanged (not executed) | Match | `overlays.locators.md` | none |
| 06-HOME-SES-04 / REQ-HOME-022 | concurrent sessions | Two contexts signed in as tech_user; context A still works | Match | `app-shell.locators.md` | none |
| 06-HOME-SES-05 / REQ-HOME-002 | slow super_user sign-in | 347 ms today; no duplicate submission | Match | snapshot `/Admin/Index` | none |
| 06-HOME-SES-06 / REQ-HOME-021 / Q-HOME-017 | abort `/Health/Ping` → modal with Wait + Log Out | Aborting `/Health/Ping` gives **SERVER_UNREACHABLE**: title "Connection Problem", **Close** only. Wait + Log Out appear in **SESSION_BLOCKED** ("Request Taking Too Long"): Ping OK, `/Account/SessionHealthCheck` fails. Wait closes the modal (verified) | Requirement drift (test design premise wrong; Q-HOME-017 answered) | `overlays.locators.md`, `screenshots/2026-12-10-home-health-modal-session-blocked.png` | Revise SES-06 to abort SessionHealthCheck; new SES-07 for Connection Problem |
| (new) 06-HOME-SES-07 / REQ-HOME-021 | — | "Connection Problem" with cookie-clearing steps and **Close** | Requirement drift (undocumented) | `screenshots/2026-12-10-home-health-modal-server-unreachable.png` | New TC 06-HOME-SES-07 |
| (login page, all browsers) | — | `#browser-warning` "please use Google Chrome" shown in non-Chrome brands incl. Playwright bundled Chromium | Observation | `login.locators.md` | OBS-016; automation: accept or use `channel: 'chrome'` |
| (sign-in hardening) / Q-HOME-005 | — | No throttling/CAPTCHA after 5 unknown-e-mail failures; no anti-forgery token on the login form | Observation | `login.locators.md` | OBS-020 |
| (a11y) navbar active item, Dashboard View Details, Profile edit icon | — | class-only active state; non-semantic controls | Observation | `app-shell.locators.md` | OBS-018, OBS-021 |

### Account lockout (Q-HOME-005) — finding and recommendation
- **Finding:** one wrong password on `tech_user` → "Invalid login attempt." (identical to an unknown e-mail), no "attempts
  remaining" or lockout text in the page or its source (no `lock`/`attempt`/`captcha` strings). The next correct sign-in worked.
  Five unknown-e-mail failures: same message, ~150 ms each, no throttling. Whether a server-side lockout exists (ASP.NET Identity
  `MaxFailedAccessAttemptsBeforeLockout`) cannot be seen without risking a shared account → **still open for DevOps**.
- **Recommendation (default until DevOps answers):** (1) every repeated or bulk negative sign-in uses an unknown e-mail
  (`qa-unknown-user@example.invalid`); (2) at most **one** wrong-password attempt on a real account per run — only
  01-HOME-SIN-13, in the `serial-state` project with `retries: 0`, immediately followed by a successful sign-in of the same
  account (resets the Identity failure counter if lockout is on); (3) never loop wrong passwords; (4) if lockout testing is
  wanted, ask for a dedicated throwaway account.

### Q-HOME status after live exploration (the analysis file is not edited here — apply at `/sync-test-cases`)

| Q-ID | Status | Answer from the live app / recommended default |
|---|---|---|
| Q-HOME-001 | **Answered** | Wrong password and unknown e-mail both show "Invalid login attempt."; e-mail kept, password cleared (no enumeration) |
| Q-HOME-002 | **Answered** | Client-side: "The Email field is required.", "The Password field is required.", "The Email field is not a valid e-mail address."; field-level messages, focus stays in Email |
| Q-HOME-003 | Answered 2026-12-09, re-confirmed | 240 min / 1 min warning, hard-coded in the layout script; per-company configuration not seen (PO may confirm) |
| Q-HOME-004 | **Partly answered** | Checked → persistent auth cookie, 48 h; unchecked → session cookie. Open for PO: is 48 h intended, and should the 240-min inactivity logout still apply when checked? Default: assert cookie lifetime only |
| Q-HOME-005 | **Open (DevOps)** | No visible lockout/throttling (see above). Default: recommendation above |
| Q-HOME-006 | Answered 2026-12-09 | Re-confirmed: Evolve landing pages render (no 500) |
| Q-HOME-007 | Answered 2026-12-09 | unchanged |
| Q-HOME-008 | **Answered (redirect) / Open (invalidation)** | Sign out → `POST /Account/LogOff` → `/` Welcome; Back → `LOGIN_PATH?ReturnUrl=…`. The auth ticket is **not** invalidated server-side (cookie replay accepted) — PO/dev decision; suspected defect below |
| Q-HOME-009 | **Answered** | My Profile = Personal Information (First/Last Name, Phone, Email, edit icon) + Change Password (current/new/confirm). Changing data not explored (shared accounts) |
| Q-HOME-010 | **Answered** | Yes — `ReturnUrl` is honoured after sign-in |
| Q-HOME-011 | **Answered as-is / Open (PO)** | Default ASP.NET 404 page with version info. PO: custom 404 wanted? Default: assert 404 + "The resource cannot be found." + no stack trace |
| Q-HOME-012 | **Answered** | Case-insensitive; spaces stripped by the browser (`type=email`) |
| Q-HOME-013 | **Answered** | Class `selected-header-menu`, no `aria-current`; Home not marked on `/` (OBS-018) |
| Q-HOME-014 | **Answered** | Company (retailer) local time from the server, en-US moment format `dddd, MMMM Do, LTS` |
| Q-HOME-015 | **Behaviour answered / scope Open (PO)** | Collapsed navbar works at 768 and 375. Default: one P3 viewport test in the desktop `chromium` project (setViewportSize), `mobile` project stays off |
| Q-HOME-016 | **Measured / target Open (PO)** | Sign-in 0.3–0.45 s; landing pages 0.15–0.3 s; slowest Purchase Orders 1.2 s, Dashboard widgets 1.6 s. Default: no timing assertions, only navigation timeouts |
| Q-HOME-017 | **Answered** | SESSION_BLOCKED → "Request Taking Too Long" (Wait / Log Out); SERVER_UNREACHABLE → "Connection Problem" (Close); after 120 s of loader. Proposed new REQ for the analysis: REQ-HOME-024 (Connection modal) |
| Q-HOME-018 | **Observed / Open (PO)** | Wording in use: "Log in" (button), "Login ›" (Welcome link), "Sign out" (user menu), "Log Out" (modals). No privacy / terms / cookie-consent links on the sign-in page (only "© 2026 Pomodo Software. All rights reserved."). Default: no assertion on legal links |
| Q-HOME-019 | **Mostly answered** | Dashboard tile → widget dashboard (Today's Sales Total, Today's Audit Info, Register Info, Today's Top Sellers); `/` is the Quick Links view (`showQuickLinksHomePage`). Open: does the user's Home Widgets / home-page setting change it (not toggled, read-only) |
| Q-HOME-020 | **Open (QA)** | No long-name record. Default: keep NAV-20 blocked |
| **Q-HOME-021 (new)** | **Open (QA/PO)** | May automation click **New Order** (creates an order in CWC) and how is it cleaned up (delete/void)? Default: assert the tile only, never click |

### Suspected defects (for `/draft-bug-report`; none filed)
1. **Sign-out does not invalidate the auth ticket** (REQ-HOME-015, Q-HOME-008, OBS-017) — replaying the pre-logout
   `.AspNet.ApplicationCookie` after **Sign out** is accepted (no redirect to `LOGIN_PATH`; `/Customers/Index` → Select a Company
   with "An unexpected error occurred."). Severity: Medium (security). Evidence:
   `qa/exploration/screenshots/2026-12-10-home-replayed-cookie-after-signout.png`. Needs PO/dev confirmation of the expected
   behaviour before drafting.

### Summary — Slice 4
Pages/flows explored: 16 (listed above). Rows: **27 Match** (4 of them still get a minor wording revision: SIN-07, NAV-14,
NAV-17, LND-03), **21 Requirement drift** (incl. 4 new TCs), **1 Bug (suspected; new TC NAV-21)**, **3 Observation**,
0 ENVIRONMENT. Proposed file: `qa/test-cases/home-navigation.test-cases.proposed.md` (21 revised TCs, 5 new: 01-HOME-SIN-19,
02-HOME-NAV-21, 03-HOME-TIL-08, 03-HOME-TIL-09, 06-HOME-SES-07; none deprecated; 50 TCs total). Observations:
OBS-016 … OBS-021.
