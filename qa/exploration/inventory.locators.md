# Locators — Inventory module: landing page and sub-modules  (`/Inventory/*`)   · verified 2026-12-11 via Playwright MCP · roles: tech_user, non_tech_user, master_retailer, sub_retailer_1

Slice 6 exploration (read-only). Filters were typed and **Search** / sort headers / tabs clicked; no Save, Add, Create, Copy,
Remove, Export or Email was clicked. Products filter-bar, Grid Options and Select Categories modal locators remain in
`inventory-products.locators.md` (re-verified today, see that file's header). Sections below are appended page by page.

Grid sort verification method (REQ-GRID-001): real clicks on each header link (`columnheader.getByRole('link')`), wait for the
grid's POST response, then read the **visible** sort icon (`fa-sort-<alpha|numeric>-<asc|desc>`) and the column values. Every
header carries hidden sort icons, so automation must read only the visible one (DataGridComponent already does).

## Anonymous access (no session)

| Route | Result |
|---|---|
| `/Inventory/Index` | 302 → `/Account/Login?ReturnUrl=%2FInventory%2FIndex` |
| `/Inventory/Products` | 302 → `/Account/Login?ReturnUrl=%2FInventory%2FProducts`; after login the browser lands on `/Inventory/Products` (ReturnUrl honoured) |

## Landing page (`/Inventory/Index`)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Inventory', level: 3 }) | heading "Inventory" [level=3] | title "Inventory"; welcome text below |
| Sub-module link | getByRole('link', { name: /^\W*Products\W*$/ }) | link "Products " → `/Inventory/Products` | names end with an icon glyph → anchored RegExp with `\W*`; the same side list is repeated on every sub-page |

Sub-module list per role (snapshot order):

| Role (company) | Links |
|---|---|
| tech_user (CWC) | Products, Product Quick Add, Price Check/Change, Purchase Orders, Inventory Transfer In/Out, Buy Down/Price Changes, Vendors, Departments & Categories, **Inventory Snapshot**, Physical Inventory (10) |
| non_tech_user (CWC) | identical to tech_user (10) — Price Check/Change opens the same page (Full Product Search present) |
| master_retailer (Distribu-HQ selected) | Products, Product Quick Add, Price Check/Change, Purchase Orders, Inventory Transfer In/Out, Buy Down/Price Changes, Manufacturers, Departments & Categories, Inventory Snapshot, Location Quantities (10) |

## Products (`/Inventory/Products`, tech_user CWC) — grid sweep

Filter bar, buttons and Grid Options panel: unchanged from `inventory-products.locators.md` (2026-12-09), re-verified.

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Item Code/ }) }) | table → columnheader "Item Code " | **the header name carries a glyph when the column is sorted** → RegExp, not `exact` |
| Sort link | getByRole('columnheader', { name: /^Price/ }).getByRole('link') | columnheader "Price" → link "Price" | |
| Grid refresh request | `POST /Inventory/ProductsData` | network | **≈10.5–11.8 s per search / sort** (CWC, 4313 rows); wait on this response |
| Grid Options toggle state | class `toggle-active` / `toggle-inactive` on button "Show …" | DOM | state not exposed to a11y (OBS-011); the grid columns follow the **saved** toggles |
| Empty (no match) | getByRole('cell', { name: 'There are no products matching your search.' }) | cell | Item Code `QA-AUTO-NOMATCH-0000` + Enter; single row with 1 cell; pager text empty (no range label) |

Columns now (CWC, saved Grid Options 2026-12-11): Item Code, Description, Department, Category, Sub Category, Product Type,
Pkg Type, Active, Qty on Hand, Qty Committed, PO/Transfer/Return Qty, Price, Tax Group, Automatic Discount Name,
Vendor Reorder #. Toggles **off**: Show Vendor, Show Vendor Re-order Number, Show Sub Type, Show Qty Available, Show Weighted
Average Cost, Show Email Low Stock (on 2026-12-09 they were on). Before the options load (~1 s) the header briefly shows the
full default set (Primary Vendor … Email Low Stock) — read headers only after `GetProductGridShowHideOptions` / after Search.

### Grid GRID-INV-01 (sort sweep, 2026-12-11 ~11:42–11:49 UTC)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Item Code | text | asc (`000000000000`, `0000000004`, `00011101` …) | desc (`X803`, `X376`, `WR141` …) | both directions (text order, `00014` after `00011106`) |
| Description | text | asc (`#0 Monogram`, `#0 Topper` …; one row `Thanksgiving 12ct` sorts first — leading blank in the stored value, OBS) | desc (`Zoo Animals 6 pk`, `Zombie Kit` …) | both |
| Department | text | asc (Bakery ×10) | desc (Wedding ×10) | page-level only (values identical within a page, differ between directions) |
| Category | text | asc (Bags …) | desc (Veils, Valentine …) | both (desc); asc page-level |
| Sub Category | text | asc (blanks) | desc (`Circle White`, blanks) | icon + one value; blanks sort low |
| Product Type | text | asc (Kit, Non-Inventory …) | desc (Standard …) | asc row-verified |
| Pkg Type | text (icon is `fa-sort-numeric-*`) | asc | desc | icon-only (all `Each`) |
| Active | text | asc | desc | icon-only (Active filter = Active) |
| Qty on Hand | number | asc (-26257, -15086, -14314.79 …) | desc (59, 42, 12 …) | both |
| Qty Committed | number | asc (0 …) | desc (23, 23, 10, 0 …) | desc row-verified |
| PO/Transfer/Return Qty | number | asc (0 …) | desc (2303, 1150, 432 …) | desc row-verified |
| Price | number | asc ($0.00 …) | desc ($214.28, $207.00 …) | desc row-verified |
| Tax Group | text (icon numeric) | asc (MD Tax Group) | desc (Non Taxable) | page-level |
| Automatic Discount Name | text (icon numeric) | asc (blank) | desc (`50 percent off` ×4, blanks) | desc row-verified |
| Vendor Reorder # | — | **not sortable** (header without link; company custom field) | | |

Default sort before any click: header Description shows the sort icon (`fa-sort-alpha-asc`); every column starts **asc** on
its first click.

