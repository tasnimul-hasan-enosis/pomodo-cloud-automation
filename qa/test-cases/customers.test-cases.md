# Pomodo Cloud test cases

Source analysis: `qa/analysis/customers.analysis.md` · Last synced with live app: 2027-01-01 (product catalogue test cases applied after QA approval) · Owner: QA

## Group 01 - Customers landing and list page

Source: `qa/requirements/customers.md`, §1 and §2. Group precondition: User is signed in. Read-only, except 01-CUS-LST-12 and 01-CUS-LST-15, which each create one `QA-AUTO-<id>` customer (Account Number max 14 chars; `<id>` = 6-digit run id) and end by deactivating it (customers cannot be deleted).

### 01-CUS-LST-01 - Customers landing page as Tech User

> Revised 2026-12-14 per review: the landing page now lists six sub-modules at Cake & Wedding Cottage (was: only Customer List). Q-CUS-015 confirms whether this is intended; default = live list is the baseline.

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
| 2 | Read the sub-module links. | Exactly these six are listed, in this order: **Customer List**, **Pending Shipment Invoices (n)**, **Customer Payments**, **Customer Statements**, **Accounts Receivable Summary**, **Auto Apply AR Credits** (the count in brackets is not asserted). |

### 01-CUS-LST-02 - Customers landing page as Non-Tech User

> Clarification needed: Q-CUS-014 — is Customers visible because of the user's Menu Roles rather than a tier? Baseline is per named user.
>
> Revised 2026-12-14 per review: expected list follows 01-CUS-LST-01 (six sub-modules).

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
| 1 | Click **Customers** in the navbar. | The same page and the same six sub-module links as for the Tech User (01-CUS-LST-01). |

### 01-CUS-LST-03 - Customers landing page as Master Retailer

> Revised 2026-12-14 per review: Distribu-HQ now lists five sub-modules including the new **Prospect List** (was: only Customer List).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | Signed in, Distribu-HQ selected. Read-only. |
| Requirements | REQ-CUS-001 |
| Priority | P0 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Customers** in the navbar. | **My Customers** lists exactly **Customer List**, **Prospect List**, **Customer Statements**, **Accounts Receivable Summary**, **Auto Apply AR Credits**. |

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

> Revised 2026-12-14 per review: **Add** is a link to `/Customers/Edit/0?customerType=1`, not a button (locator detail only).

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
| 1 | Check the actions. | The **Add** link and the **Search**, **Reset** and **Export Grid** buttons are visible and enabled. |

### 01-CUS-LST-06 - Age Verification is not offered at CWC

> Revised 2026-12-14 per review: Pending Shipment Invoices, Customer Payments, Customer Statements, Accounts Receivable Summary and Auto Apply AR Credits are now listed at Cake & Wedding Cottage (01-CUS-LST-01); only Age Verification remains absent. Its direct URL shows a "not activated" message (was: none of the six is listed).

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
| 1 | Look for **Age Verification** in the sub-module list. | It is not listed. |
| 2 | Open `/Customers/AgeVerification` directly. | The page shows "This module is not activated. Please call for more details!"; no HTTP 500 or stack trace. |

### 01-CUS-LST-07 - Out-of-scope sub-modules are not listed at Distribu-HQ

> Revised 2026-12-14 per review: Customer Statements, Accounts Receivable Summary and Auto Apply AR Credits are now listed at Distribu-HQ; the absent ones are Pending Shipment Invoices, Customer Payments and Age Verification.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | Signed in, Distribu-HQ selected. Read-only. |
| Requirements | REQ-CUS-011 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Look for **Pending Shipment Invoices**, **Customer Payments**, **Age Verification**. | None of them is listed. |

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
| 1 | Open `/Customers/CustomerList` without a session. | The page is not shown; the sign-in page is displayed (`/Account/Login?ReturnUrl=%2FCustomers%2FCustomerList`). |

### 01-CUS-LST-11 - Customer List columns sort and toggle

> Revised 2026-12-14 per review: rewritten as the GRID-CUS-01 sort test case (`REQ-GRID-001`). Q-CUS-004 sort/paging part answered by exploration: the grid loads only after **Search** or a letter, default sort is Company ascending, page size 10 (was: "click each header and page through, details per Q-CUS-004").

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; saved Grid Options unchanged (Price Level hidden). Read-only. |
| Requirements | REQ-CUS-013, REQ-GRID-001 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search** with the default filters. | The grid shows "Showing 1 - 10 of N" (N > 10) with a pager; the **Company** header carries the ascending sort icon. |
| 2 | For each of **Account #**, **Company**, **First Name**, **Last Name**, **Customer Since**, **Phone Number**, **Email**, **Loyalty Points**: read the order, click the header, then click it again (wait for the grid request each time). | Each click flips the column to the opposite order; rows follow the order wherever the page holds ≥2 distinct values (Email is icon-only: no e-mails exist); "Showing 1 - 10 of N" keeps the same N. |
| 3 | Click page **2** in the pager. | "Showing 11 - 20 of N" is displayed without error. |

### 01-CUS-LST-12 - Long names in the grid do not break the layout

> Revised 2026-12-14 per review: data and cleanup defined by the CRUD exploration. Company Name is capped at **100** characters (was 120), the Expected result is now measurable, and cleanup is deactivation (no delete exists).
>
> Known defect: suspected CUS-D9 (bug draft pending) — live, a 100-character unbroken company name makes the grid table 1320 px wide inside a 1045 px container and squeezes **Last Name** to one word per line, so this test case is expected to fail until the defect is fixed.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 1. Restore: deactivate it in step 4 (customers cannot be deleted; the Inactive record stays). |
| Requirements | REQ-CUS-013 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, a 100-character company name without spaces (e.g. `QA-AUTO-LongCompanyName` followed by filler up to 100 characters) in **Company Name**, `QA-AUTO-F` in **First Name** and a 100-character last name with spaces in **Last Name**, and click **Save**. | The customer is saved and `/Customers/CustomerList` opens (allow up to 30 s for the save). |
| 2 | Search **Account #** `QA-AUTO-<id>` with **Status** **Both**. | Exactly one row is shown and its **Company** cell contains the long company name (wrapped or truncated). |
| 3 | Measure the grid table, its container and the page. | The grid table is not wider than its container, the page has no horizontal overflow (document scroll width does not exceed its client width) and **Last Name** is not squeezed to one word per line. |
| 4 | Open the customer through its **Account #** link, switch **Active** off, click **Save & Continue**. | The toast "Successfully updated customer." is shown; searching **Status** **Inactive** returns the customer. |

### 01-CUS-LST-13 - Customers is available for Sub Retailer 1 after SETUP-02

> Revised 2026-12-14 per review: sub-module set verified in exploration (was `[sub-module set TBD — verify in exploration]`).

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
| 2 | Click **Customers**. | `/Customers/Index` lists exactly **Customer List**, **Prospect List**, **Customer Payments**, **Accounts Receivable Summary**. |
| 3 | Click **Customer List**, then **Search**. | The grid loads ("Showing 1 - 10 of N"); no HTTP 500 or stack trace. |

### 01-CUS-LST-14 - Account # opens the customer record in a new tab

