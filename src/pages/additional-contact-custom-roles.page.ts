import type { Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage } from './inventory-module.page';

/**
 * Configuration → Customer Control → Additional Contact Custom Roles (`/Configuration/AdditionalContactCustomRoles`,
 * title and h3 "Additional Contact Custom Roles", GRID-CFG-04). Filter group (Role Name, Status) with Search / Reset
 * and one Knockout grid, so it reuses `InventoryModulePage`. Search posts
 * `/Customers/GetAdditionalContactCustomRolesGridData`. Read-only: no role is added.
 *
 * Locators: qa/exploration/customers.locators.md → "Customer-related Configuration grids", "Automation-stage verification".
 */
export class AdditionalContactCustomRolesPage extends InventoryModulePage {
  static readonly NONE_YET = 'There are no custom roles in the system yet.';
  readonly path = '/Configuration/AdditionalContactCustomRoles';

  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Additional Contact Custom Roles',
      heading: 'Additional Contact Custom Roles',
      gridRequest: '/Customers/GetAdditionalContactCustomRolesGridData',
      buttonsInFilterGroup: true,
    });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Role Name' }) }),
      AdditionalContactCustomRolesPage.NONE_YET,
    );
  }
}
