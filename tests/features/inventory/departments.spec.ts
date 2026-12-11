import { test, expect, useRole } from '../../../src/fixtures/test';
import { DepartmentsPage } from '../../../src/pages/departments.page';
import { DEPARTMENTS_SORT_COLUMNS, SUB_CATEGORY_SORT_COLUMNS } from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — Group 10 - Departments and Categories (read-only).
 * Automated here: 10-INV-DPT-03, -04, -05, -06.
 * Not automated (callout "Clarification needed"): 10-INV-DPT-01 (Q-INV-008), 10-INV-DPT-02 (Q-INV-001/-019).
 */
test.describe('Group 10 - Departments and Categories', { tag: ['@regression', '@inv'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '10-INV-DPT-03: Departments grid columns sort and toggle',
    { annotation: { type: 'tc', description: '10-INV-DPT-03' } },
    async ({ departmentsPage }) => {
      test.setTimeout(300_000);

      // Precondition: Departments tab; the grid loads on open.
      await departmentsPage.gotoAndWaitForGrid();
      await expect(departmentsPage.departmentsGrid.rows.first()).toBeVisible();

      // Steps 1-2: each column flips (Active / Registers Available icon-only, GRID-INV-08).
      await departmentsPage.departmentsGrid.expectColumnsSortable(DEPARTMENTS_SORT_COLUMNS);
    },
  );

  test(
    '10-INV-DPT-04: Departments search with no match shows an informational message',
    { annotation: { type: 'tc', description: '10-INV-DPT-04' } },
    async ({ departmentsPage }) => {
      // Step 1: Department = Bakery, Active = Inactive + Search → no rows, no-match message, no range label.
      await departmentsPage.gotoAndWaitForGrid();
      await expect(departmentsPage.departmentsGrid.rows.first()).toBeVisible();
      await departmentsPage.searchDepartments({ department: 'Bakery', active: 'Inactive' });
      await departmentsPage.departmentsGrid.expectEmptyMessage(
        DepartmentsPage.DEPARTMENTS_NO_MATCH,
      );
    },
  );

  test(
    '10-INV-DPT-05: Sub Category grid columns sort and toggle',
    { annotation: { type: 'tc', description: '10-INV-DPT-05' } },
    async ({ departmentsPage }) => {
      test.setTimeout(300_000);

      // Precondition: Sub Category tab with at least 2 sub categories.
      await departmentsPage.gotoAndWaitForGrid();
      await departmentsPage.openSubCategoryTab();
      await expect(departmentsPage.subCategoryGrid.rows.nth(1)).toBeVisible();

      // Steps 1-2: each column flips (Active icon-only, GRID-INV-09).
      await departmentsPage.subCategoryGrid.expectColumnsSortable(SUB_CATEGORY_SORT_COLUMNS);

      // Step 3: the unnamed edit column has no sort link.
      await departmentsPage.subCategoryGrid.expectNotSortable('');
    },
  );

  test(
    '10-INV-DPT-06: Sub Category search with no match shows an informational message',
    { annotation: { type: 'tc', description: '10-INV-DPT-06' } },
    async ({ departmentsPage }) => {
      // Step 1: Active = Inactive + Search (CWC has no inactive sub categories) → no-match message.
      await departmentsPage.gotoAndWaitForGrid();
      await departmentsPage.openSubCategoryTab();
      await expect(departmentsPage.subCategoryGrid.rows.first()).toBeVisible();
      await departmentsPage.searchSubCategories({ active: 'Inactive' });
      await departmentsPage.subCategoryGrid.expectEmptyMessage(
        DepartmentsPage.SUB_CATEGORIES_NO_MATCH,
      );
    },
  );
});