> Revised 2026-12-21 per review: Q-CUS-003 is closed (Answered 2026-12-14); edit/delete options on the record are out of scope, only the navigation is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; at least one customer exists. Read-only: close the record tab without saving. |
| Requirements | REQ-CUS-013 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search**, then click the **Account #** link of the first row. | A new tab opens at `/Customers/Edit/<id>` with the title **Add/Edit Customer**; the list tab stays on **Customers**. |
| 2 | Close the new tab. | No customer is changed. |

### 01-CUS-LST-15 - Long company name does not clip the Edit page heading

> Known defect: suspected CUS-D9 (bug draft pending) — live, the heading `Customer: <company> (<account #>)` of a customer with a 100-character unbroken company name is wider than its box (scroll width 1578 px vs 1046 px) and is clipped at the viewport edge with no horizontal scroll, so this test case is expected to fail until the defect is fixed.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 1. Restore: deactivate it in step 3 (customers cannot be deleted; the Inactive record stays). |
| Requirements | REQ-CUS-010, REQ-CUS-013 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, a 100-character company name without spaces in **Company Name** and `QA-AUTO-F` in **First Name**, and click **Save & Continue**. | `/Customers/Edit/<newId>` opens; the heading reads `Customer: <company name> (QA-AUTO-<id>)`. |
| 2 | Measure the level-2 heading and the page. | The whole heading text is visible (its scroll width does not exceed its width) and the page has no horizontal overflow. |
| 3 | Switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown (cleanup by deactivation). |

## Group 02 - Filters and search

Source: `qa/requirements/customers.md`, §2.1 and §2.4. Group precondition: User is on `/Customers/CustomerList`. Test values are read from the grid at run time, never hard-coded. Read-only, except 02-CUS-FLT-05 (step 2), 02-CUS-FLT-21 and 02-CUS-FLT-22, which create ONE `QA-AUTO-<id>` customer each (Account Number max 14 chars; `<id>` = 6-digit run id) and deactivate it at the end (customers cannot be deleted).

### 02-CUS-FLT-01 - Filter panel at CWC

> Revised 2026-12-14 per review: Cake & Wedding Cottage has eight filters — no **State** (Q-CUS-016) — and the name filter is labelled **Company or Last Name** by default (it reads "Company or First/Last Name" only when the First Name search option is on, Q-CUS-017).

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
| 1 | Read the filter panel. | The filters **Account #**, **Company or Last Name**, **Phone Number**, **Email**, **Customer Since**, **Address**, **Status** (Active selected; Inactive, Both) and **Price Level** (All selected) are present with their labels. |
| 2 | Look for **State** and **Created At Location**. | Neither is present. |

### 02-CUS-FLT-02 - Filter panel at Distribu-HQ

> Revised 2026-12-14 per review: the HQ list is the CWC list plus **State** and **Created At Location** (ten filters); Created At Location offers company codes.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in, Distribu-HQ selected. Read-only. |
| Requirements | REQ-CUS-003 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the filter panel. | The eight filters of 02-CUS-FLT-01 plus **State** (All, AK … WY) and **Created At Location** (Select Location, dishq, dismn, diswh) are present. |

### 02-CUS-FLT-03 - Search by Account #

> Revised 2026-12-14 per review: Q-CUS-005 Account # part answered — matching is partial and case-insensitive (added step 2).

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
| 1 | Click **Search**, read the **Account #** of the first grid row, enter it in **Account #** and click **Search**. | The grid shows the matching customer and every row matches the filter. |
| 2 | Enter the first six characters of that account number and click **Search**. | The customer is still returned; every row's Account # contains the fragment (case-insensitive). |

### 02-CUS-FLT-04 - Search by name fragment

> Revised 2026-12-14 per review: by default the name search matches **Company** and **Last Name** only (First Name search option is off), so the fragment is taken from one of those two columns.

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
| 1 | Enter a fragment of an existing **Last Name** (read from the grid) in **Company or Last Name** and click **Search**. | Every returned row contains the entered text in **Company** or **Last Name**. |

### 02-CUS-FLT-05 - Search by Phone Number and Email

> Revised 2026-12-14 per review: phone search matches the stored text literally, so the value is read from the grid as displayed. Q-CUS-018 answered by the CRUD exploration: step 2 now uses a `QA-AUTO-` customer with an e-mail (created in setup, deactivated in teardown); the Email filter is a case-insensitive substring of the Billing e-mail.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; a customer with a phone exists (step 1). Setup creates ONE customer `QA-AUTO-<id>` through the Add form (First Name `QA-AUTO-F`, Last Name `QA-AUTO-L`, Billing **Email** `qa-auto-<id>@example.com`) with **Save & Continue**. Restore: teardown deactivates it (open it, switch **Active** off, **Save & Continue**; customers cannot be deleted). |
| Requirements | REQ-CUS-005 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter a phone number exactly as displayed in the grid in **Phone Number**, click **Search**. | The matching customer is returned. |
| 2 | Click **Reset**, select **Status** **Both** (the customer may already be inactive), enter `QA-AUTO-<ID>@EXAMPLE.COM` (upper case) in **Email**, click **Search**. | Exactly one row is returned: the `QA-AUTO-<id>` customer (case-insensitive match). |
| 3 | Click **Reset**, select **Status** **Both**, enter the fragment `auto-<id>@exa` in **Email**, click **Search**. | The same customer is also returned. |
| 4 | Teardown: open the customer, switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 02-CUS-FLT-06 - Filter by Status and Price Level

> Revised 2026-12-21 per review: Q-CUS-009 is closed (Answered 2026-12-14); the TC picks the Status and Price Level values available in the dropdowns at run time.
>
> Revised 2026-12-14 per review: the State step was removed — CWC has no State filter (Q-CUS-016; State is covered at Distribu-HQ by 02-CUS-FLT-20). Status counts are additive (Active + Inactive = Both).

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
| 1 | Search with **Status** = **Active**, then **Inactive**, then **Both** (note the "of N" totals). | Each search succeeds; total(Active) + total(Inactive) = total(Both). |
| 2 | Click **Reset**, select **Base Price** in **Price Level** and click **Search**. | Only customers with Price Level Base Price are shown (fewer than the unfiltered total). |

### 02-CUS-FLT-07 - Combine two filters

> Revised 2026-12-14 per review: combines **Status** + **Price Level** (was State + Status; no State filter at CWC).
>
> Revised 2026-12-14 per review (triage RUN-20261214T072956, approved): **Status** has no "unset" value (default **Active**), so "Price Level = Base Price alone" is really Active + Base Price (live 14), and Both + Base Price (live 19) is legitimately larger once inactive Base Price customers exist (live 5). The comparison baseline is made explicit: not larger than the Status = Both total, and equal to Active + Base Price plus Inactive + Base Price.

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
| 1 | Select **Status** = **Both** and **Price Level** = **Base Price** and click **Search**. | The total is not larger than the **Status** = **Both** total (Price Level = All) and equals the sum of the **Active** + **Base Price** and **Inactive** + **Base Price** totals; every row has Price Level **Base Price**. |

