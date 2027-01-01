import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';
import {
  observeOrder,
  oppositeOrder,
  type ObservedOrder,
  type SortKind,
  type SortOrder,
} from './grid-sort';

export interface GridRange {
  from: number;
  to: number;
  total: number;
}

/** A column to check under REQ-GRID-001; `kind` defaults to `text`. */
export interface SortableColumn {
  name: string;
  kind?: SortKind;
}

export interface SortToggleOptions {
  /** How long each click may take to flip the order (default 15 s). */
  timeout?: number;
  /**
   * Dispatches the click event instead of a pointer click. Only for headers that Playwright reports as
   * "not stable" although a user can click them (seen on Company Listing); justify it at the call site.
   */
  dispatch?: boolean;
  /**
   * Path of the request each header click sends (e.g. `/Customers/CustomersData`). When set, every click waits for
   * that response before the order is read: grids whose sort icon flips before the rows arrive (Customer List,
   * customers.locators.md → "Grid sweep") would otherwise be judged on stale rows.
   */
  gridRequest?: string;
}

export interface SortToggleResult {
  column: string;
  /** Order before the first click; `flat`/`unsorted` when the grid was not sorted by this column. */
  start: ObservedOrder;
  first: SortOrder;
  second: SortOrder;
  /** Whether the visible rows confirmed each direction (false = only the sort icon could be checked). */
  dataVerified: { first: boolean; second: boolean };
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
  /** Loading overlay of the Knockout grid, visible only while a grid request runs (count 0 when idle). */
  readonly loadingOverlay: Locator;

  constructor(page: Page, table: Locator, emptyStateText: string | RegExp) {
    super(page, table);
    this.emptyStateText = emptyStateText;
    this.emptyState = table.getByRole('cell', { name: emptyStateText });
    // CSS justified: the pager container has no role or name; it is needed to scope the icon-only
    // links, which have no accessible name (super-user-company-listing.locators.md).
    // eslint-disable-next-line playwright/no-raw-locators
    this.pager = page.locator('.table-paging');
    // Only the visible label: tabbed pages keep the pager of the hidden tab in the DOM
    // (Departments & Categories, inventory.locators.md → "Automation-stage verification").
    this.rangeLabel = page
      .getByText(/Showing\s+\d+\s+-\s+\d+\s+of\s+\d+/)
      .filter({ visible: true });
    this.firstPageLink = this.iconLink('fa-angle-double-left');
    this.previousPageLink = this.iconLink('fa-angle-left');
    this.nextPageLink = this.iconLink('fa-angle-right');
    this.lastPageLink = this.iconLink('fa-angle-double-right');
    // CSS justified: `<div class="loading" data-bind="visible: activelyFetching">` has no role, name or text; it sits
    // next to the table in the grid panel and intercepts clicks while a request runs (inventory.locators.md →
    // "Grid loading overlay", triage RUN-20261211T131159). Page-scoped, visible copies only (tabbed pages).
    // eslint-disable-next-line playwright/no-raw-locators
    this.loadingOverlay = page
      .locator('div.loading[data-bind*="activelyFetching"]')
      .filter({ visible: true });
  }

