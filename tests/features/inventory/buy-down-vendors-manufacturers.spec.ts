import { test, expect, useRole } from '../../../src/fixtures/test';
import { ManufacturersPage } from '../../../src/pages/manufacturers.page';
import { ProductsPage } from '../../../src/pages/products.page';
import { VendorsPage } from '../../../src/pages/vendors.page';
import {
  BUY_DOWN_SORT_COLUMNS,
  MANUFACTURERS_SORT_COLUMNS,
  NO_MATCH,
  VENDORS_SORT_COLUMNS,
} from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — Group 07 - Buy Down and Price Changes, Group 08 - Vendors and
 * Group 09 - Manufacturers (read-only: no buy down, vendor or manufacturer is created or removed).
 * Automated here: 07-INV-BDN-04, -05; 08-INV-VND-03, -04; 09-INV-MFR-01, -02, -03.
 * Not automated (callout "Clarification needed"): 07-INV-BDN-01 (Q-INV-013), 07-INV-BDN-03 (Q-INV-013).
 */
test.describe('Group 07 - Buy Down and Price Changes', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '07-INV-BDN-04: Buy Down product grid columns sort and toggle',
    { annotation: { type: 'tc', description: '07-INV-BDN-04' } },
    async ({ buyDownPage }) => {
      test.setTimeout(600_000);

      // Precondition: Search with no filters.
      await buyDownPage.goto();
      await buyDownPage.search();
      await expect(buyDownPage.grid.rows.first()).toBeVisible();

      // Steps 1-2: each column flips (Pkg Type, Buy Down Name, Saved Base Price icon-only, GRID-INV-06).
      await buyDownPage.grid.expectColumnsSortable(BUY_DOWN_SORT_COLUMNS, { timeout: 30_000 });

      // Step 3: Buy Down Price and the unnamed last column have no sort link.
      await buyDownPage.grid.expectNotSortable('Buy Down Price', '');
    },
  );

  test(
    '07-INV-BDN-05: Buy Down search with no match shows an informational message',
    { annotation: { type: 'tc', description: '07-INV-BDN-05' } },
    async ({ buyDownPage }) => {
      // Step 1: before a search → "Click search to find the matching products."
      await buyDownPage.goto();
      await buyDownPage.grid.expectEmptyMessage(ProductsPage.BEFORE_SEARCH);

      // Step 2: Only Show Current Buy Downs + Search (CWC has none) → no-match message, no range label.
      await expect(buyDownPage.onlyCurrentBuyDownsToggle).toBeVisible();
      await buyDownPage.searchCurrentBuyDowns();
      await buyDownPage.grid.expectEmptyMessage(ProductsPage.NO_MATCH);
    },
  );
});

test.describe('Group 08 - Vendors', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '08-INV-VND-03: Vendors grid columns sort and toggle',
    { annotation: { type: 'tc', description: '08-INV-VND-03' } },
    async ({ vendorsPage }) => {
      test.setTimeout(300_000);

      // Precondition: Search with no filters (the grid no longer loads on open, see BUG-007).
      await vendorsPage.goto();
      await vendorsPage.search();
      await expect(vendorsPage.grid.rows.first()).toBeVisible();

      // Steps 1-2: each visible column flips (GRID-INV-07).
      await vendorsPage.grid.expectColumnsSortable(VENDORS_SORT_COLUMNS);
    },
  );

  test(
    '08-INV-VND-04: Vendors search with no match shows an informational message',
    { annotation: { type: 'tc', description: '08-INV-VND-04' } },
    async ({ vendorsPage }) => {
      // Precondition: Search with no filters (the grid no longer loads on open, see OBS-033).
      await vendorsPage.goto();
      await vendorsPage.search();
      await expect(vendorsPage.grid.rows.first()).toBeVisible();
      // Step 1: Name zzzz-no-such + Search → no rows, no-match message, no range label.
      await vendorsPage.searchByName(NO_MATCH.name);
      await vendorsPage.grid.expectEmptyMessage(VendorsPage.NO_MATCH);
    },
  );
});

test.describe('Group 09 - Manufacturers', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('master_retailer'));

  test(
    '09-INV-MFR-01: Manufacturers filters, Search and Reset',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '09-INV-MFR-01' } },
    async ({ manufacturersPage: page }) => {
      test.setTimeout(300_000);

      // Step 1: filters Name, Code, Active? and buttons Add, Search, Reset.
      await page.gotoAndWaitForGrid();
      await expect(page.grid.rows.first()).toBeVisible();
      for (const control of [page.nameInput, page.codeInput, page.activeSelect, page.addLink]) {
        await expect(control).toBeVisible();
      }
      await expect(page.searchButton).toBeVisible();
      await expect(page.resetButton).toBeVisible();
      const defaultTotal = await page.grid.total();
      const [firstName] = await page.grid.columnValues('Name');
      const [firstCode] = await page.grid.columnValues('Code');
      expect(firstName, 'a manufacturer name to filter by').toBeTruthy();
      expect(firstCode, 'a manufacturer code to filter by').toBeTruthy();

      // Step 2: Name, Code and Active? one at a time (Reset between them).
      await page.searchByName(firstName);
      await expect(page.grid.rows.first()).toBeVisible();
      for (const name of await page.grid.columnValues('Name')) {
        expect(name.toLowerCase()).toContain(firstName.toLowerCase());
      }
      await page.nameInput.clear();

      await page.searchByCode(firstCode);
      await expect(page.grid.rows.first()).toBeVisible();
      for (const code of await page.grid.columnValues('Code')) {
        expect(code.toLowerCase()).toContain(firstCode.toLowerCase());
      }
      await page.codeInput.clear();

      await page.searchByActive('Both');
      await expect(page.grid.rows.first()).toBeVisible();
      expect(
        await page.grid.total(),
        'Both includes every Active manufacturer',
      ).toBeGreaterThanOrEqual(defaultTotal);

      // Step 3: Reset clears the filters.
      await page.nameInput.fill(firstName);
      await page.codeInput.fill(firstCode);
      await page.reset();
      await expect(page.nameInput).toHaveValue('');
      await expect(page.codeInput).toHaveValue('');
      expect(await page.selectedActive()).toBe('Active');
    },
  );

  test(
    '09-INV-MFR-02: Manufacturers grid columns sort and toggle',
    { annotation: { type: 'tc', description: '09-INV-MFR-02' } },
    async ({ manufacturersPage }) => {
      test.setTimeout(300_000);

      // Precondition: Distribu-HQ selected; the grid loads on open.
      await manufacturersPage.gotoAndWaitForGrid();
      await expect(manufacturersPage.grid.rows.first()).toBeVisible();

      // Steps 1-2: Name (default asc), Code, Active (icon-only) flip on each click (GRID-INV-12).
      await manufacturersPage.grid.expectColumnsSortable(MANUFACTURERS_SORT_COLUMNS);
    },
  );

  test(
    '09-INV-MFR-03: Manufacturers search with no match shows an informational message',
    { annotation: { type: 'tc', description: '09-INV-MFR-03' } },
    async ({ manufacturersPage }) => {
      // Step 1: Name zzzz-no-such + Search → no rows, no-match message, no range label.
      await manufacturersPage.gotoAndWaitForGrid();
      await expect(manufacturersPage.grid.rows.first()).toBeVisible();
      await manufacturersPage.searchByName(NO_MATCH.name);
      await manufacturersPage.grid.expectEmptyMessage(ManufacturersPage.NO_MATCH);
    },
  );
});