### 02-CUS-FLT-08 - Filter by Created At Location at Distribu-HQ

> Revised 2026-12-14 per review: the options are company codes (dishq, dismn, diswh), not names.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in, Distribu-HQ selected. Read-only. |
| Requirements | REQ-CUS-003, REQ-CUS-005, REQ-CUS-009 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select each of **dishq**, **dismn**, **diswh** in **Created At Location** and click **Search** (note the totals). | Each search returns only customers of that location; the three totals add up to the unfiltered total. |

### 02-CUS-FLT-09 - Reset clears the filters

> Revised 2026-12-14 per review: Q-CUS-004 Reset part answered — Reset clears every filter and re-runs the unfiltered search, keeping the current sort. Step 1 uses Status instead of State (no State filter at CWC).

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
| 1 | Click **Search** (note the total N), enter a Last Name fragment in **Company or Last Name**, select **Status** = **Both**, then click **Search**. | The grid is filtered. |
| 2 | Click **Reset**. | All filter fields return to empty/default (Status = Active, Price Level = All) and the grid shows the unfiltered list again ("of N"). |

### 02-CUS-FLT-10 - Search with no match

> Revised 2026-12-14 per review: Q-CUS-004 empty-state part answered; asserts the registered GRID-CUS-01 text (`REQ-GRID-002`).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only. |
| Requirements | REQ-CUS-005, REQ-CUS-013, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page without searching. | The grid shows one message row "Click search or select a letter to find the matching customers." |
| 2 | Enter `QA-NOMATCH-99999` in **Company or Last Name** and click **Search**. | The grid shows one message row "There are no customers matching your search."; no "Showing …" label, no pager, no data rows, no error page. |

### 02-CUS-FLT-11 - Special characters in the name filter

> Revised 2026-12-14 per review: input with `<` / `>` is rejected by the server with the toast "Input is not valid" and the grid keeps its previous rows (OBS-024 pattern); quotes and LIKE wildcards are treated literally (was: "no match or a literal match").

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
| 1 | Enter `<script>alert(1)</script>` in **Company or Last Name** and click **Search**. | No script runs and no dialog opens; the toast "Input is not valid" is shown; the page stays usable. |
| 2 | Close the toast, click **Reset**, then search for `O'Brien "QA"`, then for `%`. | Each search shows "There are no customers matching your search."; no error page. |

### 02-CUS-FLT-12 - Partial, case and whitespace handling of the name search

> Revised 2026-12-14 per review: Q-CUS-006 answered by exploration — partial, case-insensitive, padded input trimmed. Whitespace-only input is not asserted (OBS-039).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; an existing Last Name. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search with a lower-case fragment from the middle of an existing Last Name. | The customer is returned. |
| 2 | Search with the same Last Name padded with two leading and two trailing spaces. | The customer is returned. |

### 02-CUS-FLT-13 - Phone Number and invalid Email input

> Revised 2026-12-14 per review: Q-CUS-005 answered for search — no client validation; non-matching input simply returns the no-match message. Separator handling is literal (OBS-037).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; a customer whose phone is stored with dashes. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Search by that phone number with dashes, then with the dashes removed. | With dashes: the customer is returned. Without dashes: baseline = "There are no customers matching your search." (OBS-037; update if normalisation is added). |
| 2 | Enter `abc` in **Phone Number** and `not-an-email` in **Email**, click **Search**. | "There are no customers matching your search."; no validation message, no error page. |

### 02-CUS-FLT-14 - Customer Since boundary and invalid dates

> Revised 2026-12-14 per review: Q-CUS-009 answered by exploration — single date chosen in the calendar popup; filter = created on or after the date (inclusive); typed or invalid dates are discarded (OBS-034).
>
> Revised 2026-12-14 per review (triage RUN-20261214T072956, approved): discarded text restores the **previous** value — after step 1 the field keeps D (live: picked 12/10/2026, typed `99/99/9999` + Tab → 12/10/2026; empty field + `99/99/9999` + Tab → empty). Step 2 now expects D to stay; the "runs without a date filter" check moves to a new step 3 that starts from **Reset**.
>
> Revised 2027-01-01 per review: dates are typed **key by key**. Setting the whole value at once (`fill()`) hid BUG-044, where the first key turns the box into today's date (PM row 91).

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
| 1 | Sort by **Customer Since** descending, note the newest date D; pick D in the **Customer Since** calendar and click **Search**. | Every row has Customer Since = D (on/after D, inclusive). |
| 2 | Type `99/99/9999` **key by key** into **Customer Since** (it still shows D), press Tab. | The typed text is discarded; the field still shows D. |
| 3 | Click **Reset**, type `99/99/9999` **key by key** into the empty **Customer Since**, press Tab, click **Search**. | The field never changes to today's date and is empty after Tab; the search runs without a date filter (same total as an unfiltered search); no error page. |
| 4 | Click **Reset**, type `01/01/2020` **key by key** into the empty **Customer Since**, press Tab, click **Search**. | The field does not change to today's date: after Tab it is empty (discarded) or shows `01/01/2020`. The search is not filtered to today. |

### 02-CUS-FLT-15 - Filters are keyboard-operable and labelled

> Revised 2026-12-14 per review: tab order recorded; Customer Since can be focused but not typed (OBS-034).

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
| 1 | Focus **Account #** and press Tab repeatedly. | Focus moves Account # → Company or Last Name → Phone Number → Email → Customer Since → Address → Status → Price Level → **Search** → **Reset** → **Export Grid**; every filter has a programmatic label. |

### 02-CUS-FLT-16 - Double-click Search and refresh after a search

> Revised 2026-12-14 per review: Q-CUS-004 refresh part answered — F5 clears the filters and returns the grid to the before-search message.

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
| 1 | Enter a name fragment and double-click **Search**. | One grid request is sent; no duplicate-request error. |
| 2 | Press F5. | The filters are empty and the grid shows "Click search or select a letter to find the matching customers." |

### 02-CUS-FLT-17 - Letter bar filters by first letter

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; at least one customer exists. Read-only. |
| Requirements | REQ-CUS-005 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search**, read the first letter L of the first row's Last Name, then click letter **L** in the letter bar above the grid. | Every row's display name (Company, else Last Name) starts with L; the same letter is highlighted in the bar below the grid. |
| 2 | Click **All**. | The unfiltered list returns. |

### 02-CUS-FLT-18 - Name Search Options switch the matched name fields

> Revised 2026-12-21 per review: Q-CUS-017 is closed (Accepted default 2026-12-14); the default Company + Last Name on, First Name off is the baseline.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only (the options are not saved). |
| Requirements | REQ-CUS-005, REQ-CUS-008 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read **Name Search Options**. | **Company Name** and **Last Name** are on, **First Name** is off; the name filter is labelled **Company or Last Name**. |
| 2 | Search for an existing First Name that is not part of any Last Name or Company. | "There are no customers matching your search." |
| 3 | Switch **First Name** on and search again. | The filter label reads **Company or First/Last Name** and the customer is returned. |
| 4 | Reload the page. | **First Name** is off again (not persisted). |

### 02-CUS-FLT-19 - Filter panel at Evolve

