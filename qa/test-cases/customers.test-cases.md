# Pomodo Cloud test cases

Source analysis: `qa/analysis/customers.analysis.md` · Last synced with live app: 2026-12-09 (discovery) · Owner: QA

## Group 01 - Customers landing and list page

Source: `qa/requirements/customers.md`, §1 and §2. Group precondition: User is signed in. Read-only.

### 01-CUS-LST-01 - Customers landing page as Tech User

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-001 |
| Priority | P0 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Customers** in the navbar. | `/Customers/Index` opens with the title **My Customers**. |
| 2 | Read the sub-module links. | **Customer List** is the only sub-module listed. |

### 01-CUS-LST-02 - Customers landing page as Non-Tech User

> Clarification needed: Q-CUS-014 — is Customers visible because of the user's Menu Roles rather than a tier? Baseline is per named user.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-001 |
| Priority | P0 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Customers** in the navbar. | The same page and sub-module list as for the Tech User (only **Customer List**). |

### 01-CUS-LST-03 - Customers landing page as Master Retailer

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-001 |
| Priority | P0 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Customers** in the navbar. | **My Customers** lists **Customer List**. |

### 01-CUS-LST-04 - Customer List opens

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-002 |
| Priority | P0 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **My Customers** click **Customer List**. | URL is `/Customers/CustomerList` and the title is **Customers**. |

### 01-CUS-LST-05 - Customer List action buttons

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-004 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Check the action buttons. | **Add**, **Search**, **Reset** and **Export Grid** are visible and enabled. |

### 01-CUS-LST-06 - Out-of-scope sub-modules are not listed at CWC

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-011 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Look for **Pending Shipment Invoices**, **Payments**, **Statements**, **AR Summary**, **Auto Apply AR Credits**, **Age Verification**. | None of them is listed; only **Customer List** is shown. |

### 01-CUS-LST-07 - Out-of-scope sub-modules are not listed at Distribu-HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-011 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Look for **Pending Shipment Invoices**, **Payments**, **Statements**, **AR Summary**, **Auto Apply AR Credits**, **Age Verification**. | None of them is listed; only **Customer List** is shown. |

### 01-CUS-LST-08 - Customers is absent for Sub Retailer 1

> Deprecated 2026-12-09: SETUP-02 enables Customers for Evolve (QA decision), so the module is no longer absent. Replaced by `01-CUS-LST-13`.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in and company selected. Read-only. |
| Requirements | REQ-CUS-012 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Customers** is not present. |

### 01-CUS-LST-09 - Direct URL to Customers as Sub Retailer 1

> Revised 2026-12-09 per review: Q-CUS-010 answered — SETUP-02 enables Customers for Evolve, so the page is expected to open (was: behaviour undefined).

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in and company selected. Read-only. |
| Requirements | REQ-CUS-012 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Customers/Index` directly. | The Customers page opens (Evolve's own data); no HTTP 500 or stack trace. |

### 01-CUS-LST-10 - Unauthenticated direct URL redirects to sign-in

| Field | Value |
| --- | --- |
| Role | Unauthenticated visitor (no role, no credentials) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | No session. Read-only. |
| Requirements | REQ-CUS-002 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Customers/CustomerList` without a session. | The page is not shown; the sign-in page is displayed. |

### 01-CUS-LST-11 - Sort columns and page through results

> Clarification needed: Q-CUS-004 — default sort, page size and first-load content are unspecified.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; enough customers for more than one page (data-dependent). Read-only. |
| Requirements | REQ-CUS-013 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click each visible column header, then page through the grid. | Sorting and paging work without error; behaviour details per Q-CUS-004. |

### 01-CUS-LST-12 - Long names in the grid do not break the layout

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; a `QA-AUTO-` customer with a very long name exists (created by the test in Cake & Wedding Cottage, QA-safe, once the Add form is explored; removed in teardown). |
| Requirements | REQ-CUS-013 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search for the long-name customer. | The text wraps or truncates without breaking the layout. |

