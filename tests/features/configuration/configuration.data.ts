/**
 * Reference data for qa/test-cases/configuration.test-cases.md (live values recorded 2026-12-11 in
 * qa/exploration/configuration.locators.md → "Section → link → route map").
 * Link lists are in side-list order (the link assertions compare the visible links in order).
 */
import { glyphName } from '../../../src/components/sidebar-menu.component';
import { escapeRegExp } from '../../../src/pages/base.page';
import { ConfigurationPage } from '../../../src/pages/configuration.page';

export { COMPANIES } from '../super-user/super-user.data';
export { CONFIGURATION_SECTIONS_NON_TECH, CONFIGURATION_SECTIONS_TECH } from '../rbac/rbac.data';

export const SECTIONS = {
  company: 'Company Control',
  user: 'User Control',
  reportReceipt: 'Report & Receipt Control',
  orderSales: 'Order/Sales Control',
  customer: 'Customer Control',
  product: 'Product & Inventory Control',
  shipping: 'Shipping & Delivery Control',
  pos: 'Pomodo POS Control',
  tech: ConfigurationPage.TECH_CONTROL_SECTION,
} as const;

export const LINKS = {
  accountDetails: 'Your Pomodo Account Details',
  users: 'Users',
  customerLoyalty: 'Customer Loyalty',
  accountReceivable: 'Account Receivable Options',
  physicalInventory: 'Physical Inventory',
  r2r: 'R2R Copy Products',
  bumpbar: 'Bumpbar Configuration',
  techUserOptions: 'Tech User Config Options',
  productImport: 'Product Import',
  productConfigOptions: 'Additional Product Config Options',
  markups: 'Markups',
  discountPricing: 'Discount Pricing',
  receiptControl: 'Receipt Control',
} as const;

export const COMPANY_CONTROL_LINKS = [
  LINKS.accountDetails,
  'Company Details',
  'Tax Groups',
  'Payment Types & Credit Cards',
  'Accounting',
] as const;

export const USER_CONTROL_LINKS = [LINKS.users, 'Custom Data Employees'] as const;

export const REPORT_RECEIPT_CONTROL_LINKS = [LINKS.receiptControl, 'Report Control'] as const;

export const ORDER_SALES_CONTROL_LINKS = [
  'Order Custom Data',
  'Order Entry',
  'Auto Process',
  'Cloud POS',
] as const;

/** Customer Control at Cake & Wedding Cottage (not assumed for other companies, Q-CFG-014). */
export const CUSTOMER_CONTROL_LINKS_CWC = [
  'Customer Custom Data',
  'Additional Contact Custom Roles',
  'Customer Portal',
  'Recurring Billing',
  'Additional Customer Config Options',
  LINKS.accountReceivable,
  'Customer Wizards',
  LINKS.customerLoyalty,
] as const;

/** Product & Inventory Control of the CWC Tech User (14 links, R2R last). */
export const PRODUCT_CONTROL_LINKS_CWC = [
  'Products Custom Data',
  'Price Levels',
  LINKS.productConfigOptions,
  LINKS.markups,
  'Purchase Order Stages',
  'Custom Transfer References',
  'Package Types',
  'Product Low Stock Email Notification',
  LINKS.physicalInventory,
  'Product Quick Add Config',
  'Unit of Measure',
  'Product Wizards',
  LINKS.discountPricing,
  LINKS.r2r,
] as const;

/** Product & Inventory Control of the CWC Non-Tech User: the Tech User's list without R2R (13). */
export const PRODUCT_CONTROL_LINKS_NON_TECH = PRODUCT_CONTROL_LINKS_CWC.filter(
  (link) => link !== LINKS.r2r,
);

export const SHIPPING_CONTROL_LINKS = [
  'Shipping Configuration',
  LINKS.bumpbar,
  'Shipping Carriers & Methods',
] as const;

export const TECH_CONTROL_LINKS = ConfigurationPage.TECH_CONTROL_LINKS;

export const POS_CONTROL_LINKS = [
  'POS Registers & Sync Options',
  'POS Register Options',
  'POS Home Screen',
] as const;

/** Every section of the CWC Tech User with its links: 46 links in 9 sections (Q-CFG-003). */
export const SECTION_LINKS_CWC: readonly (readonly [section: string, links: readonly string[]])[] =
  [
    [SECTIONS.company, COMPANY_CONTROL_LINKS],
    [SECTIONS.user, USER_CONTROL_LINKS],
    [SECTIONS.reportReceipt, REPORT_RECEIPT_CONTROL_LINKS],
    [SECTIONS.orderSales, ORDER_SALES_CONTROL_LINKS],
    [SECTIONS.customer, CUSTOMER_CONTROL_LINKS_CWC],
    [SECTIONS.product, PRODUCT_CONTROL_LINKS_CWC],
    [SECTIONS.shipping, SHIPPING_CONTROL_LINKS],
    [SECTIONS.pos, POS_CONTROL_LINKS],
    [SECTIONS.tech, TECH_CONTROL_LINKS],
  ];

/** Target route of a side-list link (href ends with it). */
export const ROUTES = {
  accountDetails: '/Configuration/Locations',
  users: '/Configuration/Employees',
} as const;

/** Tech-only routes other than Tech User Config Options / Product Import / R2R (11-CFG-VIS-08). */
export const OTHER_TECH_IMPORT_ROUTES = [
  '/Configuration/ProductPricingImport',
  '/Configuration/ProductMarkupImport',
  '/Configuration/VendorImport',
  '/Configuration/CustomerImport',
] as const;

/** Account Details search values (02-CFG-COM-05 / -06). */
export const NON_EXISTING_COMPANY_CODE = 'QA-NOPE-99999';
export const SCRIPT_FILTER_VALUE = '<script>alert(1)</script>';

/** Markup typed into the Carrier filter and the text it would show if it were rendered (08-CFG-SDC-04). */
export const MARKUP_FILTER = { value: '<b>x</b>', renderedText: 'x' } as const;

/** Record ID that no company has (02-CFG-COM-11). */
export const UNKNOWN_RECORD_ID = 999_999_999;
/** Package type of another company, not in the CWC grid (07-CFG-PIC-05, verified 2026-12-29). */
export const OTHER_COMPANY_PACKAGE_TYPE_ID = 100;

/** Volume Discounts → Wizard Action: the placeholder and the two wizards (07-CFG-PIC-08). */
export const VOLUME_DISCOUNT_WIZARD_OPTIONS = [
  'Select Wizard Action',
  'Create Volume Discounts for Products',
  'Remove Volume Discounts from Products',
] as const;

/** Customer Loyalty options checked by 06-CFG-CCT-03. */
export const LOYALTY_OPTIONS = [
  'Active at POS',
  'Active in Cloud',
  'Round-Down',
  'Round-Up',
  'Allow Multiple Redemptions in One Transaction',
] as const;

/** Expected link texts (with icon glyphs) for `toHaveText` on the visible side-list links. */
export const linkTexts = (links: readonly string[]): RegExp[] => links.map(glyphName);

/** `href` ending with the route, e.g. `/Configuration/Locations`. */
export const hrefOf = (route: string): RegExp => new RegExp(`${escapeRegExp(route)}$`);
