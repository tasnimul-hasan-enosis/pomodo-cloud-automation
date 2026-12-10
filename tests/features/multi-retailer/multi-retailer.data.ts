/**
 * Reference data for qa/test-cases/multi-retailer.test-cases.md (live values recorded 2026-12-10 in
 * qa/exploration/hq-select-a-company.locators.md, su-hq-sub-retailers.locators.md,
 * distribu-houston-status.locators.md and retailer-module-pages.locators.md).
 */
export { COMPANIES, DIS_CODE } from '../super-user/super-user.data';

/** Login refusal for a user of an inactive company (REQ-RTL-002). */
export const INACTIVE_ACCOUNT_MESSAGE =
  "Your company's account is inactive. If you feel this is incorrect, please call tech support.";

/** User-menu label of the shared "Tech Support" logins: "Tech Support <company>". */
export const techSupportLabel = (company: string): string => `Tech Support ${company}`;

/** Select a Company rows of the HQ tech user in grid order (Q-RTL-014 baseline). */
export const HQ_SELECTABLE_CODES = ['dishq', 'dismn', 'diswh'] as const;

/** Navbar of `master_retailer` on Select a Company (before a company is chosen). */
export const HQ_SELECT_COMPANY_NAVBAR = [
  'Home',
  'Reports',
  'Inventory',
  'Orders',
  'Configuration',
  'Support',
] as const;

/** Module entries a sub-retailer must not see on Select a Company (only Home and Support). */
export const NON_SELECT_COMPANY_MODULES = [
  'Reports',
  'Customers',
  'Inventory',
  'Orders',
  'Configuration',
] as const;

/** Navbar of a selected Distribu company (Distribu-Houston / Distribu-HQ). */
export const DISTRIBU_COMPANY_NAVBAR = [
  'Home',
  'Reports',
  'Customers',
  'Inventory',
  'Orders',
  'Configuration',
  'Support',
] as const;

/** Home tiles with Distribu-Houston selected (no Product Quick Add). */
export const HOUSTON_TILES = [
  'Dashboard',
  'New Order',
  'Purchase Orders',
  'POS Z Reports',
  'User Configuration',
] as const;

/** Link / control names that would indicate a sub-retailer enable / status control (01-RTL-ENA-11). */
export const STATUS_CONTROL_PATTERN = /sub.?retailer|activat|status|enable|disable/i;
