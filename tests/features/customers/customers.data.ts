/**
 * Reference data for qa/test-cases/customers.test-cases.md (live values recorded 2026-12-14 in
 * qa/exploration/customers.locators.md and qa/standards/grid-register.md, GRID-CUS-01 … GRID-CUS-04, GRID-CFG-04/05).
 * Read-only tests read their search values from the grid at run time. The CRUD tests (user-approved 2026-12-14) create
 * only `QA-AUTO-<6 digits>` customers at Cake & Wedding Cottage and deactivate them afterwards (no Delete exists).
 */
import { randomInt } from 'node:crypto';
import type { SortableColumn } from '../../../src/components';
import type { CustomerListPage } from '../../../src/pages/customer-list.page';

export { COMPANIES } from '../super-user/super-user.data';

/** Customers landing sub-modules per company, in sidebar order (counts such as "(0)" stripped). */
export const SUB_MODULES = {
  /** Cake & Wedding Cottage — tech_user and non_tech_user (01-CUS-LST-01 / -02). */
  cwc: [
    'Customer List',
    'Pending Shipment Invoices',
    'Customer Payments',
    'Customer Statements',
    'Accounts Receivable Summary',
    'Auto Apply AR Credits',
  ],
  /** Distribu-HQ — master_retailer (01-CUS-LST-03). */
  distribuHq: [
    'Customer List',
    'Prospect List',
    'Customer Statements',
    'Accounts Receivable Summary',
    'Auto Apply AR Credits',
  ],
  /** Evolve — sub_retailer_1 after SETUP-02 (01-CUS-LST-13). */
  evolve: ['Customer List', 'Prospect List', 'Customer Payments', 'Accounts Receivable Summary'],
} as const;

/** Sub-modules that are not listed at Distribu-HQ (01-CUS-LST-07). */
export const HQ_ABSENT_SUB_MODULES = [
  'Pending Shipment Invoices',
  'Customer Payments',
  'Age Verification',
] as const;

export const ROUTES = {
  ageVerification: '/Customers/AgeVerification',
} as const;

/** Name / search value that matches nothing (REQ-GRID-002 TCs). */
export const NO_MATCH = 'QA-NOMATCH-99999';

/** Default label of the name filter (First Name search option off, Q-CUS-017). */
export const NAME_FILTER_LABEL = {
  default: 'Company or Last Name',
  withFirstName: 'Company or First/Last Name',
} as const;

export const STATUS_OPTIONS = ['Active', 'Inactive', 'Both'] as const;
export const PRICE_LEVEL = { all: 'All', basePrice: 'Base Price' } as const;
/** Created At Location options at Distribu-HQ / Evolve: company codes (02-CUS-FLT-02 / -08). */
export const CREATED_AT_LOCATION_OPTIONS = ['Select Location', 'dishq', 'dismn', 'diswh'] as const;
export const LOCATION_CODES = ['dishq', 'dismn', 'diswh'] as const;
/** State filter at Distribu-HQ (02-CUS-FLT-20): TX has customers, MD has none. */
export const STATE = { withCustomers: 'TX', withoutCustomers: 'MD' } as const;

/** Grid Options toggles shown only for this page view (never saved) to read row values. */
export const SHOW_TOGGLES = {
  priceLevel: 'Show Price Level',
  location: 'Show Location',
  state: 'Show State',
} as const;

/** Grid columns that those toggles add (customers.locators.md → "Automation-stage verification"). */
export const OPTIONAL_COLUMNS = {
  priceLevel: 'Price Level',
  location: 'Created At Location',
  state: 'State',
} as const;

/** Customer Search Grid Options toggles at CWC (03-CUS-GRD-01). */
export const GRID_OPTIONS_CWC = [
  'Show Account Number',
  'Show Company Name',
  'Show First Name',
  'Show Last Name',
  'Show Customer Since',
  'Show Phone Number',
  'Show Email',
  'Show Price Level',
  'Show Loyalty Points',
] as const;

/** Visible Customer List columns at CWC with the saved Grid Options (Price Level hidden; 03-CUS-GRD-09). */
export const CWC_COLUMNS = [
  'Account #',
  'Company',
  'First Name',
  'Last Name',
  'Customer Since',
  'Phone Number',
  'Email',
  'Loyalty Points',
] as const;

