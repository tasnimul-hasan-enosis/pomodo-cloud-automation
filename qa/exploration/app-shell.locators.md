# Locators — App shell: navbar, user menu, Home tiles, signed-out Welcome  (`/`, `/Manage/Index`)   · verified 2026-12-09 via Playwright MCP · role: tech_user, sub_retailer_1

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
| Orders | getByRole('navigation').getByRole('link', { name: 'Orders' }) | (Distribu-HQ per discovery; CWC/Evolve after SETUP-01/02 — see `super-user-company-detail.locators.md` verification) | |
| Virtual Terminal | getByRole('navigation').getByRole('link', { name: 'Virtual Terminal' }) | link "Virtual Terminal" → `/VirtualTerminal/ProcessCCTransaction` | CWC only |
| Configuration | getByRole('navigation').getByRole('link', { name: 'Configuration' }) | link "Configuration" → `/Configuration/Index` | |
| Support | getByRole('navigation').getByRole('link', { name: 'Support' }) | link "Support" → `https://sites.google.com/pomodosoftware.com/pomodo-resources/home` | external |
| Hamburger (narrow viewport) | getByRole('button', { name: 'Toggle navigation' }) | button "Toggle navigation" | appears at 375 px; menu expands in place, items keep the same link names |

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
