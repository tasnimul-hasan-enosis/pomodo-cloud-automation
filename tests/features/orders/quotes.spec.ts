import type { Page } from '@playwright/test';
import { test, expect, useRole } from '../../../src/fixtures/test';
import { OrderEditPage, OrdersPage } from '../../../src/pages';
import type { SortableColumn } from '../../../src/components';
import { trackRequests } from '../../../src/fixtures/network';

/**
 * qa/test-cases/orders.test-cases.md — Group 06 - Quotes (read-only: 06-ORD-QTE-01, -03 to -08).
 * Cake & Wedding Cottage has no quotes, so the queue and editor cases run on Evolve. Add Quote, Convert to Order and the
 * other write requests are blocked in the browser and must never be sent.
 */
const WRITES = /\/Orders\/(CreateOrder|CopyOrder|ConvertOrder|DeleteOrder|Save|Update|Send|Email)/i;

const QUOTE_COLUMNS: SortableColumn[] = [
  { name: 'Type' },
  { name: 'Order Source' },
  { name: 'Order Date', kind: 'date' },
  { name: 'Order #', kind: 'number' },
  { name: 'PO #' },
  { name: 'Customer' },
  { name: 'Total Order Price', kind: 'number' },
  { name: 'Sales Rep' },
];

async function guardWrites(page: Page): Promise<string[]> {
  await page.route(WRITES, (route) => route.abort());
  return trackRequests(page, 'POST', WRITES);
}

async function openQuotes(ordersPage: OrdersPage): Promise<void> {
  await ordersPage.goto();
  await ordersPage.openQueue('Quotes');
  expect((await ordersPage.searchAndSettle()).success, 'Quotes search').toBe(true);
}

/** Opens the first listed quote and returns its Order Number. */
async function openFirstQuote(
  page: Page,
  ordersPage: OrdersPage,
  editor: OrderEditPage,
): Promise<string> {
  await openQuotes(ordersPage);
  await expect(ordersPage.grid.rows.first()).toBeVisible();
  const [orderNumber = ''] = await ordersPage.grid.columnValues('Order #');
  await ordersPage.openRow(ordersPage.grid.rows.first());
  await expect(page).toHaveTitle(OrderEditPage.TITLE, { timeout: OrderEditPage.REQUEST_TIMEOUT });
  await editor.waitForIdle(OrderEditPage.REQUEST_TIMEOUT);
  return orderNumber;
}

