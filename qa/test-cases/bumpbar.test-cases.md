# Pomodo Cloud test cases

Source analysis: `qa/analysis/bumpbar.analysis.md` · Last synced with live app: 2027-01-01 (Shipment test cases applied after QA approval) · Owner: QA

## Group 01 - Bumpbar Configuration

Source: `qa/requirements/bumpbar.md`, §1 and §2.1. Group precondition: Page `/Configuration/BumpbarConfigure` (**Configuration → Shipping & Delivery Control → Bumpbar Configuration**); read-only, never save (Q-BMP-001).

### 01-BMP-CFG-01 - tech_user opens Bumpbar Configuration

> Synced 2026-12-15 (QA-approved drift): the Bumpbar module is now enabled for `Cake & Wedding Cottage` (supersedes `OBS-040`); the old disabled placeholder heading **Bumpbar, Delivery Bumpbar** no longer renders.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-BMP-001 |
| Priority | P1 |
| Tags | @regression @smoke @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Tech User and open **Configuration → Shipping & Delivery Control → Bumpbar Configuration**. | `/Configuration/BumpbarConfigure` opens. |
| 2 | Read the heading. | The active **Bumpbar Configuration** settings form is shown: heading **Bumpbar Configuration** (page title **Bumpbar Configuration**) with its form controls. |

### 01-BMP-CFG-02 - non_tech_user opens Bumpbar Configuration

> Revised 2026-12-30 per review: expected heading is the live **Bumpbar Configuration**, not the old placeholder.

> Clarification needed: Q-BMP-003 — access may depend on per-user roles; same access as tech_user assumed.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-BMP-001 |
| Priority | P1 |
| Tags | @regression @smoke @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Non-Tech User and open **Configuration → Shipping & Delivery Control → Bumpbar Configuration**. | The same page opens. |
| 2 | Read the heading. | The heading is **Bumpbar Configuration**. |

### 01-BMP-CFG-03 - Bumpbar Configuration is not valid for HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-BMP-002 |
| Priority | P1 |
| Tags | @regression @smoke @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer and open Bumpbar Configuration (menu or `BASE_URL` + `/Configuration/BumpbarConfigure`). | The message **This option is not valid for HQ** is shown. |
| 2 | Check the page for configuration controls. | No controls are rendered. |

### 01-BMP-CFG-04 - Open Bumpbar Configuration and leave without saving

> Clarification needed: Q-BMP-001 — fields, saving and their effect on Delivery Bumpbar are unknown; field list to be recorded in exploration.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Logged in; read-only, no data changed. Never save. |
| Requirements | REQ-BMP-006 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open Bumpbar Configuration and read the fields. | The page loads without error. |
| 2 | Leave via another menu entry without saving. | No data is changed. |

### 01-BMP-CFG-05 - Unsaved edits on Bumpbar Configuration then navigate away

> Clarification needed: Q-BMP-001 — whether the form is editable and whether a warning is expected is unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Logged in; read-only, no data changed. Never save. |
| Requirements | REQ-BMP-006 |
| Priority | P3 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | If the form allows edits, change a field without saving and navigate away. | A warning is shown or the change is silently discarded per app behaviour; nothing is saved. |

### 01-BMP-CFG-06 - sub_retailer_1 has no Bumpbar Configuration

> Revised 2027-01-01 per review: stale callout removed. Q-BMP-004 answered: an on-page "modules are not activated" message is the denial.
>
> Revised 2026-12-10 per review (QA decision): step 1 ("no **Configuration** navbar entry") removed — Configuration is a module configured per company by the Super User (SETUP-02 enables it for Evolve); the direct-URL check is kept as step 1.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-BMP-007 |
| Priority | P3 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Sub Retailer 1 and open `BASE_URL` + `/Configuration/BumpbarConfigure` directly. | HTTP 200 with the heading **Bumpbar, Delivery Bumpbar** and "These modules are not activated. Please call for more details! (814) 288-5034, option 1;"; no settings form or values, and no HTTP 500 or stack trace. |