### 01-CUS-LST-13 - Customers is available for Sub Retailer 1 after SETUP-02

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in and Evolve selected. Read-only. |
| Requirements | REQ-CUS-012 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Customers** is present. |
| 2 | Click **Customers** and open **Customer List**. | `/Customers/Index` opens and **Customer List** loads its grid [sub-module set TBD — verify in exploration]; no HTTP 500 or stack trace. |

## Group 02 - Filters and search

Source: `qa/requirements/customers.md`, §2.1 and §2.4. Group precondition: User is on `/Customers/CustomerList`. Test values are read from the grid at run time, never hard-coded. Read-only.

### 02-CUS-FLT-01 - Filter panel at CWC

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-003 |
| Priority | P1 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the filter panel. | The filters **Account #**, **Company or First/Last Name**, **Phone Number**, **Email**, **Customer Since**, **Address**, **Status**, **Price Level**, **State** are present with their labels. |
| 2 | Look for **Created At Location**. | It is not present. |

### 02-CUS-FLT-02 - Filter panel at Distribu-HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-003 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the filter panel. | The nine filters of 02-CUS-FLT-01 plus **Created At Location** are present. |

### 02-CUS-FLT-03 - Search by Account #

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; at least one customer exists (otherwise this becomes an empty-state test). Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P0 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the **Account #** of the first grid row, enter it in **Account #** and click **Search**. | The grid shows the matching customer and every row matches the filter. |

### 02-CUS-FLT-04 - Search by name fragment

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; at least one customer exists. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter a fragment of an existing name in **Company or First/Last Name** and click **Search**. | Every returned row contains the entered text. |

### 02-CUS-FLT-05 - Search by Phone Number and Email

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; a customer with a phone and an e-mail exists. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter an existing phone number in **Phone Number**, click **Search**. | The matching customer is returned. |
| 2 | Click **Reset**, enter an existing e-mail in **Email**, click **Search**. | The matching customer is returned. |

### 02-CUS-FLT-06 - Filter by Status, Price Level and State

> Clarification needed: Q-CUS-009 — allowed values of the Status, Price Level and State dropdowns; the TC picks values available in the dropdowns at run time.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select a value in **Status** and click **Search**. | Only customers with that Status are shown. |
| 2 | Click **Reset**, select a value in **Price Level** and click **Search**. | Only customers with that Price Level are shown. |
| 3 | Click **Reset**, select a value in **State** and click **Search**. | Only customers in that State are shown. |

### 02-CUS-FLT-07 - Combine two filters

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select a **State** and a **Status** (values from an existing row) and click **Search**. | All rows satisfy both conditions. |

### 02-CUS-FLT-08 - Filter by Created At Location at Distribu-HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-003, REQ-CUS-005, REQ-CUS-009 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select a location in **Created At Location** and click **Search**. | Only customers of the chosen location are shown. |

### 02-CUS-FLT-09 - Reset clears the filters

> Clarification needed: Q-CUS-004 — what exactly Reset restores (first-load content of the grid).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-006 |
| Priority | P1 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter a value in **Company or First/Last Name** and select a **State**, then click **Search**. | The grid is filtered. |
| 2 | Click **Reset**. | All filter fields return to empty/default and the grid returns to its unfiltered state. |

### 02-CUS-FLT-10 - Search with no match

> Clarification needed: Q-CUS-004 — empty-state wording; only "empty grid, no error page" is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-005, REQ-CUS-013 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `QA-NOMATCH-99999` in **Company or First/Last Name** and click **Search**. | The grid is empty and no error page is shown. |

### 02-CUS-FLT-11 - Special characters in the name filter

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` and `O'Brien "QA"` in turn in **Company or First/Last Name** and click **Search**. | No script executes; the grid shows no match or a literal match; the page stays usable. |

### 02-CUS-FLT-12 - Partial, case and whitespace handling of the name search

