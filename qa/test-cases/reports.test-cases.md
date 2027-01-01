# Pomodo Cloud test cases

Source analysis: `qa/analysis/reports.analysis.md` · Last synced with live app: 2027-01-01 (product catalogue test cases applied after QA approval) · Owner: QA

## Group 01 - Reports hub navigation

Source: `qa/requirements/reports.md`, §1.1, §1.3, §1.4. Group precondition: Reports hub `/MyHub/Index` ("Pomodo Reports"); CWC (`tech_user`, `non_tech_user`) and Distribu-HQ (`master_retailer`); read-only.

### 01-RPT-HUB-01 - Reports in the navbar opens the Pomodo Reports hub

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Run for `tech_user`, `non_tech_user` and `master_retailer` (each in own company). |
| Requirements | REQ-RPT-001 |
| Priority | P0 |
| Tags | @regression @smoke @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in and click **Reports** in the navbar. | `/MyHub/Index` opens. |
| 2 | Read the page title. | The title is **Pomodo Reports**. |

### 01-RPT-HUB-02 - CWC roles see the same nine report categories

> Clarification needed: Q-RPT-010 — whether visibility is driven by the per-user Menu Role "Reporting" (identical for both users as observed).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-002 |
| Priority | P0 |
| Tags | @regression @smoke @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Tech User open **Reports** and read the categories. | Exactly 9: **Sales Reports**, **Customer Reports**, **Inventory Reports**, **E-mail Reports**, **POS Reports**, **User Reports**, **Accounting Reports**, **Delivery Bumpbar**, **Custom Reports**. |
| 2 | Log in as Non-Tech User and read the categories on **Reports**. | The same 9 categories are shown. |
| 3 | Compare both lists. | The sets are identical. |

### 01-RPT-HUB-03 - Switch between all report categories

> Revised 2027-01-01 per review: stale callout removed. Q-RPT-005 answered: collapsible sections, none open on load.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Run for all three roles. |
| Requirements | REQ-RPT-019 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select each of the 9 categories in turn. | Each shows its own report list; no error page and no full data loss. |

### 01-RPT-HUB-04 - Home tile POS Z Reports opens the Z Report page

