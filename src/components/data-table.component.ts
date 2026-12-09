import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Data table / grid. Locates rows and cells by ARIA roles and visible text
 * instead of positional CSS so tests survive column re-ordering.
 */
export class DataTableComponent extends BaseComponent {
  constructor(page: Page, root: Locator = page.getByRole('table').first()) {
    super(page, root);
  }

  get rows(): Locator {
    // Skip the header row: data rows contain cells, header rows contain columnheaders
    return this.root.getByRole('row').filter({ has: this.page.getByRole('cell') });
  }

  rowContaining(text: string | RegExp): Locator {
    return this.rows.filter({ hasText: text });
  }

  columnHeader(name: string | RegExp): Locator {
    return this.root.getByRole('columnheader', { name });
  }

  async sortBy(column: string | RegExp): Promise<void> {
    await this.columnHeader(column).click();
  }

  async expectRowCount(count: number): Promise<void> {
    await expect(this.rows).toHaveCount(count);
  }

  async expectRowWithText(text: string | RegExp): Promise<void> {
    await expect(this.rowContaining(text)).toBeVisible();
  }

  /** Empty-state check — covers the "no data" checklist item. */
  async expectEmpty(emptyMessage: string | RegExp = /no (data|results|records)/i): Promise<void> {
    await expect(this.rows).toHaveCount(0);
    await expect(this.page.getByText(emptyMessage)).toBeVisible();
  }
}