## Product Quick Add (`/Inventory/ProductQuickAdd`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Product Quick Add', level: 3 }) | heading "Product Quick Add" [level=3] | title "Product Quick Add" |
| Pick Product Style | getByRole('combobox', { name: 'Pick Product Style' }) | combobox "Pick Product Style" | options: Select Style (default), Multiple PK Type, Copy Product |
| Next (step 1) | getByRole('tab', { name: /Next/ }) | tab " Next" [disabled] | **a `tab`, not a button**; disabled until a style is picked (not by the Item Code) |
| Barcode input | getByRole('textbox', { name: 'Bar Code / Item Code' }) | textbox "Bar Code / Item Code" | label text "Scan Barcode or Enter Item Code followed by \"Enter\"" is a separate generic → assert it with getByText |
| Barcode hint | getByText('Scan Barcode or Enter Item Code followed by "Enter"').filter({ visible: true }) | generic (step-1 tabpanel) | **Healed 2026-12-11 (triage RUN-20261211T131159):** the DOM holds two `<label>`s with this text, the visible one in `#product-search` and a hidden copy in `#product-information` (step 2). Plain getByText is a strict-mode violation, so keep only the visible copy (live `browser_snapshot` + DOM check 2026-12-11) |
| Clear | getByRole('button', { name: 'Clear' }) | button "Clear" | empties the input |
| Full Product Search toggle | getByRole('button', { name: /Full Product Search/ }) | button " Full Product Search " [expanded] | collapsible (h4 > button) |
| FPS Item Code | getByRole('textbox', { name: /^Item Code/ }) | textbox "Item Code Item code" | label pollution (name doubled) |
| FPS Description | getByRole('textbox', { name: 'Description' }) | textbox "Description" | |
| FPS Department / Category / Package Type / Product Type | getByRole('combobox', { name: /^Department/ }) etc. | combobox "Department Department", "Category Category Category", "Package Type Package Type", "Product Type Product Type" | doubled names (two labels per control) → RegExp `^<label>` |
| FPS Active? | — (unnamed combobox; options Both [default], Active, Inactive) | combobox (no name) | default **Both** here (Products defaults to Active) |
| FPS Search / Clear Filter Options / Multi-Category | getByRole('button', { name: 'Search' }) / { name: 'Clear Filter Options' } / { name: 'Multi-Category' } | button " Search", button " Clear Filter Options", button "Multi-Category" | |
| Search Results grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Item Code/ }) }) | caption generic "Search Results"; columnheaders Item Code, Description, Pkg Type, Price | rows clickable (`cursor=pointer`) |
| Grid empty (before) | getByRole('cell', { name: 'Click search to find the matching products.' }) | cell | |
| Grid empty (no match) | getByRole('cell', { name: 'There are no products matching your search.' }) | cell | barcode `QA-AUTO-NOMATCH-0001` typed key by key + Enter |
| Step 2 form ("Multiple PK Type") | getByRole('textbox', { name: 'Item Code* (Bar Code)' }), getByRole('textbox', { name: 'Item Description' }) | textbox "Item Code* (Bar Code)", textbox "Item Description"; Department / Category comboboxes **unnamed**; generic "Add Category" (not a button); group "Select Package Sizes to Create" → button " Each"; text "Products will use the Default Tax Group: MD Tax Group"; buttons " Next", "Cancel" | heading h4 "Enter Product Information* Use Each Size". **No Manufacturer, Pkg Type, Vendor, Vendor Cost, Save Products or Add Products to PO on this step** (later steps not opened: read-only) |
| Required toast | getByText('Product ItemCode is required.') | toast `.toast-error` (not in the a11y snapshot) | step-2 **Next** with an empty Item Code |

Behaviour notes
- **Item Code entry is bound on key events:** `fill()` + Enter sends `ProductsData` **without** `ItemCode` and lists all 4380
  products; typing key by key (`pressSequentially`) + Enter sends `ItemCode=…&SearchExactItemCode=true`. Automation must type
  sequentially. A real scanner/keyboard is not affected.
- Enter in the barcode input runs a product lookup into **Search Results**; it does **not** open the entry form (TC 03-INV-QAD-02 drift).
- The Item Code typed in step 1 is **not carried** into step 2's "Item Code* (Bar Code)".
- Step-2 **Cancel** did not leave the form (snapshot unchanged); reload used to exit. Nothing saved.

### Grid GRID-INV-02 Quick Add Search Results (2026-12-11 ~11:52 UTC, Full Product Search, Active? = Both, 4380 rows)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Item Code | text | asc (`000000000000`, `0000000004`, `0001` …) | desc (`X803`, `X376` …) | both |
| Description | text | asc (`Thanksgiving 12ct` first — leading blank, then `#0 Monogram` …) | desc (`Zoo Animals 6 pk` …) | both |
| Pkg Type | text (icon numeric) | asc | desc | icon-only (all `Each`) |
| Price | number | asc ($0.00 …) | desc ($214.28, $207.00 …) | desc row-verified |
Default sort: Description asc (visible icon). No non-sortable column.

## Price Check/Change (`/Inventory/PriceCheck`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Price Check/Price Change', level: 3 }) | heading "Price Check/Price Change" [level=3] | title "Price Check/Price Change" (menu says "Price Check/Change") |
| Quick Search input | getByRole('textbox', { name: 'Bar Code / Item Code' }) | textbox "Bar Code / Item Code" (strong "Quick Search for Product Price Check Scan Barcode or Enter Item Code followed by \"Enter\"") | type key by key (same binding as Quick Add) |
| Include All Products in Package Family | getByRole('button', { name: 'Include All Products in Package Family' }) | button (under strong "Options") | toggle; state = class only |
| Full Product Search toggle | getByRole('button', { name: /Full Product Search/ }) | button " Full Product Search " [expanded] | panel collapsed on load — the filters are hidden until expanded |
| Item Code / Description | getByRole('textbox', { name: 'Item Code', exact: true }) / { name: 'Description' } | textbox "Item Code", textbox "Description" | `exact` needed: the Quick Search box also contains "Item Code" |
| Department / Category / Package Type / Product Type / Active? | getByRole('combobox', { name: 'Department' }) … { name: 'Active?' } | combobox "Department", "Category", "Package Type", "Product Type", "Active?" (Active default) | clean names here (unlike Products) |
| Vendor Reorder # | getByRole('textbox', { name: 'Vendor Reorder #' }) | textbox | CWC custom field |
| Only Show Sellable Products | getByRole('button', { name: 'Only Show Sellable Products' }) | button " Only Show Sellable Products" | **a toggle button, ON by default** (`toggle-active`); hidden until the panel is expanded |
| Multi-Category | getByRole('button', { name: 'Multi-Category' }) | button | |
| Search / Reset | getByRole('button', { name: 'Search' }) / getByRole('button', { name: 'Reset' }) | button " Search", button " Reset" | Reset clears the inputs; the grid keeps its last result |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Base Price/ }) }) | caption "Search Results"; columnheaders Item Code, Description, Pkg Type, Base Price, (unnamed) | |
| Row Edit | getByRole('row', { name: /<item code>/ }).getByText('Edit', { exact: true }) | generic "Edit" (cursor=pointer, `<a>` without href) | **no role** |
| Row Go to Product | row.getByText('Go to Product') | generic "Go to Product" | no role |
| Empty (before search) | getByRole('cell', { name: 'Please click the Search button to search.' }) | cell | **third wording** for "waiting for search" |
| Empty (no match) | getByRole('cell', { name: 'There are no products matching your search.' }) | cell | Item Code `QA-AUTO-NOMATCH-0000` |
| Price dialog | getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Price Check/Change' }) }) | dialog (unnamed) → heading "Price Check/Change" [level=4], button "Close" (×) | `#edit-product-modal` |
| Dialog fields | dialog.getByRole('spinbutton', { name: 'Base Price' }) | textbox " Item Code (Bar Code)", textbox "Pkg Type" [disabled], spinbutton "Base Price", spinbutton "Qty on Hand" [disabled], unnamed textbox (Description), unnamed combobox "Parent Pkg to Break", unnamed textbox Parent Pkg Qty, unnamed spinbutton Weighted Average Cost, buttons " Sellable", " Receivable", " Active", "Prompt for Pkg Size", "Use Bar Code Only", "Go to Product" | **one Base Price, no separate Cloud / POS price** |
| Dialog footer | dialog.getByText('Cancel', { exact: true }) (also 'Save', 'Save & Continue', 'Refresh') | generic "Refresh", "Save & Continue", "Save", "Cancel" | **no button role** (OBS) |

Behaviour: Edit → `POST /Inventory/GetPriceCheckInfo` (~1.8 s) → dialog. Cancel without a change closes the dialog, no Warning,
no toast, no save request.

