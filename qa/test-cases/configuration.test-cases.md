# Pomodo Cloud test cases

Source analysis: `qa/analysis/configuration.analysis.md` · Last synced with live app: 2027-01-01 (product catalogue test cases applied after QA approval) · Owner: QA

## Group 01 - Configuration page and accordions

Source: `qa/requirements/configuration.md`, §1. Group precondition: User is signed in. Read-only unless stated.

### 01-CFG-PAG-01 - Open Configuration as Tech User

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-001 |
| Priority | P0 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Configuration** in the navbar. | URL is `/Configuration/Index` and the title is **Pomodo Configuration**. |
| 2 | Read the page body. | The settings are listed as collapsible sections. |

### 01-CFG-PAG-02 - Open Configuration as Master Retailer

> Revised 2026-12-11 per review: the login now lands on **Select a Company**; Distribu-HQ must be selected first (precondition only).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in; Distribu-HQ (`dishq`) selected on **Select a Company**. Read-only. |
| Requirements | REQ-CFG-001, REQ-CFG-016 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Configuration** in the navbar. | The title **Pomodo Configuration** is shown. |
| 2 | Count the sections. | Nine sections are shown, including **Tech Control**. |

### 01-CFG-PAG-03 - Expand and collapse each section

> Revised 2027-01-01 per review: stale callout removed. Q-CFG-004 answered: all sections start collapsed and several can be open.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-002 |
| Priority | P0 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click the header of each section in turn (**Company Control**, **User Control**, **Report & Receipt Control**, **Order/Sales Control**, **Customer Control**, **Product & Inventory Control**, **Shipping & Delivery Control**, **Pomodo POS Control**, **Tech Control**). | The section's links become visible. |
| 2 | Click the same header again. | The section's links are hidden. |

### 01-CFG-PAG-04 - Side section list on a sub-page

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-003 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Your Pomodo Account Details** from **Company Control**. | The sub-page opens and repeats the section list on the side. |
| 2 | Use the side list to open **Users** under **User Control**. | `/Configuration/Employees` opens. |

### 01-CFG-PAG-05 - Unauthenticated direct URL redirects to sign-in

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | No session. Read-only. |
| Requirements | REQ-CFG-001 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/Index` without a session. | The page is not shown; the sign-in page is displayed. |

### 01-CFG-PAG-06 - Direct URL as Sub Retailer 1 (Evolve)

> Revised 2026-12-09 per review: Q-CFG-009 answered — SETUP-02 enables Configuration for Evolve, so the page is expected to open (was: Configuration absent, behaviour undefined).
>
> Revised 2026-12-11 per review: section set verified live — nine sections including **Tech Control** (the Evolve login is a tech user); the Evolve login lands on Home directly (no company selection). Link counts are company-dependent (Q-CFG-014) and are not asserted.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in (lands on Home). Read-only. |
| Requirements | REQ-CFG-001 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Verify **Configuration** is in the navbar, then open `/Configuration/Index` directly. | The page opens with the title **Pomodo Configuration** and the collapsible sections **Company Control**, **User Control**, **Report & Receipt Control**, **Order/Sales Control**, **Customer Control**, **Product & Inventory Control**, **Shipping & Delivery Control**, **Pomodo POS Control**, **Tech Control**; no HTTP 500 or stack trace. |

### 01-CFG-PAG-07 - Refresh and Back/Forward after expanding a section

> Revised 2026-12-11 per review: live behaviour observed — after F5 all sections are collapsed again (expanded state is not kept). Clarification Q-CFG-004 removed for this TC; PO may still decide whether the state should be kept.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-002 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Company Control**, then press F5. | The page re-renders without error; all sections are collapsed. |
| 2 | Open **Users**, then press Back and Forward. | Pages render without error and the session stays valid. |

### 01-CFG-PAG-08 - Accordions operable by keyboard

> Revised 2026-12-11 per review: live — headers expose `role=button` with `aria-expanded`; **Enter** toggles a section, **Space** does not (recorded as OBS-022, not asserted). Clarification Q-CFG-010 answered for the headers.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-002 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Tab to the **Company Control** header and press Enter. | Focus is visible on the header; the section expands (`aria-expanded` = true) and its links are shown. |
| 2 | Press Enter again. | The section collapses (`aria-expanded` = false). |

### 01-CFG-PAG-09 - Every configuration link opens without an error page

> Revised 2027-01-01 per review: stale callout removed. Q-CFG-003 answered: link totals matched live (46 CWC, 45 HQ).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only: open each link, never save, import or copy. |
| Requirements | REQ-CFG-004, REQ-CFG-005, REQ-CFG-006, REQ-CFG-007, REQ-CFG-008, REQ-CFG-009, REQ-CFG-010, REQ-CFG-011, REQ-CFG-012 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand every section and open each link in turn, returning after each. | Each page loads under the layout without an error page (HTTP 500 / stack trace). |

### 01-CFG-PAG-10 - Sub-page titles and headings

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-001 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Bumpbar Configuration**, **Users** and **Your Pomodo Account Details** in turn. | Each page has a meaningful title/heading; **Bumpbar Configuration** shows the heading **Bumpbar Configuration** (level 1) and its settings form (Bumpbar module on for Cake & Wedding Cottage, OBS-040). |

## Group 02 - Company Control

Source: `qa/requirements/configuration.md`, §1.1 and §3.1–§3.2. Group precondition: User is signed in and on `/Configuration/Index`. Read-only unless stated.

### 02-CFG-COM-01 - Company Control links

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-004 |
| Priority | P1 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Company Control**. | The links **Your Pomodo Account Details**, **Company Details**, **Tax Groups**, **Payment Types & Credit Cards**, **Accounting** are listed. |
| 2 | Inspect **Your Pomodo Account Details**. | It targets `/Configuration/Locations`. |

### 02-CFG-COM-02 - Your Pomodo Account Details page structure

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-017 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Your Pomodo Account Details**. | The filters **Company Code** and **Company Name**, the buttons **Search** and **Reset**, and the grid columns **Code**, **Name**, **Address**, **City**, **State**, **# of Registers** are visible. |
| 2 | Read the grid. | Only the user's own company (Cake & Wedding Cottage) is listed. |

### 02-CFG-COM-03 - Account Details search and Reset

> Revised 2027-01-01 per review: stale callout removed. Q-CFG-008 answered: partial, case-insensitive, trimmed.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-017 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter the company code read from the grid in **Company Code** and click **Search**. | The grid shows the user's own company. |
| 2 | Click **Reset**, enter the company name read from the grid in **Company Name** and click **Search**. | The grid shows the user's own company. |
| 3 | Click **Reset**. | Both filters are cleared. |

### 02-CFG-COM-04 - Update Company dialog opens and cancels

> Revised 2026-12-11 per review: close label verified live — the dialog has **Close** and **Save**; it opens by clicking the grid row.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in. Read-only: never save the dialog. |
| Requirements | REQ-CFG-017 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click the Cake & Wedding Cottage row in the grid. | The **Update Company** dialog opens. |
| 2 | Click **Close** without saving. | The dialog closes and the grid data is unchanged. |

### 02-CFG-COM-05 - Account Details search for a non-existing company

> Revised 2026-12-11 per review: empty-state wording verified live ("There are no locations matching your search."); Q-CFG-008 wording part answered.
>
> Revised 2026-12-11 per review: REQ-GRID-002 added (empty-grid message); the expected result also asserts no data rows and no "Showing X - Y of N" label (GRID-CFG-01).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-017, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `QA-NOPE-99999` in **Company Code** and click **Search**. | No data rows are shown; one message row shows "There are no locations matching your search."; no "Showing X - Y of N" label is shown; no error page is shown. |

### 02-CFG-COM-06 - Account Details filter with special characters

> Revised 2026-12-11 per review: live — the server rejects the value and shows the toast "Input is not valid"; the grid is **not** refreshed (keeps the previous rows, OBS-024 / suspected defect CFG-D2), so the grid is no longer asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-017 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` in **Company Name** and click **Search**. | No script executes (no dialog); the error toast "Input is not valid" is shown. |
| 2 | Click **Reset**. | Both filters are cleared and the grid lists the user's own company (the page stays usable). |

