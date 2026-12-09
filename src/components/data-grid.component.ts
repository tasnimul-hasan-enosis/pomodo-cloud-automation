import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

export interface GridRange {
  from: number;
  to: number;
  total: number;
}

/** Strips icon-font glyphs (Unicode private-use area) and collapses whitespace. */
export function cleanText(value: string): string {
  return value.replace(/[-]/g, '').replace(/\s+/g, ' ').trim();
}

/**
 * Knockout data grid used across Pomodo (Company Listing, Retailer Groups, Inventory Products …):
 * a table with sort links in the headers, an empty-state row, and a pager below the table with page
 * number links, four icon-only first/previous/next/last links and a "Showing X - Y of N" label.
 *
 * Locators: super-user-company-listing.locators.md ("Automation-stage verification"),
 * inventory-products.locators.md ("Data grid").
 */
export class DataGridComponent extends BaseComponent {
  /** Single-cell row shown instead of data (e.g. "There are no retailers matching your search."). */
  readonly emptyState: Locator;
  private readonly emptyStateText: string | RegExp;
  readonly pager: Locator;
  /** "Showing X - Y of N" — the text contains newlines, so the RegExp uses \s+ between tokens. */
  readonly rangeLabel: Locator;
  readonly firstPageLink: Locator;
  readonly previousPageLink: Locator;
  readonly nextPageLink: Locator;
  readonly lastPageLink: Locator;

  constructor(page: Page, table: Locator, emptyStateText: string | RegExp) {
    super(page, table);
    this.emptyStateText = emptyStateText;
    this.emptyState = table.getByRole('cell', { name: emptyStateText });
    // CSS justified: the pager container has no role or name; it is needed to scope the icon-only
    // links, which have no accessible name (super-user-company-listing.locators.md).
    // eslint-disable-next-line playwright/no-raw-locators
    this.pager = page.locator('.table-paging');
    this.rangeLabel = page.getByText(/Showing\s+\d+\s+-\s+\d+\s+of\s+\d+/);
    this.firstPageLink = this.iconLink('fa-angle-double-left');
    this.previousPageLink = this.iconLink('fa-angle-left');
    this.nextPageLink = this.iconLink('fa-angle-right');
    this.lastPageLink = this.iconLink('fa-angle-double-right');
  }

  private iconLink(iconClass: string): Locator {
    // CSS justified: icon-only pager links (`<a><i class="fa …"></i></a>`) expose no accessible name.
    // eslint-disable-next-line playwright/no-raw-locators
    return this.pager.locator('a', { has: this.page.locator(`i.${iconClass}`) });
  }

  /** Data rows only — excludes the header row and the empty-state row. */
  get rows(): Locator {
    return (
      this.root
        .getByRole('row')
        .filter({ has: this.page.getByRole('cell') })
        // hasNot is evaluated relative to each row, so the inner locator starts from the page.
        .filter({ hasNot: this.page.getByRole('cell', { name: this.emptyStateText }) })
    );
  }

  rowContaining(text: string | RegExp): Locator {
    return this.rows.filter({ hasText: text });
  }

  columnHeader(name: string | RegExp): Locator {
    return this.root.getByRole('columnheader', { name });
  }

  sortLink(name: string | RegExp): Locator {
    return this.columnHeader(name).getByRole('link');
  }

  numberLink(pageNumber: number): Locator {
    return this.pager.getByRole('link', { name: String(pageNumber), exact: true });
  }

  /** Header captions without sort-icon glyphs, in column order. */
  async headerNames(): Promise<string[]> {
    return (await this.root.getByRole('columnheader').allInnerTexts()).map(cleanText);
  }

  /** Values of one column for every data row currently shown, in row order. */
  async columnValues(column: string): Promise<string[]> {
    const index = (await this.headerNames()).indexOf(column);
    if (index < 0) throw new Error(`Column "${column}" not found in the grid header.`);
    const values: string[] = [];
    for (const row of await this.rows.all()) {
      const cells = await row.getByRole('cell').allInnerTexts();
      values.push(cleanText(cells[index] ?? ''));
    }
    return values;
  }

  /** Parses the "Showing X - Y of N" label; null when the label is not rendered (empty result). */
  async range(): Promise<GridRange | null> {
    if ((await this.rangeLabel.count()) === 0) return null;
    const text = cleanText((await this.rangeLabel.textContent()) ?? '');
    const match = /Showing (\d+) - (\d+) of (\d+)/.exec(text);
    if (!match) return null;
    return { from: Number(match[1]), to: Number(match[2]), total: Number(match[3]) };
  }

  /** N of "Showing X - Y of N"; 0 when the result is empty (label not rendered). */
  async total(): Promise<number> {
    return (await this.range())?.total ?? 0;
  }

  async expectRange(from: number, to: number, total?: number): Promise<void> {
    await expect(this.rangeLabel).toHaveText(
      new RegExp(`Showing\\s+${from}\\s+-\\s+${to}\\s+of\\s+${total ?? '\\d+'}`),
    );
  }
}
