import type { CustomerEditPage, SaveResult } from '../../../src/pages/customer-edit.page';
import { OrderEditPage } from '../../../src/pages/order-edit.page';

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

/** Offered at Cake & Wedding Cottage, not at Distribu-HQ (02-ORD-FLT-17 step 2). */
export const CWC_ONLY_FILTER_LABEL = '# of Shipments';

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

// ---- Order editor (01-ORD-ADD-12 … -20, Distribu-HQ) -------------------------------------------------------------

/** Items used by the order editor tests ("No Tax" at Distribu-HQ). Stock figures are read at run time. */
export const ORDER_ITEMS = {
  /** Only for tests that do not compare stock. */
  general: 'M610',
  /** 01-ORD-ADD-15 (named in the test case). */
  zeroStock: 'DCPT600',
  /** 01-ORD-ADD-19 and the within-stock line of -20. */
  inStock: '2BK',
  /** 01-ORD-ADD-20: the line that asks for more than On Hand. */
  partialStock: '612509LCO',
} as const;

/** Record ID that exists in no company (01-ORD-ADD-17). */
export const UNKNOWN_ID = 100_000;

/** Filter text of 02-ORD-FLT-18. */
export const MARKUP_FILTER = 'a<b';

/**
 * Records of the Distribu group for 01-ORD-ADD-18 (recorded live 2026-12-29). Opened read-only, never saved.
 * The purchase order (PO # 2011) is listed at Distribu-HQ but belongs to Evolve; HQ itself cannot open any PO
 * ("This option is not valid for HQ"), so the control step opens it as Evolve.
 */
export const HQ_RECORDS = {
  customer: { id: 134_865, account: 'QA-AUTO-X1' },
  product: { id: 691_678, itemCode: 'DCPT600' },
  /** Soft-deleted order of the customer above. */
  order: { id: 189_155, account: 'QA-AUTO-X1' },
  purchaseOrder: { path: '/Inventory/PurchaseOrder/92964', heading: 'Purchase Order' },
} as const;

/**
 * Deleted orders of earlier runs, used read-only as the "seeded order" of the list tests: Distribu-HQ has no order in
 * any other queue. Deleted orders cannot be edited, so these values are stable (read live 2027-01-01).
 */
export const SEEDED_ORDER = {
  queue: 'Deleted',
  number: '64',
  customer: 'QA-AUTO-Ord 112715',
  itemCode: '612509LCO',
  /** Order of the same queue that does not contain `itemCode`. */
  numberWithoutItem: '63',
  /** Ref of order 1. */
  ref: 'QA-AUTO-ORD-1229',
} as const;

/** Values that match no order (02-ORD-FLT-09). */
export const NO_SUCH_ORDER = { number: '999999999', itemCode: 'QA-NOPE-99999' } as const;

/** Boundary values of 02-ORD-FLT-11; each is tried with every operator. */
export const AMOUNT_BOUNDARIES = [
  { label: 'Total Order Price', values: ['0', '-1', '0.01', '999999999999'] },
  { label: 'QTY of Items', values: ['0'] },
  { label: 'QTY Back Ordered', values: ['0'] },
] as const;

/** Targets of Copy Order (04-ORD-BAT-05) with the route and the cleanup kind of the copy. */
export const COPY_TARGETS = [
  { type: 'Order', route: 'Edit', kind: 'order' },
  { type: 'Quote', route: 'Edit', kind: 'order' },
  { type: 'Return', route: 'Return', kind: 'return' },
] as const;

/** Grid column that shows each amount filter's value. */
export const AMOUNT_COLUMNS = {
  'Total Order Price': 'Total Order Price',
  'QTY of Items': 'Quantity of Items',
  'QTY Back Ordered': 'Quantity Back Ordered',
} as const;

/** True when `actual <operator> expected` holds. */
export function satisfies(
  actual: number,
  operator: (typeof COMPARISON_OPERATORS)[number],
  expected: number,
): boolean {
  switch (operator) {
    case '=':
      return actual === expected;
    case '<':
      return actual < expected;
    case '>':
      return actual > expected;
    case '>=':
      return actual >= expected;
    case '<=':
      return actual <= expected;
  }
}

