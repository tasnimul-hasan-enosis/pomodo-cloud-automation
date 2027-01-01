import { test, expect, useRole } from '../../../src/fixtures/test';
import { trackRequests } from '../../../src/fixtures/network';
import { GRID_COLUMNS, QUEUE_TABS, SEEDED_ORDER } from './orders.data';

/**
 * qa/test-cases/orders.test-cases.md — Group 03 - Queues and Group 04 - Batch actions and grid (read-only, Distribu-HQ).
 * The saved Grid Options hide eight columns; 04-ORD-BAT-01 shows them for the page view only (never Save).
 * 04-ORD-BAT-05 changes data: see order-editor.spec.ts.
 * Not automated: -02 and -08 (Select All exists only on Open Orders, Complete and Quotes, which are all empty at
 * Distribu-HQ; -08 needs more than one page there) and -09 (no order with a long text).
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
            'BUG-040: a tab click does not load the queue, so "Deleted (n)" says it is empty until Search is clicked',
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
    '03-ORD-QUE-03: Tab counts match the rows',
    { annotation: { type: 'tc', description: '03-ORD-QUE-03' } },
    async ({ ordersPage }) => {
      // The Deleted queue is paged through (10 rows per page).
      test.setTimeout(240_000);
      await ordersPage.goto();

      // Step 1: Search on each tab → as many rows as the tab says. Open Orders, active at first, comes last.
      for (const name of [...QUEUE_TABS].reverse()) {
        await ordersPage.openQueue(name);
        const result = await ordersPage.searchAndSettle();
        expect(result.success, `${name}: ${result.message ?? ''}`).toBe(true);
        const count = await ordersPage.queueCount(name);
        await ordersPage.expectQueueShown(count);
        expect(await ordersPage.countRowsOnAllPages(), `rows of ${name} (${count})`).toBe(count);
      }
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

  test(
    '04-ORD-BAT-06: Batch actions with nothing selected',
    { annotation: { type: 'tc', description: '04-ORD-BAT-06' } },
    async ({ page, ordersPage, serverErrors }) => {
      test.slow();
      await ordersPage.goto();
      // Every POST that is not a known read would be a write.
      const writes = trackRequests(page, 'POST', /^\/Orders\/(?!Search|Get|OrderDataCount)/);

      // Step 1: on a tab that lists orders, and on the default tab, with nothing selected.
      for (const queue of [SEEDED_ORDER.queue, 'Open Orders']) {
        await ordersPage.openQueue(queue);
        await ordersPage.searchAndSettle();
        await ordersPage.expectQueueShown(await ordersPage.queueCount(queue));
        // Export Order Bill to Address is an on/off option of Export Grid; switched on, then off again.
        for (const state of ['on', 'off']) {
          await ordersPage.exportBillToButton.click();
          await expect(ordersPage.printButton, `${queue}, bill-to ${state}`).toBeDisabled();
          await expect(ordersPage.copyOrderButton, `${queue}, bill-to ${state}`).toBeDisabled();
        }
      }
      await expect(ordersPage.serverFailureToast).toHaveCount(0);
      await expect(ordersPage.serverErrorPage).toBeHidden();
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
      expect(writes, 'no data is created').toEqual([]);
    },
  );

  test(
    '04-ORD-BAT-10: Double-click Export Grid',
    { annotation: { type: 'tc', description: '04-ORD-BAT-10' } },
    async ({ ordersPage }) => {
      await ordersPage.goto();
      await ordersPage.openQueue(SEEDED_ORDER.queue);
      await ordersPage.searchAndSettle();
      await expect(ordersPage.grid.rows.first()).toBeVisible();

      // Step 1: one download, one request.
      const { requests, fileNames } = await ordersPage.exportGridWithDoubleClick();
      expect.soft(requests, 'export requests').toBe(1);
      expect(fileNames, 'downloads').toEqual([expect.stringMatching(/\.csv$/)]);
    },
  );
});
