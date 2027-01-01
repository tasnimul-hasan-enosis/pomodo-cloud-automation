import { test, expect, useRole } from '../../../src/fixtures/test';
import { CustomerEditPage } from '../../../src/pages/customer-edit.page';
import type { HomePage } from '../../../src/pages/home.page';
import { OrderEditPage } from '../../../src/pages/order-edit.page';
import { ProductEditPage } from '../../../src/pages/product-edit.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import { newQaCustomer } from '../customers/customers.data';
import {
  COPY_TARGETS,
  CreatedHqCustomers,
  CreatedOrders,
  HQ_RECORDS,
  ORDER_ITEMS,
  UNKNOWN_ID,
  quantityOutcome,
} from './orders.data';

/**
 * qa/test-cases/orders.test-cases.md — Group 01 - Orders access and New Order: order editor (Distribu-HQ).
 * Automated here: 01-ORD-ADD-08, -09, -12 … -20, and 04-ORD-BAT-05 (Group 04), which needs the same seed and cleanup.
 *
 * Data: every test except -17 and -18 (read-only) creates ONE `QA-AUTO-<6 digits>` customer and ONE order. `afterEach` deletes the order
 * first (which releases its stock) and then deactivates the customer, also when an assertion failed. These tests are
 * tagged `@houston-mutation` (serial-state phase, one at a time) because they write on Distribu-HQ.
 * Verify them with `verify-run … --project serial-state`: the default project (chromium) leaves state-changing tests out.
 *
 * 01-ORD-ADD-08, -09 and 04-ORD-BAT-05 have not been run yet (no approved write run): the save message, the copy flow
 * and the return editor are taken from the page's code, not from a live write (orders.locators.md, 2027-01-01).
 *
 * Known defects, asserted as the required behaviour: -12 (BUG-DRAFT-029), -13 (BUG-DRAFT-030), -19 (BUG-DRAFT-033).
 * -14 also fails on the text of a first search without results ("… in the system yet."), the behaviour of BUG-010.
 */
