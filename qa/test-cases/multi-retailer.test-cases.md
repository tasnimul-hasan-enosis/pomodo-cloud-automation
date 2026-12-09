# Pomodo Cloud test cases

Source analysis: `qa/analysis/multi-retailer.analysis.md` · Last synced with live app: 2026-12-09 (discovery) · Owner: QA

## Group 01 - Sub-retailer activation

Source: `qa/requirements/multi-retailer.md`, §2.1-§2.5. Group precondition: Distribu-Houston (code `dismn`) is inactive by default (QA decision); enabling it changes shared state, so enabling TCs run serially and restore it to inactive with the Distribu-HQ disable control (Q-RTL-002). QA 2026-12-09: the enable and disable controls in Distribu-HQ are located during Stage 3 live exploration; `[label TBD]` steps are filled from that exploration.

### 01-RTL-ENA-01 - Master Retailer enables Sub-Retailer, Sub-Retailer logs in

> Clarification needed: Q-RTL-001 — the enable control in Distribu-HQ is located during Stage 3 live exploration (QA 2026-12-09).
>
> Clarification needed: Q-RTL-002 — restore rule settled (set Distribu-Houston back to inactive after the run); the disable control is located during Stage 3 live exploration (QA 2026-12-09).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston (`dismn`) is inactive (default) and `sub_retailer_2` login is refused with "Your company's account is inactive. If you feel this is incorrect, please call tech support." Restore: set Distribu-Houston back to inactive with the Distribu-HQ disable control (Q-RTL-002, located in Stage 3) and verify the restore. |
| Requirements | REQ-RTL-001, REQ-RTL-002 |
| Priority | P0 |
| Tags | @regression @smoke @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Sub-Retailer 2 on the standard login page. | Login is refused with the message "Your company's account is inactive. If you feel this is incorrect, please call tech support." and the browser stays on the login page. |
| 2 | Sign in as Master Retailer and enable Distribu-Houston using [label TBD — verify in exploration] (menu path and control). | Distribu-Houston is enabled (feedback [label TBD — verify in exploration]). |
| 3 | Sign in as Sub-Retailer 2. | Login succeeds and the user reaches **Select a Company** / **My Pomodo Dashboard** for Distribu-Houston; no inactive-account message. |
| 4 | Restore: set Distribu-Houston back to inactive using [label TBD — verify in exploration]. | Sign-in as Sub-Retailer 2 is refused again with the inactive-account message. |

### 01-RTL-ENA-02 - Inactive Sub-Retailer user cannot sign in

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Distribu-Houston is inactive (default). Read-only. |
| Requirements | REQ-RTL-002, REQ-RTL-003 |
| Priority | P0 |
| Tags | @regression @smoke @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the Sub-Retailer 2 credentials on the login page and click **Log in**. | The login page shows "Your company's account is inactive. If you feel this is incorrect, please call tech support." |
| 2 | Check the URL. | The browser stays on the login page and no dashboard is shown. |

### 01-RTL-ENA-03 - Inactive-account message does not appear for a wrong password

> Clarification needed: Q-RTL-008 — whether the message should reveal that a company exists or is inactive, and what wrong-password and unknown-user attempts show.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Distribu-Houston is inactive (default). |
| Requirements | REQ-RTL-002 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the Sub-Retailer 2 e-mail with a wrong password and click **Log in**. | The inactive-account message is not shown; the generic invalid-login outcome is recorded. |
| 2 | Enter a non-existent e-mail and click **Log in**. | The outcome is recorded and compared with step 1. |

### 01-RTL-ENA-04 - Refused inactive login leaves no session

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Distribu-Houston is inactive (default). |
| Requirements | REQ-RTL-002 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Attempt to sign in as Sub-Retailer 2 and get the refusal. | The inactive-account message is shown. |
| 2 | Open `/` directly. | The browser is redirected to the login page; no session exists. |

### 01-RTL-ENA-05 - Disabling Distribu-Houston again blocks login

> Clarification needed: Q-RTL-001 — enable/disable controls in Distribu-HQ are located during Stage 3 live exploration (QA 2026-12-09).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston is inactive at start. Restore: leave Distribu-Houston inactive (same operation as step 3). |
| Requirements | REQ-RTL-001 |
| Priority | P1 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Master Retailer enable Distribu-Houston using [label TBD — verify in exploration]. | Distribu-Houston is enabled. |
| 2 | Disable Distribu-Houston again using [label TBD — verify in exploration]. | Distribu-Houston is inactive. |
| 3 | Sign in as Sub-Retailer 2. | Login is refused with "Your company's account is inactive. If you feel this is incorrect, please call tech support." |

