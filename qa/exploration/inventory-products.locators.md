# Locators — Inventory › Products  (`/Inventory/Products`)   · verified 2026-12-09 via Playwright MCP · role: tech_user (Cake & Wedding Cottage) · re-verified 2026-12-11

> Re-verified 2026-12-11 (Slice 6): filter bar, buttons and Grid Options locators unchanged. The grid columns follow the
> **saved** Product Search Grid Options, which changed since 2026-12-09 (Vendor, Vendor Re-order Number, Sub Type, Qty
> Available, Weighted Average Cost and Email Low Stock are off at CWC). Current columns, the sort sweep (GRID-INV-01) and
> the Distribu-HQ / Evolve findings are in `inventory.locators.md`.

Representative **data grid + filter bar + modal** for the shared components (`src/components/data-grid.component.ts`,
`src/components/filter-bar.component.ts`, `src/components/modal.component.ts`). Read-only: nothing saved.

## Page and filter bar

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page title | getByRole('heading', { name: 'Products', level: 3 }) | heading "Products" [level=3] | document title "Products" |
| Add | getByRole('link', { name: 'Add' }) | link " Add" → `/Inventory/Product/0` (inside group "Click \"Add\" to create a new Product") | a link, not a button |
| Filter group | getByRole('group', { name: 'Enter filter data then click "Search"' }) | group "Enter filter data then click \"Search\"" | scope all filters to this group |
| Item Code | getByRole('textbox', { name: 'Item Code' }) | textbox "Item Code" | Enter in this field runs Search |
| Description | getByRole('textbox', { name: 'Description' }) | textbox "Description" | |
| Department | getByRole('combobox', { name: /^Department/ }) | combobox "Department Tax Group" | **accessible name is "Department Tax Group"** — the Tax Group `<label for>` points at `#dept-filter` (suspected defect, see drift). `getByLabel('Department')` works (substring) |
| Category (single) | getByRole('combobox', { name: 'Category', exact: true }) | combobox "Category" | options load after a Department is chosen |
| Categories (multi) | getByRole('button', { name: 'Categories:' }) | button "Categories:" text "Select Categories" | appears after **Multi-Category**; disabled until a Department is selected |
| Sub Category | getByRole('combobox', { name: 'Sub Category' }) | combobox "Sub Category" | |
| Product Type | getByRole('combobox', { name: 'Product Type' }) | combobox "Product Type" | options: Select Item Type, Standard, **Kit**, Non-Inventory, Auto-Return |
| Package Type | getByRole('combobox', { name: 'Package Type' }) | combobox "Package Type" | options: Select Package Type, Each |
| Active? | getByRole('combobox', { name: 'Active?' }) | combobox "Active?" | Active (default), Inactive, Both — use as the "filters loaded" wait target |
| Qty on Hand | getByRole('spinbutton', { name: /^Qty on Hand/ }) | spinbutton "Qty on Hand Qty on PO/Transfer/Return" | name polluted by a second label (`for` collision) |
| Qty Committed | `#qty-committed-filter` (CSS) | spinbutton (no name) | **CSS justified:** label `for="qty-committed"` targets no element → no accessible name |
| Qty on PO/Transfer/Return | `#qty-on-order-filter` (CSS) | spinbutton (no name) | **CSS justified:** its label `for` points at `#qty-on-hand-filter` |
| Price | getByRole('spinbutton', { name: 'Price' }) | spinbutton "Price" | |
| Tax Group | getByRole('combobox').filter({ has: page.getByRole('option', { name: 'Select Tax' }) }) | combobox (no name) with option "Select Tax" | no accessible name (its label points at Department); filtered by its placeholder option instead of CSS |
| Automatic Discount | getByRole('combobox', { name: 'Automatic Discount' }) | combobox "Automatic Discount" | |
| Vendor Reorder # | getByRole('textbox', { name: 'Vendor Reorder #' }) | textbox "Vendor Reorder #" | company custom field (`custom-field-493`), CWC-specific |
| Search | getByRole('button', { name: 'Search' }) | button " Search" | icon glyph prefix → substring match |
| Clear Filter | getByRole('button', { name: 'Clear Filter' }) | button " Clear Filter" | resets all inputs **and** Multi-Category back to single Category; grid keeps its last result |
| Export Grid | getByRole('button', { name: 'Export Grid' }) | button " Export Grid" | not clicked (download) |
| Multi-Category | getByRole('button', { name: 'Multi-Category' }) | button "Multi-Category" (label "Category Search Option:") | toggles Category select ↔ "Select Categories" picker |

**Not present for CWC:** a **Manufacturer** filter and a standalone **Select Categories** button (it only appears
after Multi-Category). Additional filters vs the TC: Qty on Hand, Qty Committed, Qty on PO/Transfer/Return, Price,
Tax Group, Automatic Discount, Vendor Reorder #.

