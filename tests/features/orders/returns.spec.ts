import type { Page } from '@playwright/test';
import { test, expect, useRole } from '../../../src/fixtures/test';
import { OrderEditPage, OrdersPage } from '../../../src/pages';
import { trackRequests } from '../../../src/fixtures/network';
import { HQ_RECORDS, UNKNOWN_ID } from './orders.data';

/**
 * qa/test-cases/orders.test-cases.md — Group 07 - Returns (read-only: 07-ORD-RET-01, -03, -04).
 * No company has a return record, so the editor is checked with an ID that does not exist. Add Return creates a record
 * on click and is never clicked; write requests are blocked in the browser and must never be sent.
 */
const WRITES =
  /\/(Orders\/(CreateOrder|CopyOrder|ConvertOrder|DeleteOrder|TenderOrder|Save|SetCustomerOnOrder|AddProducts?ToOrder|Update|Remove|Override|Apply|Send|Email)|Bumpbar\/(Send|Mark)|Customers\/Save)/i;

const RETURN_COLUMNS = [
  'Item Code',
  'Description',
  'Unit of Measure',
  'Qty Returned',
  'Price',
  'Extended Price',
  'Tax Amt',
  'Tax Code',
  'Sort Order',
];

/** Blocks write requests of one page and returns the list of those it tried to send. */
async function guardWrites(page: Page): Promise<string[]> {
  await page.route(WRITES, (route) => route.abort());
  return trackRequests(page, 'POST', WRITES);
}

test.describe('Returns', { tag: ['@regression', '@ord'] }, () => {
  test.describe('Cake & Wedding Cottage', () => {
    test.use(useRole('tech_user'));

    test(
      '07-ORD-RET-01: Add Return is offered at CWC and Evolve',
      { annotation: { type: 'tc', description: '07-ORD-RET-01' } },
      async ({ page, asRole }) => {
        test.setTimeout(240_000);
        const pages = [page, await asRole('non_tech_user'), await asRole('sub_retailer_1')];

        // Step 1: Orders, as each role → Add Return; nothing that creates an order is sent.
        for (const rolePage of pages) {
          const writes = await guardWrites(rolePage);
          const orders = new OrdersPage(rolePage);
          await orders.goto();
          await expect(orders.addReturnButton).toBeVisible();
          expect(writes, 'no write request is sent').toEqual([]);
        }
      },
    );

    test(
      '07-ORD-RET-03: The return editor records returned quantities and offers no Email',
      { annotation: { type: 'tc', description: '07-ORD-RET-03' } },
      async ({ page, orderEditPage: editor }) => {
        test.slow();
        const writes = await guardWrites(page);

        // Step 1: a return ID that does not exist → no record data, no lines, Total $0.00.
        await editor.visitReturn(UNKNOWN_ID);
        await expect(editor.emptyReturnLinesMessage).toBeVisible();
        for (const label of ['Order Type', 'Order Number', 'Account Number'] as const) {
          await expect(editor.returnField(label), label).toHaveValue('');
        }
        await expect(editor.totalText('Total')).toHaveText('$0.00');

        // Step 2: the return columns (so no Qty Available) and the quantity field.
        expect(await editor.returnColumnNames()).toEqual(RETURN_COLUMNS);
        await expect(editor.quantityReturnedInput).toBeVisible();

        // Step 3: no Email action. The Print button shows that the action bar has rendered.
        await expect(editor.printButton).toBeVisible();
        await expect(editor.emailButton).toHaveCount(0);
        expect(writes, 'no write request is sent').toEqual([]);
      },
    );
  });

  test.describe('Distribu-HQ', () => {
    test.use(useRole('master_retailer'));

    test(
      '07-ORD-RET-04: The return route shows a normal order in the order editor',
      { annotation: { type: 'tc', description: '07-ORD-RET-04' } },
      async ({ page, orderEditPage: editor }) => {
        test.slow();
        const writes = await guardWrites(page);
        const { id } = HQ_RECORDS.order;

        // Step 1: the return route with an order's ID → the order editor, Order Type Order.
        await editor.visitReturn(id);
        await expect(page).toHaveURL(new RegExp(`/Orders/Edit/${id}$`), {
          timeout: OrderEditPage.REQUEST_TIMEOUT,
        });
        await expect(editor.field('Order Type')).toHaveValue('Order', {
          timeout: OrderEditPage.REQUEST_TIMEOUT,
        });
        expect(writes, 'no write request is sent').toEqual([]);
      },
    );
  });
});
