/**
 * Reference data for qa/test-cases/home-navigation.test-cases.md (live values recorded 2026-12-10 in
 * qa/exploration/app-shell.locators.md, login.locators.md and retailer-module-pages.locators.md).
 *
 * Navbar entries and Home tiles are configured per company by the Super User (QA decision 2026-12-10):
 * the lists below are entry → route MAPPINGS, applied only to the entries shown — never "must exist" lists.
 */
export {
  COMPANIES,
  INACTIVE_ACCOUNT_MESSAGE,
  techSupportLabel,
} from '../multi-retailer/multi-retailer.data';

/** Navbar module entry → route and page title (REQ-HOME-012 / REQ-HOME-019). */
export const NAVBAR_ROUTES = [
  { entry: 'Reports', path: '/MyHub/Index', title: 'Pomodo Reports' },
  { entry: 'Customers', path: '/Customers/Index', title: 'My Customers' },
  { entry: 'Inventory', path: '/Inventory/Index', title: 'Inventory' },
  { entry: 'Orders', path: '/Orders/Index', title: 'Orders' },
  { entry: 'Configuration', path: '/Configuration/Index', title: 'Pomodo Configuration' },
] as const;

export type NavbarEntry = (typeof NAVBAR_ROUTES)[number]['entry'];

/** Virtual Terminal: item of the CWC "Orders" dropdown (since SETUP-01). */
export const VIRTUAL_TERMINAL = {
  dropdown: 'Orders',
  item: 'Virtual Terminal',
  path: '/VirtualTerminal/ProcessCCTransaction',
} as const;

/** Home tile → route (REQ-HOME-018). "New Order" is deliberately absent: it is never clicked. */
export const HOME_TILE_ROUTES = [
  { tile: 'Dashboard', path: '/Home/Dashboard' },
  { tile: 'Purchase Orders', path: '/Inventory/PurchaseOrders' },
  { tile: 'Product Quick Add', path: '/Inventory/ProductQuickAdd' },
  { tile: 'POS Z Reports', path: '/MyHub/ZReports' },
  { tile: 'User Configuration', path: '/Configuration/Employees' },
] as const;

export const NEW_ORDER_TILE = 'New Order';

/** Navbar entries compared between desktop and the collapsed menu (Support is out of QA scope). */
export const NAVBAR_ENTRIES = ['Home', ...NAVBAR_ROUTES.map((r) => r.entry)] as const;

/** User-menu toggle text "<First Last> <Company>" per role (app-shell.locators.md → "User menu by role"). */
export const USER_MENU_LABELS = {
  tech_user: 'Tech Support Cake & Wedding Cottage',
  non_tech_user: 'Cathy C Cake & Wedding Cottage',
  master_retailer: 'Tech Support Distribu-HQ',
  sub_retailer_1: 'Tech Support Evolve',
  sub_retailer_2: 'Tech Support Distribu-Houston',
} as const;

/** Display name of the shared CWC tech user (greeting, My Profile). */
export const TECH_USER_NAME = { first: 'Tech', last: 'Support' } as const;

/** Test data typed into the sign-in form (TC steps). */
export const SIGN_IN_DATA = {
  wrongPassword: 'QA-wrong-Pass-1',
  samplePassword: 'QA-Pass-123',
  partialEmail: 'qa-user@example.invalid',
  invalidEmail: 'qa-not-an-email',
  scriptPayload: '<script>alert(1)</script>',
} as const;

/**
 * Unknown e-mail for invalid-login checks (lockout safety, QA decision Q-HOME-005): unique per call,
 * `.invalid` TLD, never a real account.
 */
export const unknownEmail = (): string =>
  `qa-auto-nonexistent-${Date.now()}-${Math.floor(Math.random() * 1e6)}@example.invalid`;

/** "Keep me logged in" cookie lifetime (Q-HOME-004) and the tolerance of the expiry check. */
export const KEEP_LOGGED_IN_HOURS = 48;
export const COOKIE_EXPIRY_TOLERANCE_MINUTES = 10;

/** Narrow viewports of 02-HOME-NAV-19 (desktop chromium project + setViewportSize, Q-HOME-015). */
export const TABLET_VIEWPORT = { width: 768, height: 1024 } as const;
export const PHONE_VIEWPORT = { width: 375, height: 812 } as const;

/** Unknown route for 02-HOME-NAV-16. */
export const UNKNOWN_ROUTE = '/DoesNotExist';