test.describe('Quotes', { tag: ['@regression', '@orders'] }, () => {
  test.describe('Cake & Wedding Cottage', () => {
    test.use(useRole('tech_user'));

    test(
      '06-ORD-QTE-01: Add Quote is offered to Tech and Non-Tech users',
      { annotation: { type: 'tc', description: '06-ORD-QTE-01' } },
      async ({ ordersPage, asRole }) => {
        test.slow();
        const nonTech = new OrdersPage(await asRole('non_tech_user'));

        // Step 1: Orders, as each role → Add Quote and a Quotes tab.
        for (const orders of [ordersPage, nonTech]) {
          await orders.goto();
          await expect(orders.addQuoteButton).toBeVisible();
          await expect(orders.queueTab('Quotes')).toBeVisible();
        }
      },
    );
  });

  test.describe('Evolve', () => {
    test.use(useRole('sub_retailer_1'));

    let writes: string[];

    test.beforeEach(async ({ page }) => {
      // The Orders page and the editor are slow on QA.
      test.setTimeout(240_000);
      writes = await guardWrites(page);
    });

    test.afterEach(() => {
      expect(writes, 'no write request is sent').toEqual([]);
    });

    test(
      '06-ORD-QTE-03: The Quotes queue lists only quotes',
      { annotation: { type: 'tc', description: '06-ORD-QTE-03' } },
      async ({ ordersPage }) => {
        await openQuotes(ordersPage);

        // Step 1: every row, on every page, is a Quote; the range total equals the tab count.
        const count = await ordersPage.queueCount('Quotes');
        await expect(ordersPage.grid.rows.first()).toBeVisible();
        expect(await ordersPage.grid.total()).toBe(count);
        const pages = Math.ceil(count / (await ordersPage.grid.rows.count()));
        const types: string[] = await ordersPage.grid.columnValues('Type');
        for (let next = 2; next <= pages; next++) {
          expect((await ordersPage.goToNextPage()).success, `page ${next}`).toBe(true);
          await expect
            .poll(async () => (await ordersPage.grid.range())?.from)
            .toBeGreaterThan(types.length);
          types.push(...(await ordersPage.grid.columnValues('Type')));
        }
        expect(types, 'rows on all pages').toEqual(Array<string>(count).fill('Quote'));
      },
    );

    test(
      '06-ORD-QTE-04: Quotes grid columns sort on every click',
      { annotation: { type: 'tc', description: '06-ORD-QTE-04' } },
      async ({ ordersPage }) => {
        test.setTimeout(480_000);
        await openQuotes(ordersPage);
        await expect(ordersPage.grid.rows.first()).toBeVisible();

        // Step 1: each header twice → the opposite order each time.
        await ordersPage.grid.expectColumnsSortable(QUOTE_COLUMNS, {
          gridRequest: OrdersPage.SEARCH_REQUEST,
          timeout: OrdersPage.SEARCH_TIMEOUT,
        });
      },
    );

    test(
      '06-ORD-QTE-05: A Quotes search with no match shows the empty message',
      { annotation: { type: 'tc', description: '06-ORD-QTE-05' } },
      async ({ ordersPage }) => {
        await openQuotes(ordersPage);

        // Step 1: a PO # that matches nothing → empty message, no rows.
        await ordersPage.poNumberInput.fill('QA-AUTO-NO-SUCH-QUOTE');
        expect((await ordersPage.searchAndSettle()).success).toBe(true);
        await ordersPage.grid.expectEmptyMessage();
        await expect(ordersPage.grid.rows).toHaveCount(0);
      },
    );

    test(
      '06-ORD-QTE-06: Find a quote by Order Number and by PO #',
      { annotation: { type: 'tc', description: '06-ORD-QTE-06' } },
      async ({ ordersPage }) => {
        await openQuotes(ordersPage);
        await expect(ordersPage.grid.rows.first()).toBeVisible();
        const numbers = await ordersPage.grid.columnValues('Order #');
        const references = await ordersPage.grid.columnValues('PO #');
        const index = references.findIndex((reference) => reference.trim() !== '');
        expect(index, 'a listed quote has a PO #').toBeGreaterThanOrEqual(0);
        const orderNumber = numbers[index]!;
        const reference = references[index]!.trim();

        // Step 1: search by Order Number → only that quote.
        await ordersPage.orderNumberInput.fill(orderNumber);
        expect((await ordersPage.searchAndSettle()).success).toBe(true);
        await expect(ordersPage.grid.rows).toHaveCount(1);
        expect(await ordersPage.grid.columnValues('Order #')).toEqual([orderNumber]);

        // Step 2: Clear, search by PO # → the quote is listed and every row matches.
        await ordersPage.clearFilters();
        await ordersPage.poNumberInput.fill(reference);
        expect((await ordersPage.searchAndSettle()).success).toBe(true);
        await expect(ordersPage.grid.rows.first()).toBeVisible();
        expect(await ordersPage.grid.columnValues('Order #')).toContain(orderNumber);
        for (const value of await ordersPage.grid.columnValues('PO #')) {
          expect(value.toLowerCase()).toContain(reference.toLowerCase());
        }
      },
    );

    test(
      '06-ORD-QTE-07: An opened quote offers the quote actions',
      { annotation: { type: 'tc', description: '06-ORD-QTE-07' } },
      async ({ page, ordersPage, orderEditPage: editor }) => {
        // Step 1: click a quote row → Modify Order, Order Type Quote, its Order Number.
        const orderNumber = await openFirstQuote(page, ordersPage, editor);
        await expect(editor.field('Order Type')).toHaveValue('Quote');
        await expect(editor.field('Order Number')).toHaveValue(orderNumber);

        // Step 2: the action buttons (none is clicked).
        await expect(editor.convertToOrderButton).toBeVisible();
        await expect(editor.deleteButton).toBeVisible();
        await expect(editor.emailButton).toBeVisible();
        await expect(editor.printButton).toBeVisible();
      },
    );

    test(
      '06-ORD-QTE-08: Emailing a quote does not call it an invoice',
      {
        annotation: [
          { type: 'tc', description: '06-ORD-QTE-08' },
          {
            type: 'bug',
            description: 'BUG-DRAFT-050 — fails while the email is worded as an invoice',
          },
        ],
      },
      async ({ page, ordersPage, orderEditPage: editor }) => {
        await openFirstQuote(page, ordersPage, editor);

        // Step 1: Email → subject, message and attachment name refer to a quote, not an invoice.
        await editor.openEmail();
        const subject = await editor.emailSubject.inputValue();
        const message = await editor.emailMessage.inputValue();
        const attachment = await editor.emailAttachment.innerText();
        for (const [part, text] of Object.entries({ subject, message, attachment })) {
          expect.soft(text, `${part} calls it a quote`).toMatch(/quote/i);
          expect.soft(text, `${part} does not call it an invoice`).not.toMatch(/invoice/i);
        }

        // Step 2: Cancel → the dialog closes, nothing is sent.
        await editor.emailCancel.click();
        await expect(editor.emailSubject).toBeHidden();
      },
    );
  });
});
