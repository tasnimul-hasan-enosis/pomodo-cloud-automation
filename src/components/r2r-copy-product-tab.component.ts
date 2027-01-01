import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';
import { DataGridComponent } from './data-grid.component';

/**
 * Super User company detail → R2R Copy Product tab. Read-only: no retailer is added or removed.
 * Locators: qa/exploration/product-catalogue.locators.md.
 */
export class R2RCopyProductTabComponent extends BaseComponent {
  static readonly COLUMNS = ['Name', 'Account Number', 'Type', 'Company Code'] as const;
  static readonly EMPTY_MESSAGE = 'There are no retailers in the system yet.';

  readonly availableFromToggle: Locator;
  readonly availableToToggle: Locator;
  readonly retailerSearchButton: Locator;
  readonly selectAllButton: Locator;
  readonly removeSelectedButton: Locator;
  /** Caption of the grid while "Products Available From" is the chosen direction (default). */
  readonly availableFromGridTitle: Locator;
  /** GRID-SU-07. */
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    // The caption "Copy Products Configuration" is a fieldset legend: role group, not heading.
    super(page, page.getByRole('group', { name: 'Copy Products Configuration', exact: true }));
    this.availableFromToggle = this.root.getByRole('button', { name: 'Products Available From' });
    this.availableToToggle = this.root.getByRole('button', { name: 'Products Available To' });
    this.retailerSearchButton = this.root.getByRole('button', { name: 'Retailer Search' });
    this.selectAllButton = this.root.getByRole('button', { name: 'Select All (Selected: 0)' });
    this.removeSelectedButton = this.root.getByRole('button', { name: 'Remove Selected' });
    this.availableFromGridTitle = this.root.getByText('Products Available From Retailers', {
      exact: true,
    });
    this.grid = new DataGridComponent(
      page,
      this.root.getByRole('table'),
      R2RCopyProductTabComponent.EMPTY_MESSAGE,
    );
  }

  /** Visible caption of the panel (the legend). */
  get caption(): Locator {
    return this.root.getByText('Copy Products Configuration', { exact: true });
  }
}