/** Date period that contains a grid date (`MM/DD/YYYY`) of this year or the last. */
export function yearPeriodOf(date: string, now = new Date()): 'This Year' | 'Last Year' {
  const year = Number(date.slice(-4));
  if (year === now.getFullYear()) return 'This Year';
  if (year === now.getFullYear() - 1) return 'Last Year';
  throw new Error(`Seeded order of ${date} is too old for a year period; pick a newer one`);
}

/** What the app did with a typed quantity (01-ORD-ADD-12). `saved` is null when no line was created. */
export function quantityOutcome(typed: number, saved: number | null, message: string): string {
  if (saved === typed) return 'kept';
  if (saved !== null) return `${typed} silently saved as ${saved}`;
  return message !== '' && !message.includes(OrderEditPage.ITEM_ADDED)
    ? 'rejected with a message'
    : `not saved, message: "${message}"`;
}

/**
 * Orders created by the running test, deleted in `afterEach` even when an assertion failed (soft delete: they stay in
 * the Deleted queue and release their stock). `settled()` marks an order whose test already deleted it.
 */
export class CreatedOrders {
  private readonly ids = new Map<number, 'order' | 'return'>();

  /** Quotes open like orders; returns have their own route. */
  add(id: number, kind: 'order' | 'return' = 'order'): void {
    this.ids.set(id, kind);
  }

  settled(id: number): void {
    this.ids.delete(id);
  }

  /** Deletes every registered order; reports all failures at the end. */
  async cleanUp(editor: OrderEditPage): Promise<void> {
    const failures: string[] = [];
    for (const [id, kind] of [...this.ids]) {
      try {
        if (kind === 'return') await editor.openReturn(id);
        else await editor.openOrder(id);
        await editor.deleteOrder();
      } catch (error) {
        failures.push(`order ${id}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    this.ids.clear();
    if (failures.length > 0) throw new Error(`Order cleanup failed:\n${failures.join('\n')}`);
  }
}

/**
 * Customers created at Distribu-HQ, deactivated by record ID. The cleanup of customers.data.ts (`CreatedCustomers`)
 * does not work there: it finds the record through the Account # grid column, which Distribu-HQ hides, and then
 * reports `not-found` without failing.
 */
export class CreatedHqCustomers {
  private readonly ids = new Map<string, number | null>();

  /** Register before the save that may create the customer. */
  expectAccount(account: string): void {
    this.ids.set(account, null);
  }

  /** Records the ID once the customer has been saved. */
  created(account: string, id: number): void {
    this.ids.set(account, id);
  }

  /**
   * After a save that should be refused: drops the account when nothing was saved, else records the new ID so that the
   * cleanup deactivates it.
   */
  async recordOutcome(account: string, result: SaveResult, form: CustomerEditPage): Promise<void> {
    if (result.success !== true) {
      this.ids.delete(account);
      return;
    }
    await form.page.waitForURL(/\/Customers\/Edit\/[1-9]\d*$/, { timeout: 60_000 });
    this.ids.set(account, form.recordId());
  }

  /** Deactivates every registered customer and checks the saved state after a reload; reports all failures. */
  async cleanUp(form: CustomerEditPage): Promise<void> {
    const failures: string[] = [];
    for (const [account, id] of this.ids) {
      try {
        if (id === null) throw new Error('record ID unknown, check whether it was created');
        await form.openRecord(id);
        await form.waitForRecord(account);
        if (await form.isActive()) await form.deactivate();
        await form.reload();
        await form.waitForRecord(account);
        if (await form.isActive()) throw new Error('still active after the cleanup');
      } catch (error) {
        failures.push(`${account}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    this.ids.clear();
    if (failures.length > 0) throw new Error(`Customer cleanup failed:\n${failures.join('\n')}`);
  }
}

/** Extra queue tab while the shipping modules are on (05-ORD-SHP-01). */
export const IN_BUMP_BAR_TAB = 'In Bump Bar';
