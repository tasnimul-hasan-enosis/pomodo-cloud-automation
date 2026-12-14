import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';
import { cleanText } from './data-grid.component';

/** A calendar day; `month` is 1-12. */
export interface CalendarDay {
  year: number;
  month: number;
  day: number;
}

/**
 * bootstrap-datepicker drop-down attached to a date textbox (Inventory Snapshot Start / End Date; the same
 * widget is used by the other Inventory date filters). Typed text is ignored by these inputs, so a date can
 * only be set by picking it here.
 *
 * Locators: qa/exploration/inventory.locators.md → "Automation-stage verification" (2026-12-11):
 * the day, month and year views are separate tables (hidden ones stay in the DOM), so the root is the
 * **visible** table whose header row holds the "«" / "»" navigation.
 */
export class DatePickerComponent extends BaseComponent {
  static readonly MONTHS = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ] as const;

  readonly previousButton: Locator;
  readonly nextButton: Locator;
  /** Title cell between « and » ("December 2026" in the day view, "2026" in the month view). */
  readonly title: Locator;

  constructor(page: Page) {
    super(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: '«' }) })
        .filter({ visible: true }),
    );
    this.previousButton = this.root.getByRole('columnheader', { name: '«' });
    this.nextButton = this.root.getByRole('columnheader', { name: '»' });
    // The title is the header cell that is neither « nor »; it has no stable name of its own.
    this.title = this.root
      .getByRole('columnheader')
      .filter({ hasNotText: /^[«»]$/ })
      .first();
  }

  /**
   * Opens the picker from `input` and picks `date`: day view → title → month view, « / » to the year, the
   * month, then the day. Open the page fresh before picking (the picker keeps its last view while the page
   * is open).
   */
  async pick(input: Locator, date: CalendarDay): Promise<void> {
    await input.click();
    await expect(this.root).toBeVisible();
    await this.title.click();
    await expect(this.title).toHaveText(/^\s*\d{4}\s*$/);
    for (let step = 0; step < 50; step += 1) {
      const shownYear = Number(cleanText(await this.title.innerText()));
      if (shownYear === date.year) break;
      await (shownYear > date.year ? this.previousButton : this.nextButton).click();
      await expect(this.title).not.toHaveText(String(shownYear));
    }
    await expect(this.title).toHaveText(String(date.year));
    const month = DatePickerComponent.MONTHS[date.month - 1];
    if (!month) throw new Error(`DatePickerComponent.pick: invalid month ${date.month}.`);
    await this.root.getByText(month, { exact: true }).click();
    await this.dayCell(date.day).click();
  }

  /**
   * Day cell of the month shown. A six-week day view repeats some day numbers from the neighbouring months and the
   * cells carry no other accessible distinction (customers.locators.md → "Customer Since calendar"): days 1-12 can
   * reappear only at the end (next month), so the first cell is this month's; days 23-31 can appear only at the
   * start (previous month), so the last cell is this month's; days 13-22 are unique.
   */
  private dayCell(day: number): Locator {
    if (!Number.isInteger(day) || day < 1 || day > 31) {
      throw new Error(`DatePickerComponent.pick: invalid day ${day}.`);
    }
    const cells = this.root.getByRole('cell', { name: String(day), exact: true });
    return day <= 12 ? cells.first() : cells.last();
  }

  /** Formats a day the way the date inputs show it (MM/DD/YYYY). */
  static format(date: CalendarDay): string {
    const pad = (value: number): string => String(value).padStart(2, '0');
    return `${pad(date.month)}/${pad(date.day)}/${date.year}`;
  }
}