### 01-RTL-ENA-06 - Enabling an already enabled Sub-Retailer is harmless

> Clarification needed: Q-RTL-001 — enable/disable controls in Distribu-HQ are located during Stage 3 live exploration (QA 2026-12-09).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston inactive at start. Restore: set it back to inactive with the Distribu-HQ disable control (Q-RTL-002, located in Stage 3). |
| Requirements | REQ-RTL-001 |
| Priority | P3 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enable Distribu-Houston and repeat the enable action (or double-click) using [label TBD — verify in exploration]. | No error and no duplicate state; Distribu-Houston is enabled once. |
| 2 | Restore it to inactive. | Distribu-Houston is inactive. |

### 01-RTL-ENA-07 - Enabling is reflected in the Super User Company Listing

> Clarification needed: Q-RTL-001 — enable/disable controls in Distribu-HQ are located during Stage 3 live exploration (QA 2026-12-09).
>
> Clarification needed: Q-RTL-007 — which of the Enabled / Active toggles represents inactive, and whether the Super User can toggle it.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) then Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston inactive at start. Restore: set it back to inactive with the Distribu-HQ disable control (Q-RTL-002, located in Stage 3). |
| Requirements | REQ-RTL-001, REQ-RTL-003, REQ-RTL-004 |
| Priority | P1 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Master Retailer enable Distribu-Houston using [label TBD — verify in exploration]. | Distribu-Houston is enabled. |
| 2 | As Super User search `dis` in **Company Code** with **Active?** at its default (Active). | Distribu-Houston is now listed together with Distribu-HQ and Evolve. |
| 3 | Restore Distribu-Houston to inactive and search again. | Distribu-Houston is not listed with the default filter. |

### 01-RTL-ENA-08 - Disabling a Sub-Retailer while its user has an open session

> Clarification needed: Q-RTL-006 — what happens to an open sub-retailer session when it is disabled is unknown.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston enabled and Sub-Retailer 2 signed in. Restore: set Distribu-Houston back to inactive. |
| Requirements | REQ-RTL-001, REQ-RTL-002 |
| Priority | P3 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Master Retailer disable Distribu-Houston. | Distribu-Houston is inactive. |
| 2 | As Sub-Retailer 2 click a link in the open session. | The outcome is recorded (session ended, still valid or error). |

### 01-RTL-ENA-09 - Sub-Retailer 2 session is created after activation

> Clarification needed: Q-RTL-001 — enable/disable controls in Distribu-HQ are located during Stage 3 live exploration (QA 2026-12-09).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Distribu-Houston inactive at start; auth setup skips this role while inactive. Restore: set it back to inactive; the saved Sub-Retailer 2 session becomes invalid. |
| Requirements | REQ-RTL-001 |
| Priority | P3 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Master Retailer enable Distribu-Houston using [label TBD — verify in exploration]. | Distribu-Houston is enabled. |
| 2 | Sign in as Sub-Retailer 2 through the normal login and save the session. | The session is saved and reusable. |
| 3 | Restore Distribu-Houston to inactive. | Distribu-Houston is inactive. |

### 01-RTL-ENA-10 - Sub-Retailer cannot enable companies

> Clarification needed: Q-RTL-001 — enable/disable controls in Distribu-HQ are located during Stage 3 live exploration (QA 2026-12-09).
>
> Clarification needed: Q-RTL-007 — who may toggle activation is unknown.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Sub-Retailer 1 and CWC Tech User signed in separately. |
| Requirements | REQ-RTL-001 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Look for or open the enablement control [label TBD — verify in exploration]. | The control is not available or access is denied for both roles. |

## Group 02 - Company hierarchy and state in Super User portal

Source: `qa/requirements/multi-retailer.md`, §1, §2.5, §6.5. Group precondition: Signed in as Super User; read-only (no toggle is clicked).

### 02-RTL-HIE-01 - Listing shows inactive Sub-Retailer only with Inactive or Both

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Distribu-Houston is inactive (default). |
| Requirements | REQ-RTL-003, REQ-RTL-004 |
| Priority | P1 |
| Tags | @regression @smoke @rtl |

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

> Clarification needed: Q-RTL-007 — which toggle means inactive in the login message is unknown.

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

