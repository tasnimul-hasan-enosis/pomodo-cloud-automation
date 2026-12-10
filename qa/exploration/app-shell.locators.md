# Locators — App shell: navbar, user menu, Home tiles, Dashboard, signed-out Welcome  (`/`, `/Home/Dashboard`, `/Manage/Index`)   · verified 2026-12-10 via Playwright MCP · roles: tech_user, non_tech_user, master_retailer, sub_retailer_1, sub_retailer_2, super_user

Target components: `src/components/navbar.component.ts`, `src/components/user-menu.component.ts`,
`src/pages/home.page.ts`, `src/pages/welcome.page.ts`.

## Navbar (all retailer roles)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Navbar root | getByRole('navigation') | navigation (unnamed) | only one navigation landmark per page |
| Logo / home link | — (not targeted; use the **Home** link instead) | link (no name) → `/` | logo link has **no accessible name** (OBS-005) |
| Home | getByRole('navigation').getByRole('link', { name: 'Home', exact: true }) | link "Home" → `/` | active item is rendered bold/underlined (screenshot 375) |
| Reports | getByRole('navigation').getByRole('link', { name: 'Reports' }) | link "Reports" → `/MyHub/Index` | CWC, Distribu-HQ |
| Customers | getByRole('navigation').getByRole('link', { name: 'Customers' }) | link "Customers" → `/Customers/Index` | |
| Inventory | getByRole('navigation').getByRole('link', { name: 'Inventory' }) | link "Inventory" → `/Inventory/Index` | |
| Orders | getByRole('navigation').getByRole('link', { name: 'Orders', exact: true }) | link "Orders" → `/Orders/Index` (Distribu-HQ, Evolve, Houston) **or** dropdown toggle link "Orders" → `#` (CWC) | **2026-12-10:** when the CWC dropdown is open the exact name matches **2** links (toggle + child) — see "Orders dropdown" below |
| Virtual Terminal | getByRole('navigation').getByRole('list').getByRole('list').getByRole('link', { name: 'Virtual Terminal' }) | link "Virtual Terminal" → `/VirtualTerminal/ProcessCCTransaction` | CWC only; **inside the Orders dropdown** since SETUP-01 (re-verified 2026-12-10) |
| Configuration | getByRole('navigation').getByRole('link', { name: 'Configuration' }) | link "Configuration" → `/Configuration/Index` | |
| Support | getByRole('navigation').getByRole('link', { name: 'Support' }) | link "Support" → `https://sites.google.com/pomodosoftware.com/pomodo-resources/home` | external — **out of scope (QA 2026-12-10)**, do not automate |
| Hamburger (narrow viewport) | getByRole('navigation').getByRole('button', { name: 'Toggle navigation' }) | button "Toggle navigation" → [expanded] after click | shown at **768 px and 375 px** (re-verified 2026-12-10); hidden at 1440 px. Menu expands in place, items keep the same link names; the expanded panel has its own scroll bar at 375×812 (user sub-menu below the fold) |

Navbar item list (exact order) observed 2026-12-09 **before** SETUP-01/02:
- `tech_user` (CWC): Home, Reports, Customers, Inventory, Virtual Terminal, Configuration, Support, user menu.
- `sub_retailer_1` (Evolve) after Select: Home, Support, user menu.
- Post-setup lists: see `super-user-company-detail.locators.md` → "SETUP verification".

## User menu

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Toggle | getByRole('navigation').getByRole('link', { name: /^User Image / }) | link "User Image Tech Support Cake & Wedding Cottage" (img "User Image" + text "Tech Support Cake & Wedding Cottage") | accessible name = "User Image " + "<First Last> <Company>"; assert the text via `getByText('Tech Support Cake & Wedding Cottage')` scoped to the navbar |
| Signed-in e-mail | toggle's sibling list → getByRole('link', { name: <user e-mail> }) | link "<user e-mail>" → `#` | shown with the account's stored casing (e.g. `@PomodoSoftware.com`), not the `.env` casing — compare case-insensitively |
| Profile | getByRole('link', { name: 'Profile' }) | link "Profile" → `/Manage/Index` | page title "My Profile" (verified) |
| Sign out | getByRole('link', { name: 'Sign out' }) | link "Sign out" → `javascript:document.getElementById('logoutForm').submit()` | lands on `/` signed-out Welcome page (not `/Account/Login`) |