> Clarification needed: Q-CUS-006 — is name search partial and case-insensitive, and is input trimmed? Baseline is recorded, not asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; an existing customer name. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search with a lower-case fragment of an existing name. | Result per Q-CUS-006 (baseline recorded). |
| 2 | Search with leading/trailing spaces and with only spaces. | Result per Q-CUS-006. |

### 02-CUS-FLT-13 - Phone Number and invalid Email input

> Clarification needed: Q-CUS-005 — phone formats, e-mail validation and Account # exact vs partial matching.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search by an existing phone number with and without separators (e.g. dashes). | Result per Q-CUS-005 (not asserted). |
| 2 | Enter text in **Phone Number** and `not-an-email` in **Email**, click **Search**. | Behaviour per Q-CUS-005; no error page. |

### 02-CUS-FLT-14 - Customer Since boundary and invalid dates

> Clarification needed: Q-CUS-009 — is Customer Since a single date, range or text; date format and timezone.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-003 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Filter **Customer Since** with a first/last-day boundary date, then with an invalid date. | Behaviour per Q-CUS-009 (not asserted). |

### 02-CUS-FLT-15 - Filters are keyboard-operable and labelled

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-003 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Tab through all filters and the buttons. | Every filter has a programmatic label and can be reached by keyboard. |

### 02-CUS-FLT-16 - Double-click Search and refresh after a search

> Clarification needed: Q-CUS-004 — are filters preserved or cleared after refresh/Back?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-004, REQ-CUS-005 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter a name fragment and double-click **Search**. | One search runs; no duplicate-request error. |
| 2 | Press F5, then Back/Forward. | The page works; filter state per Q-CUS-004. |

## Group 03 - Grid options and export

Source: `qa/requirements/customers.md`, §2.2 and §2.3. Group precondition: User is on `/Customers/CustomerList`. Saving Grid Options changes persistent settings; every saving TC restores the original selection.

### 03-CUS-GRD-01 - Grid Options panel offers the column toggles

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only; do not save. |
| Requirements | REQ-CUS-008 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Customer Search Grid Options**. | The name display choice (**Company Name** / **First Name** / **Last Name**) and the toggles **Show Account Number**, **Show Company Name**, **Show First Name**, **Show Last Name**, **Show State**, **Show Customer Since**, **Show Phone Number**, **Show Email**, **Show Price Level** and **Save** are visible. |

### 03-CUS-GRD-02 - Hide a column through Grid Options

> Clarification needed: Q-CUS-008 — scope (per user/company), when the change takes effect and save feedback.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; note the original toggle states. Restore: switch **Show Phone Number** back on and click **Save**. |
| Requirements | REQ-CUS-008 |
| Priority | P2 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Customer Search Grid Options**, switch **Show Phone Number** off and click **Save**. | The settings are saved. |
| 2 | Return to the list and search. | The **Phone Number** column is not shown in the grid. |
| 3 | Restore: switch **Show Phone Number** on and click **Save**. | The column is shown again. |

### 03-CUS-GRD-03 - Change the name display

> Clarification needed: Q-CUS-008 — exact effect of the name display option on the grid.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; note the original name display choice. Restore: select the original choice and click **Save**. |
| Requirements | REQ-CUS-008 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select another name display option (e.g. **Last Name**) in **Customer Search Grid Options** and click **Save**. | The name column display follows the choice. |
| 2 | Restore the original option and save. | The original display is back. |

### 03-CUS-GRD-04 - Show Loyalty Points is offered at CWC

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only; do not save. |
| Requirements | REQ-CUS-009 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Customer Search Grid Options**. | **Show Loyalty Points** is offered; **Show Location** is not. |

### 03-CUS-GRD-05 - Show Location is offered at Distribu-HQ

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only; do not save. |
| Requirements | REQ-CUS-009 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Customer Search Grid Options**. | **Show Location** is offered; **Show Loyalty Points** is not. |

