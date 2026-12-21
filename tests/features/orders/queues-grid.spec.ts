import { test, expect, useRole } from '../../../src/fixtures/test';
import { GRID_COLUMNS, QUEUE_TABS } from './orders.data';

/**
 * qa/test-cases/orders.test-cases.md — Group 03 - Queues and Group 04 - Batch actions and grid (read-only, Distribu-HQ).
 * The saved Grid Options hide eight columns; 04-ORD-BAT-01 shows them for the page view only (never Save).
 */
test.describe('Orders queues and grid', { tag: ['@regression', '@ord'] }, () => {
  test.use(useRole('master_retailer'));

  test(
    '03-ORD-QUE-01: Queue tabs show counts',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '03-ORD-QUE-01' } },
    async ({ ordersPage }) => {
      await ordersPage.goto();

      // Step 1: Open Orders (n), Complete (n), Quotes (n), Deleted (n) — each with a numeric count.
      for (const tab of QUEUE_TABS) await expect(ordersPage.queueTab(tab), tab).toBeVisible();
      expect(await ordersPage.queueTabTexts()).toEqual(
        QUEUE_TABS.map((name) => expect.stringMatching(new RegExp(`^${name} \\(\\d+\\)$`))),
      );
    },
  );

  test(
    '04-ORD-BAT-01: Grid column headers',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '04-ORD-BAT-01' } },
    async ({ ordersPage }) => {
      await ordersPage.goto();
      await ordersPage.showAllColumns();

      // Step 1: the 15 columns of REQ-ORD-009 are shown, in this order (the live grid adds "Lots" and a blank column).
      const shown = await ordersPage.headerNames();
      let from = 0;
      for (const column of GRID_COLUMNS) {
        const at = shown.indexOf(column, from);
        expect(
          at,
          `column "${column}" after position ${from} in [${shown.join(' | ')}]`,
        ).toBeGreaterThanOrEqual(0);
        from = at + 1;
      }
    },
  );
});
