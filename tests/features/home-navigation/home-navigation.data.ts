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

/** Unknown route for 02-HOME-NAV-16. */
export const UNKNOWN_ROUTE = '/DoesNotExist';

/** Hostile / malformed route values for the corner-case tests (BUG-DRAFT-022 / BUG-DRAFT-023). */
export const EDGE_ROUTES = {
  badRecordId: '/Customers/Edit/abc',
  hugeRecordId: '/Customers/Edit/99999999999999999999',
  markupQuery: '/Customers/Index?search=<b>x</b>',
  scriptReturnUrl: '?ReturnUrl=<script>alert(1)</script>',
} as const;

/** Return addresses that must never be followed after sign-in (01-HOME-SIN-20). */
export const EXTERNAL_RETURN_URLS = [
  { label: 'absolute URL', query: '?ReturnUrl=https%3A%2F%2Fevil.example%2F' },
  { label: 'protocol-relative URL', query: '?ReturnUrl=%2F%2Fevil.example%2Fx' },
] as const;

/** Route spellings that open My Customers (02-HOME-NAV-25). */
export const CUSTOMERS_ROUTE_VARIANTS = [
  '/customers/index',
  '/Customers/Index/',
  '//Customers/Index',
] as const;