> Revised 2026-12-21 per review: Q-CUS-016 is closed (Accepted default 2026-12-14); the filter set differs per company and the observed set per company is asserted.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | SETUP-02 applied. Signed in and Evolve selected. Read-only. |
| Requirements | REQ-CUS-003, REQ-CUS-012 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the filter panel. | **Company or Last Name**, **Phone Number**, **Email**, **Address**, **Status**, **Price Level**, **Created At Location** are present; **Account #**, **Customer Since** and **State** are not. |

### 02-CUS-FLT-20 - Filter by State at Distribu-HQ

> Known defect: BUG-011 (CUS-D2, verified) — the State select has no accessible name and shares its id with Price Level; the locator uses the State options.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in, Distribu-HQ selected. Read-only. |
| Requirements | REQ-CUS-003, REQ-CUS-005 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **TX** in **State** and click **Search**. | Rows are returned and all belong to Texas (fewer than the unfiltered total). |
| 2 | Click **Reset**, select **MD** in **State** and click **Search**. | "There are no customers matching your search." |

### 02-CUS-FLT-21 - Address filter matches Address Line 1 (case-insensitive substring)

> Revised 2026-12-14 per review: new test case from the CRUD exploration (answers the Address part of Q-CUS-018). Accepted default Q-CUS-023: the Address filter is assumed to be meant for **Address Line 1** only; City, State and Zip do not match (Shipping address not probed).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; Cake & Wedding Cottage (QA-safe). Setup creates ONE customer `QA-AUTO-<id>` through the Add form (First Name `QA-AUTO-F`, Last Name `QA-AUTO-L`, Billing **Address Line 1** `QA-AUTO <id> Test Street`, **City** `QA-AUTO-City`, **State** `MD`, **Zip** `21201`) with **Save & Continue**. Restore: teardown deactivates it (customers cannot be deleted). |
| Requirements | REQ-CUS-005 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Status** **Both**, enter `qa-auto <id> test` (lower case) in **Address** and click **Search**. | Exactly one row is returned: the `QA-AUTO-<id>` customer. |
| 2 | Click **Reset**, select **Status** **Both**, enter `QA-AUTO <ID> TEST STREET` (upper case) in **Address** and click **Search**. | The same single customer is returned (case-insensitive). |
| 3 | Click **Reset**, select **Status** **Both**, enter `QA-AUTO-City` in **Address** and click **Search**. | "There are no customers matching your search." (City is not searched). |
| 4 | Click **Reset**, select **Status** **Both**, enter `21201` in **Address** and click **Search**. | "There are no customers matching your search." (Zip is not searched). |
| 5 | Teardown: open the customer, switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 02-CUS-FLT-22 - Email filter is a case-insensitive substring

> Revised 2026-12-14 per review: new test case from the CRUD exploration (Email = case-insensitive substring of the Billing e-mail). The no-match step runs after searches that returned rows, because a first search after page load that returns 0 rows keeps the before-search text (suspected CUS-D8).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in; Cake & Wedding Cottage (QA-safe). Setup creates ONE customer `QA-AUTO-<id>` through the Add form (First Name `QA-AUTO-F`, Last Name `QA-AUTO-L`, Billing **Email** `qa-auto-<id>@example.com`) with **Save & Continue**. Restore: teardown deactivates it (customers cannot be deleted). |
| Requirements | REQ-CUS-005 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Status** **Both**, enter `QA-AUTO-<ID>@EXAMPLE.COM` (upper case) in **Email** and click **Search**. | Exactly one row is returned: the `QA-AUTO-<id>` customer. |
| 2 | Click **Reset**, select **Status** **Both**, enter the local-part fragment `qa-auto-<id>` in **Email** and click **Search**. | The same single customer is returned. |
| 3 | Click **Reset**, select **Status** **Both**, enter the domain fragment `example.com` in **Email** and click **Search**. | The customer is among the returned rows. |
| 4 | Click **Reset**, select **Status** **Both**, enter `qa-auto-zz<id>@example.com` (a different e-mail) in **Email** and click **Search**. | "There are no customers matching your search." |
| 5 | Teardown: open the customer, switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 02-CUS-FLT-23 - Assign a price level to a customer

> Clarification needed: Q-CUS-026. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Use a QA-AUTO- customer, set it back to Base Price and deactivate it. |
| Requirements | REQ-CUS-017 |
| Priority | P1 |
| Tags | @regression @cus @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the customer, choose the **Price Level**, click **Save & Continue**. | The level is kept after a reload. |
| 2 | Filter the Customer List by that **Price Level**. | The customer is listed. |

## Group 03 - Grid options and export

Source: `qa/requirements/customers.md`, §2.2 and §2.3. Group precondition: User is on `/Customers/CustomerList`. Saving Grid Options changes persistent settings; every saving TC restores the original selection.

### 03-CUS-GRD-01 - Grid Options panel offers the column toggles

> Revised 2026-12-14 per review: CWC offers nine toggles — **Show Customer Since**, **Show Price Level** and **Show Loyalty Points** are present, **Show State** is not; the name display choice is not part of Grid Options (it is the Name Search Options in the filter bar, 02-CUS-FLT-18).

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
| 1 | Open **Customer Search Grid Options**. | The toggles **Show Account Number**, **Show Company Name**, **Show First Name**, **Show Last Name**, **Show Customer Since**, **Show Phone Number**, **Show Email**, **Show Price Level**, **Show Loyalty Points** and **Save** are visible; **Show State** and **Show Location** are not. |

### 03-CUS-GRD-02 - Hide a column through Grid Options

> Clarification needed: Q-CUS-008 — scope (per user or per company).
>
> Revised 2026-12-14 per review: a toggle hides the column immediately; **Save** makes it persistent (Q-CUS-008 "when" part).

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
| 1 | Open **Customer Search Grid Options** and switch **Show Phone Number** off. | The **Phone Number** column disappears from the grid immediately. |
| 2 | Click **Save**, reload the page and click **Search**. | The **Phone Number** column is still not shown. |
| 3 | Restore: switch **Show Phone Number** on and click **Save**. | The column is shown again. |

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

> Revised 2026-12-14 per review: HQ also offers **Show State** (ten toggles).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in, Distribu-HQ selected. Read-only; do not save. |
| Requirements | REQ-CUS-009 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Customer Search Grid Options**. | **Show Location** and **Show State** are offered; **Show Loyalty Points** is not. |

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

> Revised 2027-01-01 per review: the file name is `Customers-M_D_YYYY.csv` (month and day without a leading zero, seen as `Customers-1_1_2027.csv`); `REQ-CUS-007` does not require two-digit padding.
>
> Revised 2026-12-21 per review: Q-CUS-022 is closed (Accepted default 2026-12-14); the observed export format is the baseline.
>
> Revised 2026-12-14 per review: Q-CUS-007 answered by exploration — CSV named `Customers-MM_DD_YYYY.csv`, header row = visible grid columns, all rows of the current filter (not only the visible page).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Read-only; delete the downloaded file after the test (customer data). |
| Requirements | REQ-CUS-007 |
| Priority | P2 |
| Tags | @regression @smoke @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search** (note N), then click **Export Grid** (capture the download event). | A file `Customers-<M_D_YYYY>.csv` (month and day without a leading zero) is downloaded; its first line equals the visible column headers (`Account #,Company,First Name,Last Name,Customer Since,Phone Number,Email,Loyalty Points` with the saved CWC options) and it has N data lines. |

