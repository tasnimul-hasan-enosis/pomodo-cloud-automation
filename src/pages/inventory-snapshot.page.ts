import { type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { DatePickerComponent, type CalendarDay } from '../components/date-picker.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';

/**
 * Inventory → Inventory Snapshot (`/Inventory/InventoryValueBatch`): Batch Details, filters and the batch grid
 * (GRID-INV-10), loaded on page open (`POST /Report/InventoryValueBatchData`). Distribu-HQ adds a Location filter
 * and column. Create Snapshot, Save PDF and Email PDF are never clicked by this page object.
 *
 * Locators: qa/exploration/inventory.locators.md → "Inventory Snapshot", "Inventory Snapshot (HQ)" and
 * "Automation-stage verification" (date picker, range semantics).
 */
export class InventorySnapshotPage extends InventoryModulePage {
  static readonly NO_MATCH = 'There are no Inventory Snapshots using your search.';
  static readonly NONE_YET = 'There are no Inventory Snapshots.';

  readonly path = '/Inventory/InventoryValueBatch';

  readonly batchDetails: Locator;
  readonly autoBatchFrequencyInput: Locator;
  readonly createSnapshotButton: Locator;
  readonly batchIdInput: Locator;
  readonly totalValueInput: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  /** HQ only. */
  readonly locationSelect: Locator;
  readonly savePdfButton: Locator;
  readonly emailPdfButton: Locator;
  /** Any message about the value entered; the wording is not specified (pm-questions row 89). */
  readonly invalidValueMessage: Locator;
  readonly datePicker: DatePickerComponent;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Inventory Snapshot',
      heading: 'Inventory Snapshot',
      gridRequest: '/Report/InventoryValueBatchData',
    });
    this.batchDetails = page.getByRole('group', { name: 'Batch Details' });
    this.autoBatchFrequencyInput = page.getByRole('textbox', { name: 'Auto Batch Frequency' });
    this.createSnapshotButton = page.getByRole('button', { name: 'Create Snapshot' });
    this.batchIdInput = page.getByRole('textbox', { name: 'BatchId' });
    this.totalValueInput = page.getByRole('textbox', { name: 'Total Weighted Avg Cost Value' });
    this.startDateInput = page.getByRole('textbox', { name: 'Start Date' });
    this.endDateInput = page.getByRole('textbox', { name: 'End Date' });
    this.locationSelect = page.getByRole('combobox', { name: 'Location' });
    this.savePdfButton = page.getByRole('button', { name: 'Save PDF' });
    this.emailPdfButton = page.getByRole('button', { name: 'Email PDF' });
    this.datePicker = new DatePickerComponent(page);
    this.invalidValueMessage = page.getByText(/valid|numeric|numbers? only|must be a number/i);
    this.grid = new DataGridComponent(
      page,
      page.getByRole('table').filter({
        has: page.getByRole('columnheader', { name: /^Total Weighted Average Cost Value/ }),
      }),
      oneOfTexts(InventorySnapshotPage.NO_MATCH, InventorySnapshotPage.NONE_YET),
    );
  }

  /** Selects a batch row (Save PDF / Email PDF appear; neither is clicked). */
  async selectBatchRow(index = 0): Promise<void> {
    await this.grid.rows.nth(index).click();
  }

  /** Picks Start Date and End Date in the date picker (typed dates are ignored by these inputs). */
  async setDateRange(start: CalendarDay, end: CalendarDay): Promise<void> {
    await this.datePicker.pick(this.startDateInput, start);
    await this.datePicker.pick(this.endDateInput, end);
  }

  /** Opened / Closed Date/Time of every batch row shown (epoch ms; NaN for a blank cell). */
  async batchPeriods(): Promise<{ opened: number; closed: number }[]> {
    const [opened, closed] = await Promise.all([
      this.grid.columnValues('Opened Date/Time'),
      this.grid.columnValues('Closed Date/Time'),
    ]);
    return opened.map((value, i) => ({
      opened: Date.parse(value),
      closed: Date.parse(closed[i] ?? ''),
    }));
  }

  async searchByBatchId(batchId: string): Promise<void> {
    await this.batchIdInput.fill(batchId);
    await this.search();
  }

  /** Like `searchByBatchId()`, for a value the page may refuse without sending a request. */
  async trySearchByBatchId(batchId: string): Promise<void> {
    await this.batchIdInput.fill(batchId);
    const answer = this.page
      .waitForResponse((r) => new URL(r.url()).pathname === this.options.gridRequest, {
        timeout: 15_000,
      })
      .catch(() => null);
    await this.searchButton.click({ timeout: this.requestTimeout });
    await (await answer)?.finished();
    await this.grid.waitUntilIdle();
  }

  /** HQ: selects a Location option ("Select Location" = no filter) and searches. */
  async searchByLocation(location: string): Promise<void> {
    await this.locationSelect.selectOption({ label: location });
    await this.search();
  }

  /** Option texts of the Location filter, in order. */
  async locationOptions(): Promise<string[]> {
    return this.optionLabels(this.locationSelect);
  }
}
