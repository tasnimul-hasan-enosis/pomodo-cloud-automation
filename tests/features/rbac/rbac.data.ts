import { expect } from '../../../src/fixtures/test';
import type { UsersPage } from '../../../src/pages/users.page';

/**
 * Reference data for qa/test-cases/rbac-cascade.test-cases.md (live values recorded 2026-12-10 in
 * qa/exploration/app-shell.locators.md, cwc-users-permissions.locators.md and
 * retailer-module-pages.locators.md).
 */
export { COMPANIES, SETUP_02_MODULES } from '../super-user/super-user.data';

/**
 * Candidate navbar entries used only to RECORD what a user sees (01-RBAC-VIS-05). Not an expected set: modules
 * are configured per company by the Super User (QA decision 2026-12-10). Virtual Terminal sits in Orders ▾ at CWC.
 */
export const NAVBAR_CANDIDATES = [
  'Home',
  'Reports',
  'Customers',
  'Inventory',
  'Orders',
  'Virtual Terminal',
  'Configuration',
  'Support',
] as const;

/** Candidate Home tiles used only to record what a user sees (01-RBAC-VIS-05); not an expected set. */
export const TILE_CANDIDATES = [
  'Dashboard',
  'New Order',
  'Purchase Orders',
  'Product Quick Add',
  'POS Z Reports',
  'User Configuration',
] as const;

export const CUSTOMER_SUB_MODULES = ['Customer List'] as const;

/** Configuration sections of a Tech User (9) — a Non-Tech User sees the first 8. */
export const CONFIGURATION_SECTIONS_TECH = [
  'Company Control',
  'User Control',
  'Report & Receipt Control',
  'Order/Sales Control',
  'Customer Control',
  'Product & Inventory Control',
  'Shipping & Delivery Control',
  'Pomodo POS Control',
  'Tech Control',
] as const;
export const CONFIGURATION_SECTIONS_NON_TECH = CONFIGURATION_SECTIONS_TECH.slice(0, 8);

export const PRODUCT_SECTION = 'Product & Inventory Control';
export const R2R_LINK = 'R2R Copy Products';

/** Tech-only import routes besides Product Import (03-RBAC-DEN-03); each page's h3 is its link name. */
export const IMPORT_PAGES = {
  'Product Pricing Import': '/Configuration/ProductPricingImport',
  'Product Markup Import': '/Configuration/ProductMarkupImport',
  'Vendor Import': '/Configuration/VendorImport',
  'Customer Import': '/Configuration/CustomerImport',
} as const;

/** Tabs of the working Tech User Config Options page (hq-sub-retailer-controls.locators.md). */
export const TECH_USER_OPTIONS_TABS = [
  'Payment Types & Credit Cards',
  'File Uploads',
  'PO Import',
] as const;

/** The `non_tech_user` record at Cake & Wedding Cottage ("Cathy C", User Number 5). */
export const NON_TECH_USER_FIRST_NAME = 'Cathy';

export const USER_ROLES = [
  'Admin',
  'Manager',
  'Associate Manager',
  'Sales Rep',
  'Shipping Rep',
  'Cashier',
  'Purchasing',
] as const;
export const MENU_ROLES = ['Customers', 'Products', 'Reporting', 'Purchase Order'] as const;
export const SPECIFIC_ROLES = [
  'Accounting',
  'Price Change',
  'Price Check',
  'AR',
  'Edit Physical Inventory',
  'Commit Physical Inventory',
  'Cloud Credit Cards',
  'Cloud Credit Card Transaction Report',
  'Edit Time Clock',
  'Print Bar Code',
] as const;
export const SPECIFIC_ROLE_HINTS = {
  Accounting: 'Requires the Reports role.',
  'Price Change': 'Included in Admin, Manager, Associate Manager, Products',
} as const;
export const SPECIAL_PERMISSIONS: ReadonlyArray<{ group: string; label: string }> = [
  { group: 'Orders', label: 'Only Show My Orders' },
  { group: 'Orders', label: 'Allow Manual Discount On Order' },
  { group: 'Orders', label: 'Allow Changing Customer Price Level on Cloud Order' },
  { group: 'Customers', label: 'Allow Editing Account Numbers for Existing Customers' },
  { group: 'Purchase Orders', label: 'Allow Purchase Order Imports' },
  { group: 'Inventory', label: 'Allow Kit Price/Cost Changes' },
  { group: 'Inventory', label: "Allow User to Edit Other User's Line-Item on Transfer" },
];

/** The only Special Permission of the `non_tech_user` baseline (04-RBAC-USR-13). */
export const BASELINE_SPECIAL_PERMISSION = {
  group: 'Inventory',
  label: "Allow User to Edit Other User's Line-Item on Transfer",
} as const;

/**
 * 04-RBAC-USR-13 steps 1–3 as a reusable check: opens the `non_tech_user` record and asserts the recorded
 * baseline (Web Login + Active on, POS Login off, Quick Links on / Dashboard off, User Roles = Manager only, no Menu or
 * Specific Roles, one Special Permission), then closes it with Cancel. Used as the restore check of the
 * Group 05 cascade TCs.
 */
export async function verifyNonTechUserBaseline(usersPage: UsersPage): Promise<void> {
  await usersPage.goto();
  const dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);

  // Step 1: Details tab.
  await dialog.expectOn(dialog.enableWebLoginToggle, true);
  await dialog.expectOn(dialog.activeToggle, true);
  await dialog.expectOn(dialog.showQuickLinksButton, true);
  await dialog.expectOn(dialog.showDashboardButton, false);
  // Enable POS Login off (QA decision 2026-12-10). The control lives on the POS User Options tab
  // (group "POS Logon Details"), not on Details as the TC wording says — noted for /sync-test-cases.
  await dialog.openTab('POS User Options');
  await dialog.expectOn(dialog.enablePosLoginButton, false);

  // Step 2: Cloud User Roles/Permissions.
  await dialog.openTab('Cloud User Roles/Permissions');
  await expect(dialog.roleItem('User Roles', 'Manager')).toBeVisible();
  expect(await dialog.selectedLabels('User Roles')).toEqual(['Manager']);
  expect(await dialog.selectedLabels('Menu Roles')).toEqual([]);
  expect(await dialog.selectedLabels('Specific Roles')).toEqual([]);
  expect(await dialog.selectedLabels('Special Permissions')).toEqual([
    BASELINE_SPECIAL_PERMISSION.label,
  ]);

  // Step 3: Cancel → closed, nothing saved.
  await dialog.cancel();
}
