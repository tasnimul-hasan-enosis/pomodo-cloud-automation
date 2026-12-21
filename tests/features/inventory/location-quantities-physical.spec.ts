import { test, expect, useRole } from '../../../src/fixtures/test';
import { LocationQuantitiesPage } from '../../../src/pages/location-quantities.page';
import { PhysicalInventoryPage } from '../../../src/pages/physical-inventory.page';
import { COMPANIES, PHYSICAL_INVENTORY_SORT_COLUMNS } from './inventory.data';

const { distribuHq, distribuHouston, evolve } = COMPANIES;

/** Qty on Hand / Qty Committed columns of the three Distribu locations (12-INV-LQT-01). */
const PER_LOCATION_COLUMNS = [distribuHq, distribuHouston, evolve].flatMap((company) => [
  `${company.name} Qty on Hand`,
  `${company.name} Qty Committed`,
]);

/**
 * qa/test-cases/inventory.test-cases.md — Group 12 - Location Quantities and Group 13 - Physical Inventory
 * (read-only).
 * Automated here: 12-INV-LQT-01, -02, 13-INV-PHY-03 (skips while CWC has fewer than 2 physical inventories) and
 * 13-INV-PHY-04.
 * Not automated: 13-INV-PHY-01, -02 (Clarification needed: Q-INV-007/-008/-015).
 */
test.describe('Group 12 - Location Quantities', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('master_retailer'));

  test(
    '12-INV-LQT-01: Location Quantities is empty until Search, then shows per-location quantities',
    {
      tag: ['@smoke'],
      annotation: [
        { type: 'tc', description: '12-INV-LQT-01' },
        {
          type: 'issue',
          description:
            'Suspected defect INV-D2 (not drafted): every search fails after ≈30 s with the toast "An unexpected error occurred while fetching the location quantities products grid data."; step 2 fails until it is fixed',
        },
      ],
    },
    async ({ locationQuantitiesPage: page }) => {
      test.setTimeout(240_000);

      // Step 1: per-location headers for Distribu-HQ, Distribu-Houston and Evolve; "Click search …".
      await page.goto();
      await expect
        .poll(() => page.grid.headerNames(), { message: 'per-location quantity columns' })
        .toEqual(expect.arrayContaining(PER_LOCATION_COLUMNS));
      await page.grid.expectEmptyMessage(LocationQuantitiesPage.BEFORE_SEARCH);

      // Step 2: Search (≥ 60 s allowed) → rows with quantities for all three locations, no error toast.
      await page.submitSearch();
      await expect(page.searchErrorText).toBeHidden();
      await expect(page.grid.rows.first()).toBeVisible();
      for (const column of PER_LOCATION_COLUMNS) {
        const values = await page.grid.columnValues(column);
        expect(values.length, column).toBeGreaterThan(0);
        for (const value of values) expect(value, `${column} holds a quantity`).toMatch(/\d/);
      }
    },
  );

  test(
    '12-INV-LQT-02: Refresh after Search restores the default empty prompt',
    { annotation: { type: 'tc', description: '12-INV-LQT-02' } },
    async ({ locationQuantitiesPage: page }) => {
      test.setTimeout(240_000);

      // Step 1: Search (the request may fail, INV-D2), then refresh → "Click search to find …" again.
      await page.goto();
      await page.submitSearch();
      await page.page.reload();
      await page.expectLoaded();
      await page.grid.expectEmptyMessage(LocationQuantitiesPage.BEFORE_SEARCH);
    },
  );
});

test.describe('Group 13 - Physical Inventory', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '13-INV-PHY-03: Physical Inventory grid columns sort and toggle',
    { annotation: { type: 'tc', description: '13-INV-PHY-03' } },
    async ({ physicalInventoryPage: page }) => {
      test.setTimeout(300_000);

      // Precondition: at least 2 physical inventories in the company. CWC has none (13-INV-PHY-04), so the
      // test stays skipped until test data exists (data precondition, not a product defect).
      await page.gotoAndWaitForGrid();
      const rows = await page.grid.rows.count();
      test.skip(
        rows < 2,
        `Blocked: ${rows} physical inventories at CWC; sorting needs at least 2.`,
      );

      // Steps 1-2: each column flips on every click (GRID-INV-11).
      await page.grid.expectColumnsSortable(PHYSICAL_INVENTORY_SORT_COLUMNS);
    },
  );

  test(
    '13-INV-PHY-04: Physical Inventory grid without data shows an informational message',
    { annotation: { type: 'tc', description: '13-INV-PHY-04' } },
    async ({ physicalInventoryPage, serverErrors }) => {
      // Step 1: CWC has no physical inventory → one message row.
      await physicalInventoryPage.gotoAndWaitForGrid();
      await physicalInventoryPage.grid.expectEmptyMessage(PhysicalInventoryPage.NONE_YET);

      // Step 2: Search with the default filters → the same message, no range label, no error.
      await physicalInventoryPage.search();
      await physicalInventoryPage.grid.expectEmptyMessage(PhysicalInventoryPage.NONE_YET);
      expect(serverErrors).toEqual([]);
    },
  );
});