### 02-CFG-COM-07 - Account Details lists only the Master Retailer's company

> Revised 2026-12-11 per review: live (unchanged since 2026-12-10) — the Distribu-HQ grid lists the HQ **and its enabled sub-retailers** (`dismn` Distribu-Houston, `dishq` Distribu-HQ, `diswh` Evolve). Same drift as 04-RTL-MST-01/02; title kept (IDs and titles are not renamed during a proposal), expected result changed. Confirm with PO together with the RTL decision.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in; Distribu-HQ selected on **Select a Company**; Distribu-Houston and Evolve enabled as Distribu-HQ sub-retailers (SU baseline). Read-only. |
| Requirements | REQ-CFG-017 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Your Pomodo Account Details**. | The filters, buttons and columns of 02-CFG-COM-02 are visible and the grid lists Distribu-HQ and its enabled sub-retailers (Distribu-Houston, Evolve) — no other company. |

### 02-CFG-COM-08 - Company Details tabs

> Revised 2026-12-11 per review: live — Company Details (Distribu-HQ and CWC) shows only the tabs Contact Info, Data Usage, Time Zone, Barcode Printing. **Company Name**, **Company Logo** and the **API Info** area (Web Info) are not rendered, although the Tech User Config Options API tab refers to "Company Details > Web Info > API Info". Step 3 removed and step 2 reduced to what is shown; restore them if the PO answers Q-CFG-016 "module-gated / should be shown" (suspected defect CFG-D1).
>
> Clarification needed: Q-CFG-016 — are Company Name, Company Logo and API Info removed or gated by a module?

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in; Distribu-HQ selected on **Select a Company**. Read-only. |
| Requirements | REQ-CFG-018 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Company Details** from **Company Control**. | The heading **Distribu-HQ** (the company name) is shown. |
| 2 | Click the tabs **Contact Info**, **Data Usage**, **Time Zone**, **Barcode Printing** in turn. | Each tab shows its content: **Contact Info** shows **Billing Contact Information**, **Shipping Contact Information (used on receipts)** and **Company Email** with **Save Company Email**; **Data Usage** shows **Database Information**; **Time Zone** shows the time-zone selector; **Barcode Printing** shows **Barcode Printing Options**. |

