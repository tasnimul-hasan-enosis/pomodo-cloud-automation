# Requirement Analysis — Orders (ORD)

| Field | Value |
|---|---|
| Source document(s) | `qa/requirements/orders.md` (background: `qa/automation-plan.md` §4.3, §4.8, §7) |
| Analysed on | 2026-12-09 |
| Analysed by | Claude (analyze-requirements) — reviewed by: _QA name_ |
| Version / revision of source | Derived baseline (observed in QA on 2026-12-09, read-only); no document version |
| Overall readiness | 🟡 Ready with open questions |

## 1. Summary
Orders was enabled only for Distribu-HQ (`master_retailer`) among the test companies on 2026-12-09. **QA 2026-12-09:** the
setup prerequisites enable Orders for Cake & Wedding Cottage (SETUP-01) and Evolve (SETUP-02, operational modules), and
all three companies are safe for `QA-AUTO-` orders with cleanup (plan §2.3–2.4). The Orders list (`/Orders/Index`) has four queue tabs (Open Orders, Complete, Quotes, Deleted), a
large filter panel, a results grid and a batch/grid action toolbar (select, export, print, copy). Orders are created from
the **New Order** Home tile; its form was not explored on 2026-12-09 (explored since, see below). On 2026-12-09 all four tabs showed 0 records; data-dependent
behaviour (search results, batch actions) uses seed orders that the tests create (`QA-AUTO-<runId>`) and delete, once
Stage 3 has explored the New Order form (Q-ORD-001).

