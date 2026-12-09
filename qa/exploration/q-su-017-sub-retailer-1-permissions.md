# Q-SU-017 — Why does `sub_retailer_1` see only Home and Support at Evolve?

Read-only live inspection · 2026-12-09 (~10:44–10:49 UTC) · Playwright MCP · BASE_URL `qa.pomodocloud.com`
Nothing was saved: no Save / Save Modules / Save & Add / persisting toggle was clicked. The one user dialog
opened (HQ user) was closed with **Cancel**. Filter changes (Active = Both, User Name = "tech") only run searches.
No credential values are recorded here. Accounts are named by role key / persona only.

## Short answer

| Question | Finding |
|---|---|
| Company assignment | `sub_retailer_1` has **one** company: Select a Company grid row **Code `diswh` / Name `Evolve`**. After Select the user menu reads **"Tech Support Evolve"**. The account is the Pomodo "Tech Support" persona (login e-mail on the pomodosoftware.com domain, `tech.<company-code>` pattern). It is the Evolve tech account. |
| User record in Evolve? | **No.** Super User → Evolve (284) → Users lists only **Joe Arteaga** and **Amit Rama** (also with Active = Both; User Name "tech" gives "There are no users matching your search."). As `sub_retailer_1`, Configuration → Users at Evolve **fails to load**: alert **"An unexpected error occurred."** and the grid shows "There are no users for this organization yet." (`POST /Retailer/GetEmployees/284?Configuration=true` returns HTTP 200 with `{"Success":false,"Message":"An unexpected error occurred."}`, same after a retry with Search). The same endpoint for 284 works for super_user. |
| Missing user permissions? | **Could not be read. There is no user record for this account to inspect.** Tech Support accounts are **not** company employee records anywhere: the Distribu-HQ Tech Support account (`master_retailer`) is also absent from HQ's Users list (Tami Arteaga, Joe Arteaga, Shane Stevens [inactive]), yet it has the full navbar *Home, Reports, Customers, Inventory, Orders, Configuration, Support*. The same is true at CWC (REQ-RBAC-013). So "user-level permissions" (Menu Roles, etc.) **do not explain** the Evolve navbar for a tech account. |
| More likely cause (needs dev/PO confirmation) | Something in Evolve's company/tenant data breaks the server for this tech login: `/Inventory/Index` returns **HTTP 500** with the title **"Value cannot be null.<br>Parameter name: source"** (a null collection on the server) and `GetEmployees/284` fails for this login only. Also, on `/Admin/Details/284` the Sub company's **HQ Retailer** combobox shows **"Select a Master"** (no HQ is linked). Distribu-Houston (283) shows the same, and Distribu-HQ's Sub Retailers list has none selected (drift-report row, 2026-12-09). So the HQ→Sub link that "Sub of Distribu-HQ" assumes is **not set in the UI**. |
| Change that would grant the operational modules | For a **tech** account there is **no per-user control in the UI**. Company modules are already ON (see below). Candidate fixes, **not applied**: (a) Super User → `/Admin/Details/284` → Details tab → **HQ Retailer** → choose **Distribu-HQ** → **Save** (and/or Distribu-HQ → **Sub Retailers** → select **Evolve** → **Save**). This is unverified as the cause and needs QA/PO approval because it changes shared data. (b) Dev check of the server-side tech-user ↔ Evolve mapping behind the "source is null" error. If QA instead wants Evolve covered by a **non-tech** user record, the controls to grant are listed in "User-record controls" below. |

## Step log

### 1. Company assignment — role `sub_retailer_1`
- Login → `/Account/SelectRetailer`, title "Select a Company". `table` → columnheader "Code", "Name"; **single row**:
  cell "Select", cell "diswh", cell "Evolve", cell "".
- Before login-related clicks the MiniProfiler panel was hidden with Alt+P. Select → `/`, title "My Pomodo Dashboard".
- Navbar (snapshot): link "Home", link "Support", user-menu link `User Image Tech Support Evolve`.
  User menu items: the login e-mail (link "#"), link "Profile" → `/Manage/Index`, link "Sign out".