/** GRID-CUS-01 sortable columns at CWC (01-CUS-LST-11); Email is icon-only (no e-mails). */
export const CUSTOMER_LIST_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Account #' },
  { name: 'Company' },
  { name: 'First Name' },
  { name: 'Last Name' },
  { name: 'Customer Since', kind: 'date' },
  { name: 'Phone Number' },
  { name: 'Email' },
  { name: 'Loyalty Points', kind: 'number' },
];

/** Prospects grid columns at Evolve with the saved Grid Options (05-CUS-PRS-01 / GRID-CUS-02). */
export const PROSPECT_COLUMNS = ['Company', 'First Name', 'Last Name', 'Email'] as const;
export const PROSPECT_SORT_COLUMNS: SortableColumn[] = PROSPECT_COLUMNS.map((name) => ({ name }));

/** Customer Payments named headers at Evolve (07-CUS-PAY-01 / GRID-CUS-03). */
export const PAYMENT_COLUMNS = [
  'Account #',
  'Customer',
  'Payment Source',
  'Payment #',
  'Transaction #',
  'Date',
  'Payment Type',
  'Payment Amount',
  'Reference',
  'Payment Location',
] as const;

/** Accounts Receivable Summary columns (08-CUS-ARS-01 / GRID-CUS-04); amounts sort by value. */
export const AR_SUMMARY_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Account #' },
  { name: 'Company' },
  { name: 'Billing First Name' },
  { name: 'Billing Last Name' },
  { name: 'Current Customer Payment Terms' },
  { name: 'Credit', kind: 'number' },
  { name: 'Current', kind: 'number' },
  { name: '1-30', kind: 'number' },
  { name: '31-60', kind: 'number' },
  { name: '61-90', kind: 'number' },
  { name: '90+', kind: 'number' },
  { name: 'Total Balance', kind: 'number' },
];

/** Additional Contact Custom Roles headers (06-CUS-CFG-01 / GRID-CFG-04). */
export const CUSTOM_ROLE_COLUMNS = ['Role Name', 'Status'] as const;
/** Custom Fields for Customer headers (06-CUS-CFG-02 / GRID-CFG-05). */
export const CUSTOM_FIELD_COLUMNS = [
  'Name',
  'FieldType',
  'Display Order',
  'Caption',
  'Description',
  'Active',
] as const;

/** Name-filter inputs of 02-CUS-FLT-11 (script text is rejected; quotes and LIKE wildcards are literal). */
export const SPECIAL_NAME_INPUT = {
  script: '<script>alert(1)</script>',
  quotes: `O'Brien "QA"`,
  wildcard: '%',
} as const;

/** Invalid Phone Number / Email search input of 02-CUS-FLT-13 step 2. */
export const INVALID_CONTACT_INPUT = { phone: 'abc', email: 'not-an-email' } as const;

/** Invalid date typed into Customer Since (02-CUS-FLT-14 step 2). */
export const INVALID_DATE = '99/99/9999';

/** Export Grid file name: `Customers-M_D_YYYY.csv`, month and day not zero-padded (03-CUS-GRD-09). */
export const EXPORT_FILE_NAME = /^Customers-\d{1,2}_\d{1,2}_\d{4}\.csv$/;

/** Parses an MM/DD/YYYY grid date. */
export function parseUsDate(value: string): { year: number; month: number; day: number } {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) throw new Error(`Not an MM/DD/YYYY date: "${value}"`);
  return { month: Number(match[1]), day: Number(match[2]), year: Number(match[3]) };
}

/** GRID-CUS-03 sortable columns at Evolve (07-CUS-PAY-02); types verified live 2026-12-14 (customers.locators.md). */
export const PAYMENT_SORT_COLUMNS: SortableColumn[] = [
  { name: 'Account #' },
  { name: 'Customer' },
  { name: 'Payment Source' },
  { name: 'Payment #', kind: 'number' },
  { name: 'Transaction #' },
  { name: 'Date', kind: 'date' },
  { name: 'Payment Type' },
  { name: 'Payment Amount', kind: 'number' },
  { name: 'Reference' },
  { name: 'Payment Location' },
];

// ---- CRUD data (QA-AUTO- customers, Cake & Wedding Cottage) -----------------------------------------------------

/** A customer a test creates: `<id>` is a 6-digit run id; Account Number is capped at 14 characters. */
export interface QaCustomer {
  id: string;
  account: string;
}

/**
 * New unique `QA-AUTO-<6 digits>` account (14 characters). Used numbers stay taken forever (deactivated records keep
 * them), so the id is random per test rather than derived from the clock, which would repeat every 1 000 s.
 */