### Grid GRID-INV-03 Price Check Search Results (2026-12-11 ~11:55 UTC, defaults: Active, Only Show Sellable ON)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Item Code (default sort asc) | text | desc (`X803` …) | asc (`000000000000` …) | both |
| Description | text | asc (`Thanksgiving 12ct`, `#0 Monogram` …) | desc (`Zoo Animals 6 pk` …) | both |
| Pkg Type | text (icon numeric) | asc | desc | icon-only |
| Base Price | number | asc ($0.00 …) | desc ($214.28 …) | desc row-verified |
| (unnamed: Edit / Go to Product) | — | not sortable (no header link) | | |

## Purchase Orders (`/Inventory/PurchaseOrders`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Purchase Orders', level: 3 }) | heading "Purchase Orders" [level=3] | title "Purchase Orders" |
| Add | getByRole('group', { name: 'Click "Add" to create a new Purchase Order' }).getByText('Add') | group → generic "Add" (cursor=pointer) | **no link/button role**; not clicked. **No "Manual" / "Help" controls exist** |
| Filter group | getByRole('group', { name: 'Filter' }) | group "Filter" | |
| Text filters | getByRole('textbox', { name: 'Order Date' }) / 'PO #' / 'Order/Quote #' / 'Item code' / 'Product description' / 'Customer/Company' / 'Reference' | textbox "Order Date", "PO #", "Order/Quote #", "Item code", "Product description", "Customer/Company", "Reference" | |
| Vendor | getByRole('combobox', { name: 'Vendor' }) | combobox "Vendor" (blank + ~140 vendors) | |
| Status | getByRole('combobox', { name: 'Status' }) | combobox "Status": All, Open, Partially Received, Closed, Deleted | |
| Drop Shipped | getByRole('combobox', { name: 'Drop Shipped' }) | Yes, No, Both | |
| Stage | getByRole('combobox', { name: 'Stage' }) | All (only option at CWC) | |
| Search / Reset / Copy PO | getByRole('button', { name: 'Search' }) / 'Reset' / 'Copy PO' | button " Search" (disabled until the vendor list loads), " Reset", " Copy PO" [disabled until a row is selected] | |
| Grid Options | getByRole('button', { name: /Purchase Orders Grid Options/ }) | button " Purchase Orders Grid Options " | hidden columns PO Date, Notes, Location |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Requisitioner Name/ }) }) | caption "Purchase Orders"; columnheaders Date Created, Date Updated, Date Last Received, PO #, Vendor, Customer/Company Name, Requisitioner Name, Reference, Status, Order/Quote #, Drop Shipped, Total, (unnamed "Select") | hidden `<th>` (PO Date, Notes, Location) sit between them: `columnheader` nth() ≠ DOM index |
| Grid request | `POST /Inventory/PurchaseOrdersData` | network | ~1–2 s |
| Empty (during load / nothing yet) | getByRole('cell', { name: 'There are no purchase orders in the system yet.' }) | cell | **shown on page load before the 513 rows arrive** (misleading flash) |
| Empty (no match) | getByRole('cell', { name: 'There are no purchase orders matching your search.' }) | cell | PO # `99999999` + Search; pager text empty |

**Not present:** filters Time Period Type, From, To (TC 05-INV-PO-01 lists them); buttons Manual and Help.
The grid **loads automatically** on page open (513 POs at CWC), unlike Products.

### Grid GRID-INV-04 Purchase Orders (2026-12-11 ~11:58 UTC, 513 rows)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Date Created (default sort desc) | date | asc (10/23/2020 …) | desc (03/10/2025 …) | both |
| Date Updated | date | asc | desc | both |
| Date Last Received | date | asc | desc | icon-only (all blank on page 1) |
| PO # | **sorted as text** (icon `fa-sort-alpha-*`) | asc (`0, 1, 10, 100, 101`) | desc (`99, 98, 97` — PO 542 is not first) | both, **lexicographic** (suspected defect INV-D3) |
| Vendor | text | asc (Adams Extract Co. …) | desc (Unger Co. ×5) | asc rows, desc page-level |
| Customer/Company Name | text | asc | desc | icon-only (one company) |
| Requisitioner Name | text | asc (Cathy C, Tammy M …) | desc (Tammy M …) | asc rows |
| Reference | text | asc | desc | icon-only (blank) |
| Status | text | asc | desc | icon-only (all Open) |
| Order/Quote # | text (icon alpha) | asc | desc | icon-only (blank) |
| Drop Shipped | text | asc | desc | icon-only (all No) |
| Total | number | asc ($0.00 …) | desc ($4,784.04, $1,184.84 …) | desc rows |
| (unnamed: Select) | — | not sortable | | |

## Inventory Transfers (`/Inventory/AllTransfers`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Inventory Transfers', level: 3 }) | heading "Inventory Transfers" [level=3] | title "Inventory Transfers" (menu "Inventory Transfer In/Out") |
| Add | getByRole('group', { name: 'Click "Add" to create a new transfer' }).getByRole('button', { name: 'Add' }) | button " Add" | a real button here (PO "Add" is a generic); not clicked |
| Filter group | getByRole('group', { name: 'Enter filter data then click "Search"' }) | group | |
| Transfer # | filterGroup.getByRole('textbox').first() | textbox (no name), label generic "Transfer #" | **no accessible name** (label not associated) |
| Requested By | — unnamed combobox ("Select Created By", 10 users) | combobox (no name) | no accessible name |
| Date Created / Date Completed | — unnamed textboxes | textbox (no name) ×2 | no accessible name |
| # of Products | `#numberOfProductsComparison` (=, <, >, >=, <=) + unnamed spinbutton | combobox + spinbutton (no names) | no accessible name |
| Status | — unnamed combobox: All, Pending, Complete, Deleted | combobox (no name) | |
| Type | — unnamed combobox: All, In, Out | combobox (no name) | |
| To/From Name / Item Code / Item Description / Reference | getByRole('textbox', { name: 'To/From Name' }) / 'Item Code' / 'Item Description' / 'Reference' | named textboxes | |
| Custom Transfer Reference | getByRole('combobox', { name: 'Custom Transfer Reference' }) | combobox (option "All Custom Transfer Reference") | |
| Search / Reset / Export Grid / Copy Transfer | getByRole('button', { name: 'Search' }) / 'Reset' / 'Export Grid' / 'Copy Transfer' | buttons; Search disabled until lookups load; Copy Transfer disabled (no row selected) | Export not clicked |
| Grid Options | getByRole('button', { name: /Transfers Grid Options/ }) | button | |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Transferring To/From' }) }) | caption "Transfers"; columnheaders Transfer #, Requested By, Date Created (default sort icon), Date Completed, Number of Products, Reference, Status, Custom Transfer Reference, Type, Direction, Transferring To/From, 2 unnamed | all 11 named headers have sort links |
| Grid request | `POST /Inventory/TransfersData` | network | |
| Empty | getByRole('cell', { name: 'There are no transfers in the system yet.' }) | cell | shown at CWC on load **and** after a no-match search (CWC has 0 transfers) |

**Not present:** filters **Serial #** and **Line Item Cost** (TC 06-INV-TRF-01). Extra: **Reference**.
CWC has **no transfers**: sort cannot be verified here (GRID-INV-05 blocked at CWC; see master_retailer section).