- `/Manage/Index` (title "My Profile"): First Name **Tech**, Last Name **Support**, Email = login e-mail.
- Home shows only heading "Good Night Tech Support" and link " Dashboard" → `/Home/Dashboard`.
- `/Inventory/Index` → **HTTP 500**, document title "Value cannot be null.<br>Parameter name: source" (re-confirmed).

### 2. Super User view of Evolve — role `super_user`
- `/Admin/Details/284`, heading "Evolve". **Users** tab (tabpanel): group "Allotted Users" (spinbutton "Number of Allotted Users" = 9),
  filter group (textbox "First Name", "Last Name", "User Name", spinbutton "User Number", combobox
  "Web Login Enabled POS Login Enabled Active Enabled?", unnamed POS / Active comboboxes, listbox "Roles" + button "Select Roles",
  button " Search", button " Reset"), grid columns Last Name / First Name / User Name / User Number / Roles.
  - Rows (Active and Both): **Arteaga, Joe** (No. 1, roles AR, Accounting, Admin, Associate Manager, Cashier, … Shipping Rep) and
    **Rama, Amit** (No. 2, Customers, Price Check, Products, Purchase Order, Sales Rep). "Showing 1 - 2 of 2".
  - User Name = "tech" → "There are no users matching your search." **The `sub_retailer_1` account does not appear.** The tab has
    no "tech users" or "show all logins" filter, so it cannot show this account.
  - No user detail was opened here (the SU grid opens an editable form; not needed).
- **Modules** tab (state read from the `active` class, no clicks on items):
  Core Modules: Customers ON, Inventory ON, Orders ON, Warehouse off ·
  Company Control: Company Details, Locations, Taxes, Tender Types & Credit Cards, Accounting, Accounts Receivable ON; Pomodo Gift Cards off ·
  User Control: Users ON, Custom Data Users* off ·
  Inventory: Departments & Category, Products, Vendors, Purchase Orders, Inventory Transfer In/Out, Manufacturers ON ·
  Order/Sales Control: Order Entry ON · Customer Control: Customer Custom Data ON · Support: 6 items ON.
  → Company-level modules are **not** the blocker.
- **Details** tab: textbox "Company Code *" = diswh, combobox "Company Type * HQ Retailer" = **Sub**, Status buttons " Enabled" and
  " Active" both active. Label "HQ Retailer" + **unnamed combobox** selected **"Select a Master"** (no HQ chosen). Distribu-Houston (283)
  shows the same. Not changed.

### 3. Evolve Configuration → Users — role `sub_retailer_1` (Evolve selected)
- `/Configuration/Employees` loads (title "Users", heading "Users" [level=3]). The Configuration sidebar is visible even though the navbar has no
  Configuration entry. It shows Company Control, User Control (link "Users ", link "Custom Data Employees "), Report & Receipt Control,
  Order/Sales Control, Customer Control, Product & Inventory Control, Shipping & Delivery Control, Pomodo POS Control, and
  **Tech Control** (the icon has the title "Only visible to Tech Users"). This means the session **is treated as a Tech User**.
- link " Add User" and text "Number of Allotted Users: 9" are shown. The grid cell reads "There are no users for this organization yet." and
  alert **"An unexpected error occurred."** appears (button "×"). Retry with button " Search" gives the same error.
- **The signed-in account's record could not be found or opened.** Active, Enable Web Login, User Roles, Menu Roles, Specific Roles,
  Special Permissions and Home Page were **not determinable** for it.
- Screenshot: `qa/exploration/screenshots/2026-12-09-q-su-017-evolve-users-unexpected-error.png`.

### 4. Distribu-HQ Configuration → Users — role `master_retailer`
- Login lands directly on `/` (no Select a Company). Navbar: Home, Reports, Customers, Inventory, Orders, Configuration, Support,
  user menu "Tech Support Distribu-HQ".
- `/Configuration/Employees` → `GetEmployees/282` succeeds. Rows (Active = Both): Arteaga Tami (tarteaga@evolvewhs…, Active, Web Yes),
  Arteaga Joe (joe.arteaga@distribu…, Active, Web Yes), Stevens Shane (Inactive, Web No). User Name "tech" → no match.
  **HQ does not list or manage the Evolve tech account, and the HQ tech account has no record of its own either.**
- Screenshot: `qa/exploration/screenshots/2026-12-09-q-su-017-hq-tech-support-navbar-users.png`.

