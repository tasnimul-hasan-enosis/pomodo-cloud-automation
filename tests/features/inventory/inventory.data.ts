/**
 * Reference data for qa/test-cases/inventory.test-cases.md (live values recorded 2026-12-11 in
 * qa/exploration/inventory.locators.md and qa/standards/grid-register.md, GRID-INV-01 … GRID-INV-12).
 * Every Inventory test is read-only, except product-vendor-creation.spec.ts.
 */
import type { SortableColumn } from '../../../src/components';

export { COMPANIES } from '../super-user/super-user.data';

/** Inventory side list per role (inventory.locators.md → "Sub-module list per role"). */
export const CWC_SUB_MODULES = [
  'Products',
  'Product Quick Add',
  'Price Check/Change',
  'Purchase Orders',
  'Inventory Transfer In/Out',
  'Buy Down/Price Changes',
  'Vendors',
  'Departments & Categories',
  'Inventory Snapshot',
  'Physical Inventory',
] as const;

/** master_retailer (Distribu-HQ) side list (inventory.locators.md → "Sub-module list per role", 01-INV-NAV-03). */
export const HQ_SUB_MODULES = [
  'Products',
  'Product Quick Add',
  'Price Check/Change',
  'Purchase Orders',
  'Inventory Transfer In/Out',
  'Buy Down/Price Changes',
  'Manufacturers',
  'Departments & Categories',
  'Inventory Snapshot',
  'Location Quantities',
] as const;

/** Sub-modules that are not part of the Distribu-HQ menu. */
export const HQ_ABSENT_SUB_MODULES = ['Vendors', 'Physical Inventory'] as const;

/** Filter inputs with special characters (02-INV-PRD-16, 05-INV-PO-05). */
export const SPECIAL_INPUT = {
  script: '<script>alert(1)</script>',
  sqlLike: "' OR 1=1",
} as const;

/** Sub-modules that are not part of the CWC menu. */
export const CWC_ABSENT_SUB_MODULES = ['Manufacturers', 'Location Quantities'] as const;

/** Evolve (sub_retailer_1) side list: 11 links, no Product Quick Add (01-INV-NAV-05). */
export const EVOLVE_SUB_MODULES = [
  'Products',
  'Price Check/Change',
  'Purchase Orders',
  'Inventory Transfer In/Out',
  'Buy Down/Price Changes',
  'Vendors',
  'Manufacturers',
  'Departments & Categories',
  'Inventory Snapshot',
  'Physical Inventory',
  'Location Quantities',
] as const;

/** Direct URLs of sub-modules that a company has not enabled (01-INV-NAV-07 / -08). */
export const ROUTES = {
  manufacturers: '/Inventory/Manufacturers',
  locationQuantities: '/Inventory/LocationQuantities',
  vendors: '/Inventory/Vendors',
  physicalInventories: '/Inventory/PhysicalInventories',
} as const;

/** Item Codes / names that match nothing (REQ-GRID-002 TCs). */
export const NO_MATCH = {
  productItemCode: 'QA-AUTO-NOMATCH-0000',
  quickAddItemCode: 'QA-AUTO-NOMATCH-0001',
  poNumber: '99999999',
  name: 'zzzz-no-such',
  batchId: '999999',
} as const;

// ---- Products (Group 02) ------------------------------------------------------------------------

export const PRODUCT_TYPE_OPTIONS_CWC = [
  'Select Item Type',
  'Standard',
  'Kit',
  'Non-Inventory',
  'Auto-Return',
] as const;
export const ACTIVE_OPTIONS = ['Active', 'Inactive', 'Both'] as const;

/** CWC core columns of the Products grid (02-INV-PRD-07 step 2). */
export const PRODUCTS_CORE_COLUMNS_CWC = [
  'Item Code',
  'Description',
  'Department',
  'Category',
  'Sub Category',
  'Product Type',
  'Pkg Type',
  'Active',
  'Qty on Hand',
  'Qty Committed',
  'PO/Transfer/Return Qty',
  'Price',
  'Tax Group',
  'Automatic Discount Name',
  'Vendor Reorder #',
] as const;