## Buy Down/Price Changes (`/Inventory/BuyDown`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Buy Down/Price Changes', level: 3 }) | heading [level=3] | title "Buy Down/Price Changes" |
| Bulk Edit panel | getByRole('button', { name: /Bulk Edit/ }) | button " Bulk Edit " [expanded] | collapsible, open on load |
| Buy Down Type | getByRole('combobox', { name: 'Buy Down Type' }) | combobox: None, % Off, $ New Price | answers part of Q-INV-013 |
| Buy Down Value | getByRole('spinbutton', { name: 'Buy Down Value' }) | spinbutton | |
| Exempt all Price Levels | getByRole('button', { name: 'Exempt all Price Levels from Buy Downs' }) | button (toggle) | not applied |
| Create / Remove Buy Down | getByRole('button', { name: 'Create Buy Down' }) | **two of each**: top pair [disabled] in Bulk Edit, bottom pair **enabled** below the grid | **strict-mode trap**: scope to the panel or use `.first()`/`.last()`; never clicked |
| Select All for Bulk Action | getByRole('button', { name: 'Select All for Bulk Action' }) | button (toggle) | |
| Filter group | getByRole('group', { name: 'Enter filter data then click "Search"' }) | group | |
| Department / Category / Package Type | getByRole('combobox', { name: 'Department' }) etc. | named comboboxes | |
| Item Code / Description / Buy Down Name | getByRole('textbox', { name: 'Item Code' }) etc. | named textboxes | |
| Current Base Price (From) | getByRole('spinbutton', { name: /^Current Base Price \(From\)/ }) | spinbutton "Current Base Price (From) Current Base Price (To) Saved Base Price (From) Saved Base Price (To)" | **all four range labels point at the first input**; the other three spinbuttons have **no name** (same defect class as D7) |
| Search / Reset | getByRole('button', { name: 'Search' }) / 'Reset' | | |
| Only Show Current Buy Downs | getByRole('button', { name: 'Only Show Current Buy Downs' }) | button (toggle, off by default) | |
| Multi-Category | getByRole('button', { name: 'Multi-Category' }) | | |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Saved Base Price/ }) }) | caption "Product Search"; columnheaders Item Code, Description (default sort), Department, Category, Pkg Type, Buy Down Name, Current Base Price, Saved Base Price, Buy Down Price, (unnamed) | |
| Grid request | `POST /Inventory/GetBuyDownProductsData` | network | ~3–4 s |
| Empty (before search) | getByRole('cell', { name: 'Click search to find the matching products.' }) | cell | |
| Empty (no match) | getByRole('cell', { name: 'There are no products matching your search.' }) | cell | Only Show Current Buy Downs ON + Search (CWC has no current buy downs) |

### Grid GRID-INV-06 Buy Down Product Search (2026-12-11 ~12:01 UTC)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Item Code | text | asc | desc | both |
| Description (default asc) | text | asc | desc | both |
| Department | text | asc (Bakery) | desc (Wedding) | page-level |
| Category | text | asc (Bags) | desc (Veils …) | desc rows |
| Pkg Type | text (icon numeric) | asc | desc | icon-only |
| Buy Down Name | text (icon numeric) | asc | desc | icon-only (all blank; no buy downs at CWC) |
| Current Base Price | number (icon **alpha**) | asc ($0.00) | desc ($214.28, $207.00 …) | desc rows |
| Saved Base Price | number (icon alpha) | asc | desc | icon-only (all $0.00) |
| Buy Down Price, (unnamed) | — | not sortable (no link) | | |

## Vendors (`/Inventory/Vendors`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Vendors', level: 3 }) | heading "Vendors" [level=3] | title "Vendors" |
| Add | getByRole('link', { name: 'Add' }) | link " Add" → `/Inventory/Vendor/0` (group "Click \"Add\" to create a new Vendor") | not clicked |
| Code / Name | getByRole('textbox', { name: 'Code' }) / { name: 'Name' } | textbox "Code", textbox "Name" | |
| Account # | getByRole('spinbutton', { name: 'Account #' }) | spinbutton "Account #" | **a number input although account numbers are alphanumeric** (`CIN0027`, `MD6447`) → letters cannot be typed (OBS) |
| Active? | getByRole('combobox', { name: 'Active?' }) | Active (default), Inactive, Both | |
| Search / Clear Filter / Export Grid | getByRole('button', { name: 'Search' }) / 'Clear Filter' / 'Export Grid' | buttons | Export not clicked |
| Grid Options | getByRole('button', { name: /Vendors Grid Options/ }) | button " Vendors Grid Options " | |
| Letter bar | getByRole('navigation').getByRole('button', { name: 'A', exact: true }) | navigation → buttons All, 0-9, A … Z | same widget as Super User listing |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Account Number/ }) }) | caption "Vendor Search"; visible columnheaders **Name, Account Number, Phone Number, City, State** (saved Grid Options); the full header set (Code, Created At, Updated At, Billing Email, Billing Note, Shipping Email, Shipping Note) appears only until the options load | anchor on a column that is always shown |
| Grid request | `POST /Inventory/VendorsData` | network | < 1 s |
| Empty (initial / nothing yet) | getByRole('cell', { name: 'There are no vendors in the system yet.' }) | cell | shown on load until the first response (flash) |
| Empty (no match) | getByRole('cell', { name: 'There are no vendors matching your search.' }) | cell | Name `zzzz-no-such`; pager text empty |

### Grid GRID-INV-07 Vendors (2026-12-11 ~12:05 UTC, 143 active vendors)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Name (default asc) | text | desc (Wilton Industries, Inc. …) | asc (1st Class Bridal Veils …) | both |
| Account Number | text | asc (blanks first) | desc (MNMC00833, MD6447, MD0001, CIN0027 …) | desc rows |
| Phone Number | text | asc (blanks) | desc (954-…, 949-…, 917-…) | desc rows |
| City | text | asc (blanks) | desc (York, York, Woodside …) | desc rows |
| State | text | asc (blanks) | desc (WI, WI, WA, VA …) | desc rows |
Hidden by Grid Options (not probed): Code, Created At, Updated At, Billing Email, Billing Note, Shipping Email, Shipping Note (all had sort links in the initial header).

## Departments & Categories (`/Inventory/Departments`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Departments & Categories', level: 3 }) | heading [level=3] | title "Departments & Categories" |
| Tabs | getByRole('tab', { name: 'Departments' }) / getByRole('tab', { name: 'Sub Category' }) | tablist → tab "Departments", tab "Sub Category" | |
| Departments → Add | getByRole('tabpanel').getByRole('link', { name: 'Add' }) | link " Add" → `/Inventory/Department/0` | not clicked |
| Departments → Department | getByRole('combobox', { name: /^Department/ }) | combobox "Department Department" | doubled name |
| Departments → Active | getByRole('combobox', { name: /^Active/ }) | combobox "Active Active" (Both, Active [default], Inactive) | doubled name; **`#active-filter` and `#dept-filter` ids are duplicated in the page** (hidden associate dialog) — never use those ids |
| Departments → Search / Reset / Export Data | getByRole('button', { name: 'Search' }) / 'Reset' / 'Export Data' | buttons; Search disabled until the lookups load | Export not clicked |
| Departments grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Registers Available' }) }) | caption "Department Search"; columnheaders Department Name (default sort), Active, # Categories, Registers Available | loads on page open (9 active) |
| Departments request | `POST /Inventory/DepartmentsGridData` | network | < 1 s |
| Departments empty (initial flash) | cell "There are no departments in the system yet." | cell | shown before the first response |
| Departments empty (no match) | getByRole('cell', { name: 'There are no departments matching your search.' }) | cell | Department Bakery + Active Inactive |
| Sub Category → Add | getByRole('group', { name: 'Click "Add" to create a new Sub Category' }).getByText('Add') | generic "Add" | **no role** (Departments Add is a link) |
| Sub Category → Sub Category | getByRole('combobox', { name: 'Sub Category' }) | combobox (Select Sub Category, Circle White, Class Fees) | |
| Sub Category → Active | — unnamed combobox (Both, Active [default], Inactive) | combobox (no name) | |
| Sub Category → Search / Reset | buttons " Search", " Reset" | | **no Export Data on this tab** |
| Sub Category grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^# Associated Categories/ }) }) | caption "Sub Category Search"; columnheaders Sub Category Name (default), Active, # Associated Categories, (unnamed: pencil button) | row edit button has **no name** (icon `fa-pencil`) |
| Sub Category request | `POST /Inventory/SubCategoryGridData` | | |
| Sub Category empty (no match) | getByRole('cell', { name: 'There are no sub categories matching your search.' }) | cell | Active = Inactive |