### 5. Tech_user (CWC) contrast
- Not re-run live. The existing observation REQ-RBAC-013 (CWC tech user not listed among the 7 company users, yet sees the full navbar) is
  consistent with step 4, so no further contrast was needed.

## User-record controls (snapshot-verified 2026-12-09, role `master_retailer`, HQ user "Tami Arteaga", opened read-only, closed with Cancel)

Dialog heading "User Details: <username>" [level=4]; tabs **Details**, **Cloud User Roles/Permissions**, **Home Widgets**
(no "POS User Options" tab at HQ). Footer buttons **Save**, **Save & Add**, **Cancel**; header button **Close**.

| Area | Labels (exact) | Locator notes |
|---|---|---|
| Details → group "Pomodo Cloud Logon" | Username (paragraph), Cloud Password ("- Managed by User"), toggle **Enable Web Login** | toggle is a cursor-pointer generic (no role) → `getByRole('group', { name: 'Pomodo Cloud Logon' }).getByText('Enable Web Login')` |
| Details → group "Cloud and POS" | toggle **Active** | generic, no role |
| Details → group "Home Page " | button "Show Dashboard on home page", button " Show Quick Links on home page" | buttons; state via icon only |
| Roles tab → group "User Roles" | Admin, Manager, Associate Manager, Sales Rep, Shipping Rep, Cashier, Purchasing | generics, no role |
| Roles tab → group "Menu Roles" | **Customers, Products, Reporting, Purchase Order** | generics, no role |
| Roles tab → group "Specific Roles" | Accounting ("Requires the Reports role."), Price Change, Price Check, AR, Edit Physical Inventory, Commit Physical Inventory, Cloud Credit Cards, Cloud Credit Card Transaction Report, Edit Time Clock, Print Bar Code | table rows; 2nd cell = "Included in …" hint |
| Roles tab → group "Special Permissions" | note "Users must have at least one role in order to use special permissions."; group "Orders": Only Show My Orders, Allow Manual Discount On Order, Allow Changing Customer Price Level on Cloud Order, Allow Changing Customer Payment Term on Cloud Order; group "Customers": Allow Editing Account Numbers for Existing Customers; group "Purchase Orders": Allow Purchase Order Imports; group "Inventory": Allow Kit Price/Cost Changes, Allow User to Edit Other User's Line-Item on Transfer | `getByRole('group', { name: 'Orders' }).getByRole('button', { name: /Only Show My Orders/ })` |

For a **non-tech** Evolve user, the likely grant (mapping unconfirmed, Q-RBAC-001) is **Details → Active** + **Enable Web Login**;
**User Roles → Admin** (or Manager); **Menu Roles → Customers, Products, Reporting, Purchase Order**. Nothing was changed.

## Classification
- **Requirement drift / needs QA–PO decision:** the premise "navbar is controlled by user-level permissions" does not hold for Tech Support
  accounts. They have no user record at CWC, HQ or Evolve. Evolve's Sub company has **no HQ Retailer** selected (also Distribu-Houston),
  and Distribu-HQ selects no Sub Retailers.
- **Suspected defect (not drafted, per instructions):** for `sub_retailer_1` at Evolve, `GetEmployees/284` returns
  `Success:false "An unexpected error occurred."` and `/Inventory/Index` returns 500 "Value cannot be null. Parameter name: source".
  Both work for other logins on comparable companies.
- **Observations:** OBS-012 (error shown next to a misleading empty state), OBS-013 (GetEmployees JSON includes `PasswordHash` /
  `SecurityStamp` keys, which were empty in the sample).
- **Accessibility note:** the "HQ Retailer" combobox on `/Admin/Details/<id>` has no accessible name (label not associated). Same pattern as OBS-005.

## Not determined
- The actual Menu Roles, Specific Roles and Special Permissions of the `sub_retailer_1` account. No record is visible in any UI reachable read-only.
- Whether linking Evolve to Distribu-HQ (HQ Retailer) would fix the 500 and the navbar. This needs a stateful test with approval.
- How the server decides a login is a "Tech User" for a company (no UI for it was found in the Super User portal: navbar Home / Options / Global Settings).
- `tech_user` (CWC) was not re-checked live in this session.