> Clarification needed: Q-RPT-006 — whether POS Reports/Z Reports is preselected and whether all 37 reports are shown is unknown; only title and category navigation are asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/ZReports` |
| Precondition | Logged in; read-only, no data changed. Run for all three roles. |
| Requirements | REQ-RPT-013 |
| Priority | P1 |
| Tags | @regression @smoke @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | On Home click the tile **POS Z Reports**. | `/MyHub/ZReports` opens. |
| 2 | Read the title/heading. | It reads **Z Report**. |
| 3 | Check the navigation. | The same category navigation as the Reports hub is present. |

### 01-RPT-HUB-06 - Anonymous access to the Reports pages redirects to login

| Field | Value |
| --- | --- |
| Role | Anonymous (not logged in, no credentials) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | No active session. Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-018 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `BASE_URL` + `/MyHub/Index` without logging in. | The browser is redirected to the login page. |
| 2 | Open `BASE_URL` + `/MyHub/ZReports` without logging in. | The browser is redirected to the login page. |

### 01-RPT-HUB-07 - Refresh and Back/Forward on the Reports hub

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-001, REQ-RPT-019 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Switch category, open a report, then use Back and Forward. | The hub reloads without error; navigation state follows app behaviour. |
| 2 | Refresh the hub page. | The page loads with the title **Pomodo Reports**. |

### 01-RPT-HUB-08 - sub_retailer_1 opens the Reports hub after SETUP-02

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in and Evolve selected; read-only, no data changed. |
| Requirements | REQ-RPT-017 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Reports** is present. |
| 2 | Click **Reports**. | `/MyHub/Index` opens with the title **Pomodo Reports** and the nine report categories **Sales Reports**, **Customer Reports**, **Inventory Reports**, **E-mail Reports**, **POS Reports**, **User Reports**, **Accounting Reports**, **Delivery Bumpbar**, **Custom Reports** (**Accounting Reports** and **Custom Reports** are empty for Evolve); no HTTP 500 or stack trace. |

## Group 02 - Report catalogue

Source: `qa/requirements/reports.md`, §1.2. Group precondition: Open **Reports** (`/MyHub/Index`); catalogue names are asserted verbatim; read-only. Run for `tech_user`, `non_tech_user` and `master_retailer` unless stated.

### 02-RPT-CAT-01 - Sales Reports lists eight reports

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-003 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Sales Reports**. | The category opens. |
| 2 | Read the report names. | Cake & Wedding Cottage lists 10 reports (live 2026-12-21): **Detailed Sales By Invoices**, **Detailed Product Sales**, **Product Sales By Date**, **Customer Product Sales By Date**, **Sales Tax**, **Product Qty Sold Current Year & Last 2 Years**, **Product Buy Down/Price Change Sales Report**, **Department Sales Report**, **Category Sales Report**, **Cloud Credit Card Transaction Report**. A company without those features (Evolve) lists the original 8 (without Product Buy Down/Price Change Sales Report and Cloud Credit Card Transaction Report). |

### 02-RPT-CAT-02 - Customer Reports lists three reports

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-004 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Customer Reports**. | The category opens. |
| 2 | Read the report names. | 3 reports: **Customer List**, **Customer Tender**, **Customer Sales Totals By Month/Year**. |

### 02-RPT-CAT-03 - Inventory Reports lists nine reports

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-005 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Inventory Reports**. | The category opens. |
| 2 | Read the report names. | Cake & Wedding Cottage lists 10 reports (live 2026-12-21): **Product List**, **Inventory Value Report**, **Product Reorder Report**, **Vendor Reorder Report**, **Detailed Transfers Report**, **Detailed Purchase Orders Report**, **Vendor List**, **Barcode Report**, **Package Family Report**, **Kit & Assembly List**. A company without kits (Evolve) lists the original 9. |

### 02-RPT-CAT-04 - E-mail Reports lists Em@il Reports

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Do not send anything. |
| Requirements | REQ-RPT-006 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **E-mail Reports**. | The category opens. |
| 2 | Read the report names. | **Em@il Reports** is listed. |

### 02-RPT-CAT-05 - POS Reports lists four reports

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-007 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **POS Reports**. | The category opens. |
| 2 | Read the report names. | Cake & Wedding Cottage lists 7 reports (live 2026-12-21): **Payout Receipts**, **Payout Report**, **Transactions**, **No Sale Report**, **X Reports**, **Z Reports**, **Batch Tender Summary**. A company without those features (Evolve) lists the original 4: **Transactions**, **No Sale Report**, **X Reports**, **Z Reports**. |

### 02-RPT-CAT-06 - User Reports lists Time Clock

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-008 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **User Reports**. | The category opens. |
| 2 | Read the report names. | **Time Clock** is listed; Cake & Wedding Cottage also lists **Edit Time Clock** (live 2026-12-21; Evolve lists only **Time Clock**). |

### 02-RPT-CAT-07 - Accounting Reports lists two reports

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-009 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Accounting Reports**. | The category opens. |
| 2 | Read the report names. | Cake & Wedding Cottage lists **Cloud Invoice Batch** and **POS Batch**. For Evolve the category is empty (no reports, live 2026-12-21). |

### 02-RPT-CAT-08 - Delivery Bumpbar lists three reports

> Clarification needed: Q-RPT-004 — the Delivery Bumpbar catalogue is shown for HQ although Bumpbar Configuration is "not valid for HQ"; intended?

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-010 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select **Delivery Bumpbar**. | The category opens. |
| 2 | Read the report names. | **My Trips**, **Activity Log**, **Status Report** are listed. |

### 02-RPT-CAT-09 - HQ Custom Reports lists six reports

> Clarification needed: Q-RPT-002 — Custom Reports differ per company; contents for CWC are undocumented.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. HQ only; CWC Custom Reports are not asserted. |
| Requirements | REQ-RPT-011 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer, open **Reports** and select **Custom Reports**. | The category opens. |
| 2 | Read the report names. | 6 reports: **RMS HQ Time Clock**, **PA Distributor's Monthly Report**, **PA Schedule A**, **PA Schedule B**, **PA Schedule C**, **PA 31 Gallon Report**. |

### 02-RPT-CAT-10 - The HQ catalogue contains 37 reports in total

> Clarification needed: Q-RPT-004 — the 37-report list was captured for Distribu-HQ; validity for CWC is unconfirmed.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-012 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Log in as Master Retailer, open **Reports** and count the reports across all 9 categories. | The total is 37. |

## Group 03 - Report execution and data scope

Source: `qa/requirements/reports.md`, §2. Group precondition: Reports are read-only; parameters, defaults and formats are not yet known. Run for `tech_user`, `non_tech_user` and `master_retailer` unless stated.

### 03-RPT-EXE-01 - Every report opens its parameter page

> Clarification needed: Q-RPT-007 — same tab, new tab or popup is confirmed for four reports only.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Data-driven over all reports of the company catalogue; do not run any report. |
| Requirements | REQ-RPT-014 |
| Priority | P0 |
| Tags | @regression @smoke @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select a report from the hub (repeat for every listed report). | A parameter page (or defined result) opens for each; no error page. |

### 03-RPT-EXE-02 - Run one report per category with default parameters

> Revised 2027-01-01 per review: Q-RPT-001 — default parameters recorded; any clear result or empty state is accepted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Use read-only reports (e.g. **Product List**, **Customer List**, **Vendor List**); exclude **Em@il Reports**. |
| Requirements | REQ-RPT-015 |
| Priority | P1 |
| Tags | @regression @smoke @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Product List**, keep default parameters and run it. | Results or an empty-result message are shown; no error. |
| 2 | Repeat for **Customer List** and **Vendor List**. | Results or an empty-result message are shown; no error. |

### 03-RPT-EXE-03 - Reports show only the signed-in company data

> Clarification needed: Q-RPT-012 — whether master reports include sub-retailer data is unconfirmed (own company assumed).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Repeat as `tech_user`. |
| Requirements | REQ-RPT-016 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run **Product List** and **Customer List**. | Results are shown. |
| 2 | Scan the rows. | Only rows of the signed-in company appear; no other company names or data. |

### 03-RPT-EXE-04 - Report IDs in the URL cannot expose another company data

> Clarification needed: Q-RPT-001 — URL parameters of report pages are unknown.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Needs a record ID/query value of another company. |
| Requirements | REQ-RPT-016 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open a report result and edit an ID/query value to one belonging to another company. | The other company data is not shown; access is denied or the result is empty, no server error. |

### 03-RPT-EXE-05 - Date report with start date after end date

> Revised 2027-01-01 per review: Q-RPT-001 — a clear validation message is expected; the report currently generates silently (candidate CD-17).

> Revised 2026-12-30 per review: current behaviour observed 2026-12-29 (not confirmed as intended): a start date after the end date, applied in the calendar on Product Sales By Date, is accepted and the report is generated with no validation message.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-015 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open a date-based report (e.g. **Product Sales By Date**), set start date after end date and run. | A clear message says the date range is invalid; no report is produced and no error page. |

### 03-RPT-EXE-06 - Report with a required parameter blank or invalid

> Revised 2027-01-01 per review: Q-RPT-001 — the only enforced parameter found is **Year** on Customer Sales Totals By Month/Year.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-015 |
| Priority | P2 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Customer Sales Totals By Month/Year**, clear **Year** and click **Show Report**. | A clear message asks for a valid year; no report is produced. |

### 03-RPT-EXE-07 - Em@il Reports without a recipient

> Manual only: Em@il Reports may send real e-mail to real recipients.
> Clarification needed: Q-RPT-008 — what Em@il Reports does (schedule/send) is unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Must not be executed in shared QA data. |
| Requirements | REQ-RPT-006 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Em@il Reports** and attempt to send with no recipient (controlled environment). | A validation message is shown and no e-mail is sent. |

### 03-RPT-EXE-08 - Server error or network drop while generating a report

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Abort the report request. |
| Requirements | REQ-RPT-015 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run a report and abort the request (route abort / offline). | A friendly error is shown; no stuck spinner; the UI is recoverable. |

### 03-RPT-EXE-09 - Report over a date range with no data

> Revised 2027-01-01 per review: Q-RPT-011 — any clear empty-state message is accepted; $0.00 totals with no message is candidate CD-18.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. HQ has no orders. |
| Requirements | REQ-RPT-015 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run **Product Sales By Date** over a range with no sales. | An empty-state message is shown, not an error. |

### 03-RPT-EXE-10 - Report over a very large date range

> Clarification needed: Q-RPT-003 — generation time bound is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Use a generous timeout. |
| Requirements | REQ-RPT-015 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run a date report from the earliest date to today. | It completes or is bounded with a message; duration is recorded. |

### 03-RPT-EXE-11 - Report over a single day and same start/end date

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-015 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run a date report with the same start and end date. | That day is included in the result (or an empty state if no data). |

### 03-RPT-EXE-12 - Special characters in free-text report parameters

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-015 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` in a free-text parameter (e.g. item description) and run. | The text is escaped in the output; no script runs; no error. |