### 03-CUS-GRD-10 - Export Grid with an empty result

> Revised 2026-12-14 per review: Q-CUS-007 empty part answered — a header-only CSV is produced.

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
| 1 | Search for `QA-NOMATCH-99999` in **Company or Last Name**, then click **Export Grid**. | A CSV with the header row only is downloaded; no error page. |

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

Source: `qa/requirements/customers.md`, §2.5, and the CRUD exploration of 2026-12-14 (`qa/exploration/drift-report-2026-12-14.md`). Group precondition: User is on `/Customers/CustomerList` at Cake & Wedding Cottage (QA-safe). Revised 2026-12-14: this group now **creates data**, isolated: every test case that saves a customer creates exactly ONE `QA-AUTO-<id>` customer (Account Number max 14 chars: `QA-AUTO-` + a 6-digit run id `<id>`, unique per run because used numbers stay taken) and ends by **deactivating** it (**Active** toggle off + **Save & Continue**); customers cannot be deleted, so the Inactive record stays. Saving a new customer can take up to 30 s.

### 04-CUS-ADD-01 - Add opens the new-customer form

> Revised 2026-12-14 per review: the form is left with its **Cancel** action, which returns to the Customer List without a prompt (was: navigate back).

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
| 1 | Click **Add**. | `/Customers/Edit/0?customerType=1` opens with the title **Add/Edit Customer**, the tab **Details** and the groups **Account Details**, **Billing Contact Information**, **Shipping Contact Information**. |
| 2 | Click **Cancel**. | The Customer List opens; no customer is created. |

### 04-CUS-ADD-02 - Create a customer and find it

