import { test, expect, useRole } from '../../../src/fixtures/test';
import { ProductsPage } from '../../../src/pages/products.page';
import {
  ACTIVE_OPTIONS,
  MARKUP_FILTER,
  MULTI_CATEGORY,
  NO_MATCH,
  PRODUCT_TYPE_OPTIONS_CWC,
  PRODUCTS_COLUMNS_HQ,
  PRODUCTS_CORE_COLUMNS_CWC,
  PRODUCTS_SORT_COLUMNS,
  SPECIAL_INPUT,
} from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — Group 02 - Products search and grid (read-only).
 * Signed in as Tech User (CWC); the Distribu-HQ steps use a second, already signed-in Master Retailer page.
 * Every Products search / sort is a `POST /Inventory/ProductsData` of ≈11 s at CWC.
 * Automated here: 02-INV-PRD-01, -02, -05, -07, -10, -13, -16, -18, -22, -24, -25 (fails until BUG-DRAFT-031 is fixed).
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
    '02-INV-PRD-02: Products grid is empty until Search is clicked',
    { annotation: { type: 'tc', description: '02-INV-PRD-02' } },
    async ({ productsPage }) => {
      test.setTimeout(180_000);

      // Step 1: opened without input → no product rows, only the before-search message.
      await productsPage.goto();
      await productsPage.grid.expectEmptyMessage(ProductsPage.BEFORE_SEARCH);
      await expect(productsPage.grid.rows).toHaveCount(0);

      // Step 2: Search → product rows are displayed.
      await productsPage.search();
      await expect(productsPage.grid.rows.first()).toBeVisible();
      await expect(productsPage.grid.rangeLabel).toBeVisible();
    },
  );

  test(
    '02-INV-PRD-05: Active? filter restricts results',
    { annotation: { type: 'tc', description: '02-INV-PRD-05' } },
    async ({ productsPage }) => {
      test.setTimeout(300_000);
      await productsPage.goto();

      // Step 1: Active? = Active → every listed row shows Active.
      await productsPage.searchByActive('Active');
      await expect(productsPage.grid.rows.first()).toBeVisible();
      const active = await productsPage.grid.columnValues('Active');
      expect(active.length).toBeGreaterThan(0);
      expect(new Set(active), 'Active column with Active? = Active').toEqual(new Set(['Active']));
      const activeTotal = await productsPage.grid.total();

      // Step 2: Active? = Inactive → every listed row shows Inactive.
      await productsPage.searchByActive('Inactive');
      await expect(productsPage.grid.rows.first()).toBeVisible();
      const inactive = await productsPage.grid.columnValues('Active');
      expect(inactive.length).toBeGreaterThan(0);
      expect(new Set(inactive), 'Active column with Active? = Inactive').toEqual(
        new Set(['Inactive']),
      );
      const inactiveTotal = await productsPage.grid.total();

      // Step 3: Active? = Both → the union of both results.
      await productsPage.searchByActive('Both');
      await expect(productsPage.grid.rows.first()).toBeVisible();
      expect(await productsPage.grid.total(), 'Both = Active + Inactive').toBe(
        activeTotal + inactiveTotal,
      );
    },
  );

  test(
    '02-INV-PRD-16: Special characters in filters are escaped',
    { annotation: { type: 'tc', description: '02-INV-PRD-16' } },
    async ({ productsPage, dialogs, serverErrors }) => {
      test.setTimeout(240_000);

      // Step 1: a script tag in Description → no script, no dialog, no error page.
      await productsPage.goto();
      await productsPage.searchByDescription(SPECIAL_INPUT.script);
      await productsPage.expectLoaded();
      await expect(productsPage.serverErrorPage).toHaveCount(0);
      expect(dialogs, 'native dialogs').toEqual([]);

      // Step 2: a SQL-like value → no error and no unrelated rows.
      await productsPage.goto();
      await productsPage.searchByDescription(SPECIAL_INPUT.sqlLike);
      await expect(productsPage.searchErrorText).toBeHidden();
      for (const description of await productsPage.grid.columnValues('Description')) {
        expect(description, 'only legitimate matches').toContain(SPECIAL_INPUT.sqlLike);
      }
      await expect(productsPage.serverErrorPage).toHaveCount(0);
      expect(serverErrors).toEqual([]);
      expect(dialogs, 'native dialogs').toEqual([]);
    },
  );

  test(
    '02-INV-PRD-18: Network failure during Search shows a recoverable error',
    { annotation: { type: 'tc', description: '02-INV-PRD-18' } },
    async ({ productsPage }) => {
      test.setTimeout(240_000);
      await productsPage.goto();

      // Step 1: the Search request is aborted → a friendly error, no half-rendered grid.
      await productsPage.abortSearchRequests();
      try {
        await productsPage.clickSearch();
        await expect(
          productsPage.searchErrorText,
          'friendly error after a network failure',
        ).toBeVisible({ timeout: 30_000 });
        await expect(productsPage.grid.rows).toHaveCount(0);
      } finally {
        await productsPage.restoreSearchRequests();
      }

      // Step 2: network restored, Search again → the grid loads and the controls are enabled.
      await expect(productsPage.searchButton).toBeEnabled({ timeout: 30_000 });
      await productsPage.search();
      await expect(productsPage.grid.rows.first()).toBeVisible();
      await expect(productsPage.searchButton).toBeEnabled();
      await expect(productsPage.clearFilterButton).toBeEnabled();
    },
  );

  test(
    '02-INV-PRD-22: Refresh and Back after a Search',
    { annotation: { type: 'tc', description: '02-INV-PRD-22' } },
    async ({ page, productsPage, purchaseOrdersPage, serverErrors }) => {
      test.setTimeout(180_000);

      // Step 1: Search, then refresh → the page loads without error; the grid shows either rows or its
      // empty-state message (the post-refresh state follows app behaviour).
      await productsPage.goto();
      await productsPage.search();
      await expect(productsPage.grid.rows.first()).toBeVisible();
      await productsPage.reload();
      await productsPage.expectLoaded();
      await expect(productsPage.grid.rows.first().or(productsPage.grid.emptyState)).toBeVisible();
      await expect(productsPage.serverErrorPage).toHaveCount(0);

      // Step 2: another module, then Back → the Products page loads without error.
      await productsPage.sidebarLink('Purchase Orders').click();
      await expect(page).toHaveURL((url) => url.pathname === purchaseOrdersPage.path);
      await purchaseOrdersPage.expectLoaded();
      await purchaseOrdersPage.goBack();
      await expect(page).toHaveURL((url) => url.pathname === productsPage.path);
      await productsPage.expectLoaded();
      await expect(productsPage.serverErrorPage).toHaveCount(0);
      expect(serverErrors).toEqual([]);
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
      // The dialog's category grid can take over 10 s to load (triage RUN-20261229T134030).
      await expect(dialog.rangeLabel).toHaveText(/Showing\s+1\s+-\s+10\s+of\s+\d+/, {
        timeout: 30_000,
      });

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

  test(
    '02-INV-PRD-25: A "<" character in a filter does not cause a server error',
    { annotation: { type: 'tc', description: '02-INV-PRD-25' } },
    async ({ productsPage, serverErrors }) => {
      test.setTimeout(240_000);
      await productsPage.goto();
      // A first search without results keeps the before-search text (BUG-007), so search once with results.
      await productsPage.search();
      await expect(productsPage.grid.rows.first()).toBeVisible();

      // Step 1: "a<b" in Description + Search → no "Unexpected error"; the no-match or a validation message is shown.
      const result = await productsPage.trySearchByDescription(MARKUP_FILTER);
      expect.soft(result.message ?? '', 'answer of ProductsData').not.toMatch(/unexpected error/i);
      await expect(productsPage.serverFailureToast).toHaveCount(0);
      await expect(productsPage.refusedInputToast.or(productsPage.noMatchMessage)).toBeVisible();
      expect(serverErrors, 'no HTTP >= 500').toEqual([]);
    },
  );
});