## Grid Options (inline collapsible panel — not a modal)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Toggle | getByRole('button', { name: 'Product Search Grid Options' }) | button " Product Search Grid Options " [expanded] | inside an h4; `expanded` state exposed |
| Options group | getByRole('group', { name: 'Default Options (Click "Save" to remember the settings for future)' }) | group "Default Options (Click \"Save\" to remember the settings for future)" | |
| Column toggle (example) | getByRole('button', { name: 'Show Description' }) | button " Show Description" | 20 toggles: Show Description, Show Department, Show Category, Show Sub-Category, Show Vendor, Show Vendor Re-order Number, Show Product Type, Show Package Type, Show Active, Show Sub Type, Show Qty on Hand, Show Qty Committed, Show PO/Transfer/Return Qty, Show Qty Available, Show Price, Show Weighted Average Cost, Show Tax Group, Show Auto Discount, Show Email Low Stock, Show Vendor Reorder # — **on/off state is only an icon** (no aria-pressed) |
| Save | getByRole('group', { name: /^Default Options/ }).getByRole('button', { name: 'Save' }) | button " Save" | persists a user/company preference — not clicked |

## Data grid

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Grid caption | getByText('Product Search', { exact: true }) | generic "Product Search" | |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Item Code' }) }) | table | |
| Sortable header | getByRole('columnheader', { name: 'Item Code' }).getByRole('link') | columnheader "Item Code" → link "Item Code" (`#`) | every header except "Sub Type" is a sort link |
| Row item-code link | getByRole('row').getByRole('link', { name: '<item code>' }) | link "899414113020" → `/Inventory/Product/479791` | rows are also clickable (`cursor=pointer`) |
| Empty (before search) | getByRole('cell', { name: 'Click search to find the matching products.' }) | cell "Click search to find the matching products." | |
| Empty (no match) | getByRole('cell', { name: 'There are no products matching your search.' }) | cell "There are no products matching your search." | |
| Pager page link | getByRole('link', { name: '2', exact: true }) | link "1".."5" (`#`) | five page numbers shown |
| Pager next/last | — | link "" ×2 | **no accessible name**; use CSS on the pager container if needed (justify) |
| Range label | getByText(/^Showing \d+ - \d+ of \d+$/) | generic "Showing 1 - 10 of 4313" | 10 rows per page; CWC has 4313 active products |

Grid columns (CWC `tech_user`, saved preference): Item Code, Description, Department, Category, Sub Category, Primary Vendor,
Vendor Re-order Number, Product Type, Pkg Type, Sub Type, Active, Qty on Hand, Qty Committed, PO/Transfer/Return Qty,
Qty Available, Price, Weighted Average Cost, Tax Group, Automatic Discount Name, Email Low Stock.

## Modal: Select Categories (Bootstrap `.modal`)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Dialog | getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Select Categories' }) }) | dialog (unnamed) + heading "Select Categories" [level=4] | **no accessible name** (no aria-labelledby), no aria-modal |
| Header close | dialog.getByRole('button', { name: '×' }) | button "×" | |
| Name filter | dialog.getByRole('textbox') | textbox (unnamed, label "Name") | label not associated |
| Search / Reset | dialog.getByRole('button', { name: 'Search' }) / { name: 'Reset' } | button " Search", button " Reset" | |
| Uncheck Selected Items | dialog.getByRole('button', { name: 'Uncheck Selected Items' }) | button "Uncheck Selected Items" | |
| Select All | dialog.getByRole('button', { name: 'Select All' }) | button "Select All" | |
| Letter bar | dialog.getByRole('navigation').getByRole('button', { name: 'C', exact: true }) | navigation → buttons All, 0-9, A..Z | same widget as the Super User letter bar |
| Row Select | dialog.getByRole('row', { name: /Baking Cups/ }).getByRole('button', { name: 'Select' }) | row → cell "Baking Cups", button "Select" | |
| Confirm | dialog.getByRole('button', { name: /^Add Selected Categories \(\d+\)$/ }) | button "Add Selected Categories (0)" | counter in the name |
| Close | dialog.getByRole('button', { name: 'Close' }) | button "Close" | |

## Reusable components seen
- **Filter bar pattern:** `group "Enter filter data then click \"Search\""` + Search / Clear Filter buttons with icon-glyph prefixes.
- **Grid pattern:** table with sort links in headers, pager links (numbers + 2 unnamed icon links), "Showing X - Y of N".
- **Bootstrap modal pattern:** `dialog` with h4 title, × button, footer buttons; **Escape does not close** it (verified).
- **Collapsible options panel** (h4 > button with `expanded`).
- MiniProfiler panel top-left (see `select-a-company.locators.md`).

## States captured
- Filters load asynchronously (~4–5 s of chained XHRs: GetDepartmentsAndCategories … GetAutomaticDiscountDropDown);
  the first snapshot only had **Item Code**. Wait for `combobox "Active?"` before interacting.
- Before Search: one cell "Click search to find the matching products."
- Search with defaults: "Showing 1 - 10 of 4313".
- Item Code `QA-AUTO-NOMATCH-ZZZ` + Enter: "There are no products matching your search."
- Screenshot: `qa/exploration/screenshots/2026-12-09-products-select-categories-dialog.png`.