**Not present vs 10-INV-DPT-01:** filters **Name** and **Category**, and a page-level **Associate with Category** button (an
associate dialog exists hidden in the DOM — Department/Category selects and an "Associate" grid — reached from a row, not opened).
**Export Data** exists only on the Departments tab.

### Grid GRID-INV-08 Departments (2026-12-11 ~12:06 UTC, 9 rows)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Department Name (default asc) | text | desc (Wedding, Seasonal, Misc …) | asc (Bakery, Cake …) | both |
| Active | text | asc | desc | icon-only (all Active) |
| # Categories | number | asc (1, 1, 2, 2, 4 …) | desc (42, 21, 19 …) | both |
| Registers Available | text | asc | desc | icon-only (all "001, 002, 003") |

### Grid GRID-INV-09 Sub Category (2 rows)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Sub Category Name (default asc) | text | desc (Class Fees, Circle White) | asc | both |
| Active | text | asc | desc | icon-only |
| # Associated Categories | number | asc (0, 1) | desc (1, 0) | both |
| (unnamed edit column) | — | not sortable | | |

## Inventory Snapshot (`/Inventory/InventoryValueBatch`, tech_user CWC — reached from the side list)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Inventory Snapshot', level: 3 }) | heading [level=3] | title "Inventory Snapshot" |
| Batch Details | getByRole('group', { name: 'Batch Details' }) | group "Batch Details" | |
| Auto Batch Frequency | getByRole('textbox', { name: 'Auto Batch Frequency' }) | textbox [disabled] (empty at CWC) | read-only display |
| Last Batch / Date Created | getByText('Last Batch:') / getByText('Date Created:') | paragraphs | values empty at CWC |
| Create Snapshot | getByRole('button', { name: 'Create Snapshot' }) | button | **not clicked** (data-changing) |
| BatchId / Total Weighted Avg Cost Value / Start Date / End Date | getByRole('textbox', { name: 'BatchId' }) / 'Total Weighted Avg Cost Value' / 'Start Date' / 'End Date' | named textboxes | **no Location filter** for CWC |
| Search / Reset | getByRole('button', { name: 'Search' }) / 'Reset' | Search disabled until loaded | Reset clears inputs, **keeps the sort** |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Total Weighted Average Cost Value/ }) }) | caption "Inventory Snapshot Search"; columnheaders Status, Opened Date/Time, Closed Date/Time, BatchId, Total Weighted Average Cost Value | loads on open (53 batches); rows clickable |
| Grid request | `POST /Report/InventoryValueBatchData` | network | note the **Report** controller |
| Row selection → PDF | getByRole('button', { name: 'Save PDF' }) / getByRole('button', { name: 'Email PDF' }) + iframe preview | buttons appear **after a row is clicked** | not clicked (download / real e-mail) |
| Empty (initial flash) | cell "There are no Inventory Snapshots." | cell | before the first response |
| Empty (no match) | getByRole('cell', { name: 'There are no Inventory Snapshots using your search.' }) | cell | BatchId `999999` |

Data notes (CWC): last batch closed 03/01/2025; batches 1–53 monthly from 10/2020; values are negative (accounting style `($7,814,945.83)`).

### Grid GRID-INV-10 Inventory Snapshot (2026-12-11 ~12:07 UTC, 53 rows)
| Column | Type | First click | Second click | Row check |
|---|---|---|---|---|
| Status | text (icon numeric) | asc | desc | icon-only (all Closed) |
| Opened Date/Time | date-time | asc (10/23/2020 …) | desc (02/01/2025 …) | both |
| Closed Date/Time | date-time | asc | desc (03/01/2025 …) | both |
| BatchId | number (icon alpha, but numeric order: 53, 52 … / 1, 2 …) | asc | desc | both |
| Total Weighted Average Cost Value | number (accounting negatives) | asc (($7,814,945.83) …) | desc ($0.00, ($879.97) …) | both |
Default order on load: newest batch first (BatchId 53), **no sort icon shown** until a header is clicked.

## Physical Inventory (`/Inventory/PhysicalInventories`, tech_user CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Physical Inventory', level: 3 }) | heading [level=3] | title "Physical Inventory" |
| Add | getByRole('group', { name: 'Click "Add" to create a new Physical Inventory' }).getByRole('button', { name: 'Add' }) | button " Add" | not clicked |
| Physical Inventory # / Description | getByRole('textbox', { name: 'Physical Inventory #' }) / { name: 'Description' } | named textboxes | |
| Status | getByRole('combobox', { name: 'Status' }) | All [default], Open, Closed, Pending Commit | |
| Open / Close Date Search Range | getByRole('textbox', { name: 'Open Date Search Range' }) / { name: 'Close Date Search Range' } | named textboxes (date-range pickers) | one range input each (not From/To pairs) |
| Search / Reset / Export Grid | getByRole('button', { name: 'Search' }) / 'Reset' / 'Export Grid' | buttons | Export not clicked |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Physical Inventory #/ }) }) | caption "Physical Inventory"; columnheaders Physical Inventory #, Description, Status, Open Date (default sort icon), Close Date, Report — all with sort links | |
| Grid request | `POST /Inventory/GetPhysicalInventories` | network | |
| Empty (nothing yet) | getByRole('cell', { name: 'There are no physical inventory in the system yet.' }) | cell | on load **and** after Search: CWC has no physical inventories |

GRID-INV-11: sort **blocked** — no rows at CWC (unblock: one physical inventory in CWC or Evolve).

## Sub-modules not enabled for CWC (tech_user, direct URL)

| Route | Result | Locator |
|---|---|---|
| `/Inventory/Manufacturers` | title "Manufacturers"; h2 "Manufacturers" + text "This module is not activated. Please call for more details!" + "(814) 288-5034, option 1;"; no inputs, no grid | getByRole('heading', { name: 'Manufacturers', level: 2 }), getByText('This module is not activated. Please call for more details!') |
| `/Inventory/LocationQuantities` | title "Support"; h2 "This option is not valid for current user."; no inputs | getByRole('heading', { name: 'This option is not valid for current user.', level: 2 }) |
| `/Inventory/NoSuchPage` | HTTP 404, ASP.NET "Server Error in '/' Application. The resource cannot be found." (OBS-002) | — |