test.describe('Group 01 - Order editor', { tag: ['@regression', '@ord'] }, () => {
  test.use(useRole('master_retailer'));

  test.describe('Creates an order (state-changing)', { tag: ['@houston-mutation'] }, () => {
    // Slow QA pages (a product search takes about 16 s) plus the cleanup, which shares the test's budget.
    test.describe.configure({ timeout: 420_000 });

    const customers = new CreatedHqCustomers();
    const orders = new CreatedOrders();

    test.afterEach(async ({ orderEditPage, customerEditPage }) => {
      try {
        await orders.cleanUp(orderEditPage);
      } finally {
        await customers.cleanUp(customerEditPage);
      }
    });

    /** Creates an active QA-AUTO customer; the form stays open on its record. */
    async function createCustomer(
      form: CustomerEditPage,
    ): Promise<{ id: number; account: string; name: string }> {
      const { id: runId, account } = newQaCustomer();
      const name = `QA-AUTO-Ord ${runId}`;
      await form.goto();
      customers.expectAccount(account);
      const id = await form.createCustomer({ account, company: name });
      customers.created(account, id);
      return { id, account, name };
    }

    /** Creates an order and registers it for cleanup; the editor stays open. */
    async function createOrder(home: HomePage, editor: OrderEditPage): Promise<number> {
      await home.goto();
      const id = await home.startNewOrder();
      orders.add(id);
      await editor.openOrder(id);
      return id;
    }

    /** Saved order with a customer, one item and this Reference Number; the editor stays open. */
    async function createSavedOrder(
      form: CustomerEditPage,
      home: HomePage,
      editor: OrderEditPage,
      reference: string,
    ): Promise<number> {
      const customer = await createCustomer(form);
      const id = await createOrder(home, editor);
      await editor.setCustomer(customer.name, customer.account);
      await editor.addItem({ itemCode: ORDER_ITEMS.general, quantity: 1, price: 2 });
      await editor.field('Reference Number').fill(reference);
      await editor.submitSave();
      // TODO: selector unverified against live HQ DOM (success message of Save & Continue).
      await expect(editor.alerts.first(), 'success message').toContainText(/success/i);
      return id;
    }

    test(
      '01-ORD-ADD-08: Create an order and see it under Open Orders',
      { annotation: { type: 'tc', description: '01-ORD-ADD-08' } },
      async ({ homePage, customerEditPage, orderEditPage: editor, ordersPage }) => {
        const reference = `QA-AUTO-${Date.now()}`;
        await ordersPage.goto();
        const openBefore = await ordersPage.queueCount('Open Orders');

        // Step 1: New Order, customer, item, Reference Number, Save & Continue → success message.
        await createSavedOrder(customerEditPage, homePage, editor, reference);

        // Step 2: Ref search under Open Orders → listed, count n+1.
        await ordersPage.goto();
        await ordersPage.searchByRef(reference);
        await expect(ordersPage.orderRow(reference)).toHaveCount(1);
        await expect.poll(() => ordersPage.queueCount('Open Orders')).toBe(openBefore + 1);
      },
    );

    test(
      '01-ORD-ADD-09: Delete a test order moves it to Deleted',
      { annotation: { type: 'tc', description: '01-ORD-ADD-09' } },
      async ({ homePage, customerEditPage, orderEditPage: editor, ordersPage }) => {
        const reference = `QA-AUTO-${Date.now()}`;
        // TODO: selector unverified against live HQ DOM (success message asserted in createSavedOrder).
        const id = await createSavedOrder(customerEditPage, homePage, editor, reference);
        await ordersPage.goto();
        const openBefore = await ordersPage.queueCount('Open Orders');
        const deletedBefore = await ordersPage.queueCount('Deleted');

        // Step 1: Delete → YES: the order leaves Open Orders.
        await editor.openOrder(id);
        await editor.deleteOrder();
        orders.settled(id);
        await ordersPage.goto();
        expect((await ordersPage.searchByRef(reference)).success, 'Open Orders search').toBe(true);
        await ordersPage.grid.expectEmptyMessage();

        // Step 2: it is listed under Deleted and both counts changed by one.
        await ordersPage.openQueue('Deleted');
        await ordersPage.searchByRef(reference);
        await expect(ordersPage.orderRow(reference)).toHaveCount(1);
        await expect.poll(() => ordersPage.queueCount('Open Orders')).toBe(openBefore - 1);
        await expect.poll(() => ordersPage.queueCount('Deleted')).toBe(deletedBefore + 1);
      },
    );

    test(
      '04-ORD-BAT-05: Copy Order to each target type',
      { annotation: { type: 'tc', description: '04-ORD-BAT-05' } },
      async ({ page, homePage, customerEditPage, orderEditPage: editor, ordersPage }) => {
        // One seed order, three copies and their cleanup.
        test.setTimeout(600_000);
        const reference = `QA-AUTO-${Date.now()}`;
        const sourceId = await createSavedOrder(customerEditPage, homePage, editor, reference);
        await editor.reloadOrder();
        const sourceNumber = await editor.field('Order Number').inputValue();

        // Steps 1-2: copy as Order, Quote and Return → a new record of that type opens.
        for (const { type, route, kind } of COPY_TARGETS) {
          await ordersPage.goto();
          // By number, because a copy may keep the reference. One row, so Select All selects only the seed.
          await ordersPage.orderNumberInput.fill(sourceNumber);
          await ordersPage.searchAndSettle();
          await expect(ordersPage.grid.rows).toHaveCount(1);
          await expect(ordersPage.orderRow(reference)).toHaveCount(1);
          await ordersPage.selectAllButton.click();
          // TODO: selector unverified against live HQ DOM (Copy Order result; return editor and its Delete button).
          const copyId = await ordersPage.copySelectedOrder(type);
          orders.add(copyId, kind);
          expect(copyId, 'the copy is a new record').not.toBe(sourceId);
          await expect(page).toHaveURL(new RegExp(`/Orders/${route}/${copyId}$`), {
            timeout: 60_000,
          });
          await expect(editor.field('Order Type')).toHaveValue(type, { timeout: 60_000 });
        }
      },
    );

    test(
      '01-ORD-ADD-12: A decimal quantity in quick add is not silently changed',
      { annotation: { type: 'tc', description: '01-ORD-ADD-12' } },
      async ({ homePage, customerEditPage, orderEditPage: editor }) => {
        const itemCode = ORDER_ITEMS.general;
        const customer = await createCustomer(customerEditPage);

        // Step 1: New Order + customer → the customer is shown.
        await createOrder(homePage, editor);
        await editor.setCustomer(customer.name, customer.account);
        await expect(editor.field('Customer Name')).toHaveValue(customer.name);

        // Step 2: quantity 3.7 → kept, or rejected with a message; never saved as another number.
        const message = await editor.submitQuickAdd({ itemCode, quantity: 3.7, price: 2 });
        await editor.reloadOrder();
        const saved = await editor.savedQuantity(itemCode);
        expect(quantityOutcome(3.7, saved, message)).toMatch(/^(kept|rejected with a message)$/);
      },
    );

    test(
      '01-ORD-ADD-13: A negative shipping charge is rejected',
      { annotation: { type: 'tc', description: '01-ORD-ADD-13' } },
      async ({ homePage, customerEditPage, orderEditPage: editor }) => {
        const itemCode = ORDER_ITEMS.general;
        const customer = await createCustomer(customerEditPage);

        // Step 1: order with one item → the line and totals are shown.
        await createOrder(homePage, editor);
        await editor.setCustomer(customer.name, customer.account);
        await editor.addItem({ itemCode, quantity: 1, price: 200 });
        await expect(editor.totalText('Subtotal')).toHaveText('$200.00');
        await expect(editor.totalText('Total')).toHaveText('$200.00');

        // Step 2: Shipping -100, Save & Continue, reload → not saved, Total not reduced.
        await editor.enterShipping(-100);
        await editor.submitSave();
        await editor.reloadOrder();
        await expect(editor.totalText('Subtotal')).toHaveText('$200.00');
        expect.soft(await editor.shippingAmount(), 'saved Shipping').toBeGreaterThanOrEqual(0);
        expect(await editor.amount('Total'), 'Total after reload').toBeGreaterThanOrEqual(200);
      },
    );

    test(
      '01-ORD-ADD-14: An inactive customer cannot be selected on an order',
      { annotation: { type: 'tc', description: '01-ORD-ADD-14' } },
      async ({ homePage, customerEditPage, orderEditPage: editor }) => {
        const customer = await createCustomer(customerEditPage);
        await customerEditPage.waitForRecord(customer.account);
        await customerEditPage.deactivate();

        // Step 1: the inactive customer is not found by name.
        const orderId = await createOrder(homePage, editor);
        await editor.searchCustomer(customer.name);
        // Soft, so that a wrong message (root cause of BUG-010) still fails the test but does not hide step 2.
        await expect.soft(editor.customerDialog.noMatchMessage).toBeVisible();
        await expect(editor.customerDialog.accountCell(customer.account)).toHaveCount(0);

        // Step 2: reactivated → the same search lists the customer.
        await customerEditPage.openRecord(customer.id);
        await customerEditPage.waitForRecord(customer.account);
        await customerEditPage.setActive(true);
        const saved = await customerEditPage.saveAndContinue();
        expect(saved.success, 'customer reactivated').toBe(true);
        await editor.openOrder(orderId);
        await editor.searchCustomer(customer.name);
        await expect(editor.customerDialog.accountCell(customer.account)).toBeVisible();
      },
    );

    test(
      '01-ORD-ADD-15: Adding an item commits stock and deleting the order restores it',
      { annotation: { type: 'tc', description: '01-ORD-ADD-15' } },
      async ({ homePage, customerEditPage, orderEditPage: editor, ordersPage, productsPage }) => {
        const itemCode = ORDER_ITEMS.zeroStock;
        const before = await productsPage.readStock(itemCode);
        const customer = await createCustomer(customerEditPage);

        // Step 1: quantity 1 → success message; Committed +1, On Hand unchanged.
        const orderId = await createOrder(homePage, editor);
        await editor.setCustomer(customer.name, customer.account);
        await editor.addItem({ itemCode, quantity: 1, price: 2 });
        await expect(editor.itemAddedToast).toBeVisible();
        expect(await productsPage.readStock(itemCode)).toEqual({
          onHand: before.onHand,
          committed: before.committed + 1,
        });

        // The order is in the open queue before it is deleted.
        await ordersPage.goto();
        await ordersPage.searchQueueByCustomer('Open Orders', customer.name);
        await expect(ordersPage.orderRow(customer.name)).toHaveCount(1);

        // Step 2: Delete → YES: gone from Open Orders, listed under Deleted, Committed restored.
        await editor.openOrder(orderId);
        await editor.deleteOrder();
        orders.settled(orderId);
        await ordersPage.goto();
        await ordersPage.searchQueueByCustomer('Open Orders', customer.name);
        await expect(ordersPage.orderRow(customer.name)).toHaveCount(0);
        await ordersPage.searchQueueByCustomer('Deleted', customer.name);
        await expect(ordersPage.orderRow(customer.name)).toHaveCount(1);
        expect(await productsPage.readStock(itemCode)).toEqual(before);
      },
    );

    test(
      '01-ORD-ADD-16: Shipping is added to the total and an unsaved change warns on leave',
      { annotation: { type: 'tc', description: '01-ORD-ADD-16' } },
      async ({ homePage, customerEditPage, orderEditPage: editor }) => {
        const itemCode = ORDER_ITEMS.general;
        const customer = await createCustomer(customerEditPage);
        await createOrder(homePage, editor);
        await editor.setCustomer(customer.name, customer.account);
        await editor.addItem({ itemCode, quantity: 1, price: 20 });
        expect(await editor.lineValue(itemCode, 'Tax Code')).toBe('No Tax');

        // Step 1: Total = Subtotal + Shipping.
        await editor.enterShipping(12.34);
        await expect(editor.totalText('Subtotal')).toHaveText('$20.00');
        await expect(editor.totalText('Total')).toHaveText('$32.34');

        // Step 2: reload without saving → the browser asks to confirm leaving.
        expect(await editor.reloadAndStay()).toBe('beforeunload');
      },
    );

    test(
      '01-ORD-ADD-19: Qty Available on an order line reflects stock on hand',
      { annotation: { type: 'tc', description: '01-ORD-ADD-19' } },
      async ({ homePage, customerEditPage, orderEditPage: editor, productsPage }) => {
        const itemCode = ORDER_ITEMS.inStock;
        const before = await productsPage.readStock(itemCode);
        expect(before.onHand, `${itemCode} has stock on hand`).toBeGreaterThan(0);
        const customer = await createCustomer(customerEditPage);
        await createOrder(homePage, editor);
        await editor.setCustomer(customer.name, customer.account);

        // Step 1: add 2 → Qty Available = On Hand minus Committed.
        await editor.addItem({ itemCode, quantity: 2, price: 5 });
        const available = Number(await editor.lineValue(itemCode, 'Qty Available'));
        const after = await productsPage.readStock(itemCode);
        expect(after.committed, 'the line is committed').toBe(before.committed + 2);
        expect(available, 'Qty Available on the order line').toBe(after.onHand - after.committed);
      },
    );

    test(
      '01-ORD-ADD-20: A multi-item order with partial stock commits and restores each item',
      { annotation: { type: 'tc', description: '01-ORD-ADD-20' } },
      async ({ homePage, customerEditPage, orderEditPage: editor, productsPage }) => {
        const { partialStock, inStock } = ORDER_ITEMS;
        const partialBefore = await productsPage.readStock(partialStock);
        const inStockBefore = await productsPage.readStock(inStock);
        expect(partialBefore.onHand, `${partialStock} has stock on hand`).toBeGreaterThan(0);
        expect(
          inStockBefore.onHand - inStockBefore.committed,
          `${inStock} covers a quantity of 2`,
        ).toBeGreaterThanOrEqual(2);
        const overQuantity = partialBefore.onHand + 3;
        const customer = await createCustomer(customerEditPage);

        // Step 1: one line above stock, one within → both added, totals add up, Committed rises per item.
        const orderId = await createOrder(homePage, editor);
        await editor.setCustomer(customer.name, customer.account);
        await editor.addItem({ itemCode: partialStock, quantity: overQuantity, price: 10 });
        await editor.addItem({ itemCode: inStock, quantity: 2, price: 5 });
        expect(Number(await editor.lineValue(partialStock, 'Qty Ordered'))).toBe(overQuantity);
        expect(Number(await editor.lineValue(inStock, 'Qty Ordered'))).toBe(2);
        const sum = overQuantity * 10 + 2 * 5;
        await expect.poll(() => editor.amount('Subtotal'), 'Subtotal = sum of the lines').toBe(sum);
        expect(await editor.amount('Total'), 'Total = sum of the lines').toBe(sum);
        expect(await productsPage.readStock(partialStock)).toEqual({
          onHand: partialBefore.onHand,
          committed: partialBefore.committed + overQuantity,
        });
        expect(await productsPage.readStock(inStock)).toEqual({
          onHand: inStockBefore.onHand,
          committed: inStockBefore.committed + 2,
        });

        // Step 2: Delete → YES: both items are back at their start values.
        await editor.openOrder(orderId);
        await editor.deleteOrder();
        orders.settled(orderId);
        expect(await productsPage.readStock(partialStock)).toEqual(partialBefore);
        expect(await productsPage.readStock(inStock)).toEqual(inStockBefore);
      },
    );
  });

  test(
    '01-ORD-ADD-17: An unknown order or customer ID shows no data',
    { annotation: { type: 'tc', description: '01-ORD-ADD-17' } },
    async ({ orderEditPage: editor, customerEditPage: customer }) => {
      test.slow();

      // Step 1: /Orders/Edit/<unknown> → no order data.
      await editor.openOrder(UNKNOWN_ID);
      await expect(editor.emptyLinesMessage).toBeVisible();
      await expect(editor.field('Order Number')).toHaveValue('');
      await expect(editor.field('Account Number')).toHaveValue('');
      await expect(editor.field('Customer Name')).toHaveValue('');
      await expect(editor.totalText('Total')).toHaveText('$0.00');

      // Step 2: /Customers/Edit/<unknown> → no customer data.
      await customer.openUnknownRecord(UNKNOWN_ID);
      await expect(customer.recordHeading).toHaveText('Customer: ()');
      await expect(customer.accountNumberInput).toHaveValue('');
      await expect(customer.companyNameInput).toHaveValue('');
      await expect(customer.firstNameInput).toHaveValue('');
      await expect(customer.lastNameInput).toHaveValue('');
      await expect(customer.billingField('Address Line 1')).toHaveValue('');
      await expect(customer.billingField('Phone')).toHaveValue('');
      await expect(customer.billingField('Email')).toHaveValue('');
    },
  );

  test.describe('Signed in to another company (read-only)', () => {
    test.use(useRole('tech_user'));

    test(
      "01-ORD-ADD-18: Another company's record IDs show no data",
      { annotation: { type: 'tc', description: '01-ORD-ADD-18' } },
      async ({ page, customerEditPage, productEditPage, orderEditPage, asRole }) => {
        // Eight slow record pages.
        test.setTimeout(420_000);
        const { customer, product, order, purchaseOrder } = HQ_RECORDS;

        // Precondition: the owners still see data under these IDs (otherwise blank pages would prove nothing).
        const hq = await asRole('master_retailer');
        const hqCustomer = new CustomerEditPage(hq);
        await hqCustomer.openRecord(customer.id);
        await hqCustomer.waitForRecord(customer.account);
        const hqProduct = new ProductEditPage(hq);
        await hqProduct.openProduct(product.id);
        await expect(hqProduct.itemCodeInput).toHaveValue(product.itemCode);
        const hqOrder = new OrderEditPage(hq);
        await hqOrder.openOrder(order.id);
        await expect(hqOrder.field('Account Number')).toHaveValue(order.account);
        const ownerPo = new RestrictedRoutePage(await asRole('sub_retailer_1'), purchaseOrder.path);
        await ownerPo.goto();
        await expect(ownerPo.moduleHeading(purchaseOrder.heading)).toBeVisible({ timeout: 30_000 });
        await expect(ownerPo.formControls.first()).toBeVisible({ timeout: 30_000 });

        // Step 1: customer and product as Cake & Wedding Cottage → no Distribu-HQ data.
        await customerEditPage.openUnknownRecord(customer.id);
        await expect(customerEditPage.recordHeading).toHaveText('Customer: ()');
        for (const field of [
          customerEditPage.accountNumberInput,
          customerEditPage.companyNameInput,
          customerEditPage.firstNameInput,
          customerEditPage.lastNameInput,
          customerEditPage.billingField('Address Line 1'),
          customerEditPage.billingField('Phone'),
          customerEditPage.billingField('Email'),
        ]) {
          await expect(field).toHaveValue('');
        }
        await productEditPage.openProduct(product.id);
        await expect(productEditPage.notFoundToast).toBeVisible();
        await expect(productEditPage.recordHeading).not.toContainText(product.itemCode);
        await expect(productEditPage.itemCodeInput).toHaveValue('');
        await expect(productEditPage.descriptionInput).toHaveValue('');
        await expect(productEditPage.extendedDescriptionInput).toHaveValue('');

        // Step 2: order and purchase order → no Distribu-HQ data.
        await orderEditPage.openOrder(order.id);
        await expect(orderEditPage.emptyLinesMessage).toBeVisible();
        await expect(orderEditPage.field('Order Number')).toHaveValue('');
        await expect(orderEditPage.field('Account Number')).toHaveValue('');
        await expect(orderEditPage.field('Customer Name')).toHaveValue('');
        await expect(orderEditPage.totalText('Total')).toHaveText('$0.00');
        const foreignPo = new RestrictedRoutePage(page, purchaseOrder.path);
        await foreignPo.goto();
        await expect(foreignPo.notValidForUser).toBeVisible({ timeout: 30_000 });
        await expect(foreignPo.formControls).toHaveCount(0);
        await expect(foreignPo.tables).toHaveCount(0);
      },
    );
  });
});
