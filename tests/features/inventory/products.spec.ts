import { test, expect, useRole } from '../../../src/fixtures/test';
import { ProductsPage } from '../../../src/pages/products.page';
import {
  ACTIVE_OPTIONS,
  MULTI_CATEGORY,
  NO_MATCH,
  PRODUCT_TYPE_OPTIONS_CWC,
  PRODUCTS_COLUMNS_HQ,
  PRODUCTS_CORE_COLUMNS_CWC,
  PRODUCTS_SORT_COLUMNS,
} from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — Group 02 - Products search and grid (read-only).
 * Signed in as Tech User (CWC); the Distribu-HQ steps use a second, already signed-in Master Retailer page.
 * Every Products search / sort is a `POST /Inventory/ProductsData` of ≈11 s at CWC.
 * Automated here: the revised / new TCs 02-INV-PRD-01, -07, -10, -13, -24.
 * Not automated (callout "Clarification needed"): 02-INV-PRD-08 (Q-INV-017), 02-INV-PRD-11 (Q-INV-005),
 * 02-INV-PRD-21 (Q-INV-007).
 */
test.describe('Group 02 - Products search and grid', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '02-INV-PRD-01: Products page shows all filters and buttons',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '02-INV-PRD-01' } },
    async ({ productsPage: cwc, asRole }) => {
      // Step 1: the Products page opens.
      await cwc.goto();

      // Step 2: CWC filters (after Active? has loaded); no Manufacturer.
      for (const [name, control] of Object.entries({
        'Item Code': cwc.itemCodeInput,
        Description: cwc.descriptionInput,
        Department: cwc.departmentSelect,
        Category: cwc.categorySelect,
        'Sub Category': cwc.subCategorySelect,
        'Product Type': cwc.productTypeSelect,
        'Package Type': cwc.packageTypeSelect,
        'Active?': cwc.activeSelect,
        'Qty on Hand': cwc.qtyOnHandInput,
        'Qty Committed': cwc.qtyCommittedInput,
        'Qty on PO/Transfer/Return': cwc.qtyOnOrderInput,
        Price: cwc.priceInput,
        'Tax Group': cwc.taxGroupSelect,
        'Automatic Discount': cwc.automaticDiscountSelect,
        'Vendor Reorder #': cwc.vendorReorderInput,
      })) {
        await expect(control, `CWC filter ${name}`).toBeVisible();
      }
      expect(await cwc.optionLabels(cwc.productTypeSelect)).toEqual([...PRODUCT_TYPE_OPTIONS_CWC]);
      expect(await cwc.optionLabels(cwc.activeSelect)).toEqual([...ACTIVE_OPTIONS]);
      await expect(cwc.manufacturerSelect, 'CWC has no Manufacturer filter').toHaveCount(0);

      // Step 4: buttons; at CWC Select Categories appears after Multi-Category.
      for (const [name, control] of Object.entries({
        Search: cwc.searchButton,
        'Clear Filter': cwc.clearFilterButton,
        Add: cwc.addLink,
        'Export Grid': cwc.exportGridButton,
        'Multi-Category': cwc.multiCategoryButton,
        'Product Search Grid Options': cwc.gridOptionsToggle,
      })) {
        await expect(control, `button ${name}`).toBeVisible();
      }
      await expect(cwc.categoriesButton).toHaveCount(0);
      await cwc.useMultiCategory();
      await expect(cwc.categoriesButton).toBeVisible();

      // Step 3: Distribu-HQ filters — Manufacturer, Categories: (Multi-Category mode), no Kit,
      // no Tax Group / Automatic Discount / Vendor Reorder #.
      const hq = new ProductsPage(await asRole('master_retailer'));
      await hq.goto();
      for (const [name, control] of Object.entries({
        'Item Code': hq.itemCodeInput,
        Description: hq.descriptionInput,
        Department: hq.departmentSelect,
        'Categories:': hq.categoriesButton,
        'Sub Category': hq.subCategorySelect,
        Manufacturer: hq.manufacturerSelect,
        'Product Type': hq.productTypeSelect,
        'Package Type': hq.packageTypeSelect,
        'Active?': hq.activeSelect,
        'Qty on Hand': hq.qtyOnHandInput,
        'Qty Committed': hq.qtyCommittedInput,
        'Qty on PO/Transfer/Return': hq.qtyOnOrderInput,
        Price: hq.priceInput,
      })) {
        await expect(control, `HQ filter ${name}`).toBeVisible();
      }
      expect(
        await hq.optionLabels(hq.productTypeSelect),
        'HQ Product Type has no Kit',
      ).not.toContain('Kit');
      await expect(hq.taxGroupSelect, 'HQ has no Tax Group filter').toHaveCount(0);
      await expect(hq.automaticDiscountSelect, 'HQ has no Automatic Discount filter').toHaveCount(
        0,
      );
      await expect(hq.vendorReorderInput, 'HQ has no Vendor Reorder # filter').toHaveCount(0);
    },
  );

  test(
    '02-INV-PRD-07: Products grid shows the specified columns',
    { annotation: { type: 'tc', description: '02-INV-PRD-07' } },
    async ({ productsPage: cwc, asRole }) => {
      test.setTimeout(300_000);

      // Step 1: Search → the grid is populated.
      await cwc.goto();
      await cwc.search();
      await expect(cwc.grid.rows.first()).toBeVisible();

      // Step 2: CWC core columns.
      const headers = await cwc.grid.headerNames();
      expect(headers).toEqual(expect.arrayContaining([...PRODUCTS_CORE_COLUMNS_CWC]));

      // Step 3: each optional column is shown exactly when its "Show …" toggle is on.
      await cwc.openGridOptions();
      for (const { column, toggle } of ProductsPage.OPTIONAL_COLUMNS) {
        const on = await cwc.isGridOptionOn(toggle);
        expect(
          headers.includes(column),
          `"${column}" shown exactly when "${toggle}" is on (${on})`,
        ).toBe(on);
      }

      // Step 4: Distribu-HQ headers (readable without a search; INV-D1 blocks only the rows).
      const hq = new ProductsPage(await asRole('master_retailer'));
      await hq.goto();
      await expect
        .poll(() => hq.grid.headerNames())
        .toEqual(expect.arrayContaining([...PRODUCTS_COLUMNS_HQ]));
    },
  );

  test(
    '02-INV-PRD-10: Select Categories and Multi-Category choose several categories',
    { annotation: { type: 'tc', description: '02-INV-PRD-10' } },
    async ({ productsPage }) => {
      test.setTimeout(180_000);
      await productsPage.goto();

      // Step 1: Department = Cake, Multi-Category → an enabled Select Categories button replaces Category.
      await productsPage.selectDepartment(MULTI_CATEGORY.department);
      await productsPage.useMultiCategory();
      await expect(productsPage.categoriesButton).toBeEnabled();
      await expect(productsPage.categorySelect).toBeHidden();

      // Step 2: the Select Categories modal opens with a category grid.
      const dialog = await productsPage.openSelectCategories();
      await expect(dialog.heading).toBeVisible();
      await expect(dialog.rangeLabel).toHaveText(/Showing\s+1\s+-\s+10\s+of\s+\d+/);

      // Step 3: select two rows and add them → the modal closes, the filter shows both selections.
      await dialog.select(...MULTI_CATEGORY.categories);
      await dialog.addSelected();
      await expect(productsPage.categoriesButton).toHaveAccessibleName(
        new RegExp(`Selected ${MULTI_CATEGORY.categories.length}`),
      );

      // Step 4: Search → only the two categories.
      await productsPage.search();
      await expect(productsPage.grid.rows.first()).toBeVisible();
      const categories = await productsPage.grid.columnValues('Category');
      expect(categories.length).toBeGreaterThan(0);
      for (const category of categories) {
        expect([...MULTI_CATEGORY.categories], 'Category of a listed product').toContain(category);
      }
    },
  );

  test(
    '02-INV-PRD-13: Search with an Item Code that matches nothing',
    { annotation: { type: 'tc', description: '02-INV-PRD-13' } },
    async ({ productsPage, serverErrors }) => {
      test.setTimeout(180_000);
      await productsPage.goto();

      // Step 1: no data rows, one message row, no "Showing X - Y of N", no error (REQ-GRID-002).
      await productsPage.searchByItemCode(NO_MATCH.productItemCode);
      await productsPage.grid.expectEmptyMessage(ProductsPage.NO_MATCH);
      await expect(productsPage.searchErrorText).toBeHidden();
      expect(serverErrors).toEqual([]);
    },
  );

  test(
    '02-INV-PRD-24: Products grid columns sort and toggle',
    { annotation: { type: 'tc', description: '02-INV-PRD-24' } },
    async ({ productsPage }) => {
      // 14 columns × 2 clicks, each a ProductsData request of ≈11 s (GRID-INV-01).
      test.setTimeout(1_800_000);
      await productsPage.goto();
      await productsPage.search();
      await expect(productsPage.grid.rows.first()).toBeVisible();

      // Steps 1-2: every column flips to the opposite order on each click (Pkg Type / Active icon-only).
      await productsPage.grid.expectColumnsSortable(PRODUCTS_SORT_COLUMNS, {
        timeout: ProductsPage.REQUEST_TIMEOUT,
      });

      // Step 3: Vendor Reorder # has no sort link.
      await productsPage.grid.expectNotSortable('Vendor Reorder #');
    },
  );
});