## master_retailer (Distribu-HQ) — Products and Location Quantities (sub-retailer stock)

Login: master_retailer lands on **Select a Company** → `getByRole('row', { name: /dishq/ }).getByText('Select', { exact: true })`
(press Alt+P first to hide MiniProfiler) → `/` "My Pomodo Dashboard".

### Products (`/Inventory/Products`, HQ)
| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Department | getByRole('combobox', { name: /^Department/ }) | combobox **"Department Manufacturer"** | the Manufacturer `<label for>` points at the Department select (D3 still present) |
| Manufacturer | filterGroup.getByRole('combobox').filter({ has: page.getByRole('option', { name: 'Select Manufacturer' }) }) | combobox (**no name**), options Select Manufacturer, Alpine Industries, Amazon, Bagcraft, Boardwalk … | label generic "Manufacturer" not associated |
| Categories (multi, default) | getByRole('button', { name: 'Categories:' }) | button "Categories:" [disabled] "Select Categories" | HQ starts in **Multi-Category** mode (no single Category select) |
| Sub Category / Product Type / Package Type / Active? | getByRole('combobox', { name: 'Sub Category' }) … { name: 'Active?' } | named | Product Type has **no Kit** option at HQ |
| Qty on Hand | getByRole('spinbutton', { name: /^Qty on Hand/ }) | spinbutton "Qty on Hand Qty on PO/Transfer/Return" | Qty Committed, Qty on PO/Transfer/Return: unnamed spinbuttons |
| Price | getByRole('spinbutton', { name: 'Price' }) | spinbutton "Price" | **no Tax Group, Automatic Discount, Vendor Reorder # filters at HQ** |
| Search | getByRole('group', { name: 'Enter filter data then click "Search"' }).getByRole('button', { name: 'Search' }) | button " Search" | **scope to the filter group**: unscoped `{ name: 'Search' }` also matches "Product Search Grid Options" (strict-mode violation seen on Location Quantities) |
| Grid columns (HQ saved options) | — | Item Code, Description, Department, Category, Sub Category, **Manufacturer**, Product Type, Pkg Type, Active, Qty on Hand, Qty Committed, PO/Transfer/Return Qty, **Avg Price** | before the options load the header also shows Sub Type, Qty Available, Avg Weighted Average Cost, Email Low Stock |
| Search error | getByText('Unexpected error while fetching product data.') | toast `.toast-error` | **every HQ search fails**: `POST /Inventory/ProductsData` returns `Success:false` after **≈30.2 s** (no filter, and Item Code `150399`); grid stays on "Click search to find the matching products." |

### Location Quantities (`/Inventory/LocationQuantities`, HQ)
| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Location Quantities', level: 3 }) | heading [level=3] | |
| Filters | getByRole('textbox', { name: 'Item Code' }), 'Description'; getByRole('combobox', { name: /^Department/ }) ("Department Manufacturer"); button "Categories:" (Select Categories); combobox "Sub Category", "Product Type", "Package Type"; spinbutton "Qty on Hand"; unnamed spinbutton (Qty Committed) | | no Active?, no Manufacturer select (label only) |
| Search | getByRole('group', { name: 'Enter filter data then click "Search"' }).getByRole('button', { name: 'Search' }) | button " Search" | unscoped name is ambiguous (see above) |
| Clear Filter / Export Grid / Multi-Category | buttons " Clear Filter", " Export Grid", " Multi-Category" | | |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Evolve Qty on Hand' }) }) | columnheaders after options load: Item Code, Description, Department, Category, Sub Category, Product Type, Pkg Type, **Distribu-Houston Qty on Hand, Distribu-Houston Qty Committed, Evolve Qty on Hand, Evolve Qty Committed, Distribu-HQ Qty on Hand, Distribu-HQ Qty Committed** | sub-retailer stock columns for **Evolve** and **Distribu-Houston** are present (premise confirmed at header level) |
| Empty (before search) | getByRole('cell', { name: 'Click search to find the matching products.' }) | cell | |
| Search error | getByText('An unexpected error occurred while fetching the location quantities products grid data.') | toast `.toast-error` | `POST /Inventory/LocationQuantitiesProductsGridData` → `Success:false` after **≈30.2 s**, 3/3 attempts (no filter ×2, Item Code `150399`); the grid keeps "Click search…" → **sub-retailer quantities cannot be viewed today** |

Screenshots: `screenshots/2026-12-11-inv-hq-location-quantities-search-error.png`, `screenshots/2026-12-11-inv-hq-products-search-error.png`.

### Other HQ pages (master_retailer)
| Page | Result | Locator / evidence |
|---|---|---|
| Price Check/Change `/Inventory/PriceCheck` | title "Support"; h2 "This option is not valid for HQ"; side list only | getByRole('heading', { name: 'This option is not valid for HQ', level: 2 }) |
| Vendors `/Inventory/Vendors` (not in HQ menu) | title "Support"; h2 "This option is not valid for HQ"; no inputs, no table | same heading |
| Physical Inventory `/Inventory/PhysicalInventories` (not in HQ menu) | h2 "Physical Inventory" + "This module is not activated. Please call for more details!" | getByRole('heading', { name: 'Physical Inventory', level: 2 }), getByText('This module is not activated. Please call for more details!') |
| **Buy Down/Price Changes** `/Inventory/BuyDown` (**listed in the HQ menu**) | h2 "Buy Down/Price Changes" + "This module is not activated. Please call for more details!" — no Bulk Edit, no filters, no grid | getByRole('heading', { name: 'Buy Down/Price Changes', level: 2 }) — menu entry leads to a not-activated page |
| Product Quick Add, Purchase Orders, Departments & Categories, Inventory Transfers | open normally (h3 = page name) | |

### Manufacturers (`/Inventory/Manufacturers`, HQ)
| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Manufacturers', level: 3 }) | heading [level=3] | |
| Add | getByRole('link', { name: 'Add' }) | link " Add" → `/Inventory/Manufacturer/0` | not clicked |
| Name / Code | getByRole('textbox', { name: 'Name' }) / { name: 'Code' } | named textboxes | |
| Active? | getByRole('combobox', { name: 'Active?' }) | Active [default], Inactive, Both | |
| Search / Reset | getByRole('button', { name: 'Search' }) / 'Reset' | | |
| Letter bar | getByRole('navigation').getByRole('button', { name: 'All' }) | navigation → All, 0-9, A … Z | |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Code/ }) }) | caption "Manufacturer Search"; columnheaders Name (default asc), Code, Active; Name cell is a link → `/Inventory/Manufacturer/<id>` | loads on open |
| Grid request | `POST /Inventory/ManufacturersData` | | |
| Empty (no match) | getByRole('cell', { name: 'There are no Manufacturers matching your search.' }) | cell | Name `zzzz-no-such` (capital M in "Manufacturers") |

GRID-INV-12 Manufacturers: Name default asc → desc (Zoro, Zenex, X …) → asc ✓ rows both; Code asc (2071073, 3465-Pakman, 6476, ALP-…) → desc (Zoro - 18301848, Zenex …) ✓ rows both; Active asc → desc icon-only (all Yes).

