/**
 * Reference data for qa/test-cases/orders.test-cases.md (live values recorded 2026-12-21 in
 * qa/exploration/orders.locators.md).
 */

/** Queue tab names (counts are read at run time: `Name (n)`). */
export const QUEUE_TABS = ['Open Orders', 'Complete', 'Quotes', 'Deleted'] as const;

/**
 * Filter labels as rendered by the app. Wording drift against REQ-ORD-005 / 02-ORD-FLT-01 (sync proposal, not applied):
 * Total → "Total Order Price", Quantity of Items → "QTY of Items", Quantity Back Ordered → "QTY Back Ordered",
 * Last Updated → "Date Last Updated".
 */
export const FILTER_LABELS = [
  'Customer',
  'Order Number',
  'Ref',
  'Order Source',
  'Order Date',
  'Date Created',
  'Date Last Updated',
  'Shipping Carrier',
  'Shipping Method',
  'Total Order Price',
  'QTY of Items',
  'QTY Back Ordered',
  'Customer Note',
  'Item Code',
  'Item Description',
] as const;

/** Filter defaults (02-ORD-FLT-01 step 2). */
export const FILTER_DEFAULTS = {
  orderSource: 'All',
  shippingCarrier: 'All Carriers',
  shippingMethod: 'All Methods',
} as const;

/** Amount filters with a comparison operator (02-ORD-FLT-04). */
export const AMOUNT_FILTERS = ['Total Order Price', 'QTY of Items', 'QTY Back Ordered'] as const;
export const COMPARISON_OPERATORS = ['=', '<', '>', '>=', '<='] as const;

/** Grid columns in display order (REQ-ORD-009 / 04-ORD-BAT-01); the live grid adds "Lots" and a blank column. */
export const GRID_COLUMNS = [
  'Type',
  'Order Source',
  'Order Date',
  'Date Created',
  'Date Last Updated',
  'Order #',
  'Ref',
  'Customer',
  'Quantity of Items',
  'Total Order Price',
  'Quantity Back Ordered',
  'Customer Note',
  'Shipping Carrier',
  'Shipping Method',
  'Open Order',
] as const;

/** Script-injection payload with a quote character (02-ORD-FLT-12). */
export const SCRIPT_PAYLOAD = '<script>alert(1)</script>"';

/** Core Modules → Orders for Cake & Wedding Cottage (SETUP-01), toggled by 01-ORD-ADD-03. */
export { SETUP_01_MODULE } from '../super-user/super-user.data';
export { COMPANIES } from '../super-user/super-user.data';