> Revised 2026-12-09 per review: `QA-AUTO-` customers may be created in Cake & Wedding Cottage (QA-safe) and removed in teardown.
>
> Revised 2026-12-14 per review: Q-CUS-001 and Q-CUS-002 answered by the CRUD exploration. Account Number is capped at 14 characters, so `QA-AUTO-<id>` (6-digit run id) replaces `QA-AUTO-<timestamp>`; **Save** returns to the Customer List with no toast; cleanup is deactivation (there is no Delete).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>`. Restore: deactivate it in step 3 (customers cannot be deleted; the Inactive record stays). |
| Requirements | REQ-CUS-010, REQ-CUS-005, REQ-CUS-015 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, `QA-AUTO` in **First Name\*** and `<id>` in **Last Name\***, and click **Save**. | The customer is saved and `/Customers/CustomerList` opens with no toast; the grid is in its before-search state (allow up to 30 s for the save). |
| 2 | On the list enter `QA-AUTO-<id>` in **Account #**, select **Status** **Both** and click **Search**. | Exactly one row is shown with that Account #, First Name `QA-AUTO`, Last Name `<id>` and today's date in **Customer Since**. |
| 3 | Cleanup: click the **Account #** link (record opens in a new tab), switch **Active** off and click **Save & Continue**; back on the list tab search **Status** **Active**, then **Inactive**, for the same Account #. | The toast "Successfully updated customer." is shown; **Active** returns "There are no customers matching your search."; **Inactive** returns the row. |

### 04-CUS-ADD-03 - Submit the Add form with required fields empty

> Revised 2026-12-14 per review: validation messages are known (Q-CUS-001 answered). Validation is server-side only (`POST /Customers/SaveCustomer`): one toast at a time, no inline field errors. The real name rule is "company **or** first/last name", not "First Name\* and Last Name\* required" (see suspected CUS-D5 in 04-CUS-ADD-08); nothing is created, so no cleanup.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. Nothing is created when validation blocks the save; no cleanup. |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load and click **Save** with every field empty. | The toast "Account number is required." is shown; the URL stays `/Customers/Edit/0?customerType=1`; nothing is created. |
| 2 | Enter `QA-AUTO-<id>` in **Account Number\*** only (**Company Name**, **First Name** and **Last Name** empty) and click **Save**. | The toast "You must enter at least company name or customer first/last name." is shown; the URL stays `/Customers/Edit/0?customerType=1`. |
| 3 | Click **Cancel**, then search **Account #** `QA-AUTO-<id>` with **Status** **Both** on the list. | No customer row is returned (nothing was created). On a freshly loaded list a first search with 0 rows keeps the before-search text (suspected CUS-D8), so only the absence of rows is asserted. |

### 04-CUS-ADD-04 - Edit a customer and the change persists

> Revised 2026-12-14 per review: new test case from the CRUD exploration. The record values arrive 1.4-4 s after the textboxes render and overwrite text typed earlier, so the edit starts only after **Company Name** shows its saved value.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 1. Restore: deactivate it in step 5 (customers cannot be deleted). |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, `QA-AUTO-Co` in **Company Name**, `QA-AUTO-F` in **First Name**, `QA-AUTO-L` in **Last Name**, and click **Save & Continue**. | `/Customers/Edit/<newId>` opens with the heading `Customer: QA-AUTO-Co (QA-AUTO-<id>)` (allow up to 30 s). |
| 2 | Wait until **Company Name** shows `QA-AUTO-Co`; in **Billing Contact Information** enter `4105550123` in **Phone**, `qa-auto-<id>@example.com` in **Email** and `QA-AUTO 1 Test Street` in **Address Line 1**, then click **Save & Continue**. | The toast "Successfully updated customer." is shown and the URL is unchanged. |
| 3 | Reload the page and wait until **Company Name** shows `QA-AUTO-Co`. | **Phone**, **Email** and **Address Line 1** show the new values. |
| 4 | Open the Customer List, search **Account #** `QA-AUTO-<id>` with **Status** **Both**. | One row; **Phone Number** shows `4105550123` and **Email** shows `qa-auto-<id>@example.com`. |
| 5 | Cleanup: open the customer, switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 04-CUS-ADD-05 - Cancel discards unsaved edits

> Revised 2026-12-14 per review: new test case from the CRUD exploration. **Cancel** shows no unsaved-changes prompt (analysis A10 observation) and sends no `SaveCustomer` request.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 1. Restore: deactivate it in step 4 (customers cannot be deleted). |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, `QA-AUTO-Co` in **Company Name**, `QA-AUTO-F` in **First Name**, `QA-AUTO-L` in **Last Name** and `4105550123` in **Billing Contact Information** → **Phone**, and click **Save & Continue**. | `/Customers/Edit/<newId>` opens. |
| 2 | Wait until **Company Name** shows `QA-AUTO-Co`, change **Company Name** to `QA-AUTO-Changed` and **Phone** to `4105550999`, then click **Cancel**. | `/Customers/CustomerList` opens with no prompt. |
| 3 | Open the customer again (search **Account #** `QA-AUTO-<id>`, **Status** **Both**, click its **Account #** link) and wait until **Company Name** shows a value. | **Company Name** is `QA-AUTO-Co` and **Phone** is `4105550123` (the edits were discarded). |
| 4 | Cleanup: switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 04-CUS-ADD-06 - Deactivate a customer through the Active toggle

> Revised 2026-12-14 per review: new test case from the CRUD exploration (answers Q-CUS-002: customers are deactivated, there is no Delete). The Active toggle has no confirmation dialog and takes effect only after **Save** / **Save & Continue**. The Status **Active** search runs after a search that returned rows, because a first 0-row search after page load shows the before-search text (suspected CUS-D8).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 1 and leaves it Inactive (this test case is the cleanup rule used by every `QA-AUTO-` test). |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P1 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, `QA-AUTO-F` in **First Name**, `QA-AUTO-L` in **Last Name**, and click **Save & Continue**. | `/Customers/Edit/<newId>` opens (allow up to 30 s). |
| 2 | Look for a delete control on the **Details** tab; read the state of **Active**. | No **Delete** control exists anywhere on the page; **Active** is on. |
| 3 | Switch **Active** off and click **Save & Continue**. | No confirmation dialog appears; the toast "Successfully updated customer." is shown. |
| 4 | On the Customer List search **Account #** `QA-AUTO-<id>` with **Status** **Both**, then with **Status** **Active**. | **Both** returns the row; **Active** returns "There are no customers matching your search.". |
| 5 | Search again with **Status** **Inactive**. | The row is returned. |
| 6 | Open the customer again and wait until **First Name** shows `QA-AUTO-F`. | **Active** is still off. |

### 04-CUS-ADD-07 - Duplicate Account Number is rejected

> Revised 2026-12-14 per review: new test case from the CRUD exploration. The case-variant of an existing Account Number was not probed live and is not asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 1; the second save must be rejected and creates nothing. Restore: deactivate it in step 4 (customers cannot be deleted). |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, `QA-AUTO-F` in **First Name** and `QA-AUTO-L` in **Last Name**, and click **Save & Continue**. | `/Customers/Edit/<newId>` opens (allow up to 30 s). |
| 2 | Open the Customer List, click **Add** and enter the same `QA-AUTO-<id>`, `QA-AUTO-F` and `QA-AUTO-L`, then click **Save & Continue**. | The toast "Account numbers must be unique." is shown; the URL stays `/Customers/Edit/0?customerType=1`. |
| 3 | Click **Cancel**, search **Account #** `QA-AUTO-<id>` with **Status** **Both**. | Exactly one row (no second customer was created). |
| 4 | Cleanup: open the customer, switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 04-CUS-ADD-08 - Name rule: company or first/last name is enough

> Revised 2026-12-14 per review: new test case from the CRUD exploration. Accepted default Q-CUS-024: the baseline is the **live** server rule "company OR first/last name", with Account Number required. Doc-vs-live conflict: the form marks **First Name\*** and **Last Name\*** as required, but a customer with only Account Number + First Name was saved. The Company-only variant was not probed live.
>
> Known defect: suspected CUS-D5 (bug draft pending) — the required markers on First Name and Last Name disagree with the server rule; severity S4 label fix if the markers are authoritative. The expected results below assert the live rule, not the markers.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 2. Restore: deactivate it in step 4 (customers cannot be deleted). |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\*** only (**Company Name**, **First Name**, **Last Name** empty) and click **Save & Continue**. | The toast "You must enter at least company name or customer first/last name." is shown; nothing is saved and the URL stays `/Customers/Edit/0?customerType=1`. |
| 2 | On the same form enter `QA-AUTO-F` in **First Name** only (**Last Name** and **Company Name** stay empty) and click **Save & Continue**. | The customer is saved: `/Customers/Edit/<newId>` opens with the heading `Customer: QA-AUTO-F (QA-AUTO-<id>)` (allow up to 30 s). |
| 3 | Open the Customer List, search **Account #** `QA-AUTO-<id>` with **Status** **Both**. | Exactly one row with First Name `QA-AUTO-F` and an empty Last Name. |
| 4 | Cleanup: open the customer, switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 04-CUS-ADD-09 - Field length limits of the Add form

> Revised 2026-12-14 per review: new test case from the CRUD exploration; limits are the `maxlength` of each field (typing more is truncated). Nothing is saved, so nothing is created.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Signed in. The form is left with **Cancel**; no customer is created and no cleanup is needed. |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, type 15 characters into **Account Number\***. | The field holds 14 characters. |
| 2 | Type 101 characters into **Company Name**, **First Name** and **Last Name**. | Each field holds 100 characters. |
| 3 | In **Billing Contact Information** type 3 characters into **State** and 11 characters into **Zip**. | **State** holds 2 characters and **Zip** holds 10. |
| 4 | In **Billing Contact Information** type 129 characters into **Phone**, **Fax** and **Email**. | Each field holds 128 characters. |
| 5 | Click **Cancel**. | `/Customers/CustomerList` opens; nothing is saved. |

### 04-CUS-ADD-10 - Invalid e-mail is rejected

> Revised 2026-12-14 per review: new test case from the CRUD exploration.
>
> Known defect: suspected CUS-D6 (bug draft pending) — live, `not-an-email` is accepted and saved (toast "Successfully updated customer.") because neither the browser (`type=email`) nor the server validates the address, so invalid addresses reach "Email Customer" and e-mailed invoices. Expected result below is the sensible behaviour; this test case is expected to fail until the defect is fixed. Severity S3.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 1. Restore: deactivate it in step 4 (customers cannot be deleted). |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, `QA-AUTO-F` in **First Name** and `QA-AUTO-L` in **Last Name**, and click **Save & Continue**. | `/Customers/Edit/<newId>` opens (allow up to 30 s). |
| 2 | Wait until **First Name** shows `QA-AUTO-F`, enter `not-an-email` in **Billing Contact Information** → **Email** and click **Save & Continue**. | A validation message rejects the e-mail address and the customer is not saved (no "Successfully updated customer." toast). |
| 3 | Reload the page and wait until **First Name** shows `QA-AUTO-F`. | **Email** does not contain `not-an-email`. |
| 4 | Cleanup: switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 04-CUS-ADD-11 - Letters in Phone are rejected

> Revised 2026-12-14 per review: new test case from the CRUD exploration.
>
> Known defect: suspected CUS-D7 (bug draft pending) — live, `abcxyz` is typed into Phone without a mask and saved (`type=tel` does no validation, the server does not check it). Expected result below is the sensible behaviour; this test case is expected to fail until the defect is fixed. Severity S4.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerList` |
| Precondition | Cake & Wedding Cottage (QA-safe). Creates ONE customer `QA-AUTO-<id>` in step 1. Restore: deactivate it in step 4 (customers cannot be deleted). |
| Requirements | REQ-CUS-010, REQ-CUS-015 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add**, wait for the form to load, enter `QA-AUTO-<id>` in **Account Number\***, `QA-AUTO-F` in **First Name** and `QA-AUTO-L` in **Last Name**, and click **Save & Continue**. | `/Customers/Edit/<newId>` opens (allow up to 30 s). |
| 2 | Wait until **First Name** shows `QA-AUTO-F`, enter `abcxyz` in **Billing Contact Information** → **Phone** and click **Save & Continue**. | The letters are not accepted: a validation message rejects the value or the field does not keep them, and no "Successfully updated customer." toast confirms `abcxyz`. |
| 3 | Reload the page and wait until **First Name** shows `QA-AUTO-F`. | **Phone** does not contain `abcxyz`. |
| 4 | Cleanup: switch **Active** off and click **Save & Continue**. | The toast "Successfully updated customer." is shown; the customer is Inactive. |