### Inventory Transfers (HQ, 4 rows, all "Out To Evolve")
GRID-INV-05 verified here: default Date Created desc (visible icon `fa-sort-amount-desc`). Transfer # (sorted as text, icon alpha; 14-digit
timestamps so text = numeric order) asc → desc ✓; Requested By asc → desc ✓ rows; Date Created asc → desc ✓; Date Completed icon-only (blank);
Number of Products asc (0, 1, 36, 2193) → desc ✓ numeric; Reference, Custom Transfer Reference icon-only (blank); Status, Type, Direction
icon-only (Pending / Out / To); Transferring To/From asc (Evolve … Evolve Wholesale) → desc ✓. Hidden by Grid Options: Expected Transfer Date, Notes.
The 2 unnamed trailing headers seen at CWC are not rendered at HQ.

### Inventory Snapshot (HQ) — sub-retailer stock value
| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Location filter | getByRole('combobox', { name: 'Location' }) | combobox "Location": Select Location, Distribu-HQ, Distribu-Houston, Evolve | HQ only (CWC has none) |
| Grid | as CWC + columnheader "Location" | Status, Opened Date/Time, **Location**, Closed Date/Time, BatchId, Total Weighted Average Cost Value | 114 batches across the 3 locations |
Location = **Evolve** + Search → 42 Evolve batches (e.g. BatchId 42, $8,314.83); sorting by Location shows **Distribu-Houston** rows (asc)
and Evolve rows (desc) → HQ **can** view sub-retailer snapshot values for Evolve and Distribu-Houston.
GRID-INV-10 (HQ): Location asc (Distribu-Houston …) → desc (Evolve …) ✓ page-level; BatchId asc → desc ✓.

## sub_retailer_1 (Evolve) — lands on the dashboard; Inventory via side list
### Landing page `/Inventory/Index` (Evolve)
11 links (snapshot): Products, Price Check/Change, Purchase Orders, Inventory Transfer In/Out, Buy Down/Price Changes, Vendors,
Manufacturers, Departments & Categories, Inventory Snapshot, Physical Inventory, **Location Quantities**. No Product Quick Add.
Locators as for the other roles: getByRole('link', { name: '<page name>' }) inside the Inventory list.

| Page | Result (2026-12-11) | Notes |
|---|---|---|
| Products `/Inventory/Products` | Search works: `POST /Inventory/ProductsData` 12.1 s, "Showing 1 - 10 of 972"; columns Item Code, Description, Department, Category, Sub Category, Product Type, Pkg Type, Active, Qty on Hand, Qty Committed, PO/Transfer/Return Qty, Price, Tax Group | same filter locators as CWC (`inventory-products.locators.md`) |
| Physical Inventory `/Inventory/PhysicalInventories` | 1 row: "080322 · Physical Inventory · Open · 08/04/2022 · Reconciliation Report"; "Showing 1 - 1 of 1" | GRID-INV-11 still unverifiable (needs >= 2 rows) |
| Location Quantities `/Inventory/LocationQuantities` | h3 "Location Quantities"; grid headers include **Distribu-HQ, Distribu-Houston and Evolve** Qty on Hand / Qty Committed (sub-retailer sees sibling locations); Search → `POST /Inventory/LocationQuantitiesProductsGridData` fails after ≈32.0 s (`Success:false`), grid stays "Click search to find the matching products." | same failure as at HQ (INV-D2) |

Location Quantities (Evolve) locators — same as HQ:
| Element | Recommended Playwright locator | Snapshot evidence |
|---|---|---|
| Filter group | getByRole('group', { name: 'Enter filter data then click "Search"' }) | group |
| Search | filterGroup.getByRole('button', { name: 'Search' }) | button "Search" (scope to the group; "Product Search Grid Options" also matches /Search/) |
| Sub Category | getByRole('combobox', { name: 'Sub Category' }) | combobox |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Item Code/ }) }) | columnheaders as listed above |
| Initial / error state | getByRole('cell', { name: 'Click search to find the matching products.' }) | cell |

## Automation-stage verification (2026-12-11, tech_user CWC, Playwright MCP)

Added by `/write-automation` for locators the exploration did not record.