### 03-RPT-EXE-13 - Export a report containing Unicode names

> Clarification needed: Q-RPT-011 — seed data unknown.

> Revised 2026-12-30 per review: export formats offered by the report viewer (observed 2026-12-29): PDF, XLS, XLSX, RTF, DOCX, MHT, HTML, Text, CSV, Image.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Needs a customer/product with Unicode characters. |
| Requirements | REQ-RPT-015 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Export a report with Unicode customer names. | The file encodes the characters correctly. |

### 03-RPT-EXE-14 - Double-click on Run or Export yields one result

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-015 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Double-click **Run**/export on a report. | One result (or one download) is produced. |

### 03-RPT-EXE-15 - Report date bucketing follows the company time zone

> Clarification needed: Q-RPT-001 — time-zone rule is undefined; Q-RPT-011 — seed data unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Needs a sale near midnight. |
| Requirements | REQ-RPT-015 |
| Priority | P3 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run a daily report covering a sale near midnight. | The sale is bucketed on the day per the company time zone. |

### 03-RPT-EXE-16 - A date typed in From/To is the date the report uses

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. |
| Requirements | REQ-RPT-015 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Product Sales By Date**, set the time period to Custom, replace the From value by typing and press Tab (no calendar Apply). Click **Show Report**. | The report request and result use the date shown in the From box. |
| 2 | Repeat on **Detailed Sales By Invoices** with Enter. | Same as step 1. |