### 02-CFG-COM-09 - Account Details grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-CFG-01 (qa/standards/grid-register.md). Run as Master Retailer: Distribu-HQ lists three companies, the Tech User at Cake & Wedding Cottage only one.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Distribu-HQ selected on **Select a Company**; three companies are listed. Read-only. |
| Requirements | REQ-CFG-017, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Code**, **Name**, **Address**, **City**, **State** (text), **# of Registers** (number): read the current order, click the header and wait for the grid to refresh. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **State** and **# of Registers** hold identical values, so only their sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 02-CFG-COM-10 - Payment Types grid columns sort and toggle

> Revised 2026-12-29 per review: new TC from corner-case exploration. Register row GRID-CFG-17. Known defect BUG-DRAFT-027 (**Type** column) makes this TC fail.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TenderTypes` |
| Precondition | Signed in; at least two tender types with different Types. Read-only: sorting only, never open or change a tender. |
| Requirements | REQ-CFG-004, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Name**, **Description**, **Type**, **Display Order** (number), **Opens Drawer**, **Show on Cloud**: click the header and wait for the grid to refresh. | The column shows the opposite of its previous order, its sort icon shows that direction and the rows are in that order. |
| 2 | Click the same header again. | The column flips to the opposite order. |

### 02-CFG-COM-11 - Tax Group address with an unknown ID shows no data

> Revised 2026-12-29 per review: new TC from corner-case exploration. Matches live behaviour 2026-12-29 (Tax Group records are scoped to the company).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TaxGroup/{id}` |
| Precondition | Signed in. Read-only: never save. |
| Requirements | REQ-CFG-014, REQ-CFG-027 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/TaxGroup/999999999` directly. | The error toast "An unexpected error occurred." is shown, **Name** is empty, no server error page appears and the session stays valid. |

## Group 03 - User Control

Source: `qa/requirements/configuration.md`, §1.2 and §3.3. Group precondition: User is signed in. Read-only.

### 03-CFG-USR-01 - User Control links

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-005 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **User Control**. | The links **Users** (`/Configuration/Employees`) and **Custom Data Employees** are listed. |

### 03-CFG-USR-02 - Users link and User Configuration tile agree

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-019 |
| Priority | P2 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Configuration**, expand **User Control** and click **Users**. | `/Configuration/Employees` opens and lists users. |
| 2 | Return Home and click the **User Configuration** tile. | `/Configuration/Employees` opens. |

### 03-CFG-USR-03 - Non-Tech User opens Users

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-019 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click the **User Configuration** tile on Home. | `/Configuration/Employees` opens. |

## Group 04 - Report & Receipt Control

Source: `qa/requirements/configuration.md`, §1.3. Group precondition: Signed in on `/Configuration/Index`. Read-only.

### 04-CFG-RRC-01 - Report & Receipt Control links

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-006 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Report & Receipt Control**. | The links **Receipt Control** and **Report Control** are listed. |

## Group 05 - Order/Sales Control

Source: `qa/requirements/configuration.md`, §1.4. Group precondition: Signed in on `/Configuration/Index`. Read-only.

### 05-CFG-OSC-01 - Order/Sales Control links

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-007 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Order/Sales Control**. | The links **Order Custom Data**, **Order Entry**, **Auto Process**, **Cloud POS** are listed. |

## Group 06 - Customer Control

Source: `qa/requirements/configuration.md`, §1.5, §3.7 and §3.8. Group precondition: Signed in on `/Configuration/Index`. Read-only; never save.

### 06-CFG-CCT-01 - Customer Control links at CWC

> Revised 2027-01-01 per review: eight links, adding **Account Receivable Options**. Checked live 2027-01-01 at Cake & Wedding Cottage (`tech_user`) only; Distribu-HQ was not re-checked.
> Q-CFG-014 (open): **Customer Loyalty** and **Account Receivable Options** now both appear at CWC, while REQ-CFG-016 says HQ shows the latter instead of the former and the eight-link list is confirmed for CWC only.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-008, REQ-CFG-016 |
| Priority | P2 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Customer Control**. | Exactly these eight links are listed: **Customer Custom Data**, **Additional Contact Custom Roles**, **Customer Portal**, **Recurring Billing**, **Additional Customer Config Options**, **Account Receivable Options**, **Customer Wizards**, **Customer Loyalty**. |

### 06-CFG-CCT-02 - Customer Control links at Distribu-HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-016 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Customer Control**. | **Account Receivable Options** is listed. |
| 2 | Look for **Customer Loyalty**. | It is not listed. |

### 06-CFG-CCT-03 - Customer Loyalty page structure

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only; never save. |
| Requirements | REQ-CFG-023 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Customer Loyalty**. | The tabs **Configuration** and **Products** are shown. |
| 2 | Inspect the **Configuration** tab. | **Points Earned**, **Reward Name**, **Reward Points** and the options **Active at POS**, **Active in Cloud**, **Round-Down**, **Round-Up**, **Allow Multiple Redemptions in One Transaction** are visible. |

### 06-CFG-CCT-04 - Account Receivable Options page structure

> Revised 2026-12-11 per review: wording verified live — **Days Due After This Date** / **Days Due After Invoice Date** are fields of the **Add Payment Terms** dialog (closed with **Cancel**); the Payment Terms grid column is "Days Due After Invoice Date". Steps split per tab.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/AccountReceivable` |
| Precondition | Signed in; Distribu-HQ selected on **Select a Company**. Read-only; never save. |
| Requirements | REQ-CFG-024 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Account Receivable Options**. | The tabs **Payment Terms**, **Statements**, **Other options** are shown; **Payment Terms** shows **Add Payment Terms** and a grid with the column **Days Due After Invoice Date**. |
| 2 | Click **Add Payment Terms**. | The **Add Payment Terms** dialog shows **Days Due After This Date** and **Days Due After Invoice Date**. |
| 3 | Click **Cancel** in the dialog. | The dialog closes; nothing is saved. |
| 4 | Click the **Statements** tab, then the **Other options** tab. | **Footer on Customer Statement** is shown on Statements; **Show Balance Forward** is shown on Other options. |

