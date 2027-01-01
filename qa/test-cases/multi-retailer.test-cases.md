# Pomodo Cloud test cases

Source analysis: `qa/analysis/multi-retailer.analysis.md` · Last synced with live app: 2026-12-30 (additive corner cases) · Owner: QA

## Group 01 - Sub-retailer activation

Source: `qa/requirements/multi-retailer.md`, §2. Group precondition: **QA decision Q-RTL-016 (2026-12-10):** two Super User controls exist. (1) **Activation** — Distribu-Houston (`/Admin/Details/283`) → **Details** → **Status** → **Active** and **Enabled** → **Save**; while both are off the company is inactive: `sub_retailer_2` is refused with the inactive-account message and the Company Listing shows it only with **Active?** = Inactive/Both. (2) **Linking** — Distribu-HQ (`/Admin/Details/282`) → **Details** → right-hand **Sub Retailers** toggle → **Save & Continue**/**Save**; unlinking only removes it from the Master Retailer's **Select a Company**, the company stays active and its users can still sign in (expected). The Distribu-HQ portal has neither control (`01-RTL-ENA-11`). Baseline (Q-RTL-015): Distribu-Houston **active** and **linked**. A `@cascade` (`serial-state`) TC may change either control temporarily and restores the recorded state in a guaranteed `try/finally` / `afterEach`. `01-RTL-ENA-12` records the starting state.

### 01-RTL-ENA-01 - Super User activates Sub-Retailer, Sub-Retailer logs in

> Revised 2026-12-10 per review: Q-RTL-014 answered by QA; step 4 added for the HQ tech user's **Select a Company** **Select** button.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control). Title changed (was: "Super User enables Sub-Retailer for the Master Retailer, Sub-Retailer logs in"); Q-RTL-016 clarification removed.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env), then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env), then Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Setup (`@cascade` only, QA decision 2026-12-10): as Super User open Distribu-Houston (`/Admin/Details/283`) **Details** tab, switch **Status** → **Active** and **Enabled** off and click **Save** (temporary deactivation). Cleanup (guaranteed `try/finally` / `afterEach`): switch **Active** and **Enabled** on again, **Save**, and verify both show `toggle-active` after reload (baseline). Distribu-Houston stays linked in Distribu-HQ's **Sub Retailers**. |
| Requirements | REQ-RTL-001, REQ-RTL-002 |
| Priority | P0 |
| Tags | @regression @smoke @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Sub-Retailer 2 on the standard login page. | Login is refused with the message "Your company's account is inactive. If you feel this is incorrect, please call tech support." and the browser stays on the login page. |
| 2 | As Super User open Distribu-Houston (`/Admin/Details/283`), **Details** tab, switch **Status** → **Active** and **Enabled** on and click **Save**. | After reopening `/Admin/Details/283` both **Active** and **Enabled** show `toggle-active`. |
| 3 | Sign in as Sub-Retailer 2. | Login succeeds and the user goes straight to **My Pomodo Dashboard** (user menu "Tech Support Distribu-Houston"); no **Select a Company** step and no inactive-account message. |
| 4 | Sign in as Master Retailer, read **Select a Company** and click **Select** in the `dismn` row. | The grid lists `dishq` Distribu-HQ, `dismn` Distribu-Houston and `diswh` Evolve, each with **Select**; **Select** opens **My Pomodo Dashboard** with user menu "Tech Support Distribu-Houston". |
| 5 | Cleanup check: as Super User reopen `/Admin/Details/283` and `/Admin/Details/282`. | Distribu-Houston **Active** and **Enabled** are on, and **Distribu-Houston** is selected in Distribu-HQ's **Sub Retailers** (baseline). |

### 01-RTL-ENA-02 - Inactive Sub-Retailer user cannot sign in

> Revised 2026-12-10 per review: precondition now uses the state probe `01-RTL-ENA-12` (was: "inactive (default)").
>
> Revised 2026-12-10 per review (QA decisions): baseline is Distribu-Houston **active** and selected in Distribu-HQ's **Sub Retailers** (Q-RTL-015 answered); the inactive state is created temporarily inside `@cascade` with a guaranteed cleanup that re-selects it and saves, so this TC runs instead of being skipped. Tag `@cascade` added.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control). The temporary deactivation now switches Distribu-Houston's own **Active** + **Enabled** off.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Setup (`@cascade` only, QA decision 2026-12-10): as Super User open Distribu-Houston (`/Admin/Details/283`) **Details** tab, switch **Status** → **Active** and **Enabled** off and click **Save** (temporary deactivation). Cleanup (guaranteed `try/finally` / `afterEach`): switch **Active** and **Enabled** on again, **Save**, and verify both show `toggle-active` after reload (baseline). |
| Requirements | REQ-RTL-002, REQ-RTL-003 |
| Priority | P0 |
| Tags | @regression @smoke @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the Sub-Retailer 2 credentials on the login page and click **Log in**. | The login page shows "Your company's account is inactive. If you feel this is incorrect, please call tech support." |
| 2 | Check the URL. | The browser stays on the login page and no dashboard is shown. |

### 01-RTL-ENA-03 - Inactive-account message does not appear for a wrong password

> Revised 2027-01-01 per review: Q-RTL-008 — any clear message is accepted for the wrong-password attempt.
>
> Revised 2026-12-10 per review: precondition now uses the state probe `01-RTL-ENA-12` (was: "inactive (default)"); Q-RTL-015.
>
> Revised 2026-12-10 per review (QA decisions): baseline is Distribu-Houston **active** and selected in Distribu-HQ's **Sub Retailers** (Q-RTL-015 answered); the inactive state is created temporarily inside `@cascade` with a guaranteed cleanup that re-selects it and saves, so this TC runs instead of being skipped. Tag `@cascade` added.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control). The temporary deactivation now switches Distribu-Houston's own **Active** + **Enabled** off.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Setup (`@cascade` only, QA decision 2026-12-10): as Super User open Distribu-Houston (`/Admin/Details/283`) **Details** tab, switch **Status** → **Active** and **Enabled** off and click **Save** (temporary deactivation). Cleanup (guaranteed `try/finally` / `afterEach`): switch **Active** and **Enabled** on again, **Save**, and verify both show `toggle-active` after reload (baseline). |
| Requirements | REQ-RTL-002 |
| Priority | P2 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the Sub-Retailer 2 e-mail with a wrong password and click **Log in**. | The inactive-account message is not shown; the generic invalid-login outcome is recorded. |
| 2 | Enter a non-existent e-mail and click **Log in**. | The outcome is recorded and compared with step 1 (unknown e-mail shows "Invalid login attempt.", observed 2026-12-09). |

### 01-RTL-ENA-04 - Refused inactive login leaves no session

> Revised 2026-12-10 per review: precondition now uses the state probe `01-RTL-ENA-12` (was: "inactive (default)"); Q-RTL-015. Step 2 expected aligned with the signed-out Welcome page at `/` (home-navigation sync 2026-12-09; was: redirect to the login page).
>
> Revised 2026-12-10 per review (QA decisions): baseline is Distribu-Houston **active** and selected in Distribu-HQ's **Sub Retailers** (Q-RTL-015 answered); the inactive state is created temporarily inside `@cascade` with a guaranteed cleanup that re-selects it and saves, so this TC runs instead of being skipped. Tag `@cascade` added.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control). The temporary deactivation now switches Distribu-Houston's own **Active** + **Enabled** off.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Setup (`@cascade` only, QA decision 2026-12-10): as Super User open Distribu-Houston (`/Admin/Details/283`) **Details** tab, switch **Status** → **Active** and **Enabled** off and click **Save** (temporary deactivation). Cleanup (guaranteed `try/finally` / `afterEach`): switch **Active** and **Enabled** on again, **Save**, and verify both show `toggle-active` after reload (baseline). |
| Requirements | REQ-RTL-002 |
| Priority | P2 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Attempt to sign in as Sub-Retailer 2 and get the refusal. | The inactive-account message is shown. |
| 2 | Open `/` directly. | The signed-out **Welcome** page is shown (heading "Welcome to Your Pomodo Cloud!" with a **Login** link); no session exists. |

### 01-RTL-ENA-05 - Disabling Distribu-Houston again blocks login

> Revised 2026-12-10 per review: Q-RTL-014 answered by QA — enable/disable uses the Super User **Sub Retailers** toggle on Distribu-HQ (`/Admin/Details/282`, **Details** tab) (was: Distribu-Houston **Status** button); precondition uses `01-RTL-ENA-12`.
>
> Revised 2026-12-10 per review (QA decisions): baseline is Distribu-Houston **active** and selected in Distribu-HQ's **Sub Retailers** (Q-RTL-015 answered); the inactive state is created temporarily inside `@cascade` with a guaranteed cleanup that re-selects it and saves, so this TC runs instead of being skipped.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control). Steps use the Status toggles.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston active (baseline). Cleanup (guaranteed `try/finally` / `afterEach`): switch **Active** and **Enabled** on again, **Save**, and verify `toggle-active` after reload. |
| Requirements | REQ-RTL-001 |
| Priority | P1 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Super User open Distribu-Houston (`/Admin/Details/283`), **Details** tab; make sure **Active** and **Enabled** are on and click **Save**. | Both show `toggle-active` after reload. |
| 2 | Switch **Active** and **Enabled** off and click **Save**. | Both show `toggle-inactive` after reload. |
| 3 | Sign in as Sub-Retailer 2. | Login is refused with "Your company's account is inactive. If you feel this is incorrect, please call tech support." |

### 01-RTL-ENA-06 - Enabling an already enabled Sub-Retailer is harmless

> Revised 2026-12-10 per review: Q-RTL-014 answered by QA — path is Distribu-HQ (`/Admin/Details/282`) → **Details** → **Sub Retailers** → **Distribu-Houston** → **Save** (was: Distribu-Houston **Status** button). The item is a toggle, so "repeat the enable action" means saving again without clicking it, not a second click.
>
> Revised 2026-12-10 per review (QA decisions): baseline is Distribu-Houston **active** and selected in Distribu-HQ's **Sub Retailers** (Q-RTL-015 answered); the inactive state is created temporarily inside `@cascade` with a guaranteed cleanup that re-selects it and saves, so this TC runs instead of being skipped.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): this TC is about **linking** — the Sub Retailers toggle; the baseline is linked, so the restore keeps it selected (was: deselect after the test).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston linked in Distribu-HQ's **Sub Retailers** (baseline). Cleanup (guaranteed `try/finally` / `afterEach`): restore the **Distribu-Houston** toggle to the state recorded at the start, **Save**, and verify after reload. |
| Requirements | REQ-RTL-001 |
| Priority | P3 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Super User make sure **Distribu-Houston** is selected in Distribu-HQ's (`/Admin/Details/282`) **Sub Retailers** and click **Save**; reopen `/Admin/Details/282` and click **Save** again without changing any toggle. | No error; **Distribu-Houston** is still selected once (`toggle-active`). |
| 2 | Sign in as Master Retailer and read **Select a Company**. | Distribu-Houston (`dismn`) appears in exactly one row. |
| 3 | Cleanup check: reopen `/Admin/Details/282`. | **Distribu-Houston** shows `toggle-active` (baseline). |

### 01-RTL-ENA-07 - Enabling is reflected in the Super User Company Listing

> Revised 2026-12-10 per review: Q-RTL-014 answered by QA — step 1 uses the Super User **Sub Retailers** toggle on Distribu-HQ (was: Distribu-Houston **Status** button).
>
> Revised 2026-12-10 per review (QA decisions): baseline is Distribu-Houston **active** and selected in Distribu-HQ's **Sub Retailers** (Q-RTL-015 answered); the inactive state is created temporarily inside `@cascade` with a guaranteed cleanup that re-selects it and saves, so this TC runs instead of being skipped.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control). Q-RTL-007 answered by the same decision (inactive = **Active** and **Enabled** off).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Distribu-Houston active (baseline). Cleanup (guaranteed `try/finally` / `afterEach`): switch **Active** and **Enabled** on again, **Save**, and verify `toggle-active` after reload. |
| Requirements | REQ-RTL-001, REQ-RTL-003, REQ-RTL-004 |
| Priority | P1 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Super User open Distribu-Houston (`/Admin/Details/283`), switch **Active** and **Enabled** off and click **Save** (temporary deactivation). | Both show `toggle-inactive` after reload. |
| 2 | On `/Admin/Index` search `dis` in **Company Code** with **Active?** at its default (Active), then with **Inactive**. | Default: Distribu-HQ and Evolve are listed, Distribu-Houston is not. Inactive: Distribu-Houston is listed. |
| 3 | Cleanup: switch Distribu-Houston's **Active** and **Enabled** on, **Save**, and search `dis` with the default filter again. | Distribu-Houston is listed together with Distribu-HQ and Evolve (baseline). |

### 01-RTL-ENA-08 - Disabling a Sub-Retailer while its user has an open session

> Clarification needed: Q-RTL-006 — what happens to an open sub-retailer session when it is disabled is unknown.
>
> Revised 2026-12-10 per review: role of the disabling step changed to Super User; Q-RTL-014 answered by QA — the disabling control is the **Sub Retailers** toggle on Distribu-HQ's **Details** tab (was: Distribu-Houston **Status**).
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston active (baseline) and Sub-Retailer 2 signed in. Cleanup (guaranteed `try/finally` / `afterEach`): switch **Active** and **Enabled** on again, **Save**, and verify. |
| Requirements | REQ-RTL-001, REQ-RTL-002 |
| Priority | P3 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Super User open Distribu-Houston (`/Admin/Details/283`), switch **Active** and **Enabled** off and click **Save**. | Both show `toggle-inactive` after reload. |
| 2 | As Sub-Retailer 2 click a link in the open session. | The outcome is recorded (session ended, still valid or error). |

### 01-RTL-ENA-09 - Sub-Retailer 2 session is created after activation

> Revised 2026-12-10 per review: Q-RTL-014 answered by QA — step 1 uses the Super User **Sub Retailers** toggle on Distribu-HQ (was: Distribu-Houston **Status** button). While Distribu-Houston is active (as on 2026-12-10) the session can be saved without step 1.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | State recorded by `01-RTL-ENA-12`; auth setup skips this role while inactive. Restore: set Distribu-Houston back to the recorded state; if that is inactive the saved Sub-Retailer 2 session becomes invalid. |
| Requirements | REQ-RTL-001 |
| Priority | P3 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | If Distribu-Houston is inactive, as Super User open it (`/Admin/Details/283`), switch **Active** and **Enabled** on and click **Save**. | Both show `toggle-active` after reload. |
| 2 | Sign in as Sub-Retailer 2 through the normal login and save the session. | **My Pomodo Dashboard** opens with "Tech Support Distribu-Houston"; the session is saved and reusable. |
| 3 | Restore Distribu-Houston to the recorded state. | The state matches `01-RTL-ENA-12`. |

### 01-RTL-ENA-10 - Sub-Retailer cannot enable companies

> Revised 2026-12-21 per review: Q-RTL-007 is closed (Answered 2026-12-10); only the Super User changes a company's Active and Enabled toggles, so a Sub-Retailer cannot enable companies.
>
> Revised 2026-12-10 per review: `[label TBD]` replaced — the only status control is in the Super User portal; the retailer-side places where one could appear are listed. Verified live for Distribu-HQ (`master_retailer`) only; Evolve and CWC are checked in the automation stage.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Sub-Retailer 1 and CWC Tech User signed in separately. Read-only. |
| Requirements | REQ-RTL-001 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Configuration** > **Your Pomodo Account Details**, click a company row to open **Update Company**, then close it with **Close**. | The dialog shows address and contact fields only; there is no **Enabled** / **Active** status control. |
| 2 | Open `/Admin/Details/283` and `/Admin/Details/282` directly. | The Super User portal is not rendered (redirect to login or denial, as in `03-RBAC-DEN-05`); no **Status** button and no **Sub Retailers** toggle is available. |

### 01-RTL-ENA-11 - Distribu-HQ offers no sub-retailer enable or disable control

> Revised 2026-12-10 per review: Q-RTL-014 answered by QA — enabling is a Super User action (Distribu-HQ **Details** → **Sub Retailers**), so the absence of a control in the Master Retailer UI is the expected result, not a defect (was: "flips to a defect if the PO requires a Master Retailer control").

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Master Retailer with Distribu-HQ selected on **Select a Company**. Read-only; no Save is clicked. |
| Requirements | REQ-RTL-001 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Configuration** and read every section (**Company Control** … **Tech Control**). | No link names a sub-retailer, activation or company status. |
| 2 | Open **Your Pomodo Account Details**, click the **Distribu-Houston** row and read **Update Company**; click **Close**. | Fields: Company Code, Company Name (read-only), Billing Address Attention, Billing Address, Billing Address Line 2, City, State, Zip, Phone Number, Fax, Email, Notes; buttons **Close** and **Save**; no status control. |
| 3 | Open **Company Details** and read the tabs **Contact Info**, **Data Usage**, **Time Zone**, **Barcode Printing**. | No sub-retailer or status control on any tab. |

### 01-RTL-ENA-12 - Distribu-Houston state probe (pre-check for the group)

> Revised 2026-12-10 per review: new TC — Distribu-Houston was found active on 2026-12-10 (Q-RTL-015), so every activation TC first records the real starting state. Step 3 added after QA answered Q-RTL-014: the enabling control is Distribu-HQ's **Sub Retailers** toggle, so its state is part of the probe.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Details/283`, `/Admin/Details/282` |
| Precondition | Read-only; no toggle or Save is clicked. |
| Requirements | REQ-RTL-001, REQ-RTL-003, REQ-RTL-004 |
| Priority | P1 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open Distribu-Houston (`/Admin/Details/283`) **Details** tab and read **Status** → **Enabled** and **Active**. | Both states are recorded (on = class `toggle-active`). Observed 2026-12-10: both on. |
| 2 | Open `/Admin/Index`, enter `dis` in **Company Code**, set **Active?** to **Inactive** and click **Search**. | Either Distribu-Houston is listed (inactive start) or the grid shows "There are no retailers matching your search." (active start, observed 2026-12-10). The result is exposed to the group so inactive-path TCs run or skip. |
| 3 | Open Distribu-HQ (`/Admin/Details/282`) **Details** tab and read the **Distribu-Houston** and **Evolve** toggles in the right-hand **Sub Retailers** section. | Each state is recorded (`toggle-active` / `toggle-inactive`). Observed 2026-12-10 ~06:57 UTC: both selected; the other 120 items are not. |

### 01-RTL-ENA-13 - Unlinking a Sub-Retailer only removes it from the Master Retailer's Select a Company

> Revised 2026-12-10 per review: new TC — QA decision Q-RTL-016: deselecting Distribu-Houston in Distribu-HQ's **Sub Retailers** and saving removes it from the Master Retailer's **Select a Company** only; the company stays **Active** and `sub_retailer_2` can still sign in (expected).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env), then Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env), then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston active and linked (baseline). Cleanup (guaranteed `try/finally` / `afterEach`): select **Distribu-Houston** in Distribu-HQ's **Sub Retailers** again, **Save**, and verify `toggle-active` after reload. |
| Requirements | REQ-RTL-017, REQ-RTL-008 |
| Priority | P1 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Super User open Distribu-HQ (`/Admin/Details/282`) **Details** tab, deselect **Distribu-Houston** in **Sub Retailers** and click **Save & Continue**. | **Distribu-Houston** shows `toggle-inactive` after reload. |
| 2 | Sign in as Master Retailer and read **Select a Company**. | Rows `dishq` Distribu-HQ and `diswh` Evolve are listed; `dismn` Distribu-Houston is not. |
| 3 | As Super User search `dis` on `/Admin/Index` with **Active?** at its default (Active). | Distribu-Houston is still listed (it stays active). |
| 4 | Sign in as Sub-Retailer 2. | Login succeeds to **My Pomodo Dashboard** ("Tech Support Distribu-Houston"); no inactive-account message. |
| 5 | Cleanup: select **Distribu-Houston** in Distribu-HQ's **Sub Retailers** and click **Save & Continue**. | The toggle shows `toggle-active` after reload; Master Retailer's **Select a Company** lists `dismn` again. |

## Group 02 - Company hierarchy and state in Super User portal

Source: `qa/requirements/multi-retailer.md`, §1, §2.5, §6.5. Group precondition: Signed in as Super User; read-only (no toggle is clicked), except `02-RTL-HIE-01`, which runs in `@cascade` with the temporary Distribu-Houston deactivation and guaranteed cleanup (QA decision 2026-12-10).

### 02-RTL-HIE-01 - Listing shows inactive Sub-Retailer only with Inactive or Both

> Revised 2026-12-10 per review: precondition uses the state probe `01-RTL-ENA-12` (was: "inactive (default)").
>
> Revised 2026-12-10 per review (QA decisions): baseline is Distribu-Houston **active** and selected in Distribu-HQ's **Sub Retailers** (Q-RTL-015 answered); the inactive state is created temporarily inside `@cascade` with a guaranteed cleanup that re-selects it and saves, so this TC runs instead of being skipped. Tag `@cascade` added.
>
> Revised 2026-12-10 per review (QA decision Q-RTL-016): activation is Distribu-Houston's **own** **Status** → **Active** + **Enabled** toggles (`/Admin/Details/283`); the Distribu-HQ **Sub Retailers** toggle only links/unlinks it for the Master Retailer's **Select a Company** (was: Sub Retailers toggle used as the activation control). The temporary deactivation now switches Distribu-Houston's own **Active** + **Enabled** off.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Setup (`@cascade` only, QA decision 2026-12-10): as Super User open Distribu-Houston (`/Admin/Details/283`) **Details** tab, switch **Status** → **Active** and **Enabled** off and click **Save** (temporary deactivation). Cleanup (guaranteed `try/finally` / `afterEach`): switch **Active** and **Enabled** on again, **Save**, and verify both show `toggle-active` after reload (baseline). |
| Requirements | REQ-RTL-003, REQ-RTL-004 |
| Priority | P1 |
| Tags | @regression @smoke @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search `dis` in **Company Code** with **Active?** at default (Active). | Distribu-HQ and Evolve are listed; Distribu-Houston is not. |
| 2 | Set **Active?** to Inactive and search. | Only Distribu-Houston is listed. |
| 3 | Set **Active?** to Both and search. | All three companies are listed. |

### 02-RTL-HIE-02 - Hierarchy types and codes match the QA baseline

> Clarification needed: Q-RTL-005 — Evolve account number ends "sub2" while it is `sub_retailer_1`; the mapping is unconfirmed.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Read-only. |
| Requirements | REQ-RTL-015 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the details of Distribu-HQ, Evolve and Distribu-Houston. | Types are HQ, Sub, Sub and codes are `dishq`, `diswh`, `dismn` respectively; the account number endings are recorded. |

### 02-RTL-HIE-03 - Enabled and Active toggles of an active and an inactive Sub-Retailer

> Clarification needed: Distribu-Houston is off-limits for status changes (outside the approved sandbox companies CWC / Distribu-HQ / Evolve, and it is active since 2026-12-10) — the precondition needs an inactive Sub-Retailer. Needs approval to toggle Distribu-Houston's Status temporarily, or a rewrite of the TC to an approved company.
>
> Revised 2026-12-21 per review: Q-RTL-007 is closed (Answered 2026-12-10); a company is inactive when its own Active and Enabled toggles are off.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Evolve (active) and Distribu-Houston (inactive); no clicks. |
| Requirements | REQ-RTL-003, REQ-RTL-001 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Details** tab of Evolve and read **Enabled** and **Active**. | Toggle states are recorded. |
| 2 | Open the **Details** tab of Distribu-Houston and read **Enabled** and **Active**. | Toggle states are recorded and the differing toggle is identified. |

## Group 03 - Company selection after login

Source: `qa/requirements/multi-retailer.md`, §3.1-§3.4. Group precondition: **QA decision 2026-12-10:** **Select a Company** is shown only to a **Master Retailer (HQ)** user while at least one sub-retailer is linked to it; sub-retailer users (`sub_retailer_1`, `sub_retailer_2`) sign in straight to **My Pomodo Dashboard**. Evolve (`sub_retailer_1`) is active. A sub-retailer user must not reach other companies through `/Account/SelectRetailer` (REQ-RTL-016).

### 03-RTL-SEL-01 - Sub-Retailer goes straight to the dashboard after login

> Revised 2026-12-10 per review (QA decision): Select a Company is shown only to a Master Retailer with ≥1 linked sub-retailer; sub-retailer users go straight to the dashboard. (was: "Sub-Retailer sees the Select a Company grid after login").

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Not signed in. |
| Requirements | REQ-RTL-005 |
| Priority | P1 |
| Tags | @regression @smoke @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Sub-Retailer 1. | **My Pomodo Dashboard** opens; the browser is not on `/Account/SelectRetailer` and no **Select a Company** heading is shown. |

### 03-RTL-SEL-02 - Sub-Retailer dashboard is scoped to its own company

> Revised 2026-12-10 per review (QA decision): Select a Company is shown only to a Master Retailer with ≥1 linked sub-retailer; sub-retailer users go straight to the dashboard. (was: "Choosing Select opens the dashboard for the company"; the Select step is gone for sub-retailers).

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Sub-Retailer 1. |
| Requirements | REQ-RTL-006 |
| Priority | P1 |
| Tags | @regression @smoke @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the dashboard heading and the user menu. | **My Pomodo Dashboard** is shown and the user menu reads "Tech Support Evolve". |

### 03-RTL-SEL-04 - Master Retailer company selection after login

> Revised 2026-12-10 per review (QA decision): REQ-RTL-008 updated to the linked Master Retailer state (Distribu-HQ linked to Distribu-Houston and Evolve through the Super User **Sub Retailers** section); Q-RTL-015 answered.
>
> Revised 2026-12-10 per review: expected result follows the live app (was: "My Pomodo Dashboard opens directly; Select a Company is not shown"); title changed from "Master Retailer goes straight to the dashboard".
>
> Revised 2026-12-10 per review (QA decision): the hardcoded navbar list was removed from step 1 — the HQ's modules are configured per company by the Super User.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Not signed in. |
| Requirements | REQ-RTL-008 |
| Priority | P1 |
| Tags | @regression @smoke @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Master Retailer. | `/Account/SelectRetailer` opens (title **Select a Company**) with rows `dishq` Distribu-HQ, `dismn` Distribu-Houston, `diswh` Evolve; the user menu reads "Tech Support Select a Company". |
| 2 | Click **Select** in the `dishq` row. | **My Pomodo Dashboard** opens; the user menu reads "Tech Support Distribu-HQ". |

### 03-RTL-SEL-05 - Unauthenticated user cannot open Select a Company

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | Not signed in. |
| Requirements | REQ-RTL-005 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Account/SelectRetailer` while not signed in. | The login page is shown and no company list is displayed. |

### 03-RTL-SEL-07 - Dashboard stays on the selected company after refresh and Back

> Revised 2026-12-10 per review (QA decision): Select a Company is shown only to a Master Retailer with ≥1 linked sub-retailer; sub-retailer users go straight to the dashboard. Precondition no longer mentions selecting Evolve.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Sub-Retailer 1 (dashboard for Evolve). |
| Requirements | REQ-RTL-006 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Refresh the dashboard. | The dashboard still shows Evolve ("Tech Support Evolve"). |
| 2 | Press the browser Back button. | The behaviour is recorded. |

### 03-RTL-SEL-08 - Sub-Retailer goes straight to the dashboard on every login

> Revised 2026-12-10 per review (QA decision): Select a Company is shown only to a Master Retailer with ≥1 linked sub-retailer; sub-retailer users go straight to the dashboard. (was: "Select a Company is shown on every login (no switcher)").

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Signed in as Sub-Retailer 1. |
| Requirements | REQ-RTL-005 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign out and sign in again as Sub-Retailer 1. | **My Pomodo Dashboard** opens again ("Tech Support Evolve"); **Select a Company** is not shown. |

### 03-RTL-SEL-09 - Select is operable with the keyboard

> Clarification needed: Q-RTL-011 — the Select control (suspected D5) is an anchor without href; keyboard accessibility is expected but unconfirmed.
>
> Revised 2026-12-10 per review (QA decision): Select a Company is shown only to a Master Retailer with ≥1 linked sub-retailer; sub-retailer users go straight to the dashboard. Role changed to Master Retailer (was: Sub-Retailer 1).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | Signed in as Master Retailer on **Select a Company**. |
| Requirements | REQ-RTL-005 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Use only Tab and Enter to focus and activate **Select**. | The control is focusable and activates; **My Pomodo Dashboard** opens. |

### 03-RTL-SEL-10 - Concurrent Sub-Retailer sessions

> Clarification needed: Q-RBAC-013 — concurrent sessions for sub users are unverified (this callout cited Q-RTL-009, which is answered and concerns Select a Company visibility).
>
> Revised 2026-12-10 per review (QA decision): Select a Company is shown only to a Master Retailer with ≥1 linked sub-retailer; sub-retailer users go straight to the dashboard. Step 1 no longer selects Evolve.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Two isolated browser contexts. |
| Requirements | REQ-RTL-005 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Sub-Retailer 1 in both contexts. | Both sessions work (outcome recorded). |

### 03-RTL-SEL-11 - Master Retailer opens an enabled Sub-Retailer with Select and switches back

> Revised 2026-12-10 per review: new TC — QA answer to Q-RTL-014: once a sub-retailer is enabled in Distribu-HQ's Super User **Sub Retailers** section, the HQ tech user reaches it from **Select a Company** with its **Select** button. Observed read-only on 2026-12-10 (`qa/exploration/hq-select-a-company.locators.md`).
>
> Revised 2026-12-10 per review (QA decision): the hardcoded navbar and Home-tile lists were removed from step 2 — Distribu-Houston's modules are configured per company by the Super User.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | `01-RTL-ENA-12` step 3 reports **Distribu-Houston** selected in Distribu-HQ's **Sub Retailers**; otherwise skip. No data is changed; end with Distribu-HQ selected. |
| Requirements | REQ-RTL-001, REQ-RTL-008, REQ-RTL-011 |
| Priority | P1 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Master Retailer and read **Select a Company**. | Title **Select a Company**; rows `dishq` Distribu-HQ, `dismn` Distribu-Houston, `diswh` Evolve, each with a **Select** button; the 4th column is empty. |
| 2 | Click **Select** in the `dismn` row. | **My Pomodo Dashboard** opens; user menu "Tech Support Distribu-Houston". |
| 3 | Open the user menu and click **Change Location/Company**. | `/Account/SelectRetailer` opens; the `dismn` row shows **Current Selection**. |
| 4 | Click **Select** in the `dishq` row. | **My Pomodo Dashboard** opens with user menu "Tech Support Distribu-HQ". |

### 03-RTL-SEL-12 - Master Retailer with no linked Sub-Retailer goes straight to the dashboard

> Revised 2026-12-10 per review: new TC — QA decision: Select a Company appears for the Master Retailer only while at least one sub-retailer is linked.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Baseline: Distribu-Houston and Evolve linked in Distribu-HQ's **Sub Retailers**. Setup (`@cascade` only): deselect **Distribu-Houston** and **Evolve**, **Save & Continue**. Cleanup (guaranteed `try/finally` / `afterEach`): select both again, **Save & Continue**, and verify both `toggle-active` after reload. |
| Requirements | REQ-RTL-008 |
| Priority | P2 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Master Retailer. | **My Pomodo Dashboard** opens directly with user menu "Tech Support Distribu-HQ"; **Select a Company** is not shown. |
| 2 | Cleanup check: as Super User reopen `/Admin/Details/282`. | **Distribu-Houston** and **Evolve** are selected again (baseline). |

### 03-RTL-SEL-13 - Sub-Retailer cannot reach other companies through /Account/SelectRetailer

> Revised 2026-12-10 per review: new TC — QA decision: a sub-retailer reaching Distribu-HQ or Distribu-Houston via `/Account/SelectRetailer` is a **security defect** (drafted in triage). The TC asserts the requirement and stays failing until the defect is fixed.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | Signed in as Sub-Retailer 1 (dashboard for Evolve). Read-only. |
| Requirements | REQ-RTL-016, REQ-RTL-012 |
| Priority | P0 |
| Tags | @regression @rtl @security |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Account/SelectRetailer` directly. | No row for `dishq` Distribu-HQ or `dismn` Distribu-Houston is offered (denied, redirected, or only Evolve listed). |
| 2 | If a **Select** action for another company is present, click it. | The session stays on Evolve: the user menu still reads "Tech Support Evolve"; no Distribu-HQ or Distribu-Houston dashboard is shown. |

## Group 04 - Master Retailer data scope

Source: `qa/requirements/multi-retailer.md`, §4.1-§4.3, §4.5. Group precondition: Signed in as Master Retailer (Distribu-HQ); read-only (no copy is performed).

### 04-RTL-MST-01 - Your Pomodo Account Details lists Distribu-HQ and its linked Sub-Retailers

> Revised 2026-12-10 per review (QA decision): REQ-RTL-009 updated to the linked Master Retailer state (Distribu-HQ linked to Distribu-Houston and Evolve through the Super User **Sub Retailers** section); Q-RTL-015 answered.
>
> Revised 2026-12-10 per review: expected result changed from "Only Distribu-HQ is listed" to the three linked companies; title changed (was: "Your Pomodo Account Details lists only Distribu-HQ").

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Distribu-HQ selected on **Select a Company**. |
| Requirements | REQ-RTL-009 |
| Priority | P1 |
| Tags | @regression @smoke @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Your Pomodo Account Details**. | Columns **Code**, **Name**, **Address**, **City**, **State**, **# of Registers**; rows `dismn` Distribu-Houston, `dishq` Distribu-HQ, `diswh` Evolve; "Showing 1 - 3 of 3". |

### 04-RTL-MST-02 - Account Details search returns only companies in the Distribu-HQ hierarchy

> Revised 2026-12-10 per review (QA decision): REQ-RTL-009 updated to the linked Master Retailer state (Distribu-HQ linked to Distribu-Houston and Evolve through the Super User **Sub Retailers** section); Q-RTL-015 answered.
>
> Revised 2026-12-10 per review: expected result follows the live link state (was: "no Sub-Retailer record is shown"); title changed (was: "Account Details search does not expose Sub-Retailers"). Filter labels are **Company Code** and **Company Name** (was: "Name").

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Distribu-HQ selected on **Select a Company**. |
| Requirements | REQ-RTL-009 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search **Company Code** `dis`, then **Company Name** `Evolve`, then `Houston`, clicking **Search** each time. | Only companies linked to Distribu-HQ are returned (`dis` → 3 rows; `Evolve` → Evolve; `Houston` → Distribu-Houston); no company outside the Distribu-HQ hierarchy is ever shown [search results not run live on 2026-12-10 — verify in the automation stage]. |

### 04-RTL-MST-03 - Location Quantities shows quantity columns per linked company

> Revised 2026-12-10 per review (QA decision): REQ-RTL-010 updated to the linked Master Retailer state (Distribu-HQ linked to Distribu-Houston and Evolve through the Super User **Sub Retailers** section); Q-RTL-015 answered.
>
> Revised 2026-12-10 per review: expected columns follow the live app (was: only "Distribu-HQ Qty on Hand" and "Distribu-HQ Qty Committed"); a **Qty Available** column exists per company; title changed (was: "Location Quantities shows Distribu-HQ columns only").

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Distribu-HQ selected; state recorded by `01-RTL-ENA-12`. |
| Requirements | REQ-RTL-010 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Location Quantities** and read the column headers. | After **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Manufacturer**, **Product Type**, **Pkg Type**, **Sub Type**, three columns per linked company: "Distribu-Houston Qty on Hand / Qty Committed / Qty Available", "Evolve Qty on Hand / Qty Committed / Qty Available", "Distribu-HQ Qty on Hand / Qty Committed / Qty Available". |

### 04-RTL-MST-04 - Location Quantities with Distribu-Houston enabled

> Revised 2026-12-10 per review (QA decision): Q-RTL-003 answered by the REQ-RTL-010 revision — with Distribu-Houston active and linked, its three quantity columns are expected (was: clarification needed).
>
> Revised 2026-12-10 per review: restore no longer uses a Master Retailer control (none exists); per the QA answer to Q-RTL-014 it uses the Super User **Sub Retailers** toggle on Distribu-HQ (`/Admin/Details/282`); observed columns recorded.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Distribu-Houston active and selected in Distribu-HQ's **Sub Retailers** (baseline, QA decision 2026-12-10). Runs in `@cascade` after the activation TCs; cleanup guarantees the baseline (select **Distribu-Houston**, **Save**). |
| Requirements | REQ-RTL-010 |
| Priority | P3 |
| Tags | @regression @rtl @houston-mutation |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Location Quantities** with Distribu-Houston active. | "Distribu-Houston Qty on Hand", "Distribu-Houston Qty Committed" and "Distribu-Houston Qty Available" columns are shown (observed 2026-12-10). |

### 04-RTL-MST-05 - Master Retailer user menu offers Change Location/Company

> Revised 2026-12-10 per review (QA decision): REQ-RTL-011 updated to the linked Master Retailer state (Distribu-HQ linked to Distribu-Houston and Evolve through the Super User **Sub Retailers** section); Q-RTL-015 answered.
>
> Revised 2026-12-10 per review: expected result changed from "No retailer switcher control is present"; title changed (was: "No retailer switcher in the Master Retailer UI"). The menu was read on Configuration pages (shared layout); the other pages are confirmed in the automation stage.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-HQ selected; signed in on **My Pomodo Dashboard**. |
| Requirements | REQ-RTL-011 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the user menu "Tech Support Distribu-HQ" on Home, **Inventory** > Products and **Orders**. | The menu lists the login e-mail, **Profile**, **Change Location/Company** and **Sign out** on every page; there is no other switcher in the navbar. |
| 2 | Click **Change Location/Company**. | `/Account/SelectRetailer` (**Select a Company**) opens with the three linked companies. |

### 04-RTL-MST-06 - R2R Copy Products page offers Select Retailer to Copy From

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Open only; no copy is performed. |
| Requirements | REQ-RTL-013 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Master Retailer open **Configuration** > **R2R Copy Products**. | The page shows tabs Copy Products, History, Package Type Mapping and **Select Retailer to Copy From**. |
| 2 | As CWC Tech User open the same page. | The page is shown scoped to Cake & Wedding Cottage. |

### 04-RTL-MST-07 - Select Retailer to Copy From list content

> Clarification needed: Q-RTL-012 — which retailers should appear is unknown. Target companies are QA-safe (2026-12-09), but a copy limited to `QA-AUTO-` products that can be undone is not yet known; list only, no copy.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Open only; no copy is performed. |
| Requirements | REQ-RTL-013 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Select Retailer to Copy From** list. | The listed retailers are recorded. |

### 04-RTL-MST-08 - Location Quantities columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-RTL-02 (qa/standards/grid-register.md). Each search or sort request takes about 20–25 s in QA: wait for the grid refresh with a timeout of 60 s or more. Suspected defect (to be reproduced in the automation run): the ascending order on Item Code and Description returned rows out of order on 2026-12-11.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Distribu-HQ selected; state recorded by `01-RTL-ENA-12`. Read-only. |
| Requirements | REQ-RTL-010, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Location Quantities** and click **Search**. For each of **Item Code**, **Description**, **Department**, **Category**, **Sub Category**, **Product Type**, **Pkg Type** (all text): read the current order, click the header and wait for the grid to refresh. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |
| 3 | Check the headers of the six quantity columns ("Distribu-Houston / Evolve / Distribu-HQ Qty on Hand" and "Qty Committed"). | They are shown without a sort link (REQ-GRID-001-e). |

### 04-RTL-MST-09 - Location Quantities shows an informational message before the first search

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-RTL-02 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Distribu-HQ selected. Read-only. |
| Requirements | REQ-RTL-010, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Location Quantities** and do not search. | No data rows are shown; one message row shows "Click search to find the matching products."; no "Showing X - Y of N" label is shown. |

### 04-RTL-MST-10 - Location Quantities search accepts text containing "<"

> Revised 2026-12-30 per review: step 1 searches the input that reproduces BUG-038.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Distribu-HQ selected. Read-only. |
| Requirements | REQ-RTL-010 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Type `<b>x</b>` in **Item Code** and click **Search**. | No error message; matching products or "There are no products matching your search." (currently fails: BUG-038). |

### 04-RTL-MST-11 - Account Details search is contains, case-insensitive, trimmed and resettable

> Revised 2026-12-30 per review: new TC from corner-case exploration.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Distribu-HQ selected. Read-only. |
| Requirements | REQ-RTL-009 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search **Company Code** `is`, then `DISHQ`, then `  dishq  `. | `is` returns the three companies; the other two return only `dishq`. |
| 2 | Search **Company Code** `cwc`. | "There are no locations matching your search." |
| 3 | Click **Reset**. | The three companies are listed again. |

## Group 05 - Sub-retailer isolation and Evolve baseline

Source: `qa/requirements/multi-retailer.md`, §4.4, §5.1. Group precondition: Isolation needs SETUP-02 (operational modules for Evolve, `07-SU-SET-02`; Q-RTL-004 answered 2026-12-09) and Distribu-Houston enabled (baseline since 2026-12-10; Super User **Sub Retailers** toggle on Distribu-HQ, Q-RTL-014). Evolve is QA-safe: it creates `QA-AUTO-<runId>` records and deletes them in teardown. Distribu-Houston is only read.

### 05-RTL-ISO-01 - Sub-Retailer 2 cannot see a Sub-Retailer 1 record in lists and search

> Clarification needed: Q-RTL-001 — depends on Distribu-Houston being enabled (Super User **Sub Retailers** toggle on Distribu-HQ, Q-RTL-014 answered); Q-RTL-010 — shared vs isolated entities are unknown, so the record type is chosen in Stage 3 from a module both subs have.
>
> Revised 2026-12-09 per review: Q-RTL-004 answered — Evolve gets operational modules via SETUP-02; the record is a `QA-AUTO-` record in Evolve (QA-safe).

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied; Distribu-Houston enabled; a module available to both subs. Restore: delete the `QA-AUTO-` record and leave Distribu-Houston at its baseline (selected in Distribu-HQ's **Sub Retailers**). |
| Requirements | REQ-RTL-012 |
| Priority | P1 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Sub-Retailer 1 create a record named `QA-AUTO-<runId>-ISO` [module and form TBD — verify in exploration]. | The record is saved. |
| 2 | As Sub-Retailer 2 search for that record. | The record is absent from the list and the search results. |

### 05-RTL-ISO-02 - Sub-Retailer 2 cannot open a Sub-Retailer 1 record by URL

> Clarification needed: blocked on 05-RTL-ISO-01 — the Sub-Retailer 1 record is created there, and 05-RTL-ISO-01 waits on Q-RTL-010 (which entities are shared between master and sub-retailers and which are isolated).
>
> Revised 2026-12-21 per review: Q-RTL-001 and Q-RTL-014 are closed (Answered 2026-12-10); precondition: Distribu-Houston is enabled (Super User Sub Retailers toggle on Distribu-HQ).
>
> Revised 2026-12-09 per review: Q-RTL-004 answered — SETUP-02 gives Evolve its modules; the record is the `QA-AUTO-` record from `05-RTL-ISO-01`.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Same as the previous TC; a record URL by id exists. |
| Requirements | REQ-RTL-012 |
| Priority | P1 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Sub-Retailer 2 open the Sub-Retailer 1 record URL by id. | A not-found or denied response is shown; no Sub-Retailer 1 data is displayed. |

### 05-RTL-ISO-03 - Sub-Retailer 1 cannot find a Sub-Retailer 2 record

> Clarification needed: no existing Sub-Retailer 2 record (Distribu-Houston) has been identified yet; it is needed read-only (see qa/analysis/qa-self-serve-checklist.proposed.md, item 14).
>
> Revised 2026-12-21 per review: Q-RTL-001 and Q-RTL-014 are closed (Answered 2026-12-10); precondition: Distribu-Houston is enabled (Super User Sub Retailers toggle on Distribu-HQ).
>
> Revised 2026-12-09 per review: Q-RTL-004 answered. Distribu-Houston is not a QA-safe company for new data, so an existing Sub-Retailer 2 record identified in Stage 3 is used read-only.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) then Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied; Distribu-Houston enabled; an existing record owned by Sub-Retailer 2 [record TBD — verify in exploration]. Restore: leave Distribu-Houston at its baseline (selected in Distribu-HQ's **Sub Retailers**). |
| Requirements | REQ-RTL-012 |
| Priority | P1 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Sub-Retailer 1 search for a record owned by Sub-Retailer 2. | No result is returned. |

### 05-RTL-ISO-05 - Evolve Inventory page does not return a server error

> Revised 2026-12-09 per review: Q-RTL-004 answered — Inventory is enabled for Evolve by SETUP-02, so a working page is expected (was: denial or working page). The HTTP 500 seen before setup (suspected D1/D2) is not drafted as a bug in this phase.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in as Sub-Retailer 1 with Evolve selected. |
| Requirements | REQ-RTL-014 |
| Priority | P1 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Inventory/Index` directly. | The Inventory page renders; no HTTP 500 and no stack trace is disclosed. |

### 05-RTL-ISO-06 - Sub-Retailer Account Details returns only its own company

> Revised 2026-12-30 per review: new TC from corner-case exploration.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-RTL-012 |
| Priority | P1 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Your Pomodo Account Details**. | Only `diswh` Evolve is listed. |
| 2 | Search **Company Code** `dishq`. | "There are no locations matching your search." |

### 05-RTL-ISO-07 - Signed-out requests return no company or stock data

> Revised 2026-12-30 per review: new TC from corner-case exploration.

| Field | Value |
| --- | --- |
| Role | Anonymous |
| Environment | `BASE_URL` |
| Precondition | No session. |
| Requirements | REQ-RTL-012 |
| Priority | P1 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/Locations` and `/Inventory/LocationQuantities`, and send their data requests without a session. | Every request is redirected to the login page; no data is returned. |