## Home (`/`, signed in)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('My Pomodo Dashboard') | Page Title: My Pomodo Dashboard | **not a visible heading** |
| Date/time heading | getByRole('heading', { level: 4 }) matching /^[A-Z][a-z]+day, [A-Z][a-z]+ \d{1,2}(st\|nd\|rd\|th), \d{1,2}:\d{2}:\d{2} (AM\|PM)$/ | heading "Wednesday, December 9th, 4:30:26 AM" [level=4] | ticks every second; time is in the **company's** timezone (CWC 4:30 AM vs Evolve 3:29 AM at ~09:30 UTC) |
| Greeting | getByRole('heading', { level: 3 }) | heading "Good Night Tech Support" [level=3] (strong) | "Good <Morning/Afternoon/Evening/Night> <First Last>" |
| Tile: Dashboard | getByRole('link', { name: 'Dashboard' }) | link " Dashboard" → `/Home/Dashboard` | names start with an icon glyph — use substring match (default `exact: false`) |
| Tile: Purchase Orders | getByRole('link', { name: 'Purchase Orders' }) | link " Purchase Orders" → `/Inventory/PurchaseOrders` | |
| Tile: Product Quick Add | getByRole('link', { name: 'Product Quick Add' }) | link "  Product Quick Add" → `/Inventory/ProductQuickAdd` | |
| Tile: POS Z Reports | getByRole('link', { name: 'POS Z Reports' }) | link " POS Z Reports" → `/MyHub/ZReports` | |
| Tile: User Configuration | getByRole('link', { name: 'User Configuration' }) | link "  User Configuration" → `/Configuration/Employees` | |

Tiles observed 2026-12-09 before setup: CWC `tech_user` = Dashboard, Purchase Orders, Product Quick Add, POS Z Reports,
User Configuration; Evolve = Dashboard only.

## Signed-out Welcome (`/` without session — landing after Sign out)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Welcome to Your Pomodo Cloud!', level: 1 }) | heading "Welcome to Your Pomodo Cloud!" [level=1] | |
| Login link | getByRole('link', { name: 'Login' }) | link "Login" → `LOGIN_PATH` | text "Login ›" |
| Support Site | getByRole('link', { name: 'Support Site' }) | link "Support Site" | |
| Main Site | getByRole('link', { name: 'Main Site' }) | link "Main Site" | |
| Version | getByText(/^Version: /) | generic "Version: 1.0.7.1" | useful for bug reports |

## Reusable components seen
- **MiniProfiler panel** top-left on every page (see `select-a-company.locators.md`); on desktop it overlaps the logo,
  on 375 px it overlaps the logo/hamburger area. Hide with `Alt+P` or block `**/mini-profiler-resources/**`.
- SignalR hub (`/signalr/hubs`) loads on every signed-in page (source of the connection overlay, see `overlays.locators.md`).
- Console noise on every signed-in page: "Permissions policy violation: unload is not allowed in this document" (bundles/commons)
  and HTTP 500 from `mini-profiler-resources/results` — filter these in console-error assertions.

## States captured
- Sign out → `/` Welcome page (title "Pomodo"), not the login form.
- Profile → `/Manage/Index`, title "My Profile".
- 375×812: hamburger "Toggle navigation" expands the full item list + user menu (`screenshots/2026-12-09-navbar-375-expanded.png`).

## Post-setup navbar (2026-12-09 ~09:41 UTC, after SETUP-01)
- `tech_user` (CWC): Home, Reports, Customers, Inventory, **Orders ▾** (dropdown: Orders → `/Orders/Index`, Virtual Terminal →
  `/VirtualTerminal/ProcessCCTransaction`), Configuration, Support, user menu. **Virtual Terminal is no longer top-level.**
- CWC Home tiles: Dashboard, **New Order** (href `#`), Purchase Orders, Product Quick Add, POS Z Reports, User Configuration.
- `sub_retailer_1` (Evolve): still Home, Support (SETUP-02 not effective — see `super-user-company-detail.locators.md`).
- Dropdown locators: see "SETUP verification" in `super-user-company-detail.locators.md`.