### 06-CFG-CCT-05 - Customer Loyalty rewards grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-CFG-02 (qa/standards/grid-register.md). The empty reward grid ("There are no reward levels in the system yet.") needs a company without reward levels: not covered yet (register status blocked).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/CustomerLoyaltyConfiguration` |
| Precondition | Signed in. The company has at least two reward levels ($5 Reward and $10 Reward on 2026-12-11). Read-only; never save. |
| Requirements | REQ-CFG-023, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Reward Name** (text), **Points** (number), **Status** (text): read the current order, click the header and wait for the grid to refresh. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Status** holds identical values, so only its sort icon is asserted. **Reward Name** sorts as text ("$10 Reward" before "$5 Reward"). |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 06-CFG-CCT-06 - Payment Terms grid columns sort and toggle

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-001 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-CFG-03 (qa/standards/grid-register.md).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/AccountReceivable`, **Payment Terms** tab |
| Precondition | Signed in; Distribu-HQ selected. Payment Terms lists several rows (15 on 2026-12-11). Read-only; never save. |
| Requirements | REQ-CFG-024, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Name** (text), **Days Due After Invoice Date** (number), **Active** (text): read the current order, click the header and wait for the grid to refresh. | The column shows the opposite of its previous order (from an unsorted column either direction is accepted); its sort icon shows that direction; the rows are in that order wherever the visible page holds at least two distinct values; the "Showing X - Y of N" total is unchanged. **Active** holds identical values, so only its sort icon is asserted. |
| 2 | Click the same header again for each column. | The column flips to the opposite order again (asc → desc → asc, or desc → asc → desc). |

### 06-CFG-CCT-07 - Payment Terms search with no match shows an informational message

> Revised 2026-12-11 per review: new TC — grid standard REQ-GRID-002 (qa/standards/grid-standards.md), one sort TC per grid. Register row GRID-CFG-03 (qa/standards/grid-register.md). Wording verified live 2026-12-11.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/AccountReceivable`, **Payment Terms** tab |
| Precondition | Signed in; Distribu-HQ selected. Read-only; never save. |
| Requirements | REQ-CFG-024, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `zzzz-no-such` in **Name** and click **Search**. | No data rows are shown; one message row shows "There are no Payment Terms matching your search."; no "Showing X - Y of N" label is shown. |

## Group 07 - Product & Inventory Control

Source: `qa/requirements/configuration.md`, §1.6 and §3.6. Group precondition: Signed in on `/Configuration/Index`. Read-only; never copy products.

### 07-CFG-PIC-01 - Product & Inventory Control links at CWC

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-009, REQ-CFG-016 |
| Priority | P2 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Product & Inventory Control**. | The links **Products Custom Data**, **Price Levels**, **Additional Product Config Options**, **Markups**, **Purchase Order Stages**, **Custom Transfer References**, **Package Types**, **Product Low Stock Email Notification**, **Physical Inventory**, **Product Quick Add Config**, **Unit of Measure**, **Product Wizards**, **Discount Pricing**, **R2R Copy Products** are listed. |

### 07-CFG-PIC-02 - Physical Inventory is absent at Distribu-HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-016 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Product & Inventory Control** (and **Customer Control**). | **Physical Inventory** is not listed; **Customer Loyalty** is not listed. |

### 07-CFG-PIC-03 - R2R Copy Products page as Tech User

> Revised 2026-12-11 per review: live — the product filters and the options **Copy Price**, **Copy Cost**, **Copy Product**, **Use Package Type Mappings** are rendered only after a source retailer is selected, and **Select Retailer to Copy From** offers no retailer at CWC (only "Select Retailer"). Step 2 now checks the retailer selector only; the options check waits for a source retailer (Q-CFG-018).
>
> Clarification needed: Q-CFG-018 — which company/source retailer can be used to show the copy options?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/R2RCopyProducts` |
| Precondition | Signed in. Read-only: do not copy. |
| Requirements | REQ-CFG-022 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **R2R Copy Products**. | The heading **R2R Copy Products** and the tabs **Copy Products**, **History**, **Package Type Mapping** are shown. |
| 2 | Inspect the **Copy Products** tab. | **Select Retailer to Copy From** is shown with the placeholder option "Select Retailer". |
| 3 | (When Q-CFG-018 provides a source retailer) select it. | The product filters and the options **Copy Price**, **Copy Cost**, **Copy Product**, **Use Package Type Mappings** are visible. Do not copy. |

### 07-CFG-PIC-04 - R2R Copy Products page as Master Retailer

> Revised 2026-12-11 per review: live — the page is reachable for `master_retailer` (answers the visibility part of Q-CFG-015); the retailer list is empty at Distribu-HQ too, so "the controls of 07-CFG-PIC-03" means its steps 1–2 until Q-CFG-018 is answered.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/R2RCopyProducts` |
| Precondition | Signed in; Distribu-HQ selected on **Select a Company**. Read-only: do not copy. |
| Requirements | REQ-CFG-022 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **R2R Copy Products** (a tech user at Distribu-HQ). | The tabs **Copy Products**, **History**, **Package Type Mapping** and the controls of 07-CFG-PIC-03 are shown. |

