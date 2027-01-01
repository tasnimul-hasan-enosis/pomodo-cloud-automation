import type { Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage } from './inventory-module.page';

/**
 * Configuration → Unit of Measure (`/Configuration/UnitOfMeasure`, GRID-CFG-19): the grid loads on page open. It has the
 * same heading + Knockout grid shape as the Inventory pages. Read-only: Add is never clicked.
 *
 * Locators: qa/exploration/configuration.locators.md → "Unit of Measure".
 */
export class UnitOfMeasurePage extends InventoryModulePage {
  readonly path = '/Configuration/UnitOfMeasure';

  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Unit of Measure',
      heading: 'Unit of Measure',
      gridRequest: '/Configuration/GetUnitOfMeasures',
    });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Abbreviated Name' }) }),
      /^There are no /,
    );
  }
}