## 2. Requirements Inventory
| REQ-ID | Requirement (normalised, testable wording) | Source ref | Priority | Roles affected |
|---|---|---|---|---|
| REQ-ORD-001 | Distribu-HQ users see "Orders" in the navbar, linking to `/Orders/Index`, and a "New Order" tile on Home. | §1.1 | P0 | master_retailer (Distribu-HQ) |
| REQ-ORD-002 | A company without the Orders module shows no Orders navbar item and no New Order tile. Observed 2026-12-09 for CWC and Evolve before SETUP-01/02; after setup none of the `.env` companies lacks Orders, so this is verified by temporarily disabling Orders for CWC (serial `@cascade`, restore). Direct-URL behaviour is not specified (Q-ORD-009). | §1.2; plan §4.3 | P1 | tech_user, non_tech_user, sub_retailer_1 |
| REQ-ORD-003 | The Orders list opens at `/Orders/Index` with the title "Orders" and four queue tabs with counts: "Open Orders (n)", "Complete (n)", "Quotes (n)", "Deleted (n)". | §2.1 | P0 | master_retailer |
| REQ-ORD-004 | Selecting a tab shows that queue and marks it active. (Queue content semantics: Q-ORD-005.) | §2.1 | P0 | master_retailer |
| REQ-ORD-005 | The filter panel offers: Customer (with "Use Customer Selection Pop Up"), Order Number, Ref, Order Source (default All), Order Date, Date Created, Last Updated, Shipping Carrier (default All Carriers), Shipping Method (default All Methods), Total, Quantity of Items, Quantity Back Ordered, Customer Note, Item Code, Item Description. | §2.2 | P1 | master_retailer |
| REQ-ORD-006 | The date filters Order Date, Date Created and Last Updated offer the periods Today, Yesterday, This Week, Last Week, This Month, Last Month, This Year, Last Year, Custom ("Select Order Date Time Period"). | §2.2 | P2 | master_retailer |
| REQ-ORD-007 | Total, Quantity of Items and Quantity Back Ordered each offer a comparison operator (=, <, >, >=, <=) plus an amount. | §2.2 | P2 | master_retailer |
| REQ-ORD-008 | The buttons "Search" (current tab), "Clear" and "Search All Tabs" are available. Search returns orders matching the filters; Clear resets the filters; Search All Tabs searches across all tabs (exact result semantics: Q-ORD-005, Q-ORD-006). | §2.3 | P0 | master_retailer |
| REQ-ORD-009 | The grid shows the columns Type, Order Source, Order Date, Date Created, Date Last Updated, Order #, Ref, Customer, Quantity of Items, Total Order Price, Quantity Back Ordered, Customer Note, Shipping Carrier, Shipping Method, Open Order. | §2.4 | P1 | master_retailer |
| REQ-ORD-010 | "Select All" selects every order in the grid and "Uncheck Selected Items" clears the selection. | §2.5 | P2 | master_retailer |
| REQ-ORD-011 | "Export Grid", "Export Order Bill to Address" and "Export Order Ship to Address" export grid data / addresses. (Format and content: Q-ORD-008.) | §2.5 | P2 | master_retailer |
| REQ-ORD-012 | "Print", "Print Both" and "Print Packing List" print the selected order(s). (Output form: Q-ORD-007.) | §2.5 | P2 | master_retailer |
| REQ-ORD-013 | "Copy Order" copies the selected order, with the target type selectable as Order, Quote or Return. | §2.5 | P2 | master_retailer |
| REQ-ORD-014 | The "New Order" Home tile starts a new order. (Form and save flow explored 2026-12-29; required fields and validation rules open: Q-ORD-001.) | §3.1 | P1 | master_retailer |
| REQ-ORD-015 | Tests may create, copy and delete orders in Distribu-HQ, Cake & Wedding Cottage and Evolve (QA 2026-12-09). Test orders use `QA-AUTO-<runId>` references and dedicated `QA-AUTO-` products/customers and are cleaned up in teardown (delete → order appears in the Deleted tab). Creating orders may change inventory quantities. | §4 | P1 | master_retailer |
| REQ-ORD-016 | The tab counts are consistent with the orders listed in each queue (e.g. "Open Orders (0)" shows no rows). On 2026-12-09 all four counts were 0. | §2.1 | P1 | master_retailer |
| REQ-ORD-017 | (Implicit, checklist A/B/G series) The list handles empty results, invalid filter input, large result sets and double actions. Rules not specified (Q-ORD-005, Q-ORD-010, Q-ORD-012). | checklist | P2 | master_retailer |
| REQ-ORD-018 | After SETUP-01, Cake & Wedding Cottage `tech_user` sees **Orders** in the navbar and `/Orders/Index` opens with the four queue tabs; after SETUP-02 the same applies to Evolve (`sub_retailer_1`). Page structure is expected to match Distribu-HQ (confirmed in Stage 3). | plan §2.4, §7.7 | P1 | tech_user, sub_retailer_1 |
| REQ-ORD-019 | A company with the Shipping & Delivery Control modules offers **Add Shipment** and an **In Bump Bar** tab on Orders (live 2027-01-01: CWC yes; Distribu-HQ and Evolve no). | `orders-shipment.md` pre-requisite; live | P1 | tech_user (CWC), master_retailer, sub_retailer_1 |
| REQ-ORD-020 | **Add Shipment** → customer Account Number → **Product Search** → **Include** → **Add Selected to Order** → **Save & Send to Bump Bar** creates a shipment listed under **In Bump Bar**. | `orders-shipment.md` | P1 | tech_user (CWC) |
| REQ-ORD-021 | An order line that reaches a volume discount quantity shows the discounted price and a **D** badge | product-catalogue-features.md §5 | P1 | tech_user |
| REQ-ORD-022 | Printing an order with **Print With Total Discounts** shows the discounts allowed by the Receipt Control settings | product-catalogue-features.md §5 | P2 | tech_user |
| REQ-ORD-023 | An order for a customer with a price level uses that level’s price | product-catalogue-features.md §5 | P1 | tech_user |
| REQ-ORD-024 | **Add Quote** is offered on Orders at Cake & Wedding Cottage (`tech_user`, `non_tech_user`) and Evolve, not at Distribu-HQ, where a quote can only come from **Copy Order**. Add Quote creates the record on click. | `orders-quote.md` §2 (observed) | P1 | tech_user, non_tech_user, sub_retailer_1 |
| REQ-ORD-025 | The **Quotes** queue lists only quotes, with count, filters, sortable columns and the queue empty messages. | `orders-quote.md` §3 (observed) | P1 | sub_retailer_1 |
| REQ-ORD-026 | An opened quote shows Order Type **Quote** and offers Print, Email, Convert to Order, Delete and Save. | `orders-quote.md` §4 (observed) | P1 | sub_retailer_1 |
| REQ-ORD-027 | A quote cannot be tendered until **Convert to Order** turns it into an order. | in-app help, `orders-quote.md` §1 | P1 | tech_user |
| REQ-ORD-028 | Documents and messages for a quote call it a quote; "Invoice" applies only to a tendered order or shipment. | in-app help, `orders-quote.md` §1 | P2 | sub_retailer_1 |
| REQ-ORD-029 | **Enable Print Price List Button On Quotes** controls Print Price List on quotes. | `orders-quote.md` §5 (observed) | P3 | tech_user |
| REQ-ORD-030 | **Add Return** is offered on Orders at Cake & Wedding Cottage (`tech_user`, `non_tech_user`) and Evolve, not at Distribu-HQ, where Return is a **Copy Order** target type. Add Return creates the record on click. | `orders-return.md` §1-2 (observed) | P1 | tech_user, non_tech_user, sub_retailer_1, master_retailer |
| REQ-ORD-031 | Orders has no Returns queue tab; a record of type Return opens at `/Orders/Return/{id}`, and that route sends any other order type to `/Orders/Edit/{id}`. | `orders-return.md` §3 (observed) | P2 | all Orders users |
| REQ-ORD-032 | The return editor shows quantities as **Qty Returned** / **Quantity Returned**, has no Qty Available column, and offers Print, Return Order, Delete and Save but no Email. | `orders-return.md` §4 (observed) | P1 | tech_user, non_tech_user, master_retailer |
| REQ-ORD-033 | **Return Order** saves the return and opens the tender dialog; submitting creates an invoice that cannot be edited. | `orders-return.md` §2 (page code and dialog text) | P1 | tech_user (CWC) |
| REQ-ORD-034 | A processed return puts stock back and returns money or credit to the customer. (Rules unknown: Q-ORD-033, Q-ORD-034.) | assumed from the feature name | P1 | tech_user (CWC) |