/** Distribu-HQ columns of the Products grid (02-INV-PRD-07 step 4). */
export const PRODUCTS_COLUMNS_HQ = [
  'Item Code',
  'Description',
  'Department',
  'Category',
  'Sub Category',
  'Manufacturer',
  'Product Type',
  'Pkg Type',
  'Active',
  'Qty on Hand',
  'Qty Committed',
  'PO/Transfer/Return Qty',
  'Avg Price',
] as const;

/** 02-INV-PRD-10: Department and the two categories picked in Select Categories. */
export const MULTI_CATEGORY = { department: 'Cake', categories: ['Baking Cups', 'Boxes'] } as const;

// ---- REQ-GRID-001 column lists (qa/standards/grid-register.md) -----------------------------------

/** GRID-INV-01 — Pkg Type and Active are icon-only (identical values). */
export const PRODUCTS_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Item Code' },
  { name: 'Description' },
  { name: 'Department' },
  { name: 'Category' },
  { name: 'Sub Category' },
  { name: 'Product Type' },
  { name: 'Pkg Type' },
  { name: 'Active' },
  { name: 'Tax Group' },
  { name: 'Automatic Discount Name' },
  { name: 'Qty on Hand', kind: 'number' },
  { name: 'Qty Committed', kind: 'number' },
  { name: 'PO/Transfer/Return Qty', kind: 'number' },
  { name: 'Price', kind: 'number' },
];

/** GRID-INV-02. */
export const QUICK_ADD_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Item Code' },
  { name: 'Description' },
  { name: 'Pkg Type' },
  { name: 'Price', kind: 'number' },
];

/** GRID-INV-03. */
export const PRICE_CHECK_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Item Code' },
  { name: 'Description' },
  { name: 'Pkg Type' },
  { name: 'Base Price', kind: 'number' },
];

/** GRID-INV-04 — PO # is asserted as a number (suspected defect INV-D3: it sorts as text). */
export const PURCHASE_ORDERS_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Date Created', kind: 'date' },
  { name: 'Date Updated', kind: 'date' },
  { name: 'Date Last Received', kind: 'date' },
  { name: 'PO #', kind: 'number' },
  { name: 'Vendor' },
  { name: 'Customer/Company Name' },
  { name: 'Requisitioner Name' },
  { name: 'Reference' },
  { name: 'Status' },
  { name: 'Order/Quote #' },
  { name: 'Drop Shipped' },
  { name: 'Total', kind: 'number' },
];

/** GRID-INV-05 (Distribu-HQ). */
export const TRANSFERS_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Transfer #' },
  { name: 'Requested By' },
  { name: 'Date Created', kind: 'date' },
  { name: 'Date Completed', kind: 'date' },
  { name: 'Number of Products', kind: 'number' },
  { name: 'Reference' },
  { name: 'Status' },
  { name: 'Custom Transfer Reference' },
  { name: 'Type' },
  { name: 'Direction' },
  { name: 'Transferring To/From' },
];

/** GRID-INV-06. */
export const BUY_DOWN_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Item Code' },
  { name: 'Description' },
  { name: 'Department' },
  { name: 'Category' },
  { name: 'Pkg Type' },
  { name: 'Buy Down Name' },
  { name: 'Current Base Price', kind: 'number' },
  { name: 'Saved Base Price', kind: 'number' },
];

/** GRID-INV-07 (saved Vendors Grid Options). */
export const VENDORS_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Name' },
  { name: 'Account Number' },
  { name: 'Phone Number' },
  { name: 'City' },
  { name: 'State' },
];

/** GRID-INV-11 (Physical Inventory); dates and Report are icon-only when the visible values are identical. */
export const PHYSICAL_INVENTORY_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Physical Inventory #' },
  { name: 'Description' },
  { name: 'Status' },
  { name: 'Open Date', kind: 'date' },
  { name: 'Close Date', kind: 'date' },
  { name: 'Report' },
];

/** GRID-INV-12 (Distribu-HQ). */
export const MANUFACTURERS_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Name' },
  { name: 'Code' },
  { name: 'Active' },
];

