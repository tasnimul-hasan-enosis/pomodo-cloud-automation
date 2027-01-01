# Locators — Reports (`/MyHub/Index` hub, catalogue, report parameter pages) · verified 2026-12-21 via Playwright MCP · roles: tech_user (CWC), sub_retailer_1 (Evolve), anonymous

Reuses `retailer-module-pages.locators.md` → "Accordion sidebar" (`SidebarMenuComponent`) and `ReportsPage`. New in this file: live catalogue per company, anonymous redirects and the report **parameter page** (`/MyHub/ProductSalesByDate` used as the representative date report).

## Hub
| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Pomodo Reports', level: 3 }) | heading "Pomodo Reports" [level=3] | title "Pomodo Reports" |
| Category | sidebar.section(name) = tablist → heading[level=4] → button /^\W*Name\W*$/ | button " Sales Reports " | `aria-expanded` toggles; several can stay open |
| Report links | sidebar.getByRole('tabpanel').getByRole('link') | link "Product Sales By Date " | names carry icon glyphs → `glyphName()` |
| Navbar Reports | navbar link "Reports" → `/MyHub/Index` | | tech_user, master_retailer, sub_retailer_1 (after SETUP-02) |

## Anonymous access (01-RPT-HUB-06)
`/MyHub/Index` and `/MyHub/ZReports` without a session → `/Account/Login?ReturnUrl=%2FMyHub%2FIndex` (title "Pomodo", heading "Welcome back"). Verified for `/MyHub/Index`; `ZReports` covered by the automated run.

## Catalogue per company (link name → route) — **differs by company**
| Category | tech_user · Cake & Wedding Cottage (live) | sub_retailer_1 · Evolve (live) | TC / requirement |
|---|---|---|---|
| Sales Reports | **10**: Detailed Sales By Invoices, Detailed Product Sales, Product Sales By Date, Customer Product Sales By Date, Sales Tax, Product Qty Sold Current Year & Last 2 Years, **Product Buy Down/Price Change Sales Report**, Department Sales Report, Category Sales Report, **Cloud Credit Card Transaction Report** | 8 (= TC) | 8 |
| Customer Reports | 3 (= TC) | 3 | 3 |
| Inventory Reports | **10**: the 9 of the TC + **Kit & Assembly List** | 9 (= TC) | 9 |
| E-mail Reports | Em@il Reports | same | Em@il Reports |
| POS Reports | **7**: **Payout Receipts**, **Payout Report**, Transactions, No Sale Report, X Reports, Z Reports, **Batch Tender Summary** | 4 (= TC) | 4 listed |
| User Reports | Time Clock, **Edit Time Clock** | Time Clock | Time Clock |
| Accounting Reports | Cloud Invoice Batch, POS Batch | **empty** (no links) | Cloud Invoice Batch, POS Batch |
| Delivery Bumpbar | My Trips, Activity Log, Status Report | same | 3 |
| Custom Reports | empty | empty | (HQ only: 6) |

Extra CWC entries are company-feature driven (Buy Down, Cloud credit cards, Kits, Payouts, Batch Tender, Edit Time Clock) → requirement/TC drift, not an app defect (Evolve matches the 8/9/4 sets exactly). Routes: Buy Down `/MyHub/BuyDownProductSales`, Kit & Assembly `/MyHub/KitAndAssemblyList`, Payout Receipts `/MyHub/Payouts`, Payout Report `/MyHub/PayoutReport`, Batch Tender Summary `/MyHub/BatchTenderSummary`, Edit Time Clock `/MyHub/EditTimeClock`.

## Report parameter page — Product Sales By Date (`/MyHub/ProductSalesByDate`, tech_user)
| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Product Sales By Date', level: 3 }) | heading [level=3] | |
| Filter Options toggle | getByRole('button', { name: /Filter Options/ }) | button " Product Sales By Date Report - Filter Options " | panel is **collapsed on load**; click to expand |
| Time Period Type | getByRole('combobox').filter({ has: page.getByRole('option', { name: 'Custom' }) }) | combobox (no accessible name; label is plain text) → Today … Custom | selecting Custom shows From/To |
| From / To | getByRole('textbox', { name: 'From' }) / { name: 'To' } | textbox "From": 12/21/2026 12:00AM · textbox "To": 12/21/2026 11:59PM | default Custom range = today |
| Item Description | getByRole('textbox', { name: 'Item Description' }) | textbox "Item Description" | free-text parameter (03-RPT-EXE-12) |
| Show Report | getByRole('button', { name: 'Show Report' }) | button "Show Report" | `data-bind="disable: activelyFetching"` — disabled while a request is in flight |
| Progress toast | getByRole('alert') | alert "Generating report..." | disappears after the response |
| Error toast | getByRole('alert') | alert "Unexpected error occurred while generating report." | |
| Viewer | iframe `/MyHub/DevExpressReportViewer` → `frameLocator('iframe')`; getByText('Document is ready') | text "Document is ready", toolbar Print/Export To/Search | ready in ~5–9 s |

Flow: click Show Report → `POST /Report/ProductSalesByDateReport` (JSON `{Success,Message,…}`) → `GET /MyHub/DevExpressReportViewer` into the iframe.