### 03-CUS-GRD-06 - Saved Grid Options persist after refresh and re-login

> Clarification needed: Q-CUS-008 — scope (per user vs per company).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Restore: switch **Show Email** back on and click **Save**. |
| Requirements | REQ-CUS-008 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Switch **Show Email** off in **Customer Search Grid Options** and click **Save**. | Saved. |
| 2 | Press F5, then sign out and sign in again and open **Customer List**. | The **Email** column is still hidden. |
| 3 | Restore: switch **Show Email** on and click **Save**. | The column is shown again. |

### 03-CUS-GRD-07 - Save Grid Options with every column off

> Clarification needed: Q-CUS-008 — what happens with all columns off.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; note every toggle state. Restore: switch all original toggles back and click **Save**. |
| Requirements | REQ-CUS-008 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Switch every **Show …** toggle off and click **Save**. | Behaviour per Q-CUS-008 (not asserted). |
| 2 | Restore the original toggles and save. | The original columns are shown again. |

### 03-CUS-GRD-08 - Same user saves Grid Options in two sessions

> Clarification needed: Q-CUS-008 — last-write behaviour.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Two sessions of the same user. Restore: re-save the original toggle states. |
| Requirements | REQ-CUS-008 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | In each session save a different column choice. | Last-write behaviour per Q-CUS-008 (not asserted). |

### 03-CUS-GRD-09 - Export Grid downloads a file

> Clarification needed: Q-CUS-007 — format, filename and content; only "a file is downloaded" is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-007 |
| Priority | P2 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Export Grid** (capture the download event). | A file download starts and a file is produced. |

### 03-CUS-GRD-10 - Export Grid with an empty result

> Clarification needed: Q-CUS-007 — behaviour of the export when the filtered result is empty.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-007 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search for `QA-NOMATCH-99999` in **Company or First/Last Name**, then click **Export Grid**. | Behaviour per Q-CUS-007 (not asserted); no error page. |

### 03-CUS-GRD-11 - Double-click Export Grid

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-004, REQ-CUS-007 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Double-click **Export Grid**. | One download is produced; no duplicate-request error. |

## Group 04 - Add customer

Source: `qa/requirements/customers.md`, §2.5. Group precondition: User is on `/Customers/CustomerList`. No customer is created until Q-CUS-001 and Q-CUS-002 are answered.

### 04-CUS-ADD-01 - Add opens the new-customer form

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only; leave the form without saving. |
| Requirements | REQ-CUS-010 |
| Priority | P1 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**. | The new-customer form/page opens. |
| 2 | Leave the form without saving (navigate back). | No customer is created. |

### 04-CUS-ADD-02 - Create a customer and find it

> Clarification needed: Q-CUS-001 — required fields and save flow; Q-CUS-002 — cleanup by delete or deactivate is undefined.
>
> Revised 2026-12-09 per review: Q-CUS-002 partly answered — `QA-AUTO-` customers may be created in Cake & Wedding Cottage (QA-safe) and removed in teardown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Restore: delete/deactivate the customer `QA-AUTO-<timestamp>` (rule undefined, Q-CUS-002). |
| Requirements | REQ-CUS-010, REQ-CUS-005 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, fill the required fields with `QA-AUTO-<timestamp>` data [fields TBD — verify in exploration] and save. | The customer is saved (flow per Q-CUS-001). |
| 2 | On the list search **Company or First/Last Name** for `QA-AUTO-<timestamp>`. | The new customer appears in the grid. |
| 3 | Delete/deactivate the customer. | The customer is cleaned up (rule per Q-CUS-002). |

### 04-CUS-ADD-03 - Submit the Add form with required fields empty

> Clarification needed: Q-CUS-001 — required fields and validation messages.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Restore: none if validation blocks the save; otherwise delete the created customer. |
| Requirements | REQ-CUS-010 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add** and submit the form with all required fields empty. | Required-field validation prevents saving (messages per Q-CUS-001). |