| Page / element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Departments → Sub Category tab → Active (unnamed) | getByRole('tabpanel').getByRole('combobox').filter({ has: page.getByRole('option', { name: 'Inactive' }) }) | combobox (no name): Both, Active [selected], Inactive | count 1 with the Sub Category tab open (the Sub Category select has no "Inactive" option) |
| Departments → range labels | getByText(/Showing\s+\d+\s+-\s+\d+\s+of\s+\d+/).filter({ visible: true }) | "Showing 1 - 2 of 2" (visible) + "Showing 1 - 9 of 9" (hidden Departments tab) | **both tabs keep a pager in the DOM**: an unfiltered range label is a strict-mode violation → DataGridComponent reads only the visible label |
| Inventory Snapshot → Start Date / End Date | getByRole('textbox', { name: 'Start Date' }) / { name: 'End Date' } + date picker | textbox; **typed text is ignored** (fill() leaves it empty, key-by-key typing is replaced by today's date) | pick the date in the picker |
| Date picker (bootstrap-datepicker) | getByRole('table').filter({ has: page.getByRole('columnheader', { name: '«' }) }).filter({ visible: true }) | table → row "« December 2026 »" (columnheaders "«", "December 2026", "»"); month view: columnheader "2026", cell with month texts Jan … Dec; day cells "1" … "31" | day / month / year views are separate tables (hidden ones stay in the DOM). Title click → month view, « → previous year, getByText('Jan', { exact: true }) → day view, getByRole('cell', { name: '15', exact: true }) (use days 13–22: unique in a 6-week view). The view mode persists while the page is open → pick on a freshly loaded page |
| Inventory Snapshot → date-range semantics | — | Start 01/15/2024, End 06/15/2024 → BatchId 41–44 (opened 02/01–05/01/2024, closed 03/01–06/01/2024), "Showing 1 - 4 of 4" | a batch is listed when Opened ≥ Start **and** Closed ≤ End; request `StartDate=2024-01-14T18:00:00.000Z` (local midnight) |
| Inventory Snapshot → cell dates | — | "10/01/2024 10:45:03 am" | lower-case am/pm |
| Products → Categories after selection | getByRole('button', { name: 'Categories:' }) | button "Categories: Selected 2" (text "Select Categories") | the names of the chosen categories are **not** shown, only the count; Department Cake → modal "Showing 1 - 10 of 35"; Baking Cups + Boxes + Search → "Showing 1 - 10 of 73", Category column Boxes … |
| Products → Grid Options toggle state | getByRole('group', { name: 'Default Options (Click "Save" to remember the settings for future)' }).getByRole('button', { name: 'Show Vendor' }) → class | class `btn active toggle-active` (on) / `btn toggle-inactive` (off) | 2026-12-11 off: Show Vendor, Show Vendor Re-order Number, Show Sub Type, Show Qty Available, Show Weighted Average Cost, Show Email Low Stock. Panel toggle exposes `aria-expanded="false"` on load |
| Product Quick Add / Price Check → Full Product Search | getByRole('button', { name: /Full Product Search/ }) | `aria-expanded="false"` on load on both pages | the panel's Search button is hidden (role query count 0) until expanded; Price Check renders no grid cell until expanded, Quick Add shows "Click search to find the matching products." already |
| Search buttons (filter panels) | getByRole('button', { name: /^\W*Search\W*$/ }) | button " Search" | anchored: "Full Product Search" / "Product Search Grid Options" also contain "Search" |
| Grid loading overlay (all Knockout grids, e.g. Inventory Snapshot) | page.locator('div.loading[data-bind*="activelyFetching"]').filter({ visible: true }) — CSS justified: no role, name or text | DOM 2026-12-11 13:41 UTC (triage RUN-20261211T131159): `<div class="loading" data-bind="visible: activelyFetching">`, `position:absolute` inside the grid's `panel panel-default`, next to the table; `display:block` during the on-load `InventoryValueBatchData` request, `none` after it and after a header click has finished | **intercepts pointer events while a grid request runs** (SNP-05 header clicks timed out on it). DataGridComponent.waitUntilIdle() waits for count 0 before a header click and the sort poll ignores rows while it is shown. A second `div.loading` without data-bind (page-wide `ajax-loader hidden`) is not used |

## Automation-stage verification (2026-12-21, tech_user CWC, Playwright MCP)

| Page / element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Products → before Search | grid.getByRole('cell', { name: 'Click search to find the matching products.' }) | header row + one message row, no data rows | 02-INV-PRD-02 |
| Products → Active column cells | grid column "Active" (cell inner text) | cell text **"Active"** / **"Inactive"** (plain text, no icon / title) | Active? = Active → "Showing 1 - 10 of 4313"; Inactive → 67; Both → 4380 (= 4313 + 67) |
| Products → aborted `ProductsData` (route abort) | — | **no toast / alert, loading overlay `div.loading[data-bind*="activelyFetching"]` stays visible, Search button stays `disabled`** (> 30 s, also after the route is removed); grid keeps "Click search…" | live finding for 02-INV-PRD-18 (not drafted); expected recoverable error not shown |
| Products → Description `<script>alert(1)</script>` | getByText('Unexpected error while fetching product data.') | `ProductsData` 200 `Success:false` + error toast; no dialog; page stays on Products | request validation rejects the value |
| Products → Description `' OR 1=1` | — | `ProductsData` 200 `Success:true`, 0 rows (grid shows "Click search…", cf. BUG-007); no toast | |
| Purchase Orders → Reference | getByRole('textbox', { name: 'Reference', exact: true }) | textbox "Reference" (count 1) | `<script>alert(1)</script>` + Search → `PurchaseOrdersData` 200 `Success:false`, toast **"Input is not valid"**, no dialog, previous rows stay |

## Product record by ID (2026-12-29, Playwright MCP, read-only)

| Page / element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| `/Inventory/Product/691678` as Distribu-HQ | getByRole('heading', { name: /^Item:/, level: 2 }) | heading "Item: DCPT600 \| Center Pull Towel … \| (Each:1)" | title "Product"; data request `POST /Inventory/ProductData/{id}` |
| Item Code / Item Description / Extended Description | getByRole('textbox', { name: 'Item Code*' / 'Item Description' / 'Extended Description', exact: true }) | textbox "Item Code*": DCPT600 | tab Basic Details |
| Same ID as CWC | getByRole('alert').getByText('Failed to find product by ID') | heading "Item: \| \| (:1)", blank fields | `ProductData` 200 `Success:false`, `Entity:null`; the `.ajax-loader` overlay never disappears (> 60 s, 2/2), so do not wait for idle |
| `/Inventory/PurchaseOrder/92964` as CWC | getByRole('heading', { name: 'This option is not valid for current user.', level: 2 }) | title "Support", no inputs or tables | CWC's own PO (137459) opens on the same route |
| Same PO as Distribu-HQ | getByRole('heading', { name: 'This option is not valid for HQ', level: 2 }) | title "Support" | HQ lists POs of its retailers but cannot open them |
| Same PO as Evolve (owner, PO # 2011) | getByRole('heading', { name: 'Purchase Order', exact: true, level: 2 }) | heading + filled form | title "Purchase Orders" |
| Products → Description `a<b` (CWC) | getByRole('alert').getByText(/Unexpected error/i) | toast "Unexpected error while fetching product data." | BUG-DRAFT-031 |

## Automation-stage verification (2027-01-01, tech_user CWC, Playwright MCP; nothing saved)

### Add Product (`/Inventory/Product/0`, title "Product")

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Item Code / Item Description | getByRole('textbox', { name: 'Item Code*' / 'Item Description', exact: true }) | textbox "Item Code*", textbox "Item Description" | `maxlength="35"` each |
| Department | getByRole('combobox', { name: 'Department', exact: true }) | combobox "Department" | options load late: Choose Department, Bakery, Cake, … |
| Category | getByRole('combobox', { name: /^Category/ }) | combobox "Category Tax Group" | name polluted by the Tax Group label; filled after a Department is chosen |
| Active | getByRole('tabpanel').getByRole('button', { name: /Active$/ }) | button " Active" | on: class `active toggle-active`, off: `toggle-inactive` (no aria-pressed) |
| Save & Continue / Save / Cancel | getByRole('tabpanel').locator('a').filter({ hasText: /^Save$/ }) … | generic "Save & Continue", "Save", "Cancel" | CSS `a` justified: `<a>` without href has no role and the hint text repeats the words in `<strong>`. Save and Cancel go to `/Inventory/Products` |
| Unsaved-change prompt | — | `window.onbeforeunload` while `ko.trackedItems.IsDirty()` | native "Leave site?" dialog (CD-5) |

### Vendor (`/Inventory/Vendor/0` and `/Inventory/Vendor/<id>`, title "Vendor")

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: /^Vendor:/, level: 3 }) | heading "Vendor:" (new) / "Vendor: QA-AUTO-INV002-V2" (record) | |
| Vendor Name / Vendor Code | getByRole('textbox', { name: 'Vendor Name' / 'Vendor Code' }) | textbox | `maxlength="50"` |
| Active | getByRole('tabpanel').locator('a').filter({ hasText: /^\W*Active$/ }) | generic " Active" | CSS `a` justified: `<a>` without href; same toggle classes as Product |
| Save & Continue / Save / Cancel | as on Product | generic | `POST /Inventory/SaveVendorData`; Save shows no message (CD-6) |
| Vendors → row link | grid.getByRole('link', { name: <vendor name>, exact: true }) | link → `/Inventory/Vendor/<id>` | |
| Vendors → Code / Account # / Active? / Export Grid | getByRole('textbox', { name: 'Code', exact: true }), getByRole('spinbutton', { name: 'Account #' }), getByRole('combobox', { name: 'Active?' }), getByRole('button', { name: /^\W*Export Grid\W*$/ }) | same roles / names | |

### Product Quick Add, "Multiple PK Type"

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Step 2 Department / Category | getByRole('combobox').filter({ has: page.getByRole('option', { name: 'Select Department' / 'Select Category' }) }).filter({ visible: true }) | combobox (no name) with that placeholder option | |
| Step 2 Item Description | getByRole('textbox', { name: 'Item Description', exact: true }) | textbox | `maxlength="140"` (code units); 141 typed → 140 kept |
| Step 2 Next | getByRole('button', { name: /^\W*Next\W*$/ }) | button " Next" | sends `ValidateQuickAddProductData` and `QuickAddProductsData`; creates nothing |
| Step 3 row | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Base Price' }) }).getByRole('row') | columnheaders Item Code (Bar Code), Item Description, Base Price, Vendor, Vendor Cost, Vendor Reorder Number | cells hold unnamed inputs: 2 textboxes (code, name), spinbutton Base Price, combobox Vendor, spinbutton Vendor Cost, textbox |
| Step 3 Save Products | getByRole('button', { name: 'Save Products' }) | button "Save Products" | `SaveQuickAddProductData`, then `AddQuickAddProductsToVendor`; Vendor needs a Vendor Cost |
