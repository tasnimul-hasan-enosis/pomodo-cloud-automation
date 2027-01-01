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
    '03-ORD-QUE-02: Switch between queue tabs',
    {
      tag: ['@smoke'],
      annotation: [
        { type: 'tc', description: '03-ORD-QUE-02' },
        {
          type: 'issue',
          description:
            'BUG-DRAFT-047: a tab click does not load the queue, so "Deleted (n)" says it is empty until Search is clicked',
        },
      ],
    },
    async ({ ordersPage, serverErrors }) => {
      await ordersPage.goto();

      // Step 1: Complete, Quotes, Deleted, Open Orders → the tab becomes active and the grid shows that queue.
      for (const name of ['Complete', 'Quotes', 'Deleted', 'Open Orders'] as const) {
        const tab = ordersPage.queueTab(name);
        await tab.click();
        await expect(tab, `${name} is active`).toHaveAttribute('aria-expanded', 'true');
        await ordersPage.waitForIdle();
        const count = await ordersPage.queueCount(name);
        await expect
          .soft(ordersPage.emptyMessage, `"${name} (${count})" says it is empty only when it is`)
          .toHaveCount(count === 0 ? 1 : 0, { timeout: 15_000 });
        await expect(ordersPage.serverFailureToast).toHaveCount(0);
      }
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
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
