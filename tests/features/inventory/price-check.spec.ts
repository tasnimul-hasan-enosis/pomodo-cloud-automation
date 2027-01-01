import { test, expect, useRole } from '../../../src/fixtures/test';
import { PriceCheckPage } from '../../../src/pages/price-check.page';
import { ProductsPage } from '../../../src/pages/products.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import { newQaCode, withDeactivation } from './created-records';
import { NO_MATCH, PRICE_CHECK_SORT_COLUMNS, QA_PRODUCT } from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — Group 04 - Price Check/Change. Read-only, except 04-INV-PRC-05 (`@writes-cwc`),
 * which creates its own product at Cake & Wedding Cottage.
 * Automated here: 04-INV-PRC-01, -02, -05, -07, -08.
 * Not automated (callout "Clarification needed"): 04-INV-PRC-03 (Q-INV-001/-009/-026).
 */
test.describe('Group 04 - Price Check/Change', { tag: ['@regression', '@inv'] }, () => {
  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '04-INV-PRC-01: Price Check/Change is not valid for HQ',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '04-INV-PRC-01' } },
      async ({ page, inventoryPage, serverErrors }) => {
        // Step 1: Inventory → Price Check/Change → "This option is not valid for HQ".
        await inventoryPage.goto();
        await inventoryPage.sidebarLink('Price Check/Change').click();
        const priceCheck = new PriceCheckPage(page);
        const denied = new RestrictedRoutePage(page, priceCheck.path);
        await denied.expectLoaded();
        await expect(denied.notValidForHq).toBeVisible();

        // Step 2: no price-edit controls (no Full Product Search, no inputs, no grid).
        await expect(priceCheck.fullProductSearchToggle).toHaveCount(0);
        await expect(priceCheck.onlySellableToggle).toHaveCount(0);
        await expect(denied.formControls).toHaveCount(0);
        await expect(denied.tables).toHaveCount(0);
        expect(serverErrors).toEqual([]);
      },
    );
  });

  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '04-INV-PRC-02: Full Product Search filters and Reset in Price Check',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '04-INV-PRC-02' } },
      async ({ priceCheckPage, asRole }) => {
        test.setTimeout(180_000);

        const checkFullProductSearch = async (priceCheck: PriceCheckPage, role: string) => {
          // Step 1: expand Full Product Search → filters, toggles and buttons; the grid asks for a search.
          await priceCheck.goto();
          await priceCheck.expandFullProductSearch();
          for (const [name, control] of Object.entries({
            'Item Code': priceCheck.itemCodeInput,
            Description: priceCheck.descriptionInput,
            Department: priceCheck.departmentSelect,
            Category: priceCheck.categorySelect,
            'Package Type': priceCheck.packageTypeSelect,
            'Product Type': priceCheck.productTypeSelect,
            'Active?': priceCheck.activeSelect,
            'Vendor Reorder #': priceCheck.vendorReorderInput,
            'Only Show Sellable Products': priceCheck.onlySellableToggle,
            'Include All Products in Package Family': priceCheck.includePackageFamilyToggle,
            'Multi-Category': priceCheck.multiCategoryButton,
            Search: priceCheck.searchButton,
            Reset: priceCheck.resetButton,
          })) {
            await expect(control, `${role}: ${name}`).toBeVisible();
          }
          expect(
            await priceCheck.isToggleOn(priceCheck.onlySellableToggle),
            `${role}: Only Show Sellable Products is on by default`,
          ).toBe(true);
          await priceCheck.grid.expectEmptyMessage(PriceCheckPage.BEFORE_SEARCH);

          // Step 2: Search with Only Show Sellable Products on → "Showing 1 - 10 of N".
          await priceCheck.search();
          await priceCheck.grid.expectRange(1, 10);
          const total = await priceCheck.grid.total();

          // Step 3: a Description, then Reset → inputs back to defaults; the grid keeps its last result.
          await priceCheck.enterDescription('Cake');
          await priceCheck.reset();
          await expect(priceCheck.descriptionInput).toHaveValue('');
          await expect(priceCheck.itemCodeInput).toHaveValue('');
          expect(await priceCheck.isToggleOn(priceCheck.onlySellableToggle)).toBe(true);
          await priceCheck.grid.expectRange(1, 10, total);
        };

        await checkFullProductSearch(priceCheckPage, 'tech_user');
        await checkFullProductSearch(
          new PriceCheckPage(await asRole('non_tech_user')),
          'non_tech_user',
        );
      },
    );

    test(
      '04-INV-PRC-07: Price Check Search Results columns sort and toggle',
      { annotation: { type: 'tc', description: '04-INV-PRC-07' } },
      async ({ priceCheckPage }) => {
        test.setTimeout(600_000);

        // Precondition: Full Product Search expanded, Search with the defaults.
        await priceCheckPage.goto();
        await priceCheckPage.expandFullProductSearch();
        await priceCheckPage.search();
        await expect(priceCheckPage.grid.rows.first()).toBeVisible();

        // Steps 1-2: each column flips (Item Code is sorted ascending by default; Pkg Type icon-only).
        await priceCheckPage.grid.expectColumnsSortable(PRICE_CHECK_SORT_COLUMNS, {
          timeout: ProductsPage.REQUEST_TIMEOUT,
        });

        // Step 3: the unnamed action column (Edit / Go to Product) has no sort link.
        await priceCheckPage.grid.expectNotSortable('');
      },
    );

    test(
      '04-INV-PRC-08: Price Check search with no match shows an informational message',
      { annotation: { type: 'tc', description: '04-INV-PRC-08' } },
      async ({ priceCheckPage }) => {
        test.setTimeout(180_000);

        // Step 1: expanded, no search yet → "Please click the Search button to search."
        await priceCheckPage.goto();
        await priceCheckPage.expandFullProductSearch();
        await priceCheckPage.grid.expectEmptyMessage(PriceCheckPage.BEFORE_SEARCH);

        // Step 2: Item Code QA-AUTO-NOMATCH-0000 + Search → no rows, no-match message, no range label.
        await expect(priceCheckPage.itemCodeInput).toBeEditable();
        await priceCheckPage.searchByItemCode(NO_MATCH.productItemCode);
        await priceCheckPage.grid.expectEmptyMessage(ProductsPage.NO_MATCH);
      },
    );
  });

  test.describe('Tech User, own product (serial-state)', () => {
    test.use(useRole('tech_user'));
    // Products cannot be deleted: a retry would leave one more inactive record.
    test.describe.configure({ retries: 0 });

    test(
      '04-INV-PRC-05: Invalid price values are rejected',
      {
        tag: ['@writes-cwc'],
        annotation: [
          { type: 'tc', description: '04-INV-PRC-05' },
          {
            type: 'issue',
            description:
              'Candidate CD-11: a Base Price of -1 is saved, so step 2 fails until it is fixed',
          },
        ],
      },
      async ({ page, context, productsPage, productEditPage: form, priceCheckPage }) => {
        test.setTimeout(600_000);
        const product = { ...QA_PRODUCT, itemCode: newQaCode() };

        await withDeactivation(context, async (register) => {
          // Precondition: an own product with a valid price, so that a lost or changed price is noticed.
          await productsPage.goto();
          await productsPage.openAddForm();
          await form.expectAddFormReady();
          await form.fillNewProduct(product);
          register('product', product.itemCode);
          const created = await form.save();
          expect(created?.success, `create product: ${created?.message}`).toBe(true);
          await expect(page).toHaveURL((url) => url.pathname === productsPage.path, {
            timeout: 30_000,
          });
          await priceCheckPage.openPriceDialog(product.itemCode);
          await priceCheckPage.typeBasePriceAndSave('5');
          await expect(priceCheckPage.savedToast).toBeVisible({ timeout: 30_000 });
          expect(await priceCheckPage.readBasePrice(product.itemCode)).toBe('$5.00');

          // Step 1: `abc` + Save → the letters are not accepted or are rejected with a message; price unchanged.
          await priceCheckPage.openPriceDialog(product.itemCode);
          await expect(priceCheckPage.basePriceInput).toHaveValue(/^5(\.0+)?$/);
          await priceCheckPage.typeBasePriceAndSave('abc');
          await expect(
            priceCheckPage.savedToast.or(priceCheckPage.rejectionToast).first(),
          ).toBeVisible({ timeout: 30_000 });
          // Soft, with a new baseline for step 2: typing letters over a price empties the box, and a blank price has
          // been seen saved as 0 (Q-INV-009).
          const afterLetters = await priceCheckPage.readBasePrice(product.itemCode);
          expect.soft(afterLetters, 'price after abc').toBe('$5.00');

          // Step 2: -1 + Save → rejected with a message; price unchanged.
          await priceCheckPage.openPriceDialog(product.itemCode);
          await priceCheckPage.typeBasePriceAndSave('-1');
          await expect
            .soft(priceCheckPage.rejectionToast.first(), 'message that -1 is rejected')
            .toBeVisible({ timeout: 30_000 });
          expect(await priceCheckPage.readBasePrice(product.itemCode), 'price after -1').toBe(
            afterLetters,
          );
          // Restore: withDeactivation() makes the product inactive.
        });
      },
    );
  });
});
