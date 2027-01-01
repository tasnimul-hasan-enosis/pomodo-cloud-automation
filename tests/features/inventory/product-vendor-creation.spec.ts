import { test, expect, useRole } from '../../../src/fixtures/test';
import {
  trackConsoleErrors,
  trackDialogs,
  trackRequests,
  trackServerErrors,
} from '../../../src/fixtures/network';
import { ProductEditPage } from '../../../src/pages/product-edit.page';
import { ProductQuickAddPage } from '../../../src/pages/product-quick-add.page';
import { ProductsPage } from '../../../src/pages/products.page';
import { isGeneratedCode, newQaCode, withDeactivation } from './created-records';
import {
  QA_AUTO_PREFIX,
  QA_PRODUCT,
  QUICK_ADD_DESCRIPTION_MAX,
  QUICK_ADD_VENDOR,
  SPECIAL_INPUT,
  textOfLength,
} from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — the data-changing TCs of Groups 02, 03 and 08, at Cake & Wedding Cottage.
 * Automated here: 02-INV-PRD-14, -15, -17, 03-INV-QAD-07, -08, 08-INV-VND-02.
 *
 * The creating tests are tagged `@writes-cwc`: they change CWC totals that read-only tests compare in parallel, and they
 * would add records on every nightly CI run. They run only when a person allows it for that run (CLAUDE.md).
 * Every TC except 02-INV-PRD-14 and -17 (both expect a rejected save) leaves ONE inactive `QA-AUTO-` record per run (no Delete exists, Q-INV-001). Retries
 * are off so that a failing run does not add more.
 *
 * Messages are the observed baseline of Q-INV-002, not a specification. The unconfirmed candidates CD-1 … CD-6
 * (inventory.analysis.md §5.2) are not asserted: a comment marks each place where a test meets one.
 */