## Evolve after HQ enablement (2026-12-10 ~19:02 UTC) · verified via Playwright MCP · role: sub_retailer_1

Login goes straight to `/` (title "My Pomodo Dashboard"); **no Select a Company** page any more.

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Navbar items | getByRole('navigation').getByRole('link', { name: '<item>', exact: true }) | link "Home" → `/`, "Reports" → `/MyHub/Index`, "Customers" → `/Customers/Index`, "Inventory" → `/Inventory/Index`, "Orders" → `/Orders/Index`, "Configuration" → `/Configuration/Index`, "Support" → external | plain links (no Orders dropdown, no Virtual Terminal) |
| User menu | getByRole('navigation').getByRole('link', { name: /Tech Support Evolve/ }) | link "User Image Tech Support Evolve" | |
| Home tiles | getByRole('link', { name: '<tile>' }) | link " Dashboard" → `/Home/Dashboard`, "  New Order" → `#`, " Purchase Orders" → `/Inventory/PurchaseOrders`, " POS Z Reports" → `/MyHub/ZReports`, "  User Configuration" → `/Configuration/Employees` | names start with icon glyphs → substring match |

## Inventory landing (`/Inventory/Index`) · verified 2026-12-10 via Playwright MCP · role: sub_retailer_1

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page title | expect(page).toHaveTitle('Inventory') | Page Title: Inventory | |
| Heading | getByRole('heading', { name: 'Inventory', level: 3 }) | heading "Inventory" [level=3] | followed by "Welcome to the Pomodo Inventory Page! …" |
| Sidebar link (example) | getByRole('link', { name: 'Location Quantities' }) | link "Location Quantities " → `/Inventory/LocationQuantities` | |

Screenshot: `qa/exploration/screenshots/2026-12-10-q-su-017-sub-retailer-1-inventory-ok.png`.

## Slice 4 re-verification (2026-12-10 ~12:04–12:12 UTC) · verified via Playwright MCP · roles: tech_user, non_tech_user, master_retailer, sub_retailer_1, sub_retailer_2, super_user

Read-only. Entries below are **for reference only** — navbar entries and Home tiles are configured per company by the Super
User (QA decision 2026-12-10); automation iterates "for each entry shown" and checks the link → route mapping.

### Orders dropdown (CWC)

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Dropdown toggle | getByRole('navigation').getByRole('link', { name: 'Orders', exact: true }).first() | link "Orders" → `#` ([expanded] when open) | Bootstrap 3 dropdown: no `aria-expanded` until first opened, so `{ expanded: false }` does **not** match the closed toggle. `.first()` is safe: the toggle precedes its children in DOM order |
| Child: Orders | getByRole('navigation').getByRole('list').getByRole('list').getByRole('link', { name: 'Orders', exact: true }) | list → listitem → link "Orders" → `/Orders/Index` | nested list = dropdown menu; avoids the strict-mode clash with the toggle |
| Child: Virtual Terminal | getByRole('navigation').getByRole('list').getByRole('list').getByRole('link', { name: 'Virtual Terminal' }) | link "Virtual Terminal" → `/VirtualTerminal/ProcessCCTransaction` | |
| Keyboard | focus toggle → `Enter` opens (aria-expanded=true) → `ArrowDown` moves into the menu → `Escape` closes | — | verified |

### Active navbar item (Q-HOME-013)

| Element | Recommended Playwright locator | Evidence | Notes |
|---|---|---|---|
| Active item | expect(nav.getByRole('link', { name: 'Reports', exact: true })).toHaveClass(/selected-header-menu/) | DOM: `a.nav-link-item.selected-header-menu` (font-weight 700, underline) on `/MyHub/Index`; other items `a.nav-link-item` | **no `aria-current`** (OBS-018). Home is **not** marked on `/` |

### User menu by role (2026-12-10)