### 04-CUS-ADD-12 - Markup characters in Company Name are rejected, quotes and ampersand accepted

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | On the new-customer form. Created customer is `QA-AUTO-` and deactivated afterwards. |
| Requirements | REQ-CUS-015 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter a Company Name containing `<` and save. | "Input is not valid"; nothing is created. |
| 2 | Use quotes, an apostrophe and `&` instead and save. | The customer is saved and the name is shown unchanged. |

## Group 05 - Prospect List

Source: live exploration 2026-12-14 (`qa/exploration/customers.locators.md`, "Other Customers sub-module grids"). Group precondition: User is signed in with a company that lists **Prospect List** (Distribu-HQ, Evolve). Read-only. Proposed requirement REQ-CUS-014: "Prospect List (`/Customers/ProspectList`, title **Prospects**) lists prospects with the Customer List filters, letter bar and grid" — scope per Q-CUS-015.

### 05-CUS-PRS-01 - Prospect List opens

> Revised 2026-12-21 per review: Q-CUS-015 is closed (Accepted default 2026-12-14); Prospect List is in scope (same read-only component as Customer List).

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/Index` |
| Precondition | SETUP-02 applied. Signed in and Evolve selected. Read-only. |
| Requirements | REQ-CUS-014 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **My Customers** click **Prospect List**. | `/Customers/ProspectList` opens with the title **Prospects**, the **Add** link and **Search**, **Reset**, **Export Grid**. |
| 2 | Click **Search**. | The grid shows "Showing 1 - 10 of N" with the columns **Company**, **First Name**, **Last Name**, **Email** (saved Grid Options). |

### 05-CUS-PRS-02 - Prospects columns sort and toggle

> Revised 2026-12-21 per review: Q-CUS-015 is closed (Accepted default 2026-12-14); scope confirmed. The toggle was not swept live (headers are sort links).

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/ProspectList` |
| Precondition | SETUP-02 applied; at least 2 prospects with distinct names. Read-only. |
| Requirements | REQ-CUS-014, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Search**, then click each of **Company**, **First Name**, **Last Name**, **Email** twice (wait for the grid request each time). | Each click flips the column to the opposite order; the total N does not change. |

### 05-CUS-PRS-03 - Prospects search with no match

> Revised 2026-12-21 per review: Q-CUS-015 is closed (Accepted default 2026-12-14); scope confirmed. The no-match text says "customers" on the Prospects page (registered wording; related bug BUG-010).

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/ProspectList` |
| Precondition | SETUP-02 applied. Read-only. |
| Requirements | REQ-CUS-014, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page without searching. | One message row "Click search or select a letter to find the matching customers." |
| 2 | Enter `QA-NOMATCH-99999` in **Company or Last Name** and click **Search**. | One message row "There are no customers matching your search."; no range label, no data rows. |

## Group 06 - Customer configuration grids

Source: `qa/requirements/configuration.md` (Customer Control links) and grid register rows GRID-CFG-04 / GRID-CFG-05. Group precondition: User is signed in at Cake & Wedding Cottage, which has no custom contact roles and no custom customer fields. Read-only.

### 06-CUS-CFG-01 - Additional Contact Custom Roles empty state

> Revised 2026-12-21 per review: Q-CUS-021 is closed (Accepted default 2026-12-14); owned by Slice 7. Only the empty state is covered here; sorting needs at least one role and is not covered.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/AdditionalContactCustomRoles` |
| Precondition | Signed in; no custom contact role exists. Read-only. |
| Requirements | REQ-CFG-008, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page and click **Search**. | The grid (headers **Role Name**, **Status**) shows one message row "There are no custom roles in the system yet."; no data rows. |

### 06-CUS-CFG-02 - Custom Fields for Customer empty state

> Revised 2026-12-21 per review: Q-CUS-021 is closed (Accepted default 2026-12-14); owned by Slice 7. Only the empty state is covered here; sorting needs at least one field and is not covered.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/CustomCustomerFields` |
| Precondition | Signed in; no custom customer field exists. Read-only. |
| Requirements | REQ-CFG-008, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the page. | The heading **Custom Fields for Customer** and the grid (headers **Name**, **FieldType**, **Display Order**, **Caption**, **Description**, **Active**) with one message row "There are no custom fields yet." are shown. |

## Group 07 - Customer Payments grid

Source: live exploration 2026-12-14 (`qa/exploration/customers.locators.md`, "Other Customers sub-module grids") and grid register rows GRID-CUS-03 / GRID-CUS-04. Group precondition: User is signed in with a company whose landing page lists the sub-module (Evolve lists both). Read-only. Added at sync 2026-12-14 so that every Slice 7 grid has its REQ-GRID test case; scope per Q-CUS-015.

### 07-CUS-PAY-01 - Customer Payments empty state

> Revised 2026-12-21 per review: Q-CUS-015 is closed (Accepted default 2026-12-14); scope is page-opens level only. Related bugs: BUG-016, BUG-012.
>
> Revised 2026-12-14 per review (triage RUN-20261214T072956, approved): the precondition "no customer payment exists" is false. **Search** at Evolve returns 231 payments (Evolve 212, Distribu-Houston 19, dated 2022–2023), so the empty state is reached with a no-match filter instead; the on-open text "There are no payments in the system yet." is a suspected defect (BUG-DRAFT-013) and is no longer asserted here. Because payments exist, the GRID-CUS-03 sort TC 07-CUS-PAY-02 was added.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerPayments` |
| Precondition | SETUP-02 applied. Signed in and Evolve selected; Evolve has customer payments (231 on 2026-12-14). Read-only. |
| Requirements | REQ-CUS-001, REQ-GRID-002 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **My Customers** click **Customer Payments**. | `/Customers/CustomerPayments` opens with the heading **Customer Payments**; the grid headers **Account #**, **Customer**, **Payment Source**, **Payment #**, **Transaction #**, **Date**, **Payment Type**, **Payment Amount**, **Reference**, **Payment Location** are shown. |
| 2 | Click **Search**. | "Showing 1 - 10 of N" with N > 0; data rows are listed. |
| 3 | Type `QA-NOMATCH-99999` in **Payment #** and click **Search**. | One message row "There are no payments matching your search."; no data rows, no "Showing …" label. |

### 07-CUS-PAY-02 - Customer Payments columns sort