test.describe(
  'Products and vendors: create and make inactive',
  { tag: ['@regression', '@inv'] },
  () => {
    test.use(useRole('tech_user'));
    test.describe.configure({ retries: 0 });

    test(
      '02-INV-PRD-14: Add product with required fields empty is rejected',
      { annotation: { type: 'tc', description: '02-INV-PRD-14' } },
      async ({ page, productsPage, productEditPage: form }) => {
        test.setTimeout(240_000);
        const qaCodes = async (): Promise<string[]> => {
          await productsPage.goto();
          await productsPage.searchByItemCode(QA_AUTO_PREFIX);
          await expect(productsPage.grid.rows.first()).toBeVisible(); // the QA-AUTO-SEED products
          // Products of data-changing tests running in parallel are not this test's business.
          return (await productsPage.grid.columnValues('Item Code')).filter(
            (c) => !isGeneratedCode(c),
          );
        };
        const before = await qaCodes();

        // Step 1: Add + Save with all fields empty → "Product Item Code required.", nothing is created.
        // CD-1 (a code made only of spaces is saved) is a different input and is not covered here.
        await productsPage.openAddForm();
        await form.expectAddFormReady();
        const result = await form.save();
        expect(
          result?.success ?? false,
          'an unnamed product was created: make it inactive by hand',
        ).toBe(false);
        await expect(form.toastMessage(ProductEditPage.MESSAGES.itemCodeRequired)).toBeVisible();
        await expect(page).toHaveURL((url) => url.pathname === '/Inventory/Product/0');

        // Step 2: search QA-AUTO- → no new product.
        expect(await qaCodes()).toEqual(before);
      },
    );

    test(
      '02-INV-PRD-15: Add product with an existing Item Code is rejected',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '02-INV-PRD-15' } },
      async ({ page, context, productsPage, productEditPage: form }) => {
        test.setTimeout(420_000);
        const product = { ...QA_PRODUCT, itemCode: newQaCode() };

        await withDeactivation(context, async (register) => {
          // Step 1: create the product through Add.
          await productsPage.goto();
          await productsPage.openAddForm();
          await form.expectAddFormReady();
          await form.fillNewProduct(product);
          register('product', product.itemCode);
          const first = await form.save();
          expect(first?.success, `first save: ${first?.message}`).toBe(true);
          await expect(page).toHaveURL((url) => url.pathname === productsPage.path, {
            timeout: 30_000,
          });

          // Step 2: the same Item Code again → rejected with the message, no duplicate.
          await productsPage.goto();
          await productsPage.openAddForm();
          await form.expectAddFormReady();
          await form.fillNewProduct(product);
          const second = await form.save();
          expect(second?.success ?? false, 'second save with the same Item Code').toBe(false);
          await expect(form.toastMessage(ProductEditPage.MESSAGES.itemCodeInUse)).toBeVisible();
          expect(await productsPage.findProductIds(product.itemCode)).toHaveLength(1);
          // Step 3 (restore) runs in withDeactivation().
        });
      },
    );

    test(
      '02-INV-PRD-17: Script text in a new product description is rejected',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '02-INV-PRD-17' } },
      async ({ page, context, productsPage, productEditPage: form }) => {
        test.setTimeout(360_000);
        const product = {
          ...QA_PRODUCT,
          itemCode: newQaCode(),
          description: SPECIAL_INPUT.script,
        };

        await withDeactivation(context, async (register) => {
          // Step 1: add the product with a script tag as Description → rejected cleanly.
          await productsPage.goto();
          await productsPage.openAddForm();
          await form.expectAddFormReady();
          await form.fillNewProduct(product);
          const dialogs = trackDialogs(page);
          const serverErrors = trackServerErrors(page);
          const consoleErrors = trackConsoleErrors(page);
          register('product', product.itemCode); // in case the app ever accepts it
          const result = await form.save();
          expect(result?.status, 'save response status').toBe(200);
          expect(result?.success, `save: ${result?.message}`).toBe(false);
          // The toast currently appears twice (minor observation, not asserted).
          await expect(
            form.toastMessage(ProductEditPage.MESSAGES.inputNotValid).first(),
          ).toBeVisible();
          await expect(page).toHaveURL((url) => url.pathname === '/Inventory/Product/0');
          expect(dialogs, 'native dialogs').toEqual([]);
          expect(serverErrors, 'server errors').toEqual([]);
          expect(consoleErrors, 'console errors').toEqual([]);

          // Step 2: search the code → nothing was created. A new tab, so the unsaved form cannot block it.
          const search = new ProductsPage(await context.newPage());
          expect(await search.findProductIds(product.itemCode)).toEqual([]);
          // Step 3 (restore) runs in withDeactivation() if a product was created after all.
        });
      },
    );

    test(
      '03-INV-QAD-07: Double-click on Save Products creates one product',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '03-INV-QAD-07' } },
      async ({ page, context, productsPage, productQuickAddPage: quickAdd }) => {
        test.setTimeout(360_000);
        const product = { ...QA_PRODUCT, itemCode: newQaCode() };

        await withDeactivation(context, async (register) => {
          // Step 1: complete the form and double-click Save Products → the save is processed once.
          await quickAdd.goto();
          await quickAdd.startMultiplePkType();
          await quickAdd.fillProductInformation(product);
          await quickAdd.continueToProducts(QUICK_ADD_VENDOR.name, QUICK_ADD_VENDOR.cost);
          const saves = trackRequests(page, 'POST', ProductQuickAddPage.SAVE_REQUEST);
          register('product', product.itemCode);
          const result = await quickAdd.saveProducts({ doubleClick: true });
          expect(result.success, `save: ${result.message}`).toBe(true);
          expect.soft(saves, 'save requests for one double-click').toHaveLength(1);

          // Step 2: exactly one product has this Item Code.
          expect(await productsPage.findProductIds(product.itemCode)).toHaveLength(1);
          // Step 3 (restore) runs in withDeactivation().
        });
      },
    );

    test(
      '03-INV-QAD-08: Length limits and Unicode in the product form',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '03-INV-QAD-08' } },
      async ({ context, productsPage, productEditPage: form, productQuickAddPage: quickAdd }) => {
        test.setTimeout(360_000);
        const itemCode = newQaCode();
        const atLimit = textOfLength(QUICK_ADD_DESCRIPTION_MAX);

        await withDeactivation(context, async (register) => {
          // Step 1: 140 characters are accepted, the 141st is not. (Add Product stops at 35: CD-3, not asserted.)
          await quickAdd.goto();
          await quickAdd.startMultiplePkType();
          await quickAdd.fillProductInformation({ ...QA_PRODUCT, itemCode, description: atLimit });
          await expect(quickAdd.newDescriptionInput).toHaveValue(atLimit);
          await quickAdd.newDescriptionInput.fill(`${atLimit}Y`);
          await expect(quickAdd.newDescriptionInput).toHaveValue(atLimit);

          // The saved value equals the field value.
          await quickAdd.continueToProducts(QUICK_ADD_VENDOR.name, QUICK_ADD_VENDOR.cost);
          register('product', itemCode);
          const result = await quickAdd.saveProducts();
          expect(result.success, `save: ${result.message}`).toBe(true);
          const [id] = await productsPage.findProductIds(itemCode);
          await form.openProduct(id);
          await expect(form.descriptionInput).toHaveValue(atLimit, { timeout: 30_000 });
          // Step 2 (restore) runs in withDeactivation().
        });
      },
    );

    test(
      '08-INV-VND-02: Add and remove a vendor',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '08-INV-VND-02' } },
      async ({ page, context, vendorsPage, vendorEditPage: form }) => {
        test.setTimeout(240_000);
        const name = newQaCode();

        await withDeactivation(context, async (register) => {
          // Step 1: Add a vendor with a name and a unique code → saved, back on the list.
          // No success message is asserted either way (CD-6); the wording for an empty code is CD-4.
          await vendorsPage.goto();
          await vendorsPage.openAddForm();
          await form.expectLoaded();
          await form.fill(name, name);
          register('vendor', name);
          const result = await form.save();
          expect(result?.success, `save: ${result?.message}`).toBe(true);
          await expect(page).toHaveURL((url) => url.pathname === vendorsPage.path, {
            timeout: 30_000,
          });

          // Step 2: search by Name → the vendor is listed.
          await vendorsPage.expectLoaded();
          await vendorsPage.searchByName(name);
          await expect(vendorsPage.grid.rowContaining(name)).toHaveCount(1);
          // Step 3 (restore) runs in withDeactivation().
        });
      },
    );
  },
);