| Role | Toggle text (generic inside link) | Menu items (in order) |
|---|---|---|
| tech_user | "Tech Support Cake & Wedding Cottage" | e-mail link (`tech.cwc+test@PomodoSoftware.com`, stored casing), **Profile** → `/Manage/Index`, **Sign out** |
| non_tech_user | "Cathy C Cake & Wedding Cottage" | e-mail link, Profile, Sign out |
| master_retailer (after Select Distribu-HQ) | "Tech Support Distribu-HQ" | e-mail link, Profile, **Change Location/Company** → `/Account/SelectRetailer`, Sign out |
| master_retailer (before Select) | "Tech Support Select a Company" | — |
| sub_retailer_1 | "Tech Support Evolve" | e-mail link, Profile, Sign out (no Change Location/Company) |
| sub_retailer_2 | "Tech Support Distribu-Houston" | (not opened) |
| super_user | link "User Image Super User PomodoTech" | navbar Home → `/Admin/Index`, Options, Global Settings (SU shell, out of HOME scope) |

Locator for the toggle stays getByRole('navigation').getByRole('link', { name: /^User Image / }) (count = 1 verified for every
retailer role). Keyboard: focus → `Enter` opens → `ArrowDown` walks e-mail → Profile → Sign out → `Escape` closes.

### Home (`/`) — greeting and clock

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Date/time heading | getByRole('heading', { level: 4 }).first() + regex `/^[A-Z][a-z]+day, [A-Z][a-z]+ \d{1,2}(st\|nd\|rd\|th), \d{1,2}:\d{2}:\d{2} (AM\|PM)$/` | heading "Thursday, December 10th, 7:05:14 AM" [level=4] | moment format `"dddd, MMMM Do, LTS"` seeded from the server value `retailerTimeString` = **company (retailer) local time**, not the browser zone (browser was Asia/Dhaka; CWC showed US Eastern 7:05 AM, Evolve and Houston US Central 6:11 AM at 12:05–12:11 UTC) |
| Greeting | getByRole('heading', { level: 3 }).first() → toContainText('<First Last>') | heading [level=3] → strong "Good Morning Tech Support" | **race:** right after load the h3 holds only the name ("Tech Support", "Cathy C"); the "Good Morning/Afternoon/Evening/Night " prefix is added a moment later by the clock script → assert the name with `toContainText`, the prefix with an auto-retrying regex |

### Home tiles (2026-12-10)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Tile: New Order | getByRole('link', { name: 'New Order' }) | link "  New Order" → `#` (`a#ql-new-order.ql-tile`) | **click = `POST /Orders/CreateOrder {type:1}` → creates a real order** and opens `/Orders/Edit/<id>` (inline script, PC-3564). **Never click in read-only tests** (see proposed 03-HOME-TIL-08) |
| Tiles by company | — | CWC (tech_user, non_tech_user) and Distribu-HQ: Dashboard, New Order, Purchase Orders, Product Quick Add, POS Z Reports, User Configuration. Evolve, Distribu-Houston: same **without Product Quick Add** | reference only (dynamic per company) |
| Tile targets (tech_user) | — | Dashboard → `/Home/Dashboard` (title "My Pomodo Dashboard"), Purchase Orders → `/Inventory/PurchaseOrders` ("Purchase Orders", 1.2 s), Product Quick Add → `/Inventory/ProductQuickAdd` ("Product Quick Add"), POS Z Reports → `/MyHub/ZReports` ("Z Reports"), User Configuration → `/Configuration/Employees` ("Users") | all match REQ-HOME-018 |

### Dashboard (`/Home/Dashboard`, Q-HOME-019)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('My Pomodo Dashboard') + toHaveURL(/\/Home\/Dashboard$/) | Page Title: My Pomodo Dashboard | same title as `/` |
| Widget: sales | getByRole('heading', { name: "Today's Sales Total", level: 3 }) | heading "Today's Sales Total" [level=3] + table | data via `Home/GetSalesWidgetData` |
| Widget: audit | getByRole('heading', { name: "Today's Audit Info", level: 3 }) | heading [level=3] + generic "View Details" (cursor pointer, **no link/button role**) | `Home/GetAuditInfoWidgetData` |
| Widget: register | getByRole('heading', { name: 'Register Info', level: 3 }) | heading [level=3] + table | `Home/GetRegisterWidgetData` (~1.6 s) |
| Widget: top sellers | getByRole('heading', { name: "Today's Top Sellers", level: 3 }) | heading [level=3] + "View Details" generic | `Home/GetTopSellersWidgetData` (~1.4 s) |