> Added 2026-12-14 per review: payments exist at Evolve (231), so the GRID-CUS-03 sort test case is possible.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/CustomerPayments` |
| Precondition | SETUP-02 applied. Signed in and Evolve selected; at least 2 payments with distinct values exist. Read-only. |
| Requirements | REQ-CUS-001, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **My Customers** click **Customer Payments**, then click **Search** (wait for the grid request). | The grid shows "Showing 1 - 10 of N" with N > 0. |
| 2 | Click each of **Account #**, **Customer**, **Payment Source**, **Payment #**, **Transaction #**, **Date**, **Payment Type**, **Payment Amount**, **Reference**, **Payment Location** twice (wait for the grid request each time). | Each click flips the column to the opposite order; the total N does not change. |

## Group 08 - Accounts Receivable Summary grid

Source: live exploration 2026-12-14 (grid register row GRID-CUS-04). Group precondition: User is signed in with Evolve, whose landing page lists **Accounts Receivable Summary**. Read-only. Added at sync 2026-12-14; scope per Q-CUS-015.

### 08-CUS-ARS-01 - Accounts Receivable Summary columns sort

> Revised 2026-12-21 per review: Q-CUS-015 is closed (Accepted default 2026-12-14); scope is page-opens level only.
>
> Known defect: BUG-012 (CUS-D4, verified) — before the first Search the grid shows "There are no customers in the system yet." although the company has customers; the pre-search text is not asserted here.

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/AccountsReceivableSummary` |
| Precondition | SETUP-02 applied. Signed in and Evolve selected; the company has customers (39 rows at the time of exploration). Read-only. |
| Requirements | REQ-CUS-001, REQ-GRID-001 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On **My Customers** click **Accounts Receivable Summary**, then click **Search** (wait for `GetAccountsReceivableSummary`). | The title **Accounts Receivable Summary** is shown with a grid "Showing 1 - 10 of N". |
| 2 | Click each of **Account #**, **Company**, **Billing First Name**, **Billing Last Name**, **Current Customer Payment Terms**, **Credit**, **Current**, **1-30**, **31-60**, **61-90**, **90+**, **Total Balance** twice (wait for the grid request each time). | Each click flips the column to the opposite order; the total N does not change. |

## Group 09 - Auto Apply AR Credits and Customer Statements

Source: `qa/requirements/customers.md`. Group precondition: Signed in as Master Retailer with Distribu-HQ selected.

### 09-CUS-ARC-01 - Lists do not claim there are no records before a search

> Revised 2027-01-01 per review: new TC from BUG-046. No message wording is asserted (PM row 86). Both screens were listed on the Customers landing page at Distribu-HQ and CWC on 2027-01-01 (REQ-CUS-011 updated).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + Customers → **Auto Apply AR Credits**, **Customer Statements** |
| Precondition | Signed in; Distribu-HQ selected. Customers exist. Read-only: do not click **Apply**, **Print Statements** or **Email Statements**. |
| Requirements | REQ-CUS-011, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Auto Apply AR Credits** and read the list before searching. | The list does not state that there are no records in the system. |
| 2 | Click **Search** with empty filters. | The matching customers are listed. |
| 3 | Repeat steps 1 and 2 on **Customer Statements**. | The same results. |

## Group 10 - UI copy

Source: `qa/bugs/verified/` BUG-047 (no requirement document). Group precondition: Signed in. Read-only.

### 10-CUS-CPY-01 - Button, report header and empty-list messages are spelled correctly

> Revised 2027-01-01 per review: new TC from BUG-047; the five faulty strings are approved as defects (S4). It spans Customers, Configuration, Inventory and Reports.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in. CWC has no units of measure and no physical inventory. Read-only: do not click **Add**, **Apply**, **Print Statements** or **Email Statements**. |
| Requirements | REQ-CUS-011 |
| Priority | P3 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Customers → **Auto Apply AR Credits**: read the buttons above the list. | The button reads **Uncheck All Customers** (not "Uncheck All Customeres"). |
| 2 | Customers → **Customer Statements**: read the list before searching. | No message reads "There are no customers statements yet." |
| 3 | Configuration → **Unit of Measure**: read the list. | The empty message does not read "There are no unit of measure in the system yet."; it says "units of measure". |
| 4 | Inventory → **Physical Inventory**: read the list. | The empty message does not read "There are no physical inventory in the system yet."; it is grammatically correct (preferred, not required wording: "physical inventory records"). |
| 5 | Reports → Customer Reports → **Customer List**, click **Show Report**: read the report header. | The header reads **Generated On:** (not "Generatd On:"). |

## Group 11 - Pending Shipment Invoices

Source: `qa/requirements/orders-shipment.md`.

### 11-CUS-PSI-01 - Pending Shipment Invoices shows its columns and actions

> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/PendingInvoices` |
| Precondition | CWC. Read-only. No shipment is awaiting invoice (the list is empty). |
| Requirements | REQ-CUS-016, REQ-GRID-002 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Customers → Pending Shipment Invoices**. | Heading **Pending Shipment Invoices**; columns Shipped Date, Order #, Shipment #, Customer, Ref, Carrier, Method, Auto Tender Method, Tracking #, Payment Terms, Tendered, Status; **Select All** and **Move to Complete** are present. |
| 2 | Read the empty list. | The message **There are no shipments in this queue.** is shown. |

### 11-CUS-PSI-02 - Move to Complete with nothing selected is refused

> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/PendingInvoices` |
| Precondition | CWC, nothing selected. Read-only (the check is client-side). |
| Requirements | REQ-CUS-016 |
| Priority | P2 |
| Tags | @regression @cus |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Move to Complete** without selecting a shipment. | The warning **No shipments selected** is shown and nothing changes. |

### 11-CUS-PSI-03 - Tender a shipment from Pending Shipment Invoices

> Clarification needed: Q-CUS-025 and Q-BMP-008 — which shipments are listed and whether the Bumpbar setting matters here.
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/PendingInvoices` |
| Precondition | **CWC only: leaves permanent records that cannot be removed.** Needs explicit approval for each run, gated by `ALLOW_SHIPMENT_MUTATION=1` (separate from `ALLOW_HOUSTON_MUTATION`; gate not yet implemented, so add it before automating; `@cascade` alone is not enough). An untendered shipped shipment exists. Alternative to 05-BMP-FUL-05 on a second shipment. |
| Requirements | REQ-CUS-016, REQ-BMP-012 |
| Priority | P2 |
| Tags | @regression @cus @cascade @shipment-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the shipment and click **Tender**. | **Tender Shipment** opens. |
| 2 | Click the `$` icon beside **Cash**, then **Submit**. | An invoice is created and the row shows it as tendered. |

### 11-CUS-PSI-04 - Select a shipment and move it to Complete

> Clarification needed: Q-CUS-025 — eligibility and reversibility.
>
> Revised 2027-01-01 per review: new TC from `orders-shipment.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Customers/PendingInvoices` |
| Precondition | **CWC only: leaves permanent records that cannot be removed.** Needs explicit approval for each run, gated by `ALLOW_SHIPMENT_MUTATION=1` (separate from `ALLOW_HOUSTON_MUTATION`; gate not yet implemented, so add it before automating; `@cascade` alone is not enough). The shipment from the fulfilment flow is listed. |
| Requirements | REQ-CUS-016 |
| Priority | P1 |
| Tags | @regression @cus @cascade @shipment-flow |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select the shipment and click **Move to Complete**; confirm if asked about e-mail or print. | The shipment leaves the list. |
| 2 | Open **Orders → Complete**. | The order is listed. |