## Behaviour captured (feeds the automated assertions)
- **Double-click on Show Report:** exactly one `POST /Report/ProductSalesByDateReport`, one viewer iframe, button re-enabled (03-RPT-EXE-14 passes).
- **Same start/end day (default Custom range = today):** viewer shows "Document is ready"; no error (03-RPT-EXE-11 passes).
- **`<script>alert(1)</script>` / `<b>x</b>` in Item Description → suspected defect:** HTTP 200 with `{"Success":false,"Message":"Unexpected error occurred while generating Product Sales by Date Report."}`, toast "Unexpected error occurred while generating report.", no viewer. No dialog fires (no XSS). Plain text and `O'Brien & Sons` work. TC 03-RPT-EXE-12 expects "escaped, no error" → draft **BUG-020**.
- **Request aborted (network failure) → suspected defect:** after `route.abort` on the POST the "Generating report..." toast vanishes after a few seconds, **no error message is shown and Show Report stays disabled** (`activelyFetching` never cleared) for 15 s+; only a reload recovers. TC 03-RPT-EXE-08 expects a friendly error and a recoverable UI → draft **BUG-021**.
- **Back/Forward:** exercised by the automated 01-RPT-HUB-07.

## Verified 2026-12-29 via Playwright MCP (tech_user, non_tech_user, master_retailer, sub_retailer_1)
| Element | Recommended Playwright locator | Snapshot/DOM evidence | Notes |
|---|---|---|---|
| Show Report (Customer List, Product List, Detailed Sales) | getByRole('button', { name: 'Show Report', exact: true }) | button "Show Report" | verified by click |
| Date pickers | getByRole('textbox', { name: 'From', exact: true }) / { name: 'To', exact: true } (the name "To" also matches "Customer Name" without exact) | textbox "From" / "To" | only the picker's **Apply** commits a typed value (see BUG-DRAFT-034) |
| Picker Apply | getByRole('button', { name: 'Apply' }).filter({ visible: true }) | button "Apply" | DOM-resolved, not snapshotted |
| Viewer Export To | frameLocator('iframe').locator('[title="Export To"]') then getByText('CSV', { exact: true }).last() | toolbar title "Export To" | CSS: title-only control; downloads CustomerList.csv / ProductListReport.csv |

## States captured
- Wide range: alert "This report may take some time to generate." and viewer "Creating the document... Cancel NN%".
- Markup in Customer List Account Number: alert "Unexpected error occurred while generating customer list report." (same cause as BUG-020), shown twice.
- non_tech_user catalogue equals tech_user (45 hrefs including hidden HQ custom reports).
- master_retailer signs in to `/Account/SelectRetailer` first.
- Note: DOM-derived entries above were not taken from a full browser_snapshot; re-confirm before use in `src/`.

## Automation-stage verification (2026-12-29, browser_snapshot / aria snapshot, tech_user)
| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Detailed Sales heading | getByRole('heading', { name: 'Detailed Sales By Invoices Report', level: 3 }) | heading [level=3] | `/MyHub/DetailedSales`; same text as the title |
| Detailed Sales period | getByRole('combobox', { name: 'Time Period Type' }) (also matches the shared "has option Custom" locator) | combobox "Time Period Type" | filters are always visible: no Filter Options toggle |
| From / To (both reports) | getByRole('textbox', { name: 'From', exact: true }) / { name: 'To', exact: true } | textbox "From": 12/29/2026 12:00AM | one match each; shown after Custom |
| Product List heading | getByRole('heading', { name: 'Product List', level: 3 }) | heading "Product List" [level=3] | `/MyHub/ProductList` |
| Viewer Export To | frameLocator('iframe').getByRole('menu', { name: 'Export To' }).getByRole('menuitem').first() | menu "Export To" → menubar → menuitem (icon only) | replaces the title-based CSS locator above |
| Viewer Export To → CSV | frameLocator('iframe').getByRole('menuitem', { name: 'CSV', exact: true }) | menuitem "CSV" | rendered after the menu is opened, in an overlay outside the menu element: do not scope it to the menu; on a 720 px high window scroll the toolbar to the middle first |

- Requests: `POST /Report/ProductSalesByDateReport` (`StartDate`/`EndDate`), `POST /Report/DetailedSalesReport` (`FromDate`/`ToDate`), `POST /Report/ProductList`; viewer page content = `GET /DXXRDV.axd?actionKey=getPage&arg={pageIndex,documentId,…}`.
- Both date reports print "From Date/Time" and "To Date/Time" on page 1.
- Without cookies, `/MyHub/DevExpressReportViewer` redirects to `/Account/Login`; `/DXXRDV.axd` does not (BUG-DRAFT-035).

## Report categories at Distribu-HQ · automation-stage verification 2027-01-01 (`master_retailer`)
All nine sections expand. Accounting Reports and Custom Reports are empty; Delivery Bumpbar lists My Trips, Activity Log,
Status Report; the other sections list the REQ-RPT names without the CWC extras.

## Calendar of From / To and further reports · automation-stage verification 2027-01-01 (tech_user, master_retailer; aria snapshot of the live page, saved role session; nothing saved)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Calendar (open one) | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Su', exact: true }) }).filter({ visible: true }) | table → row " Jan 2027 " | opens on a click in From / To |
| Next month | calendar.getByRole('row').first().getByRole('columnheader').last() | columnheader (icon only) | no name |
| Day | calendar.getByRole('cell', { name: '15', exact: true }) | cell "15" | days 13-22 occur once per view |
| Apply | getByRole('button', { name: 'Apply' }).filter({ visible: true }) | button "Apply" | commits the date; the time is kept |
| Customer List / Vendor List | as the report parameter page: `/MyHub/CustomerList`, `/MyHub/VendorList` | heading [level=3], button "Show Report" | `POST /Report/CustomerListReport/`; Customer List prints "Generatd On: …" (BUG-047) |
| Year (Customer Sales Totals By Month/Year, `/MyHub/CustomerSales`) | getByRole('spinbutton', { name: 'Year' }) | spinbutton "Year": "2027" | `POST /Report/CustomerSalesByMonthYearReport`; a blank Year is sent and answered "Please enter a valid year to generate the report." |

The report page is an image in the viewer; its texts are in the `getPage` answer.
