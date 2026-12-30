import { test, expect, useRole } from '../../../src/fixtures/test';
import { trackRequests } from '../../../src/fixtures/network';
import { BumpbarQueuePage } from '../../../src/pages/bumpbar-queue.page';
import { BUMPBAR_NAVBAR_ENTRY } from './bumpbar.data';

/**
 * qa/test-cases/bumpbar.test-cases.md — Group 04 - Bumpbar queue screen. Read-only: only tabs, filters, Search and
 * Reset are used, and every test checks that no other Bumpbar request was sent.
 * Not automated ("Clarification needed"): 04-BMP-SCR-03 (needs at least two shipments).
 */
test.describe('Group 04 - Bumpbar queue screen', { tag: ['@regression', '@bmp'] }, () => {
  test.use(useRole('tech_user'));

  let writes: string[];

  test.beforeEach(({ page }) => {
    writes = trackRequests(page, 'POST', BumpbarQueuePage.WRITE_REQUESTS);
  });

  test.afterEach(() => {
    expect(writes, 'read-only test: no Bumpbar write request').toEqual([]);
  });

  test(
    '04-BMP-SCR-01: Bumpbar screen shows the four queues',
    { annotation: { type: 'tc', description: '04-BMP-SCR-01' } },
    async ({ homePage, bumpbarQueuePage }) => {
      await homePage.goto();
      await homePage.navbar.goTo(BUMPBAR_NAVBAR_ENTRY);
      await bumpbarQueuePage.expectLoaded();

      for (const queue of BumpbarQueuePage.QUEUES) {
        await expect(bumpbarQueuePage.queueTab(queue), `"${queue}" tab with a count`).toHaveText(
          new RegExp(`^\\s*${queue}\\s*\\(\\s*\\d+\\s*\\)\\s*$`),
        );
      }
    },
  );

  test(
    '04-BMP-SCR-02: Shipped queue filters and Reset',
    { annotation: { type: 'tc', description: '04-BMP-SCR-02' } },
    async ({ bumpbarQueuePage }) => {
      const customer = `QA Reset ${Date.now()}`;
      await bumpbarQueuePage.goto();
      await bumpbarQueuePage.openQueue('Shipped');
      await bumpbarQueuePage.timePeriod.selectOption({ label: 'This Year' });
      const result = await bumpbarQueuePage.searchCustomerName(customer);
      expect(result.status, 'search answer').toBe(200);
      await expect(bumpbarQueuePage.selectedTimePeriod).toHaveText('This Year');
      await expect(bumpbarQueuePage.customerNameFilter).toHaveValue(customer);

      await bumpbarQueuePage.resetFilters();
      await expect(bumpbarQueuePage.selectedTimePeriod).toHaveText('Today');
      await expect(bumpbarQueuePage.customerNameFilter).toHaveValue('');
    },
  );

  test(
    '04-BMP-SCR-04: Empty queue message',
    { annotation: { type: 'tc', description: '04-BMP-SCR-04' } },
    async ({ bumpbarQueuePage }) => {
      const customer = `NoMatch${Date.now()}`;
      await bumpbarQueuePage.goto();
      await bumpbarQueuePage.openQueue('Shipped');
      const result = await bumpbarQueuePage.searchCustomerName(customer);

      // The message is also shown before a search, so prove that the filter was really sent and answered.
      expect(result.sent, 'the search sends the Customer Name').toContain(customer);
      expect(result.success, 'the search is answered without an error').toBe(true);
      await bumpbarQueuePage.grid.expectEmptyMessage(BumpbarQueuePage.EMPTY);
    },
  );

  // Known defect BUG-039: the search is refused with "Unexpected error while getting shipments".
  test(
    '04-BMP-SCR-05: Markup in Customer Name search',
    { annotation: { type: 'tc', description: '04-BMP-SCR-05' } },
    async ({ bumpbarQueuePage }) => {
      await bumpbarQueuePage.goto();
      await bumpbarQueuePage.openQueue('Shipped');
      const result = await bumpbarQueuePage.searchCustomerName('<b>x</b>');

      // The answer is checked first: the error toast fades, and the empty message also shows before a search.
      expect(
        result.success,
        `markup is searched as plain text (HTTP ${result.status}, message: ${result.message})`,
      ).toBe(true);
      await expect(bumpbarQueuePage.serverFailureToast).toHaveCount(0);
      await expect(bumpbarQueuePage.customerNameFilter).toHaveValue('<b>x</b>');
      await bumpbarQueuePage.grid.expectEmptyMessage(BumpbarQueuePage.EMPTY);
    },
  );
});
