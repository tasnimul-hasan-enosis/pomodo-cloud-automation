import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';

/**
 * Inventory → Departments & Categories (`/Inventory/Departments`): two tabs, each with its own filters and grid —
 * Departments (GRID-INV-08, `POST /Inventory/DepartmentsGridData`, loads on page open) and Sub Category
 * (GRID-INV-09, `POST /Inventory/SubCategoryGridData`). The hidden tab stays in the DOM; role queries skip it,
 * so the filters are scoped to the visible tab panel.
 *
 * Locators: qa/exploration/inventory.locators.md → "Departments & Categories" and "Automation-stage verification".
 */
export class DepartmentsPage extends InventoryModulePage {
  static readonly DEPARTMENTS_NO_MATCH = 'There are no departments matching your search.';
  static readonly DEPARTMENTS_NONE_YET = 'There are no departments in the system yet.';
  static readonly SUB_CATEGORIES_NO_MATCH = 'There are no sub categories matching your search.';
  static readonly DEPARTMENTS_REQUEST = '/Inventory/DepartmentsGridData';
  static readonly SUB_CATEGORIES_REQUEST = '/Inventory/SubCategoryGridData';

  readonly path = '/Inventory/Departments';

  readonly departmentsTab: Locator;
  readonly subCategoryTab: Locator;
  /** The visible tab panel (the hidden one is excluded from role queries). */
  readonly tabPanel: Locator;
  readonly departmentSelect: Locator;
  readonly departmentActiveSelect: Locator;
  /** Sub Category tab → Active: no accessible name; the only select there with an "Inactive" option. */
  readonly subCategoryActiveSelect: Locator;
  readonly departmentsGrid: DataGridComponent;
  readonly subCategoryGrid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Departments & Categories',
      heading: 'Departments & Categories',
      gridRequest: DepartmentsPage.DEPARTMENTS_REQUEST,
    });
    this.departmentsTab = page.getByRole('tab', { name: 'Departments' });
    this.subCategoryTab = page.getByRole('tab', { name: 'Sub Category' });
    this.tabPanel = page.getByRole('tabpanel');
    // Doubled names ("Department Department", "Active Active") → anchored RegExp.
    this.departmentSelect = this.tabPanel.getByRole('combobox', { name: /^Department/ });
    this.departmentActiveSelect = this.tabPanel.getByRole('combobox', { name: /^Active/ });
    this.subCategoryActiveSelect = this.tabPanel
      .getByRole('combobox')
      .filter({ has: page.getByRole('option', { name: 'Inactive' }) });
    this.departmentsGrid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Registers Available' }) }),
      oneOfTexts(DepartmentsPage.DEPARTMENTS_NO_MATCH, DepartmentsPage.DEPARTMENTS_NONE_YET),
    );
    this.subCategoryGrid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^# Associated Categories/ }) }),
      DepartmentsPage.SUB_CATEGORIES_NO_MATCH,
    );
  }

  async openSubCategoryTab(): Promise<void> {
    await this.subCategoryTab.click();
    await expect(this.subCategoryGrid.root).toBeVisible();
  }

  /** Departments tab: selects Department / Active and clicks Search. */
  async searchDepartments(filters: { department?: string; active?: string }): Promise<void> {
    if (filters.department) await this.departmentSelect.selectOption({ label: filters.department });
    if (filters.active) await this.departmentActiveSelect.selectOption({ label: filters.active });
    await this.search();
  }

  /** Sub Category tab: selects Active and clicks Search. */
  async searchSubCategories(filters: { active: string }): Promise<void> {
    await this.subCategoryActiveSelect.selectOption({ label: filters.active });
    const response = this.page.waitForResponse(
      (r) =>
        r.request().method() === 'POST' &&
        new URL(r.url()).pathname === DepartmentsPage.SUB_CATEGORIES_REQUEST,
      { timeout: this.requestTimeout },
    );
    await this.searchButton.click();
    await (await response).finished();
  }
}