export function newQaCustomer(): QaCustomer {
  const id = String(randomInt(0, 1_000_000)).padStart(6, '0');
  return { id, account: `QA-AUTO-${id}` };
}

/** Name values of the CRUD test cases (Group 04, 01-CUS-LST-12 / -15, 02-CUS-FLT-05 / -21 / -22). */
export const QA_NAMES = {
  first: 'QA-AUTO-F',
  last: 'QA-AUTO-L',
  company: 'QA-AUTO-Co',
  changedCompany: 'QA-AUTO-Changed',
  /** First Name of 04-CUS-ADD-02 (its Last Name is the run id). */
  firstShort: 'QA-AUTO',
} as const;

/** Billing contact values of the CRUD test cases. */
export const QA_CONTACT = {
  phone: '4105550123',
  changedPhone: '4105550999',
  street: 'QA-AUTO 1 Test Street',
  city: 'QA-AUTO-City',
  state: 'MD',
  zip: '21201',
} as const;

/** Billing e-mail `qa-auto-<id>@example.com`. */
export const qaEmail = (id: string): string => `qa-auto-${id}@example.com`;
/** Billing Address Line 1 `QA-AUTO <id> Test Street` (02-CUS-FLT-21). */
export const qaStreet = (id: string): string => `QA-AUTO ${id} Test Street`;

/** Invalid values of the suspected-defect tests 04-CUS-ADD-10 (CUS-D6) and -11 (CUS-D7). */
export const INVALID_EMAIL = 'not-an-email';
export const PHONE_LETTERS = 'abcxyz';

/** 100-character company name without spaces (01-CUS-LST-12 / -15). */
export const LONG_COMPANY_NAME = 'QA-AUTO-LongCompanyName'.padEnd(100, 'X');
/** 100-character last name with spaces (01-CUS-LST-12), no trailing blank. */
export const LONG_LAST_NAME = `QA-AUTO ${'Lastname '.repeat(11)}`.slice(0, 100);

/** `maxlength` of the Add form fields (04-CUS-ADD-09). */
export const FIELD_LIMITS = { account: 14, name: 100, state: 2, zip: 10, contact: 128 } as const;

/** Text of `length` characters (digits for `type=tel` fields, letters otherwise). */
export function filler(length: number, char = 'a'): string {
  return char.repeat(length);
}

/** Today as MM/DD/YYYY in local time and in UTC (the server may stamp Customer Since in either). */
export function todayUsDates(now = new Date()): string[] {
  const format = (month: number, day: number, year: number): string =>
    `${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}/${year}`;
  return [
    ...new Set([
      format(now.getMonth() + 1, now.getDate(), now.getFullYear()),
      format(now.getUTCMonth() + 1, now.getUTCDate(), now.getUTCFullYear()),
    ]),
  ];
}

/**
 * Accounts created by the running test, deactivated in `afterEach` even when an assertion failed. Playwright runs one
 * test at a time per worker, so one registry per spec file is parallel-safe. `settled()` marks an account whose TC
 * cleanup step already deactivated and verified it.
 */
export class CreatedCustomers {
  private readonly accounts = new Set<string>();

  /** Register before the save that may create the customer. */
  add(account: string): void {
    this.accounts.add(account);
  }

  settled(account: string): void {
    this.accounts.delete(account);
  }

  /** Deactivates every registered account (Inactive verified); reports all failures at the end. */
  async cleanUp(list: CustomerListPage): Promise<void> {
    const failures: string[] = [];
    for (const account of [...this.accounts]) {
      try {
        await list.deactivateCustomer(account);
        this.accounts.delete(account);
      } catch (error) {
        failures.push(`${account}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    this.accounts.clear();
    if (failures.length > 0) throw new Error(`QA-AUTO cleanup failed:\n${failures.join('\n')}`);
  }
}

/** A valid date typed by hand into Customer Since (02-CUS-FLT-14 step 4). */
export const TYPED_DATE = '01/01/2020';

/** A JavaScript date as the local calendar day that the date picker helpers take. */
export function toCalendarDay(date: Date): ReturnType<typeof parseUsDate> {
  return { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() };
}

/** Named columns of Pending Shipment Invoices, in order (GRID-CUS-07, 11-CUS-PSI-01). */
export const PENDING_SHIPMENT_COLUMNS = [
  'Shipped Date',
  'Order #',
  'Shipment #',
  'Customer',
  'Ref',
  'Carrier',
  'Method',
  'Auto Tender Method',
  'Tracking #',
  'Payment Terms',
  'Tendered',
  'Status',
] as const;
