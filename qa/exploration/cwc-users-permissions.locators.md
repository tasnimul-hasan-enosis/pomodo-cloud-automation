# Locators — CWC Configuration → User Control → Users + user dialog (`/Configuration/Employees`)   · verified 2026-12-10 via Playwright MCP · role: tech_user

Read-only. The `non_tech_user` record ("Cathy C", User Number 5) was opened, its four tabs were clicked, and the dialog was closed
with **Cancel**. No toggle, Save, Save & Add, Select All / Deselect All was clicked. Selection state was read from the class
(`toggle-active` = on / `toggle-inactive` = off) — the app exposes no aria-pressed / aria-checked.

## Users page

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Users', level: 3 }) | heading "Users" [level=3] | document title "Users" |
| Add User | getByRole('link', { name: 'Add User' }) | link " Add User" (href `#`) | inside group 'Click "Add" to create a new User' |
| Allotted users | getByText(/Number of Allotted Users: \d+/) | generic "Number of Allotted Users: 20" | |
| First Name filter | getByRole('textbox', { name: 'First Name' }) | textbox "First Name" | |
| Last Name filter | getByRole('textbox', { name: 'Last Name' }) | textbox "Last Name" | |
| User Name filter | getByRole('textbox', { name: 'User Name' }) | textbox "User Name" | |
| User Number filter | getByRole('spinbutton', { name: 'User Number' }) | spinbutton "User Number" | |
| Web Login Enabled filter | getByRole('combobox', { name: /^Web Login Enabled/ }) | combobox "Web Login Enabled POS Login Enabled Active" (Yes / No / Both [selected]) | label collision: the accessible name concatenates three labels |
| POS Login Enabled filter | **CSS** `page.getByText('POS Login Enabled', { exact: true }).locator('..').getByRole('combobox')` | combobox (no name) (Yes / No / Both [selected]) | no accessible name (label not associated) — scoped via its visible label |
| Active filter | **CSS** `page.getByRole('group', { name: 'Enter filter data then click "Search"' }).getByText('Active', { exact: true }).locator('..').getByRole('combobox')` | combobox (no name) (Active [selected] / Inactive / Both) | same reason |
| Roles filter | — | **not present** at CWC | TC 04-RBAC-USR-01/02 list a **Roles** filter (seen only in the Super User Users tab) |
| Search | getByRole('button', { name: 'Search' }) | button " Search" | |
| Reset | getByRole('button', { name: 'Reset' }) | button " Reset" | |
| Grid | getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'User Number' }) }) | table | columns: "Last Name ", "First Name", "User Name", "User Number", "Active", "Web Login Enabled", "POS Login Enabled", "Last Activity Time(Web)" |
| Non-tech user row | getByRole('row', { name: /Cathy/ }) | row → cell "C", cell "Cathy", cell (username), cell "5", "Active", "Yes", "Yes", last activity | click a cell to open the dialog |
| Pager | getByText(/Showing \d+ - \d+ of \d+/) | generic "Showing 1 - 7 of 7" | 7 active users; the Tech Support login is not listed |

## User dialog

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Dialog | getByRole('dialog') | dialog (no accessible name) | no aria-label / aria-labelledby → scope by the heading: `page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: /^User Details:/ }) })` |
| Heading | getByRole('heading', { name: /^User Details:/, level: 4 }) | heading "User Details: <username>" [level=4] | |
| Close (×) | getByRole('dialog').getByRole('button', { name: 'Close' }) | button "Close" | header |
| Tabs | getByRole('tab', { name: 'Details' }) / 'Cloud User Roles/Permissions' / 'POS User Options' / 'Home Widgets' | tab "Details", tab "Cloud User Roles/Permissions", tab "POS User Options", tab "Home Widgets" | selected tab exposes `expanded` |
| Save | getByRole('dialog').getByRole('button', { name: 'Save', exact: true }) | button "Save" | not clicked |
| Save & Add | getByRole('dialog').getByRole('button', { name: 'Save & Add' }) | button "Save & Add" | not clicked |
| Cancel | getByRole('dialog').getByRole('button', { name: 'Cancel' }) | button "Cancel" | closes without saving |

### Details tab

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| First / Middle / Last | getByRole('group', { name: "User's Name" }).getByRole('textbox', { name: 'First' }) | group "User's Name" → textbox "First" / "Middle" / "Last" | |
| Last Modified / User Number | getByRole('group', { name: 'User Details' }) | group "User Details" → "Last Modified:", "User Number:" | text only |
| Contact fields | getByRole('group', { name: 'User Contact Information' }).getByRole('textbox', { name: 'Phone' }) | textbox "Phone", "Cell Phone", "Email", "Other", "Address Line 1", "Address Line 2", "City", "State", "Zip" | `Email` also exists on other pages — always scope to the group |
| Username | getByRole('group', { name: 'Pomodo Cloud Logon' }).getByRole('paragraph') | paragraph (username) | read-only |
| Cloud Password | getByRole('group', { name: 'Pomodo Cloud Logon' }).getByText('- Managed by User') | text "- Managed by User" | no password field for tech users |
| Enable Web Login | **CSS** `page.getByRole('group', { name: 'Pomodo Cloud Logon' }).locator('a', { hasText: 'Enable Web Login' })` | generic [cursor=pointer] "Enable Web Login" | `<a class="btn … toggle-active">` without href → no role, **not focusable**. State: `toHaveClass(/toggle-active/)`. Cathy = **on** |
| Active | **CSS** `page.getByRole('group', { name: 'Cloud and POS' }).locator('a', { hasText: 'Active' })` | generic [cursor=pointer] "Active" | same pattern. Cathy = **on** |
| Home Page buttons | getByRole('button', { name: 'Show Dashboard on home page' }) / getByRole('button', { name: 'Show Quick Links on home page' }) | button "Show Dashboard on home page", button " Show Quick Links on home page" | Cathy: Dashboard off, Quick Links on |