/** GRID-INV-08. */
export const DEPARTMENTS_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Department Name' },
  { name: 'Active' },
  { name: 'Registers Available' },
  { name: '# Categories', kind: 'number' },
];

/** GRID-INV-09. */
export const SUB_CATEGORY_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Sub Category Name' },
  { name: 'Active' },
  { name: '# Associated Categories', kind: 'number' },
];

/** GRID-INV-10 (CWC); Distribu-HQ adds Location. */
export const SNAPSHOT_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Status' },
  { name: 'Opened Date/Time', kind: 'date' },
  { name: 'Closed Date/Time', kind: 'date' },
  { name: 'BatchId', kind: 'number' },
  { name: 'Total Weighted Average Cost Value', kind: 'number' },
];

// ---- Inventory Snapshot (Group 11) --------------------------------------------------------------

/** 11-INV-SNP-01 step 3: a range that holds CWC batches 41-44 (inventory.locators.md, 2026-12-11). */
export const SNAPSHOT_RANGE = {
  start: { year: 2024, month: 1, day: 15 },
  end: { year: 2024, month: 6, day: 15 },
} as const;

/** HQ Location filter options (11-INV-SNP-07). */
export const SNAPSHOT_LOCATIONS = [
  'Select Location',
  'Distribu-HQ',
  'Distribu-Houston',
  'Evolve',
] as const;

/** Filter text of 02-INV-PRD-25. */
export const MARKUP_FILTER = 'a<b';

// ---- Seeds and created records at Cake & Wedding Cottage (inventory.analysis.md §5.3) ---------------

/** Stable, active products; never change them. All are in Bakery / Bakery. */
export const SEEDS = {
  first: 'QA-AUTO-SEED-001',
  second: 'QA-AUTO-SEED-002',
  /** Its Description has 35 characters, the Add Product maximum. */
  longDescription: 'QA-AUTO-SEED-LONG',
  department: 'Bakery',
  descriptionPart: 'QA-AUTO-SEED',
} as const;

/** Item Code of a Distribu-HQ product (orders.data.ts → HQ_RECORDS) that Cake & Wedding Cottage does not have. */
export const HQ_ONLY_ITEM_CODE = 'DCPT600';

/** The same Distribu-HQ product with its record ID (01-INV-NAV-11). */
export const HQ_PRODUCT = { id: 691_678, itemCode: HQ_ONLY_ITEM_CODE } as const;

/** Product ID of Cake & Wedding Cottage that another company must not be able to open (01-INV-NAV-11). */
export const CWC_PRODUCT_ID = 1_417_637;

export const QA_AUTO_PREFIX = 'QA-AUTO-';

/** Required values of a created product; the Item Code is added per test. */
export const QA_PRODUCT = {
  description: 'QA-AUTO created by automation',
  department: 'Bakery',
  category: 'Bakery',
} as const;

/** Quick Add needs a vendor with a cost; an existing one is linked, nothing on the vendor changes. */
export const QUICK_ADD_VENDOR = { name: '1st Class Bridal Veils', cost: '1' } as const;

/** Observed Item Description limit of Quick Add (03-INV-QAD-08). */
export const QUICK_ADD_DESCRIPTION_MAX = 140;

/** `QA-AUTO-` text with accents, CJK and an emoji, padded to `length` characters (UTF-16 units, like `maxlength`). */
export function textOfLength(length: number): string {
  return 'QA-AUTO- ünï 漢字 🎂 '.padEnd(length, 'x');
}

/** 11-INV-SNP-04: a future range, and a range whose start lies after its end. */
const SNAPSHOT_FUTURE_YEAR = new Date().getFullYear() + 2;
export const SNAPSHOT_FUTURE_RANGE = {
  start: { year: SNAPSHOT_FUTURE_YEAR, month: 1, day: 15 },
  end: { year: SNAPSHOT_FUTURE_YEAR, month: 2, day: 15 },
} as const;
export const SNAPSHOT_REVERSED_RANGE = {
  start: SNAPSHOT_RANGE.end,
  end: SNAPSHOT_RANGE.start,
} as const;