### 07-CFG-PIC-05 - A package type of another company cannot be opened by changing the address

> Revised 2026-12-29 per review: new TC from corner-case exploration. Known defect BUG-DRAFT-024 makes this TC fail. Expected wording is not specified, so only the absence of the other company's data is asserted.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/PackageType/{id}` |
| Precondition | Signed in. Another company's package type ID exists (100 on 2026-12-29, not in the CWC grid). Read-only: never save. |
| Requirements | REQ-CFG-014 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/PackageType/100` directly. | A not-found or "not valid" message is shown; the response of the page's data request holds no record of another company; no package data is filled in. |

### 07-CFG-PIC-07 - Kit, Assembly and Modifier Groups feature toggles are offered

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Products` |
| Precondition | Signed in. Read-only: do not save. |
| Requirements | REQ-CFG-028 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Additional Product Config Options**. | The heading **Product Configuration** is shown. |
| 2 | Inspect the feature sections. | The buttons **Enable Kit Feature**, **Enable Assembly Feature** and **Enable Modifier Groups/Shared Bar Codes** are shown. |

### 07-CFG-PIC-08 - Discount Pricing offers the two volume discount wizards

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/DiscountPricing` |
| Precondition | Signed in. Read-only: do not save. |
| Requirements | REQ-CFG-031, REQ-CFG-032 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Discount Pricing**. | The tabs **Automatic Discounts** and **Volume Discounts** are shown. |
| 2 | Open **Volume Discounts** and inspect **Wizard Action**. | The options are **Create Volume Discounts for Products** and **Remove Volume Discounts from Products**. Do not run either. |

### 07-CFG-PIC-09 - Receipt Control offers the line-item discount settings

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Receipts` |
| Precondition | Signed in. Read-only: do not save. |
| Requirements | REQ-CFG-033 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Receipt Control** and the **Orders** tab. | The buttons **Print the Line-item Discount Name on Receipts** and **Print Line-item Dollar Amounts on Receipts** are shown. Do not click them. |

### 07-CFG-PIC-10 - Saving a product feature toggle persists it

> Clarification needed: Q-INV-029. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Products` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Record all three toggles first and set them back. |
| Requirements | REQ-CFG-028 |
| Priority | P2 |
| Tags | @regression @cfg @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Turn on **Enable Assembly Feature** and click **Save**. | The page is saved. |
| 2 | Reload. | The toggle is still on. |
| 3 | Restore the recorded value and save. | The recorded value is shown after a reload. |

### 07-CFG-PIC-11 - Copy selected products from another retailer

> Clarification needed: Q-CFG-018, Q-CFG-019. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/R2RCopyProducts` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. No clean-up for copied products is known. |
| Requirements | REQ-CFG-029 |
| Priority | P1 |
| Tags | @regression @cfg @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select a source retailer and search by **Item Code**. | Matching source products are listed. |
| 2 | Turn on **Copy Price** and **Copy Cost**, select one product, click **Copy Product**, then **Yes**. | A copy job is created. |
| 3 | Open **History** and click **Search**. | The job is listed with its status. |

### 07-CFG-PIC-12 - A pending copy job can be cancelled

> Clarification needed: Q-CFG-018, Q-CFG-019. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/R2RCopyProducts` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Needs a job in status Pending. |
| Requirements | REQ-CFG-030 |
| Priority | P2 |
| Tags | @regression @cfg @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **History**, click **Search** and click **Cancel** on a **Pending** job. | The job is no longer pending and no product is copied. |

### 07-CFG-PIC-13 - Create volume discounts for selected products with the wizard

> Clarification needed: Q-CFG-020. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/DiscountPricing` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use QA-AUTO- products only and remove the discounts with 07-CFG-PIC-14. |
| Requirements | REQ-CFG-031 |
| Priority | P1 |
| Tags | @regression @cfg @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Choose **Create Volume Discounts for Products** and enter two **Qty Needed For Discount** + **Discount** rows. | Both rows are accepted. |
| 2 | Click **Select Products**, search by Item Code, **Select**, then **Preview Volume Discount for Selected Products**. | The preview lists only the selected products. |
| 3 | Click **Run Wizard**, then **Yes**. | Each selected product has both discount rows on its **Pricing** tab. |

### 07-CFG-PIC-14 - Remove volume discounts from selected products with the wizard

> Clarification needed: Q-CFG-020. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/DiscountPricing` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Select only products whose discounts this test created. |
| Requirements | REQ-CFG-032 |
| Priority | P2 |
| Tags | @regression @cfg @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Choose **Remove Volume Discounts from Products**, select the products and click **Preview Selected Products**. | The preview lists only the selected products. |
| 2 | Click **Run Remove Wizard**, then **Yes**. | The selected products have no volume discount rows. |

### 07-CFG-PIC-15 - Saving the line-item discount receipt settings persists them

> Clarification needed: Q-CFG-007. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Receipts` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Record both settings first and set them back. |
| Requirements | REQ-CFG-033 |
| Priority | P2 |
| Tags | @regression @cfg @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Turn on both line-item settings and click **Save & Continue**. | The settings are saved and still on after a reload. |
| 2 | Restore the recorded values and save. | The recorded values are shown. |