The page script sets `showQuickLinksHomePage = true` on `/` and `false` on `/Home/Dashboard`: the user's home page is the Quick
Links tile view, the Dashboard tile opens the widget view (widgets come from the user's **Home Widgets** tab, see RBAC map).

### My Profile (`/Manage/Index`, Q-HOME-009) — read only, nothing edited

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('My Profile') | Page Title: My Profile | |
| Heading | getByRole('heading', { name: 'Personal Information', level: 2 }) | heading "Personal Information" [level=2] | |
| Side menu: Personal Information | getByRole('link', { name: 'Personal Information' }) | link → `/Manage/Index` | |
| Side menu: Change Password | getByRole('link', { name: 'Change Password' }) | link → `/Manage/ChangePassword` | |
| Read-only values | getByText('First Name') / 'Last Name' / 'Phone' / 'Email' | generic "First Name" + "Tech", "Last Name" + "Support", "Phone" (empty), "Email" + stored e-mail | display only |
| Value row (label + value) **(automation stage 2026-12-10 ~12:43 UTC)** | page.locator('.form-group').filter({ has: page.getByText('<label>', { exact: true }) }) → toContainText('<value>') | DOM `div.form-group` → `label.control-label` "First Name" + `span.form-control` "Tech"; rows "Last Name" + "Support", "Phone" + (empty), "Email" + "tech.cwc+test@PomodoSoftware.com" (count = 1 each, visible) | **CSS justified:** label and value are plain generics (the label's `for` targets a hidden edit input), no role ties them; `getByText('Support', { exact: true })` alone would also match the navbar "Support" link |
| Edit icon | — (no accessible name; generic [aria-hidden] with cursor pointer) | generic [aria-hidden] "" | not targeted; not clicked (OBS-005 pattern) |
| Change Password page | title "Change Password"; getByRole('heading', { name: 'Change Password', level: 2 }); getByRole('textbox', { name: 'Current password' }) / 'New password' / 'Confirm new password'; getByRole('button', { name: 'Change Password' }) | as named | **never submit** with shared accounts |

### Sign out (Q-HOME-008)
- `Sign out` → `POST /Account/LogOff` → `/` Welcome page (title "Pomodo", heading "Welcome to Your Pomodo Cloud!", link "Login").
  `.AspNet.ApplicationCookie` is deleted in the browser.
- Browser **Back** after signing out on `/Inventory/Index` → re-requests the page → `LOGIN_PATH?ReturnUrl=%2FInventory%2FIndex`
  (no cached protected content shown).
- **Replayed pre-logout auth cookie** (security probe, read-only): `/Customers/Index` → `/Account/SelectRetailer` ("Select a
  Company", shell navbar Home/Support, grid empty, toast "An unexpected error occurred.") instead of `LOGIN_PATH` → the auth
  ticket is still accepted after sign-out; only the server session (company context) is gone (OBS-017).
  Screenshot `qa/exploration/screenshots/2026-12-10-home-replayed-cookie-after-signout.png`.

### Viewports (Q-HOME-015)
- 768×1024: navbar collapses to the logo + **Toggle navigation**; expanded menu lists Home … Support + user menu; the Orders
  dropdown opens inline; Virtual Terminal reachable (`screenshots/2026-12-10-home-navbar-768-expanded.png`).
- 375×812: same; no horizontal scroll (scrollWidth = clientWidth = 360); expanded panel scrolls internally, Profile and
  Sign out visible after scrolling; MiniProfiler overlaps the first three item labels (`screenshots/2026-12-10-home-navbar-375-user-menu.png`).
- Desktop restored to 1440×900.

### Concurrent sessions (06-HOME-SES-04)
- `tech_user` signed in in the default context and in an isolated context (`ctxB`); context A then opened **Reports**
  (`/MyHub/Index`, "Pomodo Reports") — still signed in. Match.

### Load timings (Q-HOME-016, single run, QA, 2026-12-10)
- Sign-in POST → landing: 300–430 ms for every role (super_user 347 ms). Navbar landing pages: 150–280 ms (`load`).
- Slowest: Purchase Orders tile 1.2 s; Dashboard widgets up to 1.6 s (register widget). No numeric target exists.