  /** Waits until no grid request is running (the loading overlay is hidden). */
  async waitUntilIdle(timeout = 30_000): Promise<void> {
    await expect(this.loadingOverlay, 'Grid request still running').toHaveCount(0, { timeout });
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

  /** Every body cell, including the message cell of an empty grid. */
  get cells(): Locator {
    return this.root.getByRole('cell');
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

  /**
   * Layout of the first data row: the largest horizontal offset between a header and its cell (0 = aligned), and the
   * captions of cells whose text is wider than the cell.
   */
  async firstRowLayout(): Promise<{ misalignment: number; overflowing: string[] }> {
    const box = (elements: (HTMLElement | SVGElement)[]) =>
      elements
        .filter((el) => el.getBoundingClientRect().width > 0)
        .map((el) => {
          const { left, width } = el.getBoundingClientRect();
          return { left, width, overflows: el.scrollWidth > el.clientWidth + 1 };
        });
    const headers = await this.root.getByRole('columnheader').evaluateAll(box);
    const cells = await this.rows.first().getByRole('cell').evaluateAll(box);
    expect(cells, 'one cell per column').toHaveLength(headers.length);
    const names = await this.headerNames();
    return {
      misalignment: Math.max(
        ...headers.map((h, i) =>
          Math.max(Math.abs(h.left - cells[i].left), Math.abs(h.width - cells[i].width)),
        ),
      ),
      overflowing: names.filter((_, i) => cells[i]?.overflows),
    };
  }

  // ---- REQ-GRID-001 (column sorting) — qa/standards/grid-standards.md -------------------------

  /** Header cell of a column, found by its cleaned caption (exact, so "Name" never matches "Company Name"). */
  private async headerCell(column: string): Promise<Locator> {
    const index = (await this.headerNames()).indexOf(column);
    if (index < 0) throw new Error(`Column "${column}" not found in the grid header.`);
    return this.root.getByRole('columnheader').nth(index);
  }

  /** Order of the rows currently shown, judged on the cell texts of one column. */
  async currentOrder(column: string, kind: SortKind = 'text'): Promise<ObservedOrder> {
    return observeOrder(await this.sortValues(column), kind);
  }

  /**
   * Like `columnValues`, but a value stored with a leading blank keeps one leading space, because the server
   * sorts the stored value (ordinal: ' ' before '#'). `innerText` collapses that blank, so it is read from the
   * cell's raw text: blanks directly before the first character (markup indentation starts with a line break
   * and is ignored). Seen on CWC product " Thanksgiving 12ct" (OBS-031, triage RUN-20261211T131159).
   */
  private async sortValues(column: string): Promise<string[]> {
    const index = (await this.headerNames()).indexOf(column);
    if (index < 0) throw new Error(`Column "${column}" not found in the grid header.`);
    const values: string[] = [];
    for (const row of await this.rows.all()) {
      const cells = await row
        .getByRole('cell')
        .evaluateAll((elements) =>
          elements.map((cell) => [(cell as HTMLElement).innerText, cell.textContent ?? '']),
        );
      const [inner = '', raw = ''] = cells[index] ?? [];
      const value = cleanText(inner);
      values.push(value !== '' && /^[ \u00a0]+\S/.test(raw) ? ` ${value}` : value);
    }
    return values;
  }

  /**
   * Direction shown by the sort icon of a header (`fa-sort-<type>-asc|desc`, visible only on the column the grid is
   * sorted by). `none` = icon hidden (grid sorted by another column); `absent` = this grid has no icon.
   * The icon is the only direction signal that also works when the visible page holds a single distinct value.
   */
  async sortIndicator(column: string): Promise<SortOrder | 'none' | 'absent'> {
    const cell = await this.headerCell(column);
    // CSS justified: the sort icon is an <i> without role, name or text; its class carries the direction.
    // eslint-disable-next-line playwright/no-raw-locators
    const icons = cell.locator('i[class*="fa-sort-"]');
    if ((await icons.count()) === 0) return 'absent';
    const visible = icons.filter({ visible: true });
    if ((await visible.count()) === 0) return 'none';
    const classes = (await visible.first().getAttribute('class')) ?? '';
    if (/-desc\b/.test(classes)) return 'desc';
    if (/-asc\b/.test(classes)) return 'asc';
    return 'none';
  }

  /**
   * Sort state of a column: the icon direction when the grid has one, otherwise the row order. `data` is the order of
   * the rows on this page (`flat` = fewer than 2 distinct values, so the rows cannot confirm the direction).
   */
  private async sortState(
    column: string,
    kind: SortKind,
  ): Promise<{ direction: ObservedOrder; data: ObservedOrder }> {
    const [indicator, data] = await Promise.all([
      this.sortIndicator(column),
      this.currentOrder(column, kind),
    ]);
    if (indicator === 'absent') return { direction: data, data };
    return { direction: indicator === 'none' ? 'unsorted' : indicator, data };
  }

  /** Clicks the sort link of a column header; the header must contain exactly one link. */
  async clickHeader(
    column: string,
    options: Pick<SortToggleOptions, 'dispatch' | 'timeout' | 'gridRequest'> = {},
  ): Promise<void> {
    const link = (await this.headerCell(column)).getByRole('link');
    await expect(link, `Header "${column}" must be a sort link (REQ-GRID-001-e)`).toHaveCount(1);
    // A running grid request (on-load fetch or the previous sort) covers the header with its loading overlay.
    const budget = Math.max(options.timeout ?? 0, 30_000);
    await this.waitUntilIdle(budget);
    const { gridRequest } = options;
    const response = gridRequest
      ? this.page.waitForResponse((r) => new URL(r.url()).pathname === gridRequest, {
          timeout: budget,
        })
      : undefined;
    if (options.dispatch) await link.dispatchEvent('click');
    else await link.click({ timeout: options.timeout });
    if (response) await (await response).finished();
  }

  /**
   * One click plus the wait for its outcome: polls until the column's direction is `expected` (or, when `expected`
   * is undefined, any of asc/desc) AND — if the page shows at least 2 distinct values — the rows are really in that
   * order. Returns whether the rows confirmed the direction (`false` = only the icon could be checked).
   */
  private async clickAndExpect(
    column: string,
    kind: SortKind,
    expected: SortOrder | undefined,
    description: string,
    options: SortToggleOptions,
  ): Promise<{ direction: SortOrder; dataVerified: boolean }> {
    await this.clickHeader(column, options);
    await expect
      .poll(
        async () => {
          // Judge the rows only once the request has finished, so stale rows are never read.
          if ((await this.loadingOverlay.count()) > 0) return 'grid request still running';
          const { direction, data } = await this.sortState(column, kind);
          if (direction !== 'asc' && direction !== 'desc') return `no direction (${direction})`;
          if (expected && direction !== expected) return `unchanged (${direction})`;
          if (data !== 'flat' && data !== direction)
            return `icon ${direction} but rows are ${data}`;
          return direction;
        },
        {
          // The grid request itself can take >15 s on the QA server under parallel load (same budget as the pre-click idle wait).
          timeout: Math.max(options.timeout ?? 0, 30_000),
          message: `REQ-GRID-001: ${description} on "${column}" (${kind}) should ${expected ? `give ${expected}` : 'sort the column'}`,
        },
      )
      .toMatch(/^(asc|desc)$/);
    const { direction, data } = await this.sortState(column, kind);
    return { direction: direction as SortOrder, dataVerified: data === direction };
  }

  /**
   * REQ-GRID-001-a/b: clicking a header flips the column to the **opposite** of its current order.
   * Reads the current state, clicks, waits until the column shows the opposite direction (no fixed delays), then
   * clicks again and waits for the opposite of that. Works from `asc`, `desc` or a grid sorted by another column:
   * then the first click may go either way and the second click must reverse it.
   * The direction comes from the header's sort icon; rows are cross-checked whenever the page has ≥2 distinct values.
   * `dataVerified` in the result says whether the rows confirmed each step. A column that never shows ≥2 distinct
   * values on page 1 is only icon-verified: the register should say so.
   * Also checks that sorting does not change the result count (the "Showing X - Y of N" total).
   */
  async expectSortToggles(
    column: string,
    kind: SortKind = 'text',
    options: SortToggleOptions = {},
  ): Promise<SortToggleResult> {
    await expect(this.rows.first(), `Grid has no rows to sort by "${column}"`).toBeVisible({
      timeout: options.timeout ?? 15_000,
    });
    const { direction: start } = await this.sortState(column, kind);
    const total = await this.total();
    const startSorted = start === 'asc' || start === 'desc';

    const first = await this.clickAndExpect(
      column,
      kind,
      startSorted ? oppositeOrder(start) : undefined,
      startSorted ? `first click (was ${start})` : 'first click',
      options,
    );
    expect(await this.total(), 'Sorting must not change the result count').toBe(total);

    const second = await this.clickAndExpect(
      column,
      kind,
      oppositeOrder(first.direction),
      `second click (was ${first.direction})`,
      options,
    );
    expect(await this.total(), 'Sorting must not change the result count').toBe(total);

    return {
      column,
      start,
      first: first.direction,
      second: second.direction,
      dataVerified: { first: first.dataVerified, second: second.dataVerified },
    };
  }

  /** REQ-GRID-001 for a list of columns; stops at the first column that does not toggle. */
  async expectColumnsSortable(
    columns: SortableColumn[],
    options: SortToggleOptions = {},
  ): Promise<SortToggleResult[]> {
    const results: SortToggleResult[] = [];
    for (const column of columns) {
      results.push(await this.expectSortToggles(column.name, column.kind ?? 'text', options));
    }
    return results;
  }

  /** REQ-GRID-001-e: the header exists and has no sort link. */
  async expectNotSortable(...columns: string[]): Promise<void> {
    for (const column of columns) {
      const cell = await this.headerCell(column);
      await expect(cell, `Header "${column}" should be visible`).toBeVisible();
      await expect(
        cell.getByRole('link'),
        `Header "${column}" must not be a sort link (REQ-GRID-001-e)`,
      ).toHaveCount(0);
    }
  }

  // ---- REQ-GRID-002 (empty-grid message) -------------------------------------------------------

  /**
   * REQ-GRID-002-a/c: no data rows, one message cell with the registered text, no stale range label.
   * Pass `{ rangeLabel: false }` on pages where another grid also renders a "Showing X - Y of N" label.
   */
  async expectEmptyMessage(
    message: string | RegExp = this.emptyStateText,
    options: { rangeLabel?: boolean } = {},
  ): Promise<void> {
    await expect(this.rows, 'An empty grid must show no data rows (REQ-GRID-002-a)').toHaveCount(0);
    await expect(
      this.root.getByRole('cell', { name: message }),
      'An empty grid must show its informational message (REQ-GRID-002-a)',
    ).toBeVisible();
    if (options.rangeLabel ?? true) {
      await expect(
        this.rangeLabel,
        'An empty grid must not show a "Showing X - Y of N" label (REQ-GRID-002-c)',
      ).toHaveCount(0);
    }
  }
}