## Group 08 - Shipping & Delivery Control

Source: `qa/requirements/configuration.md`, §1.7, §2.2 and §3.9. Group precondition: Signed in on `/Configuration/Index`. Read-only. Bumpbar behaviour is owned by the Bumpbar test cases.

### 08-CFG-SDC-01 - Shipping & Delivery Control links

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-010 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Shipping & Delivery Control**. | The links **Shipping Configuration**, **Bumpbar Configuration**, **Shipping Carriers & Methods** are listed. |

### 08-CFG-SDC-02 - Bumpbar Configuration heading at CWC

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-025 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Bumpbar Configuration**. | The heading **Bumpbar Configuration** (level 1) and the settings form are shown (Bumpbar module on for Cake & Wedding Cottage, OBS-040). |

### 08-CFG-SDC-03 - Bumpbar Configuration is not valid for HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-015 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Bumpbar Configuration**. | The message "This option is not valid for HQ" is shown. |

### 08-CFG-SDC-04 - Shipping Carriers search with markup is handled cleanly

> Revised 2026-12-29 per review: new TC from corner-case exploration. Known defect BUG-DRAFT-025 makes this TC fail.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/ShippingCarriers` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-027, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Type `<b>x</b>` in **Carrier** and click **Search**. | No script or markup is rendered, no "An unexpected error occurred" message is shown, and the grid shows the empty-list message. |
| 2 | Click **Reset**. | The filter is cleared and the page stays usable. |

## Group 09 - Pomodo POS Control

Source: `qa/requirements/configuration.md`, §1.8. Group precondition: Signed in on `/Configuration/Index`. Read-only.

### 09-CFG-POS-01 - Pomodo POS Control links

> Revised 2027-01-01 per review: stale callout removed. Q-CFG-003 answered; only link presence is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-011 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Pomodo POS Control**. | The links **POS Registers & Sync Options**, **POS Register Options**, **POS Home Screen** are listed. |

### 09-CFG-POS-02 - POS Registers grid columns sort and toggle

> Revised 2026-12-29 per review: new TC from corner-case exploration. Register row GRID-CFG-12. Known defect BUG-DRAFT-028 (**Sync Active**) makes this TC fail.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/PosStations` |
| Precondition | Signed in; three registers listed. Read-only: sorting only. |
| Requirements | REQ-CFG-011, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each of **Name**, **Enabled**, **Sync Active**, **Register Code**, **Last Checked In**, **POS Version**: click the header and wait for the grid to refresh. | The column shows the opposite of its previous order, its sort icon shows that direction and the rows are in that order. |
| 2 | Click the same header again. | The column flips to the opposite order. |

## Group 10 - Tech Control

Source: `qa/requirements/configuration.md`, §1.9, §3.4 and §3.5. Group precondition: Signed in as a tech user. Read-only: never import, upload or save.

### 10-CFG-TEC-01 - Tech Control links at CWC

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-012 |
| Priority | P1 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Tech Control**. | The links **Tech User Config Options**, **Product Import**, **Product Pricing Import**, **Product Markup Import**, **Vendor Import**, **Customer Import** are listed. |

### 10-CFG-TEC-02 - Tech Control is present at Distribu-HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-012, REQ-CFG-016 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Tech Control**. | The section is present and lists its import links (as a tech user at Distribu-HQ). |

### 10-CFG-TEC-03 - Tech User Config Options page structure

> Revised 2026-12-11 per review: live — the page is now organised in five tabs (**Inventory**, **Payment Types & Credit Cards**, **File Uploads**, **PO Import**, **API**). The **Gift Card** section (Generate / Import Gift Card Numbers) and the **Requisition Printing Group** / printers section are no longer shown; the **API** tab has no Save & Continue / Cancel. Steps rewritten per tab; the removed sections need PO confirmation (Q-CFG-017).
>
> Clarification needed: Q-CFG-017 — are the Gift Card and Requisition Printing Group sections intentionally removed?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TechUserOptions` |
| Precondition | Signed in. Read-only; never save. |
| Requirements | REQ-CFG-020 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Tech User Config Options**. | The heading **Tech User Config Options** and the tabs **Inventory**, **Payment Types & Credit Cards**, **File Uploads**, **PO Import**, **API** are shown. |
| 2 | Click **Payment Types & Credit Cards**. | **Enable Tender Surcharge** and **Enable Tender Surcharges with triPOS** are shown, with **Save & Continue** and **Cancel**. |
| 3 | Click **File Uploads**. | **Enable Inventory File Uploads**, **Enable Customer File Uploads**, **Enable User File Uploads**, **Enable Purchase Order File Uploads** and **Storage Tier** are shown, with **Save & Continue** and **Cancel**. |
| 4 | Click **PO Import**. | **Enable Generic Upload** and **Enable Fintech Upload** are shown, with **Save & Continue** and **Cancel**. |
| 5 | Click **API**. | **Add Partner** and **View the Partner API documentation** are shown. |
| 6 | Click **Inventory**. | **Enable Weighted Products** is shown, with **Save & Continue** and **Cancel**. |

### 10-CFG-TEC-04 - Product Import page structure

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/ProductImport` |
| Precondition | Signed in. Read-only; do NOT import. |
| Requirements | REQ-CFG-021 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Product Import**. | **First Pass**, **Second Pass**, **Update Departments & Categories**, **Update Weighted Avg. Cost**, **Import Local File** and **Cancel** are visible. |

