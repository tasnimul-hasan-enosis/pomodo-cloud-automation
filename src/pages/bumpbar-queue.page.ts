import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { BasePage, readServiceResult, type ServiceResult } from './base.page';

export type BumpbarQueue = 'Pending' | 'In Process' | 'Shipped' | 'On Hold';

/** Answer of a queue search plus the request body that was sent (filters only, no credentials). */
export interface QueueSearchResult extends ServiceResult {
  sent: string;
}

/**
 * Bumpbar queue screen (`/Bumpbar/ShippingBumpBar`): four queue tabs, each with a shipments grid.
 * Locators: qa/exploration/bumpbar.locators.md. Read-only page object: the move, tender, print and
 * grid-options Save controls are deliberately not exposed.
 */
export class BumpbarQueuePage extends BasePage {
  static readonly TITLE = 'Shipping Bump Bar';
  static readonly QUEUES: readonly BumpbarQueue[] = ['Pending', 'In Process', 'Shipped', 'On Hold'];
  static readonly EMPTY = 'There are no shipments in this queue.';
  static readonly DATA_REQUEST = '/Bumpbar/ShippingBumpbarData';
  /**
   * Any Bumpbar request other than the known reads: the two data requests and `GetCustomFieldsForOrderGrid`, which
   * the page sends on load (pass to `trackRequests`).
   */
  static readonly WRITE_REQUESTS =
    /^\/Bumpbar\/(?!(?:ShippingBumpbarData(?:Count)?|GetCustomFieldsForOrderGrid)$)/i;

  readonly path = '/Bumpbar/ShippingBumpBar';

  /** Panel of the active queue. */
  readonly queuePanel: Locator;
  readonly grid: DataGridComponent;
  /** Time Period Type of the Shipped queue. */
  readonly timePeriod: Locator;
  readonly selectedTimePeriod: Locator;
  readonly customerNameFilter: Locator;
  readonly searchControl: Locator;
  readonly resetControl: Locator;

  constructor(page: Page) {
    super(page);
    this.queuePanel = page.getByRole('tabpanel');
    this.grid = new DataGridComponent(
      page,
      this.queuePanel
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Order #' }) }),
      BumpbarQueuePage.EMPTY,
    );
    // The combobox has no accessible name; it is the first one of the Shipped panel.
    this.timePeriod = this.queuePanel.getByRole('combobox').first();
    this.selectedTimePeriod = this.timePeriod.getByRole('option', { selected: true });
    this.customerNameFilter = this.queuePanel.getByRole('textbox', { name: 'Customer Name' });
    // Search and Reset expose no button/link role; the text may carry an icon glyph.
    this.searchControl = this.queuePanel.getByText(/^\W*Search$/);
    this.resetControl = this.queuePanel.getByText(/^\W*Reset$/);
  }

  queueTab(queue: BumpbarQueue): Locator {
    return this.page.getByRole('tab', { name: new RegExp(`^${queue}`) });
  }

  async openQueue(queue: BumpbarQueue): Promise<void> {
    await this.waitForIdle();
    await this.queueTab(queue).click();
    // The tabs expose no aria-selected; the panel's "Grid Options for <queue>" button names the active queue.
    await expect(
      this.queuePanel.getByRole('button', { name: new RegExp(`Grid Options for ${queue}`) }),
    ).toBeVisible();
    await this.waitForQueue();
  }

  /** Clicks Search and returns the answer to the data request that this click sent. */
  async search(): Promise<QueueSearchResult> {
    await this.waitForQueue();
    const sentRequest = this.page.waitForRequest(
      (r) => r.method() === 'POST' && new URL(r.url()).pathname === BumpbarQueuePage.DATA_REQUEST,
      { timeout: 30_000 },
    );
    await this.searchControl.click();
    const request = await sentRequest;
    const response = await request.response();
    if (response === null) throw new Error('Bumpbar search: the data request got no answer');
    const result = await readServiceResult(response);
    return { ...result, sent: request.postData() ?? '' };
  }

  async searchCustomerName(name: string): Promise<QueueSearchResult> {
    await this.customerNameFilter.fill(name);
    return this.search();
  }

  async resetFilters(): Promise<void> {
    await this.waitForQueue();
    await this.resetControl.click();
  }

  private async waitForQueue(): Promise<void> {
    await this.waitForIdle();
    await this.grid.waitUntilIdle();
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(BumpbarQueuePage.TITLE, { timeout: 30_000 });
    await expect(this.queueTab('Pending')).toBeVisible({ timeout: 30_000 });
  }
}
