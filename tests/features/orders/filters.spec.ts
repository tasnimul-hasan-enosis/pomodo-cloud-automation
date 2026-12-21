import { test, expect, useRole } from '../../../src/fixtures/test';
import { trackRequests } from '../../../src/fixtures/network';
import { OrdersPage } from '../../../src/pages/orders.page';
import {
  AMOUNT_FILTERS,
  COMPARISON_OPERATORS,
  FILTER_DEFAULTS,
  FILTER_LABELS,
  QUEUE_TABS,
  SCRIPT_PAYLOAD,
} from './orders.data';

/**
 * qa/test-cases/orders.test-cases.md — Group 02 - Filters and search (read-only, Distribu-HQ).
 * The saved Grid Options hide eight filters by default; each test shows them for the page view only
 * ("Show All Columns", never Save — orders.locators.md → "Load behaviour").
 */
test.describe('Group 02 - Filters and search', { tag: ['@regression', '@ord'] }, () => {
  test.use(useRole('master_retailer'));

  test(
    '02-ORD-FLT-01: Filter panel and default values',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '02-ORD-FLT-01' } },
    async ({ ordersPage }) => {
      await ordersPage.goto();
      await ordersPage.showAllColumns();

      // Step 1: every filter of REQ-ORD-005 is present (live labels), with the Customer pop-up button.
      for (const label of FILTER_LABELS) {
        await expect(ordersPage.filterGroup(label), `filter ${label}`).toBeVisible();
      }
      await expect(ordersPage.customerPopUpButton).toBeVisible();

      // Step 2: defaults.
      expect(await ordersPage.selectedOption(ordersPage.orderSourceSelect)).toBe(
        FILTER_DEFAULTS.orderSource,
      );
      expect(await ordersPage.selectedOption(ordersPage.shippingCarrierSelect)).toBe(
        FILTER_DEFAULTS.shippingCarrier,
      );
      expect(await ordersPage.selectedOption(ordersPage.shippingMethodSelect)).toBe(
        FILTER_DEFAULTS.shippingMethod,
      );
    },
  );

  test(
    '02-ORD-FLT-04: Comparison operators for amounts',
    { annotation: { type: 'tc', description: '02-ORD-FLT-04' } },
    async ({ ordersPage }) => {
      await ordersPage.goto();
      await ordersPage.showAllColumns();

      // Step 1: Total, Quantity of Items and Quantity Back Ordered each offer = < > >= <=.
      for (const label of AMOUNT_FILTERS) {
        expect(
          await ordersPage.optionTexts(ordersPage.comparisonSelect(label)),
          `${label} operators`,
        ).toEqual([...COMPARISON_OPERATORS]);
      }
    },
  );

  test(
    '02-ORD-FLT-12: Script text in text filters',
    { annotation: { type: 'tc', description: '02-ORD-FLT-12' } },
    async ({ ordersPage, dialogs, serverErrors }) => {
      await ordersPage.goto();
      await ordersPage.showAllColumns();

      // Step 1: script text + quote in Customer Note, Ref and Item Description, then Search.
      await ordersPage.fillTextFilters(SCRIPT_PAYLOAD);
      await ordersPage.search();

      // No script executed, no server error, and the search stays usable (a second Search still answers).
      expect(dialogs, 'no alert()/dialog was raised').toEqual([]);
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
      await expect(ordersPage.refInput).toHaveValue(SCRIPT_PAYLOAD);
      await expect(ordersPage.searchButton).toBeEnabled();
      await ordersPage.search();
      expect(dialogs, 'no dialog after the second search').toEqual([]);
      await expect(ordersPage.serverErrorPage).toBeHidden();
    },
  );

  test(
    '02-ORD-FLT-16: Double-click Search and Search All Tabs',
    { annotation: { type: 'tc', description: '02-ORD-FLT-16' } },
    async ({ page, ordersPage, serverErrors }) => {
      await ordersPage.goto();
      const searches = trackRequests(page, 'POST', OrdersPage.SEARCH_REQUEST);

      // Step 1a: double-click Search → exactly one request, no error.
      await ordersPage.searchWithDoubleClick();
      await expect(ordersPage.searchButton).toBeEnabled();
      expect
        .soft(searches, 'one SearchOrders request for a double-click on Search')
        .toHaveLength(1);

      // Step 1b: double-click Search All Tabs → at most one request (none are sent with empty filters), no error.
      const allTabs = trackRequests(page, 'POST', /^\/Orders\//);
      await ordersPage.searchAllTabsWithDoubleClick();
      expect(allTabs.length, 'requests for a double-click on Search All Tabs').toBeLessThanOrEqual(
        1,
      );
      for (const tab of QUEUE_TABS) await expect(ordersPage.queueTab(tab), tab).toBeVisible();
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
    },
  );
});
