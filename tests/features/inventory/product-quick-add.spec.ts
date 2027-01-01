import { test, expect, useRole } from '../../../src/fixtures/test';
import { ProductQuickAddPage } from '../../../src/pages/product-quick-add.page';
import { ProductsPage } from '../../../src/pages/products.page';
import { NO_MATCH, QUICK_ADD_SORT_COLUMNS } from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — Group 03 - Product Quick Add (read-only part: nothing is saved).
 * Automated here: 03-INV-QAD-01, -09, -10; -07 and -08 save a product: product-vendor-creation.spec.ts.
 * Not automated (callout "Clarification needed"): 03-INV-QAD-02 (Q-INV-025), 03-INV-QAD-04 (Q-INV-001/-002/-025),
 * 03-INV-QAD-06 (Q-INV-010/-025).
 */
test.describe('Group 03 - Product Quick Add', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '03-INV-QAD-01: Quick Add page shows the entry controls',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '03-INV-QAD-01' } },
    async ({ productQuickAddPage: quickAdd }) => {
      // Step 1: heading Product Quick Add.
      await quickAdd.goto();

      // Step 2: hint, Bar Code / Item Code, Pick Product Style (3 options), Next, Clear.
      await expect(quickAdd.barcodeHint).toBeVisible();
      await expect(quickAdd.barcodeInput).toBeVisible();
      await expect(quickAdd.productStyleSelect).toBeVisible();
      expect(await quickAdd.optionLabels(quickAdd.productStyleSelect)).toEqual([
        ...ProductQuickAddPage.PRODUCT_STYLES,
      ]);
      await expect(quickAdd.nextTab).toBeVisible();
      await expect(quickAdd.clearButton).toBeVisible();

      // Step 3: Next is disabled with Select Style and enabled after Multiple PK Type.
      await expect(quickAdd.nextTab).toBeDisabled();
      await quickAdd.pickProductStyle('Multiple PK Type');
      await expect(quickAdd.nextTab).toBeEnabled();
    },
  );

  test(
    '03-INV-QAD-09: Quick Add Search Results columns sort and toggle',
    { annotation: { type: 'tc', description: '03-INV-QAD-09' } },
    async ({ productQuickAddPage: quickAdd }) => {
      // 4 columns × 2 clicks, each a ProductsData request of ≈11 s (GRID-INV-02).
      test.setTimeout(900_000);

      // Precondition: Full Product Search expanded, Active? = Both (its default on this page), Search.
      await quickAdd.goto();
      await quickAdd.expandFullProductSearch();
      await quickAdd.search();
      await expect(quickAdd.grid.rows.first()).toBeVisible();

      // Steps 1-2: each column flips to the opposite order on each click (Pkg Type icon-only).
      await quickAdd.grid.expectColumnsSortable(QUICK_ADD_SORT_COLUMNS, {
        timeout: ProductsPage.REQUEST_TIMEOUT,
      });
    },
  );

  test(
    '03-INV-QAD-10: Quick Add lookup with an unknown Item Code shows an informational message',
    { annotation: { type: 'tc', description: '03-INV-QAD-10' } },
    async ({ productQuickAddPage: quickAdd }) => {
      test.setTimeout(180_000);

      // Step 1: before any lookup → "Click search to find the matching products."
      await quickAdd.goto();
      await quickAdd.grid.expectEmptyMessage(ProductsPage.BEFORE_SEARCH);

      // Step 2: unknown code typed key by key + Enter → no rows, no-match message, no range label.
      await expect(quickAdd.barcodeInput).toBeEditable();
      await quickAdd.lookUp(NO_MATCH.quickAddItemCode);
      await quickAdd.grid.expectEmptyMessage(ProductsPage.NO_MATCH);
    },
  );
});
