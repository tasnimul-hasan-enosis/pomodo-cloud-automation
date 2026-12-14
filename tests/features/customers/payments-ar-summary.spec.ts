import { test, expect, useRole } from '../../../src/fixtures/test';
import { AccountsReceivableSummaryPage } from '../../../src/pages/accounts-receivable-summary.page';
import { CustomerPaymentsPage } from '../../../src/pages/customer-payments.page';
import {
  AR_SUMMARY_SORT_COLUMNS,
  NO_MATCH,
  PAYMENT_COLUMNS,
  PAYMENT_SORT_COLUMNS,
} from './customers.data';

/**
 * qa/test-cases/customers.test-cases.md — Group 07 - Customer Payments grid and Group 08 - Accounts Receivable Summary
 * grid (read-only; Sub Retailer 1 at Evolve, SETUP-02). 07-CUS-PAY-01 and 08-CUS-ARS-01 carry the "Clarification
 * needed" callout Q-CUS-015 (sub-module scope, page-opens level), whose default is asserted.
 * Automated here: 07-CUS-PAY-01 (GRID-CUS-03, REQ-GRID-002), 07-CUS-PAY-02 (GRID-CUS-03, REQ-GRID-001) and
 * 08-CUS-ARS-01 (GRID-CUS-04, REQ-GRID-001).
 */
test.describe('Group 07 - Customer Payments grid', { tag: ['@regression', '@cus'] }, () => {
  test.use(useRole('sub_retailer_1'));

  test(
    '07-CUS-PAY-01: Customer Payments empty state',
    {
      annotation: [
        { type: 'tc', description: '07-CUS-PAY-01' },
        {
          type: 'issue',
          description:
            'BUG-012: on open the grid says "There are no payments in the system yet." although Search lists payments; that text is no longer asserted (revised TC)',
        },
        {
          type: 'issue',
          description:
            'BUG-016 (S4, triage RUN-20261214T103401): the server ignores a non-numeric Payment # ("QA-NOMATCH-99999" returns all 231 payments; only a numeric no-match value gives "There are no payments matching your search."), so step 3 fails until the defect is fixed',
        },
      ],
    },
    async ({ page, customersPage, customerPaymentsPage: payments }) => {
      // Step 1: My Customers → Customer Payments → the heading and the ten named grid headers.
      await customersPage.goto();
      await customersPage.openSubModule('Customer Payments');
      await expect(page).toHaveURL((url) => url.pathname === payments.path);
      await payments.expectLoaded();
      await expect.poll(() => payments.namedColumns()).toEqual([...PAYMENT_COLUMNS]);

      // Step 2: Search → "Showing 1 - 10 of N" with N > 0; data rows are listed.
      await payments.search();
      await payments.grid.expectRange(1, 10);
      expect(await payments.grid.total(), 'payments exist').toBeGreaterThan(0);
      await expect(payments.grid.rows.first()).toBeVisible();

      // Step 3: Payment # QA-NOMATCH-99999 + Search → one message row; no data rows, no range label (REQ-GRID-002).
      await payments.searchPaymentNumber(NO_MATCH);
      await payments.grid.expectEmptyMessage(CustomerPaymentsPage.NO_MATCH);
    },
  );

  test(
    '07-CUS-PAY-02: Customer Payments columns sort',
    { annotation: { type: 'tc', description: '07-CUS-PAY-02' } },
    async ({ page, customersPage, customerPaymentsPage: payments }) => {
      // 10 columns × 2 clicks, each a GetAllCustomerPayments request.
      test.setTimeout(420_000);

      // Step 1: My Customers → Customer Payments → Search → "Showing 1 - 10 of N" with N > 0.
      await customersPage.goto();
      await customersPage.openSubModule('Customer Payments');
      await expect(page).toHaveURL((url) => url.pathname === payments.path);
      await payments.expectLoaded();
      await payments.search();
      await payments.grid.expectRange(1, 10);
      expect(await payments.grid.total(), 'payments exist').toBeGreaterThan(0);

      // Step 2: each column flips to the opposite order on each click; N does not change (REQ-GRID-001).
      await payments.grid.expectColumnsSortable(PAYMENT_SORT_COLUMNS, {
        gridRequest: CustomerPaymentsPage.GRID_REQUEST,
      });
    },
  );
});

test.describe(
  'Group 08 - Accounts Receivable Summary grid',
  { tag: ['@regression', '@cus'] },
  () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '08-CUS-ARS-01: Accounts Receivable Summary columns sort',
      {
        annotation: [
          { type: 'tc', description: '08-CUS-ARS-01' },
          {
            type: 'issue',
            description:
              'BUG-012 (suspected CUS-D4): before the first search the grid says "There are no customers in the system yet." although Search returns rows. This TC does not assert the pre-search state (the GRID-CUS-04 empty-state TC is blocked), so it is not affected',
          },
        ],
      },
      async ({ page, customersPage, accountsReceivableSummaryPage: summary }) => {
        // 12 columns × 2 clicks on a grid whose requests take ≈3 s.
        test.setTimeout(600_000);

        // Step 1: My Customers → Accounts Receivable Summary → Search → "Showing 1 - 10 of N".
        await customersPage.goto();
        await customersPage.openSubModule('Accounts Receivable Summary');
        await expect(page).toHaveURL((url) => url.pathname === summary.path);
        await summary.expectLoaded();
        await summary.search();
        await summary.grid.expectRange(1, 10);

        // Step 2: each column flips to the opposite order on each click; N does not change (REQ-GRID-001).
        await summary.grid.expectColumnsSortable(AR_SUMMARY_SORT_COLUMNS, {
          timeout: AccountsReceivableSummaryPage.REQUEST_TIMEOUT,
        });
      },
    );
  },
);