## 3. Testable Scenarios
### 3.1 Functional (happy path)
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-ORD-001 | REQ-ORD-001 | As `master_retailer`, check the navbar and Home. | "Orders" is in the navbar; "New Order" tile is on Home. |
| SC-ORD-002 | REQ-ORD-001, REQ-ORD-003 | Click "Orders" in the navbar. | URL `/Orders/Index`, title "Orders". |
| SC-ORD-003 | REQ-ORD-003 | Read the queue tabs. | "Open Orders (n)", "Complete (n)", "Quotes (n)", "Deleted (n)" each show a numeric count. |
| SC-ORD-004 | REQ-ORD-004 | Click each tab in turn (Open Orders → Complete → Quotes → Deleted → Open Orders). | The clicked tab becomes active; the grid reloads for that queue; no error. |
| SC-ORD-005 | REQ-ORD-005 | Read the filter panel. | All filters of REQ-ORD-005 are present with their labels; Order Source = All, Shipping Carrier = All Carriers, Shipping Method = All Methods by default. |
| SC-ORD-006 | REQ-ORD-005 | Tick "Use Customer Selection Pop Up" and open the customer picker. | A customer selection pop-up opens (content not specified, Q-ORD-011); close it without choosing. |
| SC-ORD-007 | REQ-ORD-006 | Open the Order Date period selector (and Date Created, Last Updated). | Options Today, Yesterday, This Week, Last Week, This Month, Last Month, This Year, Last Year, Custom are listed. |
| SC-ORD-008 | REQ-ORD-007 | Open the comparison selector of Total, Quantity of Items, Quantity Back Ordered. | Options =, <, >, >=, <= are listed for each. |
| SC-ORD-009 | REQ-ORD-008 | Click Search with default filters on each tab. | The grid refreshes for the current tab; with 0 orders the grid is empty and no error is shown. |
| SC-ORD-010 | REQ-ORD-008 | Set several filters, click Clear. | All filters return to their defaults. |
| SC-ORD-011 | REQ-ORD-008 | Click "Search All Tabs". | The search runs across all tabs (result presentation per Q-ORD-005). |
| SC-ORD-012 | REQ-ORD-009 | Read the grid header. | The 15 column headers of REQ-ORD-009 are shown. |
| SC-ORD-013 | REQ-ORD-010 | With seeded orders, click Select All, then Uncheck Selected Items. | All rows become selected; then all are unselected. **Data-dependent (Q-ORD-004).** |
| SC-ORD-014 | REQ-ORD-011 | With seeded orders, run Export Grid, Export Order Bill to Address, Export Order Ship to Address. | A download is produced each time (content per Q-ORD-008). **Data-dependent.** |
| SC-ORD-015 | REQ-ORD-012 | With a seeded order selected, run Print, Print Both, Print Packing List (intercept the print dialog / popup; do not send to a printer). | Each action opens its print output (form per Q-ORD-007). **Data-dependent.** |
| SC-ORD-016 | REQ-ORD-013 | With a seeded order selected, use Copy Order and choose each target type (Order, Quote, Return). | A copy is created as the chosen type; copies are `QA-AUTO-` and deleted in teardown (Q-ORD-002 answered). Seed orders can be created since the New Order form was explored (2026-12-29). |
| SC-ORD-017 | REQ-ORD-014 | Click the "New Order" Home tile. | A new-order page opens (assert only that it opens; leave without saving). |
| SC-ORD-018 | REQ-ORD-014, REQ-ORD-016 | Create an order with a QA-AUTO product/customer, find it under Open Orders, check the count increments. | Order appears in the Open Orders list and the tab count increases by 1. New Order form explored 2026-12-29; permission granted (Q-ORD-002). |
| SC-ORD-019 | REQ-ORD-015 | Delete the test order created in SC-ORD-018. | The order leaves Open Orders and appears in the Deleted tab; counts update. **Blocked (same).** |
| SC-ORD-020 | REQ-ORD-016 | Compare each tab's count with the number of rows after Search. | Counts equal the number of rows (all 0 on 2026-12-09). |
| SC-ORD-021 | REQ-ORD-008 | With seeded orders, search by Order Number, by Customer and by Item Code. | Only matching orders are listed. **Data-dependent.** |
| SC-ORD-070 | REQ-ORD-030 | As `tech_user`, `non_tech_user` (CWC) and `sub_retailer_1`, open Orders; click nothing. | **Add Return** is listed. |
| SC-ORD-071 | REQ-ORD-030 | As `master_retailer`, open Orders. | No **Add Return**; the Copy Order type list includes **Return** (Q-ORD-030). |
| SC-ORD-072 | REQ-ORD-032 | Open `/Orders/Return/<unknown ID>` (read-only). | No record data; lines use **Qty Returned**; no Qty Available; no Email. |
| SC-ORD-073 | REQ-ORD-031 | Open `/Orders/Return/<ID of a normal order>`. | The order editor opens at `/Orders/Edit/<ID>`. |
| SC-ORD-074 | REQ-ORD-030, REQ-ORD-031 | **[stateful]** Add Return on CWC, add an item, save. | The return is listed with Type Return (queue per Q-ORD-031). |
| SC-ORD-075 | REQ-ORD-033, REQ-ORD-034 | **[stateful, permanent]** Process a return with Return Order and a tender. | An invoice with negative totals; stock and credit per Q-ORD-033 / Q-ORD-034. |
| SC-ORD-076 | REQ-ORD-031 | **[stateful]** Delete an unprocessed return. | It moves to Deleted; stock and balances unchanged (Q-ORD-037). |
| SC-ORD-077 | REQ-ORD-032 | **[stateful]** Enter zero, negative, decimal and very large return quantities; add a gift card item. | Rejected with a message (limits per Q-ORD-035); gift card refused. |

