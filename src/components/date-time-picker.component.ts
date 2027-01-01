import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Calendar with time selects attached to the From / To boxes of the report pages (daterangepicker, one per box; only
 * the open one is visible). A date counts only after **Apply** (BUG-034).
 *
 * Locators: qa/exploration/reports.locators.md → "Calendar of From / To".
 */
export class DateTimePickerComponent extends BaseComponent {
  /** Month row: previous arrow, "Jan 2027", next arrow. */
  private readonly monthRow: Locator;
  private readonly applyButton: Locator;

  constructor(page: Page) {
    super(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Su', exact: true }) })
        .filter({ visible: true }),
    );
    this.monthRow = this.root.getByRole('row').first();
    this.applyButton = page.getByRole('button', { name: 'Apply' }).filter({ visible: true });
  }

  /**
   * Sets `input` to `day` of the month after the one it shows, and applies it. Only days 13-22 are allowed: they occur
   * once in every calendar view, the others can repeat from the neighbouring months.
   */
  async pickNextMonth(input: Locator, day: number): Promise<void> {
    if (day < 13 || day > 22) throw new Error(`pickNextMonth: day ${day} can be ambiguous`);
    const before = await input.inputValue();
    await input.click();
    await expect(this.root).toBeVisible();
    const shownMonth = await this.monthRow.innerText();
    // The next arrow is an icon without a name: it is the last header of the month row.
    await this.monthRow.getByRole('columnheader').last().click();
    await expect(this.monthRow).not.toHaveText(shownMonth.trim());
    await this.root.getByRole('cell', { name: String(day), exact: true }).click();
    await this.applyButton.click();
    await expect(this.root).toBeHidden();
    await expect(input).not.toHaveValue(before);
  }
}