### 03-RPT-EXE-17 - A report document cannot be read without a session

| Field | Value |
| --- | --- |
| Role | Sub Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | A report was generated and its document ID captured; read-only, no data changed. |
| Requirements | REQ-RPT-016, REQ-RPT-018 |
| Priority | P0 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Request the report viewer page and document data for that ID with no cookies. | Refused or redirected to login; no report content returned. |

### 03-RPT-EXE-18 - Product List report values match the Products grid

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/Index` |
| Precondition | Logged in; read-only, no data changed. Pick an existing product. |
| Requirements | REQ-RPT-015 |
| Priority | P1 |
| Tags | @regression @rpt |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Run **Product List** with default filters and find the product. | The row shows quantity on hand, committed, on order and base price. |
| 2 | Search the same item code in **Inventory** → **Products**. | The values equal the report row. |

### 03-RPT-EXE-21 - Run the Volume Discount Pricing report and save column options

> Clarification needed: Q-RPT-014, Q-SU-018. Steps use the labels of the brief where they were not seen live.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/MyHub/VolumeDiscountPricing` |
| Precondition | Changes data. CWC only, never Distribu-HQ. Needs approval for each run; ALLOW_HOUSTON_MUTATION does not cover it and no other gate exists yet. Needs the module on (04-SU-MOD-09). Restore the column options. |
| Requirements | REQ-RPT-020 |
| Priority | P2 |
| Tags | @regression @rpt @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Turn on **Show Only Products with Volume Discount** and click **Show Report**. | Only products with a volume discount are listed. |
| 2 | Expand **Show Column Options**, choose price levels, **Save**. | The chosen columns are shown. |