Source: `qa/requirements/multi-retailer.md`, §3.1-§3.4. Group precondition: Evolve (`sub_retailer_1`) is active; the Master Retailer user has no company selection.

### 03-RTL-SEL-01 - Sub-Retailer sees the Select a Company grid after login

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | Not signed in. |
| Requirements | REQ-RTL-005 |
| Priority | P1 |
| Tags | @regression @smoke @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Sub-Retailer 1. | The browser lands on `/Account/SelectRetailer` titled **Select a Company**. |
| 2 | Read the grid. | Columns **Code** and **Name** are shown with a row `diswh` / Evolve and a **Select** action. |

### 03-RTL-SEL-02 - Choosing Select opens the dashboard for the company

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | Signed in as Sub-Retailer 1 on **Select a Company**. |
| Requirements | REQ-RTL-006 |
| Priority | P1 |
| Tags | @regression @smoke @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Select** for Evolve. | **My Pomodo Dashboard** opens. |
| 2 | Read the user menu. | It reads "Tech Support Evolve". |

### 03-RTL-SEL-03 - Navbar on Select a Company shows only Home and Support

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | Signed in as Sub-Retailer 1 on **Select a Company**. |
| Requirements | REQ-RTL-007 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | Only **Home**, **Support** and the user menu "Tech Support Select a Company" are shown. |

### 03-RTL-SEL-04 - Master Retailer goes straight to the dashboard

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
| 1 | Sign in as Master Retailer. | **My Pomodo Dashboard** opens directly; **Select a Company** is not shown. |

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

### 03-RTL-SEL-06 - Opening the app before choosing a company

> Clarification needed: Q-RTL-009 — expected result of opening `/` before Select (redirect to Select, error or dashboard) is undefined.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Sub-Retailer 1 on **Select a Company**; no company chosen. |
| Requirements | REQ-RTL-005, REQ-RTL-006 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/` directly without choosing a company. | The outcome is recorded; no dashboard data for an unselected company is shown. |

### 03-RTL-SEL-07 - Dashboard stays on the selected company after refresh and Back

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Company Evolve selected. |
| Requirements | REQ-RTL-006 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Refresh the dashboard. | The dashboard still shows Evolve ("Tech Support Evolve"). |
| 2 | Press the browser Back button. | The behaviour is recorded. |

### 03-RTL-SEL-08 - Select a Company is shown on every login (no switcher)

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/Login` |
| Precondition | Signed in as Sub-Retailer 1. |
| Requirements | REQ-RTL-005, REQ-RTL-011 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign out and sign in again as Sub-Retailer 1. | **Select a Company** is shown again at login. |

### 03-RTL-SEL-09 - Select is operable with the keyboard

> Clarification needed: Q-RTL-011 — the Select control (suspected D5) is an anchor without href; keyboard accessibility is expected but unconfirmed.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Account/SelectRetailer` |
| Precondition | Signed in as Sub-Retailer 1 on **Select a Company**. |
| Requirements | REQ-RTL-005 |
| Priority | P3 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Use only Tab and Enter to focus and activate **Select**. | The control is focusable and activates; **My Pomodo Dashboard** opens. |

### 03-RTL-SEL-10 - Concurrent Sub-Retailer sessions

> Clarification needed: Q-RTL-009 — concurrent sessions for sub users are unverified.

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
| 1 | Sign in as Sub-Retailer 1 in both contexts and select Evolve in both. | Both sessions work (outcome recorded). |

## Group 04 - Master Retailer data scope

Source: `qa/requirements/multi-retailer.md`, §4.1-§4.3, §4.5. Group precondition: Signed in as Master Retailer (Distribu-HQ); read-only (no copy is performed).

### 04-RTL-MST-01 - Your Pomodo Account Details lists only Distribu-HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | None. |
| Requirements | REQ-RTL-009 |
| Priority | P1 |
| Tags | @regression @smoke @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Your Pomodo Account Details**. | Only Distribu-HQ is listed with **Code**, **Name**, **Address**, **City**, **State**, **# of Registers**. |

### 04-RTL-MST-02 - Account Details search does not expose Sub-Retailers

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | None. |
| Requirements | REQ-RTL-009 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search **Company Code** `dis`, then **Name** `Evolve`, then `Houston`. | Only Distribu-HQ (or no rows for sub names) is listed; no Sub-Retailer record is shown. |

### 04-RTL-MST-03 - Location Quantities shows Distribu-HQ columns only

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Distribu-Houston is inactive (default). |
| Requirements | REQ-RTL-010 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Location Quantities**. | Only "Distribu-HQ Qty on Hand" and "Distribu-HQ Qty Committed" quantity columns are shown. |

### 04-RTL-MST-04 - Location Quantities with Distribu-Houston enabled

> Clarification needed: Q-RTL-003 — whether sub-retailer columns should appear once subs are active is undefined; no assertion until answered.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/LocationQuantities` |
| Precondition | Distribu-Houston enabled (after 01-RTL-ENA-01 steps). Restore: set Distribu-Houston back to inactive with the Distribu-HQ disable control (Q-RTL-002, located in Stage 3). |
| Requirements | REQ-RTL-010 |
| Priority | P3 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Location Quantities** after enabling Distribu-Houston. | Whether a Houston quantity column appears is recorded. |

