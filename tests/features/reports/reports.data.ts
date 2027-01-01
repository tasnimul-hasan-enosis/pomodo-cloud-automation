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
  detailedSales: '/MyHub/DetailedSales',
  productList: '/MyHub/ProductList',
  customerList: '/MyHub/CustomerList',
  vendorList: '/MyHub/VendorList',
  customerSales: '/MyHub/CustomerSales',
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

const DELIVERY_REPORTS = ['My Trips', 'Activity Log', 'Status Report'] as const;
const CWC_CATALOGUE: Record<(typeof CATEGORIES)[number], readonly string[]> = {
  ...CWC_REPORTS,
  'Delivery Bumpbar': DELIVERY_REPORTS,
  'Custom Reports': [],
};

/** Full report list per role of 01-RPT-HUB-03; Distribu-HQ has no Accounting Reports (live 2027-01-01). */
export const HUB_CATALOGUES: Record<
  (typeof HUB_ROLES)[number],
  Record<(typeof CATEGORIES)[number], readonly string[]>
> = {
  tech_user: CWC_CATALOGUE,
  non_tech_user: CWC_CATALOGUE,
  master_retailer: {
    ...REQUIRED_REPORTS,
    'Accounting Reports': [],
    'Delivery Bumpbar': DELIVERY_REPORTS,
    'Custom Reports': [],
  },
};

/** Stock and price figures of one product, as numbers. */
export interface ProductFigures {
  onHand: number;
  committed: number;
  onOrder: number;
  basePrice: number;
}

/** `$1,234.50` / `-3,087` → number; NaN for a missing or empty value, so that it never equals a real figure. */
const toNumber = (text: string | undefined): number =>
  text?.trim() ? Number(text.replace(/[$,\s]/g, '')) : Number.NaN;

const figures = (row: Record<string, string>, columns: Record<keyof ProductFigures, string>) => ({
  onHand: toNumber(row[columns.onHand]),
  committed: toNumber(row[columns.committed]),
  onOrder: toNumber(row[columns.onOrder]),
  basePrice: toNumber(row[columns.basePrice]),
});

/** Figures of a Products grid row (caption → text). */
export const gridFigures = (row: Record<string, string>): ProductFigures =>
  figures(row, {
    onHand: 'Qty on Hand',
    committed: 'Qty Committed',
    onOrder: 'PO/Transfer/Return Qty',
    basePrice: 'Price',
  });

/** Products of an exported Product List report: the records below the "Itemcode" header (captions contain line breaks). */
export function reportProducts(
  records: string[][],
): { itemCode: string; figures: ProductFigures }[] {
  const start = records.findIndex((record) => record[0] === 'Itemcode');
  const header = (records[start] ?? []).map((name) => name.replace(/\s+/g, ' ').trim());
  return records.slice(start + 1).map((record) => ({
    itemCode: record[0] ?? '',
    figures: figures(Object.fromEntries(header.map((name, i) => [name, record[i] ?? ''])), {
      onHand: 'QTY on Hand',
      committed: "QTY Cmt'd",
      onOrder: 'QTY on Order',
      basePrice: 'Base Price',
    }),
  }));
}

/**
 * A product whose figures are worth comparing: real, non-zero and distinct quantities and a price, so that equal
 * values cannot be a coincidence. One with a committed quantity is preferred.
 */
export function pickProduct(products: ReturnType<typeof reportProducts>) {
  const candidates = products.filter(({ itemCode, figures: f }) => {
    const unique = products.filter((other) => other.itemCode === itemCode).length === 1;
    return (
      /^\w+$/.test(itemCode) &&
      unique &&
      Number.isFinite(f.committed) &&
      f.onHand &&
      f.onOrder &&
      f.onHand !== f.onOrder &&
      f.basePrice
    );
  });
  const product = candidates.find(({ figures: f }) => f.committed !== 0) ?? candidates[0];
  if (!product) throw new Error('Product List has no product with stock, open orders and a price.');
  return product;
}
