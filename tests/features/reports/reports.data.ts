/**
 * Reference data for qa/test-cases/reports.test-cases.md (live values: qa/exploration/reports.locators.md, 2026-12-21).
 *
 * Catalogue drift (sync proposal, NOT applied to the test cases): Cake & Wedding Cottage shows more reports than
 * §1.2 / REQ-RPT-003…009 list (company features: Buy Down, Cloud credit cards, Kits, Payouts, Batch Tender, Edit Time Clock);
 * Evolve shows exactly the documented sets. Every TC-named report is still asserted, in the documented order.
 */
export const ROUTES = {
  hub: '/MyHub/Index',
  zReports: '/MyHub/ZReports',
  /** Representative date report used for the parameter-page TCs (03-RPT-EXE-*). */
  productSalesByDate: '/MyHub/ProductSalesByDate',
} as const;

export const HUB_TITLE = 'Pomodo Reports';

/** Category names in sidebar order (REQ-RPT-002; Custom Reports is empty for CWC and Evolve). */
export const CATEGORIES = [
  'Sales Reports',
  'Customer Reports',
  'Inventory Reports',
  'E-mail Reports',
  'POS Reports',
  'User Reports',
  'Accounting Reports',
  'Delivery Bumpbar',
  'Custom Reports',
] as const;

/** Roles that share the Cake & Wedding Cottage catalogue; the first runs on the test's own page. */
export const CWC_ROLES = ['tech_user', 'non_tech_user'] as const;

/** Roles for 01-RPT-HUB-01 (each in its own company). */
export const HUB_ROLES = ['tech_user', 'non_tech_user', 'master_retailer'] as const;

/** Report names per category as listed for Cake & Wedding Cottage (TC names in TC order, extras marked). */
export const CWC_REPORTS = {
  'Sales Reports': [
    'Detailed Sales By Invoices',
    'Detailed Product Sales',
    'Product Sales By Date',
    'Customer Product Sales By Date',
    'Sales Tax',
    'Product Qty Sold Current Year & Last 2 Years',
    'Product Buy Down/Price Change Sales Report', // drift: not in REQ-RPT-003
    'Department Sales Report',
    'Category Sales Report',
    'Cloud Credit Card Transaction Report', // drift: not in REQ-RPT-003
  ],
  'Customer Reports': ['Customer List', 'Customer Tender', 'Customer Sales Totals By Month/Year'],
  'Inventory Reports': [
    'Product List',
    'Inventory Value Report',
    'Product Reorder Report',
    'Vendor Reorder Report',
    'Detailed Transfers Report',
    'Detailed Purchase Orders Report',
    'Vendor List',
    'Barcode Report',
    'Package Family Report',
    'Kit & Assembly List', // drift: not in REQ-RPT-005
  ],
  'E-mail Reports': ['Em@il Reports'],
  'POS Reports': [
    'Payout Receipts', // drift: not in REQ-RPT-007
    'Payout Report', // drift
    'Transactions',
    'No Sale Report',
    'X Reports',
    'Z Reports',
    'Batch Tender Summary', // drift
  ],
  'User Reports': ['Time Clock', 'Edit Time Clock'], // Edit Time Clock: drift
  'Accounting Reports': ['Cloud Invoice Batch', 'POS Batch'],
} as const;

/** Report names that the TCs / requirements name for a category (subset of CWC_REPORTS, in TC order). */
export const REQUIRED_REPORTS: Record<keyof typeof CWC_REPORTS, readonly string[]> = {
  'Sales Reports': [
    'Detailed Sales By Invoices',
    'Detailed Product Sales',
    'Product Sales By Date',
    'Customer Product Sales By Date',
    'Sales Tax',
    'Product Qty Sold Current Year & Last 2 Years',
    'Department Sales Report',
    'Category Sales Report',
  ],
  'Customer Reports': CWC_REPORTS['Customer Reports'],
  'Inventory Reports': [
    'Product List',
    'Inventory Value Report',
    'Product Reorder Report',
    'Vendor Reorder Report',
    'Detailed Transfers Report',
    'Detailed Purchase Orders Report',
    'Vendor List',
    'Barcode Report',
    'Package Family Report',
  ],
  'E-mail Reports': CWC_REPORTS['E-mail Reports'],
  'POS Reports': ['Transactions', 'No Sale Report', 'X Reports', 'Z Reports'],
  'User Reports': ['Time Clock'],
  'Accounting Reports': CWC_REPORTS['Accounting Reports'],
};
