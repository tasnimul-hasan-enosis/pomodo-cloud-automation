# Pomodo Cloud test cases

Source analysis: `qa/analysis/configuration.analysis.md` · Last synced with live app: 2026-12-09 (discovery) · Owner: QA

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

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-001, REQ-CFG-016 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Configuration** in the navbar. | The title **Pomodo Configuration** is shown. |
| 2 | Count the sections. | Nine sections are shown, including **Tech Control**. |

### 01-CFG-PAG-03 - Expand and collapse each section

> Clarification needed: Q-CFG-004 — default open state, single vs multi-open; the TC asserts only expand/collapse visibility of links.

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

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in and company selected. Read-only. |
| Requirements | REQ-CFG-001 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Verify **Configuration** is in the navbar, then open `/Configuration/Index` directly. | The page opens with the title **Pomodo Configuration** and collapsible sections [section set TBD — verify in exploration]; no HTTP 500 or stack trace. |

### 01-CFG-PAG-07 - Refresh and Back/Forward after expanding a section

> Clarification needed: Q-CFG-004 — is the expanded state kept after refresh/navigation?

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
| 1 | Expand **Company Control**, then press F5. | The page re-renders without error; expanded state per Q-CFG-004. |
| 2 | Open **Users**, then press Back and Forward. | Pages render without error and the session stays valid. |

### 01-CFG-PAG-08 - Accordions operable by keyboard

> Clarification needed: Q-CFG-010 — do accordion headers expose accessible roles/states?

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
| 1 | Tab to a section header and press Enter/Space. | The section expands/collapses and focus is visible. |

### 01-CFG-PAG-09 - Every configuration link opens without an error page

> Clarification needed: Q-CFG-003 — the complete link list is not confirmed (plan 53 vs brief 46); the TC iterates the links shown and asserts no error page rather than a count.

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
| 1 | Open **Bumpbar Configuration**, **Users** and **Your Pomodo Account Details** in turn. | Each page has a meaningful title/heading; **Bumpbar Configuration** shows the heading **Bumpbar, Delivery Bumpbar**. |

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

> Clarification needed: Q-CFG-008 — partial/case-insensitive matching and whitespace handling; only exact values read from the grid are used.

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
| 1 | Open the **Update Company** dialog from the grid row. | The **Update Company** dialog opens. |
| 2 | Close it without saving (cancel/close; exact label [label TBD — verify in exploration]). | The dialog closes and the grid data is unchanged. |

### 02-CFG-COM-05 - Account Details search for a non-existing company

> Clarification needed: Q-CFG-008 — empty-state wording; only "empty grid, no error" is asserted.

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
| 1 | Enter `QA-NOPE-99999` in **Company Code** and click **Search**. | The grid is empty and no error page is shown. |

### 02-CFG-COM-06 - Account Details filter with special characters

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
| 1 | Enter `<script>alert(1)</script>` in **Company Name** and click **Search**. | No script executes; the grid shows no match and the page stays usable. |