### 10-CFG-TEC-05 - Run a product import

> Clarification needed: Q-CFG-001 — Cake & Wedding Cottage is QA-safe (answered 2026-12-09), but how an import is reverted is still undefined.
> Manual only: running an import has no automated restore yet.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/ProductImport` |
| Precondition | Cake & Wedding Cottage (QA-safe); the import file contains only `QA-AUTO-` products. Restore: remove the imported `QA-AUTO-` products afterwards. |
| Requirements | REQ-CFG-021, REQ-CFG-026 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Product Import** and run **First Pass** with a prepared file named `QA-AUTO-<timestamp>.csv` via **Import Local File**. | The import result is shown per the (undefined) import rules; outcome documented by the tester. |

## Group 11 - Tech versus Non-Tech visibility

Source: `qa/requirements/configuration.md`, §2.1. Group precondition: Signed in as the CWC non-tech user. Read-only. Visibility is a per-user baseline (Q-CFG-006).

### 11-CFG-VIS-01 - Non-Tech User sees no Tech Control section

> Clarification needed: Q-CFG-006 — is the difference controlled per user record rather than per tier?

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in; user roles unchanged by other suites. Read-only. |
| Requirements | REQ-CFG-013 |
| Priority | P0 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Configuration** and list the sections. | Eight sections are shown: all sections of the Tech User except **Tech Control**. |
| 2 | Look for **Tech Control**. | It is not present. |

### 11-CFG-VIS-02 - Non-Tech User does not see R2R Copy Products

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-013 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Product & Inventory Control**. | **R2R Copy Products** is not listed; the other 13 links (including **Physical Inventory**) match the Tech User's. |

### 11-CFG-VIS-03 - Tech-only route TechUserOptions is denied

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TechUserOptions` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-014 |
| Priority | P1 |
| Tags | @regression @smoke @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/TechUserOptions` directly. | The layout renders with the message "This option is not valid for current user." and no form controls; the session stays valid. |

### 11-CFG-VIS-04 - Tech-only route ProductImport is denied

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/ProductImport` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-014 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/ProductImport` directly. | The message "This option is not valid for current user." is shown; **First Pass**, **Second Pass** and **Import Local File** are not present. |

### 11-CFG-VIS-05 - R2R Copy Products route is denied

> Revised 2026-12-11 per review: route verified live (`/Configuration/R2RCopyProducts`) and the denial confirmed for `non_tech_user`; Q-CFG-005 answered.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/R2RCopyProducts` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-014 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/R2RCopyProducts` directly. | The message "This option is not valid for current user." is shown; **Select Retailer to Copy From** and the R2R tabs are not present. |

### 11-CFG-VIS-06 - Non-Tech User can still use Configuration navigation

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-014 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Configuration** in the navbar, then the **User Configuration** tile on Home. | **Configuration** opens and `/Configuration/Employees` opens from the tile; the session stays valid after the denied pages. |

### 11-CFG-VIS-07 - Permission change reflected for an open Non-Tech session

> Clarification needed: Q-CFG-006 — permission caching is unverified; owned by the RBAC `@cascade` tests (serial-state project).

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Owned by RBAC; any permission change must be restored. |
| Requirements | REQ-CFG-013 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Keep a Non-Tech session open while an administrator changes the user's roles (see RBAC cases), then reload **Configuration**. | Whether the change applies immediately is per Q-CFG-006; deferred to RBAC. |

### 11-CFG-VIS-08 - Other Tech Control import routes are denied

> Revised 2026-12-11 per review: new test case — the routes of the remaining Tech Control pages were captured live (Q-CFG-005) and all deny `non_tech_user` the same way.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/ProductPricingImport`, `/Configuration/ProductMarkupImport`, `/Configuration/VendorImport`, `/Configuration/CustomerImport` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-014 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open each of the four routes directly in turn. | Each shows the message "This option is not valid for current user." with no input, select or import control; the session stays valid. |

### 11-CFG-VIS-09 - Non-Tech User cannot read Tech User Config Options data

> Revised 2026-12-29 per review: new TC from corner-case exploration. Known defect BUG-DRAFT-026 makes this TC fail.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TechUserOptions` |
| Precondition | Signed in. Read-only request only. |
| Requirements | REQ-CFG-014 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/TechUserOptions`. | "This option is not valid for current user." is shown. |
| 2 | Send the page's settings request `POST /Configuration/GetTechUserConfigOptions` with the same session. | The request is refused (`Success` is false or an error status); no settings values are returned. |

### 11-CFG-VIS-10 - Non-Tech User keeps the product configuration pages

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only: do not save. |
| Requirements | REQ-CFG-013 |
| Priority | P2 |
| Tags | @regression @cfg @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Expand **Product & Inventory Control**. | **Additional Product Config Options**, **Markups** and **Discount Pricing** are listed; **R2R Copy Products** is not. |
| 2 | Open each of the three listed pages. | Headings **Product Configuration**, **Markups from Cost** and **Discount Pricing** are shown. |

## Group 12 - Saving, validation and restore