### 3.2 Negative
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-ORD-030 | REQ-ORD-002 | **[stateful, @cascade]** Super User disables Orders for CWC; as `tech_user` and `non_tech_user` look for Orders in the navbar and a "New Order" tile; Super User re-enables Orders (SETUP-01 restored). | Neither is present while disabled; Orders is back after restore. |
| SC-ORD-031 | REQ-ORD-002 | As `sub_retailer_1` (Evolve) after SETUP-02, look for Orders in the navbar and open it. | Orders is present and `/Orders/Index` opens with the four tabs (Evolve's own data). Before SETUP-02 (2026-12-09): absent. |
| SC-ORD-032 | REQ-ORD-002 | During SC-ORD-030 (Orders disabled for CWC), as `tech_user` open `/Orders/Index` directly. | Expected denial/redirect. Behaviour not specified (Q-ORD-009); not asserted until answered. |
| SC-ORD-033 | REQ-ORD-002 | Unauthenticated, open `/Orders/Index` directly (C2). | Not shown; redirect to sign-in. |
| SC-ORD-034 | REQ-ORD-010..013 | Click a batch action (Print, Export Bill to Address, Copy Order) with nothing selected. | Behaviour not specified (Q-ORD-012); not asserted. |
| SC-ORD-035 | REQ-ORD-008, REQ-ORD-017 | Search for an Order Number / Item Code that does not exist. | Empty grid; no error page. Empty-state wording per Q-ORD-010. |
| SC-ORD-036 | REQ-ORD-007 | Enter non-numeric text in the Total amount (A4). | Behaviour not specified (Q-ORD-010); exploratory. |
| SC-ORD-037 | REQ-ORD-005 | Enter `<script>` text and quotes in Customer Note, Ref and Item Description (A6). | No script execution; search stays usable. |
| SC-ORD-038 | REQ-ORD-013 | Select several orders and click Copy Order. | Behaviour (single vs multiple) not specified (Q-ORD-012). |
| SC-ORD-039 | REQ-ORD-006 | Custom period with an end date earlier than the start date. | Behaviour not specified (Q-ORD-013). |

### 3.3 Edge / boundary
| Scenario ID | REQ-ID(s) | Scenario | Expected outcome |
|---|---|---|---|
| SC-ORD-050 | REQ-ORD-007 | Total comparisons at boundaries: 0, negative, decimals (e.g. 0.01), very large number (A4). | Per Q-ORD-010 (limits not specified). |
| SC-ORD-051 | REQ-ORD-007 | Quantity of Items / Quantity Back Ordered with 0 and with each operator. | Per Q-ORD-010. |
| SC-ORD-052 | REQ-ORD-008 | Combine filters (customer + date period + total) then Clear (G3). | Rows satisfy all conditions; Clear restores defaults. |
| SC-ORD-053 | REQ-ORD-003, REQ-ORD-016 | All four tabs empty (baseline on 2026-12-09). | Each tab shows an empty grid; counts read 0. Empty-state wording per Q-ORD-010. |
| SC-ORD-054 | REQ-ORD-008 | Whitespace-only and padded Order Number / Ref (A5). | Per Q-ORD-010. |
| SC-ORD-055 | REQ-ORD-008 | Double-click Search / Search All Tabs / Export Grid (A8). | One request/one download; no duplicate effect. |
| SC-ORD-056 | REQ-ORD-004 | Refresh and Back/Forward after switching tabs (D1, D2). | The page renders; selected tab kept or reset per Q-ORD-005. |
| SC-ORD-057 | REQ-ORD-006 | Period "Today" vs. orders created near midnight; timezone of "Today" (G5). | Company time zone vs browser per Q-ORD-013. Data-dependent. |
| SC-ORD-058 | REQ-ORD-017 | Large result set: paging, column sort and Select All across pages (B5, G3). | Paging/select-all scope per Q-ORD-004. Needs seed data. |
| SC-ORD-059 | REQ-ORD-012 | Print actions when the popup is blocked or opens a new tab (D5). | Popup handling per Q-ORD-007; use Playwright popup/page events, no fixed waits. |
| SC-ORD-060 | REQ-ORD-016 | Order changed in another session (e.g. deleted) while the list is open (C8). | Counts are stale until refresh/Search; reaction per Q-ORD-005. |
| SC-ORD-061 | REQ-ORD-005, REQ-ORD-008 | Keyboard-only operation and label association of filters and tabs (F1, F2). | Every filter has a programmatic label; tabs and actions are keyboard-operable (role/state of tabs: Q-ORD-014). |
| SC-ORD-062 | REQ-ORD-009 | Very long Customer Note / customer name in the grid (B4). | Wraps or truncates without breaking the layout. Needs seed data. |
| SC-ORD-064 | REQ-ORD-018 | As `tech_user` (CWC) after SETUP-01, click Orders in the navbar and read the tabs. | URL `/Orders/Index`, title "Orders", four queue tabs with counts. |

## 4. Coverage Checklist Cross-Check
| Checklist item | Applies? | Covered by requirement? | Added scenario / question |
|---|---|---|---|
| A1 Required fields | Yes (New Order form) | No | Blocked; Q-ORD-001 |
| A2 Format validation (dates, amounts) | Yes (filters) | No | SC-ORD-036, SC-ORD-039; Q-ORD-010, Q-ORD-013 |
| A3 Length limits | Yes | No | Q-ORD-001 |
| A4 Numeric boundaries | Yes (Total, quantities) | Partially (REQ-ORD-007) | SC-ORD-036, SC-ORD-050, SC-ORD-051 |
| A5 Whitespace | Yes | No | SC-ORD-054 |
| A6 Special chars / Unicode | Yes | No | SC-ORD-037 |
| A8 Double-submit | Yes | No | SC-ORD-055 |
| A9 Server-side validation errors | Yes (New Order) | No | Q-ORD-001 |
| A10 Unsaved-changes warning | Yes (New Order) | No | Q-ORD-001 |
| B1 Empty state | Yes (all tabs 0 today) | Partially (REQ-ORD-016) | SC-ORD-009, SC-ORD-035, SC-ORD-053; Q-ORD-010 |
| B2 Loading state | Yes | No | Covered during exploration |
| B3 Error state | Yes | No | Q-ORD-010 |
| B4 Long text | Yes | No | SC-ORD-062 |
| B5 Large data sets | Yes | No | SC-ORD-058; Q-ORD-004 |
| B6 Success feedback | Yes (create, delete, copy) | No | Q-ORD-001 |
| B7 Disabled vs hidden | Yes (Orders hidden for CWC/Evolve; batch buttons with no selection) | Partially (REQ-ORD-002) | SC-ORD-030, SC-ORD-031, SC-ORD-034; Q-ORD-012 |
| C1 Role sees permitted menus | Yes | Yes (REQ-ORD-001/002/018) | SC-ORD-030, SC-ORD-031, SC-ORD-064; matrix in RBAC |
| C2 Direct URL denial | Yes | Partially | SC-ORD-032, SC-ORD-033; Q-ORD-009 |
| C3 IDOR (order by ID, other retailer) | Yes | No | Needs the order detail URL pattern and an order from another retailer; Q-ORD-016; RTL |
| C8 Concurrent sessions | Yes | No | SC-ORD-060 |
| D1/D2 Back/forward, refresh | Yes | No | SC-ORD-056 |
| D4 Active tab / nav item | Yes | Partially (REQ-ORD-004) | SC-ORD-004 |
| D5 External/new-tab behaviour (print) | Yes | No | SC-ORD-059 |
| E1/E2 Responsive | No (desktop web application; out of scope, Q-HOME-015) | — | Not scheduled |
| F1 Keyboard | Yes | No | SC-ORD-061 |
| F2 Labels | Yes (many filters) | No | SC-ORD-061 |
| F5 Dialogs (customer pop-up) | Yes | No | SC-ORD-006 plus focus checks |
| F7 Page titles | Yes | Partially (REQ-ORD-003) | Assert "Orders" |
| G1 Create → list, delete → Deleted tab | Yes | Partially (REQ-ORD-014/015) | SC-ORD-018, SC-ORD-019 (blocked by Q-ORD-001 only) |
| G2 Search | Yes | Partially (REQ-ORD-008) | SC-ORD-021, SC-ORD-035; Q-ORD-005 |
| G3 Sort / filter / combined / reset | Yes | Partially (REQ-ORD-008, REQ-ORD-009) | SC-ORD-010, SC-ORD-052, SC-ORD-058 |
| G4 Persistence after refresh | Yes | No | SC-ORD-056 |
| G5 Date / number / currency formatting | Yes (Order Date, Total Order Price) | No | SC-ORD-057; Q-ORD-013 |
| H2 Export content, filename | Yes | Partially (REQ-ORD-011) | SC-ORD-014; Q-ORD-008 |
| I4 Console errors | Yes | No | Known baseline noise (see HOME Risks) |
| J1 Spelling / terminology | Yes | No | "Order Number" (filter) vs "Order #" (column) kept as observed |
| J4 Notifications / documents | Yes (printed documents) | Partially (REQ-ORD-012) | Q-ORD-007 |

## 5. Ambiguities & Missing Details
| Q-ID | REQ-ID | Question / gap | Why it matters (risk) | Assumption made (if any) | Owner | Status |
|---|---|---|---|---|---|---|
| Q-ORD-001 | REQ-ORD-014 | What are the New Order form fields, required fields, validation messages, save flow and resulting status (Open Order)? | The core create-order flow cannot be specified or tested; A-series, B6 and G1 are blocked. | None; only "page opens" is asserted. | PO | Partly answered 2027-01-01: New Order creates the order at once and lines save immediately; field limits recorded (Reference 50, note 1024). Validation messages on save: Skipped—needs approval (permanent order records) (`drift-report-2027-01-01-validation.md`) |
| Q-ORD-002 | REQ-ORD-015 | May tests create, copy and delete orders in Distribu-HQ? Are dedicated test products and customers available? Does deleting restore inventory quantities? | Orders change shared data and inventory quantities and may affect reports. | Answered: Distribu-HQ, CWC and Evolve are safe; create/copy/delete `QA-AUTO-` orders with cleanup. | PO / DevOps | Answered 2026-12-09 |
| Q-ORD-003 | REQ-ORD-002 | Are Quotes, Returns and Shipments (Add Quote / Return / Shipment) expected to be enabled for a test company? (Only the New Order tile was found.) | Add Quote/Return/Shipment stay out of scope. | Shipment in scope (REQ-ORD-019/020); Quote and Return in scope from observation (2027-01-01). | PO | Answered for Shipments 2027-01-01: enabled per company through the Shipping & Delivery Control modules (`orders-shipment.md`); live at CWC. Quote/Return: not covered by that document, although their buttons are live at CWC and Evolve |
| Q-ORD-004 | REQ-ORD-010..013 | Can seed orders (non-sensitive, deletable) be provided in Distribu-HQ? All four tabs are 0 today. | Grid, batch action, search and paging checks cannot run without data. | Answered: tests create their own `QA-AUTO-` seed orders and delete them; blocked only by Q-ORD-001 (New Order form, Stage 3). | PO / DevOps | Answered 2026-12-09 |
| Q-ORD-005 | REQ-ORD-004, REQ-ORD-008 | What does each queue contain (Open Orders, Complete, Quotes, Deleted), what does "Search" apply to, how does "Search All Tabs" present results, and does the selected tab persist? | Expected results for tab and search tests. | None. | PO | Open |
| Q-ORD-006 | REQ-ORD-008 | What exactly does "Clear" reset (filters only, or also the grid), and what are the default filter values (e.g. date period)? | Reset expectations. | Defaults from the observed labels. | PO | Partly answered 2026-12-30 (QA audit): Clear reset Order Source, Order Number, Order Date, Ref, Item Code and Item Description; Customer filter and Total Order Price not exercised (`drift-report-2026-12-30-audit.md`) |
| Q-ORD-007 | REQ-ORD-012 | What do Print, Print Both and Print Packing List produce (new tab, PDF, browser print dialog) and what is "Both"? | Automation needs the right popup/download handling; print output may be non-assertable. | Intercept only; no content assertions. | PO | Open |
| Q-ORD-008 | REQ-ORD-011 | Format, filename and content of Export Grid, Export Order Bill to Address and Export Order Ship to Address; do they use selected rows or the whole result? | H2 checks. | Only "a file is downloaded". | PO | Answered 2026-12-30 (QA audit): CSV `OrderQueue-<Tab>-MM_DD_YYYY.csv` with the whole result; address toggles add columns (self-serve Item 3) |
| Q-ORD-009 | REQ-ORD-002 | What happens when a user whose company lacks Orders opens `/Orders/Index` directly (CWC, Evolve)? | C2 expected result; note Evolve already shows HTTP 500 on `/Inventory/Index` (D1, risk only). | Not asserted. | PO | Open |
| Q-ORD-010 | REQ-ORD-017 | Validation and empty-state wording for filters (non-numeric amounts, whitespace, limits), and the error state for failed searches? | A4/A5/B1/B3 expectations. | None. | PO | Answered 2027-01-01: filtered empty state "There are no matching orders in this queue."; number fields reject letters; no length limit on text filters; a failed search shows an error toast. Expected: any clear message. Candidates CD-7, CD-9 (`drift-report-2027-01-01-validation.md`) |
| Q-ORD-011 | REQ-ORD-005 | What does the "Customer Selection Pop Up" contain and what does selecting a customer fill in? | F5 and customer-filter scenarios. | None. | PO | Answered 2026-12-30 (QA audit): Select Customer modal: filters, columns and Cancel recorded; what a selection fills in was not checked (self-serve Item 4) |
| Q-ORD-012 | REQ-ORD-010..013 | What happens when a batch action is used with no selection, or Copy Order with several orders selected (disabled, message, error)? | Negative scenarios cannot be asserted. | None. | PO | Partly answered 2027-01-01: batch buttons stay disabled with nothing selected, so no message is needed (2026-12-30). Copy Order with several orders: Skipped—needs approval (creates orders) |
| Q-ORD-013 | REQ-ORD-006 | How does the "Custom" period work (date pickers, from/to rules), and which time zone defines "Today" (company vs browser)? | Boundary scenarios and flakiness around midnight. | None. | PO | Partly answered 2026-12-30 (QA audit): Custom shows From/To date-time pickers defaulting to today 12:00AM-11:59PM; which time zone defines Today is open (`drift-report-2026-12-30-audit.md`) |
| Q-ORD-014 | REQ-ORD-004 | Do the tabs expose accessible roles/states (tablist, aria-selected)? | F1/F2 and locator strategy (`getByRole('tab')` may not work; plan lists a `tabs` component). | None; decided during exploration. | Dev | Answered 2026-12-30 (QA audit): tablist/tab roles exposed; `aria-selected` not recorded (`orders.locators.md:47`) |
| Q-ORD-015 | all | Is mobile/tablet use in scope? | E-series coverage. | Desktop only. | PO | Closed 2026-12-21: duplicate of Q-HOME-015 (desktop web application; mobile/tablet not tested) |
| Q-ORD-016 | REQ-ORD-003 | Is a master retailer expected to see orders of its sub-retailers (roll-up) or only its own? What is the order detail URL pattern? | Data-isolation checks (C3) with RTL. Plan §4.5: master sees its own data only. | Own data only (as observed). | PO | Open: observed 2026-12-30 that HQ shows 0 Open/Complete/Quotes while Evolve has 271 Complete and 29 Quotes, so no roll-up is seen (`drift-report-2026-12-30-audit.md`); PO to confirm |
| Q-ORD-017 | REQ-ORD-001 | Is "Orders" visibility on the user record (Special Permissions: Orders) separate from company enablement? Does `master_retailer` have it by user or by company? | Per-user baseline; tests may break when RBAC TCs change users. | Baseline per named user. | PO | Open |
| Q-ORD-018 | REQ-ORD-020 | Shipment creation rules: which fields are required, what happens with no customer, no products, zero/over-stock quantity, is stock reserved, and (the record is created as soon as **Add Shipment** is clicked: `POST /Orders/CreateOrder`, client code 2027-01-01) how is a test shipment voided or deleted afterwards? | The source gives a happy path only; no negative cases or cleanup can be written. | Happy path only; run only with approval and log residue. | PO | Open |
| Q-ORD-019 | REQ-ORD-019 | Which modules gate the entry points? Evolve has **Shipping** on, **Bumpbar** off and has no **Add Shipment**. Is **Mobile Packing Slip\*** (starred) needed for this flow, given the banner says all modules are accessible? | Expected results of the module-off case. | Shipping + Bumpbar are needed (observed per company). | PO + Dev | Open |
| Q-ORD-020 | REQ-ORD-021, 022, 023 | **Add Order** creates the order on click. How is a test order voided, and what must the PDF show for line and total discounts? | Every run leaves an order behind | None; order TCs stay blocked | PO | Open |
| Q-ORD-024 | REQ-ORD-024 | Which setting or company type decides that Add Quote is offered? Is Distribu-HQ meant to lack it while Copy Order → Quote works there? | Entry-point expectations per company. | Observed only; 06-ORD-QTE-02 blocked. | PO | Open |
| Q-ORD-025 | REQ-ORD-025 | Do quotes expire, and is there a validity date or a warning? None was found. | Expiry test cases. | No expiry. | PO | Open |
| Q-ORD-026 | REQ-ORD-024, 026 | Quote required fields and numbering; Add Quote creates a record on click (intended?); where does a deleted quote go and can it be restored? | Create and cleanup cases. | Treat records as permanent. | PO + Dev | Open |
| Q-ORD-027 | REQ-ORD-027 | Conversion: are price, price level and tax kept from the quote or recalculated; is stock checked or reserved; does the number change; can it be reversed; why no confirmation? | Conversion cases. | None. | PO | Open |
| Q-ORD-028 | REQ-ORD-024, 027 | Who may create, convert, delete and email quotes, and what does the "Open Quotes*" module control? | Permission cases. | Tech and Non-Tech see the same actions at CWC. | PO | Open |
| Q-ORD-029 | REQ-ORD-029 | What do the quote print settings show (Print Price List, Footer Quote, optional dates)? | Print cases. | None. | PO | Open |
| Q-ORD-030 | REQ-ORD-030 | Which setting or company type offers **Add Return**? Is Distribu-HQ meant to lack it while Copy Order → Return works? | Entry-point expectations. | Observed only. | PO | Open |
| Q-ORD-031 | REQ-ORD-030, REQ-ORD-031 | Add Return creates a record on click: intended? What statuses does a return pass through and which queue lists each? | Create, list and cleanup cases. | Treat records as permanent. | PO + Dev | Open |
| Q-ORD-032 | REQ-ORD-032 | Should return totals and tax be negative everywhere (editor, queue, print, reports), and is tax refunded at the rate of the original sale? | Money and tax cases. | None. | PO | Open |
| Q-ORD-033 | REQ-ORD-034 | When does stock come back (on save or on Return Order)? Can damaged goods be returned without restocking? No reason or restock control was seen. | Inventory cases. | None. | PO | Open |
| Q-ORD-034 | REQ-ORD-034 | Which tenders refund a return? Does it create customer credit ("Cloud Return Credit") on the AR account, and can that be reversed? | AR, statement and refund cases. | None. | PO | Open |
| Q-ORD-035 | REQ-ORD-032, REQ-ORD-034 | Partial or full return: must a return refer to the original invoice, and may the quantity or price exceed what was sold? No link to an original order was seen. | Over-return and misuse cases. | None. | PO | Open |
| Q-ORD-036 | REQ-ORD-030, REQ-ORD-033 | Who may create and process returns? Does the POS **Returns** permission also apply in the cloud? | Permission cases. | Tech and Non-Tech see the same actions at CWC. | PO | Open |
| Q-ORD-037 | REQ-ORD-031, REQ-ORD-033 | Can an unprocessed return be deleted, and can a processed one be voided? What is undone? | Cleanup and permanence of test data. | Processed returns are permanent. | PO + Dev | Open |
| Q-ORD-038 | REQ-ORD-033 | For a return the tender dialog says "Tender Invoice … Clicking submit will create an invoice", and Email is switched off with a text naming "the configuration". What should the dialog, printout and Email option say? | Wording cases. | None; not seen on a real return. | PO | Open |

## 6. Out of Scope / Not Testable
- Return write flows (create, process, delete) — observed only, blocked (`orders-return.md`, REQ-ORD-030 to 034, Q-ORD-030 to 038). Quote moved into scope 2027-01-01 from observation (`orders-quote.md`, REQ-ORD-024 to 029); its write flows stay blocked. Add Shipment in scope (REQ-ORD-019/020).
- Virtual Terminal card processing — real payment gateway; not automated (see HOME).
- Payments on orders, shipping carrier integration and printing to physical printers — external systems / shared devices.
- Order reports (Reports module) — covered by the Reports analysis.
- Order-related configuration (Order Entry, Order Custom Data, Auto Process) — covered by the Configuration analysis.
- New Order validation and save rules (Q-ORD-001). Creating and deleting `QA-AUTO-` orders is permitted (Q-ORD-002) and the form was explored 2026-12-29.

## 7. Risks & Test Approach Notes
- **Returns:** **Add Return** creates a record on click, like Add Order, Quote and Shipment. No safe company holds a return record, so editor checks use an unknown ID. Returns have no queue of their own; related surfaces (receipt footer, Sales Tax, customer credit, stock) are listed in `orders-return.md` §5.
- **No data:** all four queues showed 0 orders (2026-12-09). Data-dependent TCs create their own seed orders (`QA-AUTO-<runId>`) in `beforeAll` and delete them in teardown (Q-ORD-004 answered); the New Order form was explored 2026-12-29, so seeding is possible.
- **Shared data and inventory:** creating or copying orders changes shared QA data and may change inventory quantities. Use dedicated `QA-AUTO-` products/customers, clean up (delete → Deleted tab) in teardown, and keep order TCs serial where they share records. QA 2026-12-09: Distribu-HQ, Cake & Wedding Cottage and Evolve are safe for this.
- **Companies:** Orders runs primarily as `master_retailer` (Distribu-HQ) and, after SETUP-01, as `tech_user` (CWC). Each company sees its own data only; no retailer switcher exists (company chosen at login). Absence of Orders is checked by temporarily disabling it for CWC (serial `@cascade`, restore).
- **Per-user visibility:** Orders access may depend on the user record (Special Permissions) and not only the company (Q-ORD-017); RBAC `@cascade` tests that change users must restore their state and run serially.
- **Print and popups:** Print / Print Both / Print Packing List may open popups or PDFs; use Playwright popup/download events, never fixed waits, and never print to a device.
- **Locator risk:** queue tabs and grid action controls may lack roles/accessible names (similar to suspected defects D4/D5 elsewhere, risk only); locators must come from live snapshots (CSS fallbacks with a justification comment).
- **Date filters:** "Today" and period boundaries depend on the time zone; avoid asserting exact boundaries until Q-ORD-013 is answered.
- **Suspected defects D1–D6** are not tested here; they affect other roles (Evolve) and are recorded as risks only. No bug drafts.
- **Recommended next step:** `/create-test-cases` for `orders` (groups `01-ORD-ADD` access/new order, `02-ORD-FLT` filters, `03-ORD-QUE` queue tabs, `04-ORD-BAT` grid/batch actions per the plan).
