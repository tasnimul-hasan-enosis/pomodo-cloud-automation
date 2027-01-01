import { test, expect, useRole } from '../../../src/fixtures/test';
import { trackRequests } from '../../../src/fixtures/network';
import { parseMoney } from '../../../src/pages/order-edit.page';
import { OrdersPage } from '../../../src/pages/orders.page';
import {
  AMOUNT_BOUNDARIES,
  AMOUNT_COLUMNS,
  AMOUNT_FILTERS,
  COMPARISON_OPERATORS,
  FILTER_DEFAULTS,
  CWC_ONLY_FILTER_LABEL,
  FILTER_LABELS,
  MARKUP_FILTER,
  NO_SUCH_ORDER,
  QUEUE_TABS,
  SCRIPT_PAYLOAD,
  SEEDED_ORDER,
  satisfies,
  yearPeriodOf,
} from './orders.data';

/**
 * qa/test-cases/orders.test-cases.md — Group 02 - Filters and search (read-only, Distribu-HQ).
 * The saved Grid Options hide eight filters by default; each test shows them for the page view only
 * ("Show All Columns", never Save — orders.locators.md → "Load behaviour").
 * Data: -08 … -15 use the Deleted queue, the only one with orders at Distribu-HQ (`SEEDED_ORDER`).
 * Known defect, asserted as the required behaviour: an Item Code search at Distribu-HQ fails after about 34 s
 * (-08 step 2, -09 step 2; candidate CD-7).
 * 02-ORD-FLT-18 runs at Cake & Wedding Cottage, where Ref is shown by default; it fails until BUG-DRAFT-032 is fixed.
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
    '02-ORD-FLT-02: Customer Selection Pop Up opens',
    { annotation: { type: 'tc', description: '02-ORD-FLT-02' } },
    async ({ ordersPage }) => {
      await ordersPage.goto();

      // Step 1: the button switches the Customer filter to a Select Customer button, which opens the picker
      // (one click more than the TC says; orders.locators.md, 2027-01-01).
      const dialog = await ordersPage.openCustomerPopUp();
      await expect(dialog.title).toHaveText('Select Customer');

      // Step 2: Cancel → the pop-up closes, the page is usable again and no customer was chosen.
      await dialog.cancelSelection();
      await expect(ordersPage.selectCustomerButton).toBeVisible();
      await ordersPage.refInput.click();
      await expect(ordersPage.refInput).toBeFocused();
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
    '02-ORD-FLT-08: Search by Order Number, Customer and Item Code',
    { annotation: { type: 'tc', description: '02-ORD-FLT-08' } },
    async ({ ordersPage }) => {
      test.setTimeout(240_000);
      const { queue, number, customer, itemCode, numberWithoutItem } = SEEDED_ORDER;
      const orderNumbers = () => ordersPage.grid.columnValues('Order #');
      await ordersPage.goto();
      await ordersPage.openQueue(queue);
      // Read before any search: the tab count follows the filters afterwards.
      const allInQueue = await ordersPage.queueCount(queue);

      // Step 1: Order Number → only that order.
      await ordersPage.orderNumberInput.fill(number);
      expect((await ordersPage.searchAndSettle()).success, 'Order Number search').toBe(true);
      await expect.poll(orderNumbers).toEqual([number]);

      // Step 2a: Clear, Customer → only that customer's orders.
      await ordersPage.clearFilters();
      await expect(ordersPage.orderNumberInput).toHaveValue('');
      await ordersPage.customerInput.fill(customer);
      expect((await ordersPage.searchAndSettle()).success, 'Customer search').toBe(true);
      await expect.poll(orderNumbers).toContain(number);
      for (const name of await ordersPage.grid.columnValues('Customer')) {
        expect(name).toContain(customer);
      }

      // Step 2b: Item Code → some, but not all, orders of the queue.
      await ordersPage.clearFilters();
      await ordersPage.itemCodeInput.fill(itemCode);
      const byItem = await ordersPage.searchAndSettle();
      expect(byItem.success, `Item Code search: ${byItem.message ?? ''}`).toBe(true);
      await expect(ordersPage.grid.rows.first()).toBeVisible();
      expect(await ordersPage.grid.total()).toBeLessThan(allInQueue);
      // The grid shows no item codes: the order with the item matches, the one without it does not.
      await ordersPage.orderNumberInput.fill(number);
      await ordersPage.searchAndSettle();
      await expect.poll(orderNumbers).toEqual([number]);
      await ordersPage.orderNumberInput.fill(numberWithoutItem);
      expect((await ordersPage.searchAndSettle()).success).toBe(true);
      await expect(ordersPage.grid.rows).toHaveCount(0);
    },
  );

  test(
    '02-ORD-FLT-09: Search for a non-existing order',
    { annotation: { type: 'tc', description: '02-ORD-FLT-09' } },
    async ({ ordersPage, serverErrors }) => {
      test.slow();
      await ordersPage.goto();
      await ordersPage.openQueue(SEEDED_ORDER.queue);

      // Step 1: unknown Order Number → empty-state message, no error page.
      await ordersPage.orderNumberInput.fill(NO_SUCH_ORDER.number);
      expect((await ordersPage.searchAndSettle()).success, 'Order Number search').toBe(true);
      await ordersPage.grid.expectEmptyMessage();
      await expect(ordersPage.serverErrorPage).toBeHidden();

      // Step 2: unknown Item Code → the same, and not a search error.
      await ordersPage.clearFilters();
      await ordersPage.itemCodeInput.fill(NO_SUCH_ORDER.itemCode);
      const byItem = await ordersPage.searchAndSettle();
      expect(byItem.success, `Item Code search: ${byItem.message ?? ''}`).toBe(true);
      await expect(ordersPage.serverFailureToast).toHaveCount(0);
      await ordersPage.grid.expectEmptyMessage();
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
    },
  );

  test(
    '02-ORD-FLT-10: Non-numeric text in Total',
    { annotation: { type: 'tc', description: '02-ORD-FLT-10' } },
    async ({ ordersPage, serverErrors }) => {
      await ordersPage.goto();
      await ordersPage.openQueue(SEEDED_ORDER.queue);
      await ordersPage.showAllColumns();

      // Step 1: "abc" in Total → not accepted; the search runs without an error.
      const total = ordersPage.amountInput('Total Order Price');
      await ordersPage.typeInto(total, 'abc');
      await expect(total).toHaveValue('');
      expect((await ordersPage.searchAndSettle()).success, 'search').toBe(true);
      await expect(ordersPage.grid.rows.first()).toBeVisible();
      await expect(ordersPage.serverFailureToast).toHaveCount(0);
      await expect(ordersPage.serverErrorPage).toBeHidden();
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
    },
  );

  test(
    '02-ORD-FLT-11: Amount boundaries',
    { annotation: { type: 'tc', description: '02-ORD-FLT-11' } },
    async ({ ordersPage, serverErrors }) => {
      // 30 searches of about 3 s each.
      test.setTimeout(420_000);
      await ordersPage.goto();
      await ordersPage.openQueue(SEEDED_ORDER.queue);
      await ordersPage.showAllColumns();

      // Step 1: Total with four boundary values; step 2: both quantities with 0. Each with every operator.
      for (const { label, values } of AMOUNT_BOUNDARIES) {
        for (const value of values) {
          for (const operator of COMPARISON_OPERATORS) {
            await test.step(`${label} ${operator} ${value}`, async () => {
              await ordersPage.filterByAmount(label, operator, value);
              const result = await ordersPage.searchAndSettle();
              expect(result.success, `search: ${result.message ?? ''}`).toBe(true);
              await expect(
                ordersPage.grid.rows.first().or(ordersPage.grid.emptyState),
              ).toBeVisible();
              await expect
                .poll(
                  async () =>
                    (await ordersPage.grid.columnValues(AMOUNT_COLUMNS[label])).filter(
                      (shown) => !satisfies(parseMoney(shown), operator, Number(value)),
                    ),
                  { message: 'listed amounts that do not match' },
                )
                .toEqual([]);
            });
          }
        }
        await ordersPage.clearFilters();
      }
      await expect(ordersPage.serverFailureToast).toHaveCount(0);
      await expect(ordersPage.serverErrorPage).toBeHidden();
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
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
    '02-ORD-FLT-14: Combined filters then Clear',
    { annotation: { type: 'tc', description: '02-ORD-FLT-14' } },
    async ({ ordersPage }) => {
      test.slow();
      const { queue, number, customer } = SEEDED_ORDER;
      await ordersPage.goto();
      await ordersPage.openQueue(queue);
      await ordersPage.showAllColumns();

      // Seeded values: date and total of the order, read from the grid.
      await ordersPage.orderNumberInput.fill(number);
      await ordersPage.searchAndSettle();
      await expect(ordersPage.grid.rows).toHaveCount(1);
      const [date] = await ordersPage.grid.columnValues('Order Date');
      const [total] = await ordersPage.grid.columnValues('Total Order Price');
      await ordersPage.clearFilters();

      // Step 1: Customer + date period + Total → every row satisfies all three.
      await ordersPage.customerInput.fill(customer);
      await ordersPage.orderDateSelect.selectOption(yearPeriodOf(date));
      await ordersPage.filterByAmount('Total Order Price', '=', String(parseMoney(total)));
      expect((await ordersPage.searchAndSettle()).success, 'combined search').toBe(true);
      await expect.poll(() => ordersPage.grid.columnValues('Order #')).toContain(number);
      for (const name of await ordersPage.grid.columnValues('Customer')) {
        expect(name).toContain(customer);
      }
      for (const shown of await ordersPage.grid.columnValues('Order Date')) {
        expect(shown.slice(-4), `year of ${shown}`).toBe(date.slice(-4));
      }
      for (const shown of await ordersPage.grid.columnValues('Total Order Price')) {
        expect(shown).toBe(total);
      }

      // Step 2: Clear → defaults.
      await ordersPage.clearFilters();
      await expect(ordersPage.customerInput).toHaveValue('');
      await expect(ordersPage.orderDateSelect).toHaveValue('');
      await expect(ordersPage.amountInput('Total Order Price')).toHaveValue('');
      expect(
        await ordersPage.selectedOption(ordersPage.comparisonSelect('Total Order Price')),
      ).toBe(COMPARISON_OPERATORS[0]);
      expect(await ordersPage.selectedOption(ordersPage.orderSourceSelect)).toBe(
        FILTER_DEFAULTS.orderSource,
      );
    },
  );

  test(
    '02-ORD-FLT-15: Whitespace in Order Number and Ref',
    { annotation: { type: 'tc', description: '02-ORD-FLT-15' } },
    async ({ ordersPage, serverErrors }) => {
      test.slow();
      await ordersPage.goto();
      await ordersPage.openQueue(SEEDED_ORDER.queue);

      // Step 1: spaces only, then a padded value, in each field → rows or the empty state, never an error.
      // Whether the value is trimmed is not asserted (candidate CD-9).
      for (const [input, value] of [
        [ordersPage.orderNumberInput, SEEDED_ORDER.number],
        [ordersPage.refInput, SEEDED_ORDER.ref],
      ] as const) {
        for (const text of ['   ', `  ${value}  `]) {
          await ordersPage.typeInto(input, text);
          const result = await ordersPage.searchAndSettle();
          expect(result.success, `search for "${text}": ${result.message ?? ''}`).toBe(true);
          await expect(ordersPage.grid.rows.first().or(ordersPage.grid.emptyState)).toBeVisible();
        }
        await ordersPage.clearFilters();
      }
      await expect(ordersPage.serverFailureToast).toHaveCount(0);
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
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

  test(
    '02-ORD-FLT-17: Filters and tabs are keyboard-operable and labelled',
    { annotation: { type: 'tc', description: '02-ORD-FLT-17' } },
    async ({ ordersPage, asRole }) => {
      test.setTimeout(180_000);
      await ordersPage.goto();

      // Step 1a: Tab reaches the filters and the three buttons.
      for (const [name, control] of Object.entries({
        Customer: ordersPage.customerInput,
        'Order Source': ordersPage.orderSourceSelect,
        'Order Number': ordersPage.orderNumberInput,
        'Order Date': ordersPage.orderDateSelect,
        Ref: ordersPage.refInput,
        'Item Code': ordersPage.itemCodeInput,
        'Item Description': ordersPage.itemDescriptionInput,
        Search: ordersPage.searchButton,
        Clear: ordersPage.clearButton,
        'Search All Tabs': ordersPage.searchAllTabsButton,
      })) {
        await ordersPage.tabUntilFocused(control, 60);
        await expect.soft(control, `${name} is reached with Tab`).toBeFocused();
      }

      // Step 1b: each queue tab is reached with Tab and opened with Enter.
      for (const name of ['Complete', 'Quotes', 'Deleted', 'Open Orders'] as const) {
        const tab = ordersPage.queueTab(name);
        await ordersPage.tabUntilFocused(tab, 80);
        await expect.soft(tab, `${name} is reached with Tab`).toBeFocused();
        await ordersPage.pressKey('Enter');
        await expect.soft(tab, `${name} opens with Enter`).toHaveAttribute('aria-expanded', 'true');
      }

      // Step 1c: every control of every filter has a programmatic label.
      await ordersPage.showAllColumns();
      for (const label of FILTER_LABELS) {
        const controls = await ordersPage.filterControls(label).all();
        expect(controls.length, `controls of filter ${label}`).toBeGreaterThan(0);
        for (const control of controls) {
          await expect.soft(control, `filter ${label} has a label`).toHaveAccessibleName(/\S/, {
            timeout: 1_000,
          });
        }
      }

      // Step 2: the CWC-only filter, as tech_user.
      const cwcOrders = new OrdersPage(await asRole('tech_user'));
      await cwcOrders.goto();
      await cwcOrders.showAllColumns();
      const cwcControls = await cwcOrders.filterControls(CWC_ONLY_FILTER_LABEL).all();
      expect(cwcControls.length, `controls of filter ${CWC_ONLY_FILTER_LABEL}`).toBeGreaterThan(0);
      for (const control of cwcControls) {
        await expect
          .soft(control, `filter ${CWC_ONLY_FILTER_LABEL} has a label`)
          .toHaveAccessibleName(/\S/, { timeout: 1_000 });
      }
    },
  );

  test.describe('Cake & Wedding Cottage', () => {
    test.use(useRole('tech_user'));

    test(
      '02-ORD-FLT-18: A "<" character in a filter does not cause a server error',
      { annotation: { type: 'tc', description: '02-ORD-FLT-18' } },
      async ({ ordersPage, serverErrors }) => {
        test.slow();
        await ordersPage.goto();

        // Step 1: "a<b" in Ref + Search → no "Unexpected error"; the empty-result or a validation message is shown.
        // The empty-queue text is already there before the search, so the server's answer is checked as well.
        const result = await ordersPage.searchByRef(MARKUP_FILTER);
        expect
          .soft(result.message ?? '', 'answer of SearchOrders')
          .not.toMatch(/unexpected error/i);
        await expect(ordersPage.serverFailureToast).toHaveCount(0);
        await expect(
          ordersPage.refusedInputToast.or(ordersPage.emptyMessage).first(),
        ).toBeVisible();
        expect(serverErrors, 'no HTTP >= 500').toEqual([]);
      },
    );
  });
});