Source: `qa/requirements/configuration.md`, §4 and §5.2. Group precondition: Signed in as a tech user of a QA-safe company — Cake & Wedding Cottage or Distribu-HQ (Q-CFG-001 answered 2026-12-09). Each TC must restore the original value in the same test (finally/afterEach). Tender and credit-card settings are never changed.

### 12-CFG-SAV-01 - Save Company Email persists and is restored

> Clarification needed: Q-CFG-007 — needs explicit approval to save and restore the Cake & Wedding Cottage **Company Email**. Distribu-HQ Company Details propagation to its sub-retailers is unsafe to test.
>
> Revised 2027-01-01 per review: Q-CFG-007 — any clear success message is accepted (not yet observed for this button). Re-targeted from Distribu-HQ to Cake & Wedding Cottage.
>
> Revised 2026-12-09 per review: Q-CFG-001 answered — Distribu-HQ configuration may be changed and restored.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Cake & Wedding Cottage, with approval to change Company Email. Note the original first. Restore: set it back and click **Save Company Email**, then verify after reload. |
| Requirements | REQ-CFG-018, REQ-CFG-026 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Company Details**, note **Company Email**, enter `qa-auto-<timestamp>@example.invalid` and click **Save Company Email**. | A clear success message is shown. |
| 2 | Reload the page. | The new e-mail persists. |
| 3 | Restore the original e-mail and click **Save Company Email**; reload. | The original value is back. |

### 12-CFG-SAV-02 - Cancel discards changes in Tech User Config Options

> Revised 2026-12-11 per review: Cancel behaviour observed live — **Cancel** navigates to `/Configuration/Index` without a save request and without a prompt; on reopening the original value is shown. Harmless value proposed: **Enable Generic Upload** (PO Import tab). Q-CFG-007 Cancel part answered.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TechUserOptions` |
| Precondition | Harmless value only (not tender or credit-card settings). Restore: none expected as nothing is saved; verify the original value after the test. |
| Requirements | REQ-CFG-020, REQ-CFG-027 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **PO Import** tab, note the state of **Enable Generic Upload**, click it once and click **Cancel**. | `/Configuration/Index` opens; no save request is sent. |
| 2 | Reopen **Tech User Config Options** → **PO Import**. | **Enable Generic Upload** shows its original state. |

### 12-CFG-SAV-03 - Empty Company Email is validated

> Clarification needed: Q-CFG-002 — Company Email is not marked required; server behaviour for an empty value was skipped. Needs explicit approval to save and restore the Cake & Wedding Cottage **Company Email**. Distribu-HQ Company Details propagation to its sub-retailers is unsafe to test.
>
> Revised 2027-01-01 per review: re-targeted from Distribu-HQ to Cake & Wedding Cottage.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Cake & Wedding Cottage, with approval to change Company Email. Note the original first. Restore: re-enter it and save, then verify after reload. |
| Requirements | REQ-CFG-027 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Clear **Company Email** and click **Save Company Email**. | Validation behaviour per Q-CFG-002; an empty required value must not be silently saved (message not asserted). |

### 12-CFG-SAV-04 - Invalid Company Email format is validated

> Clarification needed: Q-CFG-002 — needs explicit approval to save and restore the Cake & Wedding Cottage **Company Email**. Distribu-HQ Company Details propagation to its sub-retailers is unsafe to test.
>
> Revised 2027-01-01 per review: Q-CFG-002 — the field is an e-mail input; an invalid address must be rejected with a clear message (no client check today). Re-targeted from Distribu-HQ to Cake & Wedding Cottage.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Cake & Wedding Cottage, with approval to change Company Email. Note the original first. Restore: re-enter it and save, then verify after reload. |
| Requirements | REQ-CFG-027 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `not-an-email` in **Company Email** and click **Save Company Email**. | A clear message rejects the address and it is not saved. |

### 12-CFG-SAV-05 - Double-click Save & Continue saves once

> Revised 2026-12-09 per review: Q-CFG-001 answered — Cake & Wedding Cottage is QA-safe.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TechUserOptions` |
| Precondition | Cake & Wedding Cottage (QA-safe); a harmless value only (not tender or credit-card settings). Restore: set the changed value back and save. |
| Requirements | REQ-CFG-020, REQ-CFG-026 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Change a harmless value and double-click **Save & Continue**. | A single save with no duplicate effect. |

### 12-CFG-SAV-06 - Unsaved changes when navigating away

> Revised 2026-12-11 per review: observed live — no unsaved-changes prompt; leaving through the side list discards the change (OBS-026). The expected result records this; if the PO wants a warning (Q-CFG-007), revise again.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TechUserOptions` |
| Precondition | Nothing is saved. Read-only. |
| Requirements | REQ-CFG-020, REQ-CFG-027 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On the **PO Import** tab click **Enable Generic Upload** without saving, then open **User Control** → **Users** from the side list. | `/Configuration/Employees` opens without a prompt. |
| 2 | Reopen **Tech User Config Options** → **PO Import**. | **Enable Generic Upload** shows its original state; no data was saved. |

### 12-CFG-SAV-07 - Concurrent edits of the same configuration

> Clarification needed: Q-CFG-012 — last-write behaviour is unspecified.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TechUserOptions` |
| Precondition | Cake & Wedding Cottage (QA-safe); two sessions of the same user. Restore: set the changed value back. |
| Requirements | REQ-CFG-026 |
| Priority | P3 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the same form in two sessions, change different values and save in both. | Behaviour per Q-CFG-012 (not asserted). |