### Cloud User Roles/Permissions tab

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| User Roles item | **CSS** `page.getByRole('group', { name: 'User Roles' }).locator('a', { hasText: /^\s*Manager\s*$/ })` | group "User Roles" → generic [cursor=pointer] "Admin", "Manager", "Associate Manager", "Sales Rep", "Shipping Rep", "Cashier", "Purchasing" | `<a>` without href: **no role, not focusable** (Tab skips them). Exact-text regex needed: "Manager" ⊂ "Associate Manager" |
| Menu Roles item | **CSS** `page.getByRole('group', { name: 'Menu Roles' }).locator('a', { hasText: /^\s*Customers\s*$/ })` | group "Menu Roles" → "Customers", "Products", "Reporting", "Purchase Order" | same pattern |
| Specific Roles item | `page.getByRole('group', { name: 'Specific Roles' }).getByRole('row', { name: /^Price Change/ }).locator('a')` | group "Specific Roles" → table → row → cell "Price Change" + cell "Included in Admin, Manager, Associate Manager, Products" | 10 rows; 2nd cell = inclusion hint |
| Special Permissions note | getByRole('group', { name: 'Special Permissions' }).getByText('Users must have at least one role in order to use special permissions.') | text | |
| Special Permission | getByRole('group', { name: 'Orders' }).getByRole('button', { name: 'Only Show My Orders' }) | group "Orders" → button "Only Show My Orders", "Allow Manual Discount On Order", "Allow Changing Customer Price Level on Cloud Order"; group "Customers" → "Allow Editing Account Numbers for Existing Customers"; group "Purchase Orders" → "Allow Purchase Order Imports"; group "Inventory" → "Allow Kit Price/Cost Changes", " Allow User to Edit Other User's Line-Item on Transfer" | real buttons, focusable; state via class only. **CWC has no "Allow Changing Customer Payment Term on Cloud Order"** (Distribu-HQ has it) |

### POS User Options tab
- group "POS Logon Details": textbox "Point of Sale Login PIN" (hint "Please enter a 4-digit PIN"), button " Enable POS Login".
  - **Verified 2026-12-10 ~08:52 UTC (triage):** Enable POS Login → `getByRole('group', { name: 'POS Logon Details' }).getByRole('button', { name: 'Enable POS Login' })`
    (button "Enable POS Login", state only via class). Cathy C (User Number 5) = `toggle-inactive` (off), PIN textbox disabled (value "asdf"),
    grid column "POS Login Enabled" = No. The control is on the **POS User Options** tab, not on Details.
- group "Open Register Options": button "Disable Combined Total".
- group "POS Permissions": generics "Select All", "Deselect All" (no role); items (generic, cursor=pointer): Delete, Void, Abort, No Sale, Payout,
  Cash Adjustment, Manual Discounts, POS Reports, Open/Close, Returns, Admin, Price Change, Tax Override, Credit Card Options,
  Print Z on Close, Customer Payment, Allow Selling Product With $0 Price, Loyalty Point Change, Allow Weight Change, Check Gift Card Balance.
- group "Special POS User Options": Always Prompt for Price Change PIN, … Tax Override PIN, … Manual Discount PIN, … Loyalty Point Change PIN
  (generics), buttons "Always Prompt for Allow Weight Change PIN", "Enable Site Button 1/2/3", "Allow Changing Price Level at POS".

### Home Widgets tab
- group "POS Widgets": buttons "Show Register Info", "View Details/Edit" [disabled], "Show Denomination Breakdown" [disabled], "Show Today's POS Audit".
- group "Sales Widgets": "Show Today's Sales Total", "Show Today's Top Sellers", group "..." → "Show Favorite Categories Sold" + unnamed [disabled] button.
- group "Other Widgets": "My Time Clock". Note text "User roles do not apply when assigning Widgets", button " Help".

## Reusable components seen
- MiniProfiler panel (OBS-003); Configuration sidebar (9 sections incl. Tech Control).
- Toggle pattern used across the app: `<a class="btn btn-default toggle-active|toggle-inactive">` without href (Super User Modules, Status, user roles). No role, no keyboard access, state only by class.

## States captured
- `non_tech_user` ("Cathy C") baseline 2026-12-10: Enable Web Login **on**, Active **on**; User Roles **Manager** only; Menu Roles **none**;
  Specific Roles **none**; Special Permissions **Allow User to Edit Other User's Line-Item on Transfer** only; Home Page Quick Links on.
- Keyboard: from tab "Cloud User Roles/Permissions", Tab goes POS User Options → Home Widgets → Only Show My Orders …: all User/Menu/Specific
  role items are skipped.
- Screenshot: `qa/exploration/screenshots/2026-12-10-rbac-cwc-user-roles-permissions-tab.png`.