### 01-BMP-CFG-07 - Anonymous access to Bumpbar Configuration redirects to login

| Field | Value |
| --- | --- |
| Role | Anonymous (not logged in, no credentials) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | No active session. Logged in; read-only, no data changed. |
| Requirements | REQ-BMP-008 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `BASE_URL` + `/Configuration/BumpbarConfigure` without logging in. | The browser is redirected to the login page. |

### 01-BMP-CFG-08 - Refresh and Back/Forward on Bumpbar Configuration

> Synced 2026-12-15 (QA-approved drift): Bumpbar module now enabled for `Cake & Wedding Cottage` (supersedes `OBS-040`); expected heading is **Bumpbar Configuration**, not the disabled placeholder.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-BMP-001 |
| Priority | P3 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Refresh the page, then navigate elsewhere and use Back and Forward. | The page reloads with the active **Bumpbar Configuration** settings form (heading **Bumpbar Configuration**) intact. |

### 01-BMP-CFG-09 - Network failure while opening Bumpbar Configuration

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Logged in; read-only, no data changed. Abort the page request. |
| Requirements | REQ-BMP-001 |
| Priority | P3 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Abort the request when opening the page. | A friendly error is shown; no half-rendered page. |

### 01-BMP-CFG-10 - Bumpbar Configuration lists the Bumpbar options

> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/BumpbarConfigure` |
| Precondition | Read-only: never click **Save**. |
| Requirements | REQ-BMP-001, REQ-BMP-011 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open Bumpbar Configuration. | **Bumpbar options** lists **Show Reference in Bumpbar**, **Show Move to Complete**, **Allow Tender in Shipped Tab** and **Auto Move to Complete**, with a **Save** control. |

## Group 02 - Delivery Bumpbar reports

Source: `qa/requirements/bumpbar.md`, §1.1. Group precondition: CWC only: **Reports → Delivery Bumpbar** (`/MyHub/Index`) as `tech_user` / `non_tech_user`; report detail is owned by the Reports test cases.

### 02-BMP-DLV-01 - Delivery Bumpbar category lists its three reports

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Repeat for `non_tech_user`. |
| Requirements | REQ-BMP-003 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Reports** and select **Delivery Bumpbar**. | The category opens. |
| 2 | Read the report names. | **My Trips**, **Activity Log**, **Status Report** are listed. |

### 02-BMP-DLV-02 - Each Delivery Bumpbar report opens without error

> Clarification needed: Q-BMP-002 — relation between Bumpbar Configuration and these reports is unclear; parameters per Q-RPT-001.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Do not save or run with changed settings. |
| Requirements | REQ-BMP-003 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **My Trips**. | Its parameter/result page opens without error. |
| 2 | Open **Activity Log**. | Its parameter/result page opens without error. |
| 3 | Open **Status Report**. | Its parameter/result page opens without error. |

## Group 03 - Bumpbar entry points

Source: `qa/requirements/bumpbar.md`, §1.1, §1.4. Group precondition: Bumpbar has no top-level module; read-only navbar inspection.

### 03-BMP-NAV-01 - Bumpbar navbar entry is shown only for roles with Bumpbar access

> Synced 2026-12-15 (QA-approved drift): Bumpbar is now enabled for `Cake & Wedding Cottage`, so its users see a top-level **Bumpbar** link; the entry is configured per company, so roles of companies without Bumpbar access still do not see it.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Logged in; read-only, no data changed. Run for `tech_user`, `non_tech_user`, `master_retailer` and `sub_retailer_1`. |
| Requirements | REQ-BMP-004 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as `tech_user` and read the navbar entries. | A top-level **Bumpbar** link is present and points to `/Bumpbar/ShippingBumpBar`. |
| 2 | Repeat for `non_tech_user` (same company). | The same **Bumpbar** link to `/Bumpbar/ShippingBumpBar` is shown. |
| 3 | Repeat for `master_retailer` and `sub_retailer_1` (companies without Bumpbar access). | No **Bumpbar** entry is present. |

### 03-BMP-NAV-02 - Super User Modules tab lists the Bumpbar items

> Clarification needed: Q-BMP-002 — naming of starred "not yet available" Bumpbar modules vs the live reports is inconsistent.

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Logged in; read-only, no data changed. Presence only; do not change module enablement. |
| Requirements | REQ-BMP-005 |
| Priority | P3 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Super User, open a company and its **Modules** tab. | The Modules list is shown. |
| 2 | Find **Shipping & Delivery Control**. | It contains **Bumpbar** and **Delivery Bumpbar**. |
| 3 | Find **Reports**. | It contains **Bumpbar Activity Log*** and **Bumpbar Status Report*** (`*` = not yet available). |

## Group 04 - Bumpbar queue screen

Source: live exploration 2026-12-30 (no written requirement; Q-BMP-006).

### 04-BMP-SCR-01 - Bumpbar screen shows the four queues

> Revised 2026-12-30 per review: new TC from exploration.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | Logged in; read-only. Never move, tender, print or save. |
| Requirements | REQ-BMP-009 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Bumpbar**. | Tabs **Pending**, **In Process**, **Shipped**, **On Hold** each show a count. |

### 04-BMP-SCR-02 - Shipped queue filters and Reset

> Revised 2026-12-30 per review: new TC from exploration.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | Logged in; read-only. Never move, tender, print or save. |
| Requirements | REQ-BMP-009 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Shipped**, choose a Time Period Type, type a Customer Name, Search, then Reset. | Period returns to **Today** and Customer Name is empty. |

### 04-BMP-SCR-03 - Sort the Shipped grid

> Clarification needed: needs at least two shipments; the CWC queues are empty.
>
> Revised 2026-12-30 per review: new TC from exploration.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | Logged in; read-only. Never move, tender, print or save. |
| Requirements | REQ-BMP-009, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | With at least two shipments, click the **Customer** header twice. | Order flips on every click. |

### 04-BMP-SCR-04 - Empty queue message

> Revised 2026-12-30 per review: new TC from exploration.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | Logged in; read-only. Never move, tender, print or save. |
| Requirements | REQ-BMP-009, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search a Customer Name with no match. | **There are no shipments in this queue.** is shown. |

### 04-BMP-SCR-05 - Markup in Customer Name search

> Revised 2026-12-30 per review: new TC from exploration.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | Logged in; read-only. Never move, tender, print or save. |
| Requirements | REQ-BMP-009 |
| Priority | P2 |
| Tags | @regression @bmp |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Shipped**, search `<b>x</b>`. | No error; the text is treated as plain text (currently fails: BUG-039). |

## Group 05 - Shipment fulfilment

Source: `qa/requirements/orders-shipment.md`.

### 05-BMP-FUL-01 - Bump moves a pending shipment to In Process

> Clarification needed: Q-BMP-007 — validation and void rules; needs an approved run that creates a CWC shipment.
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | **CWC only: leaves permanent records that cannot be removed.** Needs explicit approval for each run, gated by `ALLOW_SHIPMENT_MUTATION=1` (separate from `ALLOW_HOUSTON_MUTATION`; gate not yet implemented, so add it before automating; `@cascade` alone is not enough). Uses the shipment created by 05-ORD-SHP-03. |
| Requirements | REQ-BMP-010 |
| Priority | P1 |
| Tags | @regression @bmp @cascade @shipment-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Pending**, click the shipment. | **Shipment Details** opens with a **Bump** button. |
| 2 | Click **Bump**, then open **In Process**. | The shipment is in In Process and no longer in Pending. |

### 05-BMP-FUL-02 - Complete Shipment needs a Tracking Number and moves it to Shipped

> Clarification needed: Q-BMP-007 — validation and void rules; needs an approved run that creates a CWC shipment.
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | **CWC only: leaves permanent records that cannot be removed.** Needs explicit approval for each run, gated by `ALLOW_SHIPMENT_MUTATION=1` (separate from `ALLOW_HOUSTON_MUTATION`; gate not yet implemented, so add it before automating; `@cascade` alone is not enough). Uses the shipment created by 05-ORD-SHP-03. |
| Requirements | REQ-BMP-010 |
| Priority | P1 |
| Tags | @regression @bmp @cascade @shipment-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **In Process**, click the shipment and leave **Tracking Number** empty. | **Complete Shipment** is disabled. |
| 2 | Enter `TN-001`. | **Complete Shipment** is enabled. |
| 3 | Click **Complete Shipment**, then open **Shipped**. | The shipment is listed with tracking number `TN-001`. |

### 05-BMP-FUL-03 - No Tender on a Shipped shipment while Allow Tender in Shipped Tab is off

> Clarification needed: Q-BMP-007 — validation and void rules; needs an approved run that creates a CWC shipment.
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | **CWC only: leaves permanent records that cannot be removed.** Needs explicit approval for each run, gated by `ALLOW_SHIPMENT_MUTATION=1` (separate from `ALLOW_HOUSTON_MUTATION`; gate not yet implemented, so add it before automating; `@cascade` alone is not enough). Uses the shipment created by 05-ORD-SHP-03. **Allow Tender in Shipped Tab** is off (CWC state on 2027-01-01). |
| Requirements | REQ-BMP-011 |
| Priority | P1 |
| Tags | @regression @bmp @cascade @shipment-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **Shipped**, click the shipment. | **Shipment Details** opens with no **Tender** button. |

### 05-BMP-FUL-04 - Enabling Allow Tender in Shipped Tab offers Tender

> Clarification needed: Q-BMP-007 — validation and void rules; needs an approved run that creates a CWC shipment.
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | **CWC only: leaves permanent records that cannot be removed.** Needs explicit approval for each run, gated by `ALLOW_SHIPMENT_MUTATION=1` (separate from `ALLOW_HOUSTON_MUTATION`; gate not yet implemented, so add it before automating; `@cascade` alone is not enough). Uses the shipment created by 05-ORD-SHP-03. Record the setting first. Restore: set it back and **Save**, also when the test fails. |
| Requirements | REQ-BMP-011 |
| Priority | P1 |
| Tags | @regression @bmp @cascade @shipment-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Configuration → Shipping & Delivery Control → Bumpbar Configuration**, enable **Allow Tender in Shipped Tab** and click **Save**. | The setting is still on after reload. |
| 2 | Open Bumpbar **Shipped** and click the shipment. | A **Tender** button is shown. |

### 05-BMP-FUL-05 - Tender a shipped shipment and print the invoice

> Clarification needed: Q-BMP-007 — validation and void rules; needs an approved run that creates a CWC shipment.
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Bumpbar/ShippingBumpBar` |
| Precondition | **CWC only: leaves permanent records that cannot be removed.** Needs explicit approval for each run, gated by `ALLOW_SHIPMENT_MUTATION=1` (separate from `ALLOW_HOUSTON_MUTATION`; gate not yet implemented, so add it before automating; `@cascade` alone is not enough). Uses the shipment created by 05-ORD-SHP-03. **Allow Tender in Shipped Tab** on (restore afterwards). The invoice cannot be edited or undone. No card or gift-card tender. |
| Requirements | REQ-BMP-012 |
| Priority | P1 |
| Tags | @regression @bmp @cascade @shipment-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On the shipment, click **Tender**. | **Tender Shipment** shows Sub Total, Tax, Shipping and Total Due. |
| 2 | Click the `$` icon beside **Cash**. | Total Tendered equals Total Due and Balance is 0. |
| 3 | Click **Submit**. | An invoice is created and a print option is offered. |
| 4 | Click **Print**. | The invoice opens for printing. |