### 02-CFG-COM-07 - Account Details lists only the Master Retailer's company

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Locations` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-017 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Your Pomodo Account Details**. | The filters, buttons and columns of 02-CFG-COM-02 are visible and the grid lists only Distribu-HQ. |

### 02-CFG-COM-08 - Company Details tabs

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-018 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Company Details** from **Company Control**. | A heading with the company name is shown. |
| 2 | Click the tabs **Contact Info**, **Data Usage**, **Time Zone**, **Barcode Printing** in turn. | Each tab shows its content; **Contact Info** shows **Company Email** with **Save Company Email**, **Company Name** and **Company Logo**. |
| 3 | Open the **API Info** area. | **API Status**, **Enabled Endpoints** and **View the Partner API documentation** are shown. |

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
| 1 | Expand **Customer Control**. | The links **Customer Custom Data**, **Additional Contact Custom Roles**, **Customer Portal**, **Recurring Billing**, **Additional Customer Config Options**, **Customer Wizards**, **Customer Loyalty** are listed. |
| 2 | Look for **Account Receivable Options**. | It is not listed. |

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

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only; never save. |
| Requirements | REQ-CFG-024 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Account Receivable Options**. | The tabs **Payment Terms**, **Statements**, **Other options** are shown. |
| 2 | Inspect the tabs. | **Add Payment Terms**, **Days Due After This Date**, **Invoice Date**, **Footer on Customer Statement** and **Show Balance Forward** are visible. |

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

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only: do not copy. |
| Requirements | REQ-CFG-022 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **R2R Copy Products**. | The tabs **Copy Products**, **History**, **Package Type Mapping** are shown. |
| 2 | Inspect the **Copy Products** tab. | **Select Retailer to Copy From**, the product filters and the options **Copy Price**, **Copy Cost**, **Copy Product**, **Use Package Type Mappings** are visible. |

### 07-CFG-PIC-04 - R2R Copy Products page as Master Retailer

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in. Read-only: do not copy. |
| Requirements | REQ-CFG-022 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **R2R Copy Products** (a tech user at Distribu-HQ). | The tabs **Copy Products**, **History**, **Package Type Mapping** and the controls of 07-CFG-PIC-03 are shown. |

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
| 1 | Open **Bumpbar Configuration**. | The heading **Bumpbar, Delivery Bumpbar** is shown. |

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

## Group 09 - Pomodo POS Control

Source: `qa/requirements/configuration.md`, §1.8. Group precondition: Signed in on `/Configuration/Index`. Read-only.

### 09-CFG-POS-01 - Pomodo POS Control links

> Clarification needed: Q-CFG-003 — link list baseline; page contents of the POS pages are not explored, only link presence is asserted.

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
| 1 | Open **Tech User Config Options**. | The sections **Gift Card** (**Generate Pomodo Gift Card Numbers**, **Import Gift Card Numbers**), **Enable Tender Surcharge**, **Enable Tender Surcharges with triPOS**, the file-upload options (**Enable Inventory File Uploads**, **Enable Customer File Uploads**, **Enable User File Uploads**, **Enable Purchase Order File Uploads**, **Storage Tier**), **Enable Generic Upload**, **Enable Fintech Upload**, **Add Partner**, **Requisition Printing Group** and printers are visible. |
| 2 | Inspect each section's actions. | Each section has **Save & Continue** and **Cancel**. |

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

> Clarification needed: Q-CFG-005 — the direct route of R2R Copy Products (and the other Tech Control pages) is not captured.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `[route TBD — verify in exploration]` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CFG-014 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the R2R Copy Products route directly. | Expected: the message "This option is not valid for current user." and no controls (to confirm once the route is known). |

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

## Group 12 - Saving, validation and restore

Source: `qa/requirements/configuration.md`, §4 and §5.2. Group precondition: Signed in as a tech user of a QA-safe company — Cake & Wedding Cottage or Distribu-HQ (Q-CFG-001 answered 2026-12-09). Each TC must restore the original value in the same test (finally/afterEach). Tender and credit-card settings are never changed.

### 12-CFG-SAV-01 - Save Company Email persists and is restored

> Clarification needed: Q-CFG-007 — feedback after **Save Company Email**.
>
> Revised 2026-12-09 per review: Q-CFG-001 answered — Distribu-HQ configuration may be changed and restored.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Original Company Email noted before the test. Restore: set Company Email back to the original value and click **Save Company Email**, then verify after reload. |
| Requirements | REQ-CFG-018, REQ-CFG-026 |
| Priority | P1 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Company Details**, note **Company Email**, enter `qa-auto-<timestamp>@example.invalid` and click **Save Company Email**. | The save succeeds (feedback per Q-CFG-007). |
| 2 | Reload the page. | The new e-mail persists. |
| 3 | Restore the original e-mail and click **Save Company Email**; reload. | The original value is back. |

### 12-CFG-SAV-02 - Cancel discards changes in Tech User Config Options

> Clarification needed: Q-CFG-007 — what **Cancel** does (discard, navigation) and whether there is an unsaved-changes warning.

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
| 1 | Change a harmless value in **Tech User Config Options** and click **Cancel**. | Changes are discarded per Q-CFG-007; nothing is saved. |
| 2 | Reopen the page. | The original value is shown. |

### 12-CFG-SAV-03 - Empty Company Email is validated

> Clarification needed: Q-CFG-002 — validation rules and message for required fields.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Distribu-HQ (QA-safe). Restore: re-enter the original Company Email and save. |
| Requirements | REQ-CFG-027 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Clear **Company Email** and click **Save Company Email**. | Validation behaviour per Q-CFG-002; an empty required value must not be silently saved (message not asserted). |

### 12-CFG-SAV-04 - Invalid Company Email format is validated

> Clarification needed: Q-CFG-002 — format rules and message.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Distribu-HQ (QA-safe). Restore: re-enter the original Company Email and save. |
| Requirements | REQ-CFG-027 |
| Priority | P2 |
| Tags | @regression @cfg |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `not-an-email` in **Company Email** and click **Save Company Email**. | Validation behaviour per Q-CFG-002; an invalid format must not be silently saved (message not asserted). |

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

> Clarification needed: Q-CFG-007 — unsaved-changes behaviour is unspecified.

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
| 1 | Modify a field without saving and navigate to another section via the side list. | Behaviour per Q-CFG-007 (not asserted); no data is saved. |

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