### 04-RTL-MST-05 - No retailer switcher in the Master Retailer UI

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in on **My Pomodo Dashboard**. |
| Requirements | REQ-RTL-011 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Inspect the navbar and user menu on Home, **Inventory** > Products and **Orders**. | No retailer switcher control is present on any page. |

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

## Group 05 - Sub-retailer isolation and Evolve baseline

Source: `qa/requirements/multi-retailer.md`, §4.4, §5.1. Group precondition: Isolation needs SETUP-02 (operational modules for Evolve, `07-SU-SET-02`; Q-RTL-004 answered 2026-12-09) and Distribu-Houston enabled through the `01-RTL-ENA-01` flow (controls located in Stage 3, Q-RTL-001). Evolve is QA-safe: it creates `QA-AUTO-<runId>` records and deletes them in teardown. Distribu-Houston is only read.

### 05-RTL-ISO-01 - Sub-Retailer 2 cannot see a Sub-Retailer 1 record in lists and search

> Clarification needed: Q-RTL-001 — depends on enabling Distribu-Houston (control located in Stage 3); Q-RTL-010 — shared vs isolated entities are unknown, so the record type is chosen in Stage 3 from a module both subs have.
>
> Revised 2026-12-09 per review: Q-RTL-004 answered — Evolve gets operational modules via SETUP-02; the record is a `QA-AUTO-` record in Evolve (QA-safe).

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) then Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied; Distribu-Houston enabled; a module available to both subs. Restore: delete the `QA-AUTO-` record and set Distribu-Houston back to inactive with the Distribu-HQ disable control. |
| Requirements | REQ-RTL-012 |
| Priority | P1 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Sub-Retailer 1 create a record named `QA-AUTO-<runId>-ISO` [module and form TBD — verify in exploration]. | The record is saved. |
| 2 | As Sub-Retailer 2 search for that record. | The record is absent from the list and the search results. |

### 05-RTL-ISO-02 - Sub-Retailer 2 cannot open a Sub-Retailer 1 record by URL

> Clarification needed: Q-RTL-001 — depends on enabling Distribu-Houston (control located in Stage 3).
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

> Clarification needed: Q-RTL-001 — depends on enabling Distribu-Houston (control located in Stage 3).
>
> Revised 2026-12-09 per review: Q-RTL-004 answered. Distribu-Houston is not a QA-safe company for new data, so an existing Sub-Retailer 2 record identified in Stage 3 is used read-only.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 2 — Distribu-Houston (`sub_retailer_2`, credentials from .env) then Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied; Distribu-Houston enabled; an existing record owned by Sub-Retailer 2 [record TBD — verify in exploration]. Restore: set Distribu-Houston back to inactive with the Distribu-HQ disable control. |
| Requirements | REQ-RTL-012 |
| Priority | P1 |
| Tags | @regression @rtl @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Sub-Retailer 1 search for a record owned by Sub-Retailer 2. | No result is returned. |

### 05-RTL-ISO-04 - Evolve navbar and tiles baseline

> Revised 2026-12-09 per review: baseline is the state after SETUP-02 (was: Home and Support only, observed 2026-12-09 before setup).

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in as Sub-Retailer 1 with Evolve selected. |
| Requirements | REQ-RTL-014 |
| Priority | P2 |
| Tags | @regression @rtl |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar and Home tiles. | Navbar shows **Home**, **Support** and the operational modules **Inventory**, **Customers**, **Orders**, **Reports**, **Configuration** [exact set and tiles TBD — verify in exploration after SETUP-02]. |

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
