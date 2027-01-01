import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { BasePage } from './base.page';

/**
 * Customers → Pending Shipment Invoices (`/Customers/PendingInvoices`, GRID-CUS-07; Cake & Wedding Cottage only).
 * Never click **Run Auto E-mail** (it e-mails customers). **Move to Complete** is client-side only while nothing is
 * selected; `blockCompletion()` keeps it read-only even if a shipment were selected.
 * Locators: qa/exploration/customers.locators.md → "Pending Shipment Invoices".
 */
export class PendingShipmentInvoicesPage extends BasePage {
  static readonly TITLE = 'Pending Shipment Invoices';
  static readonly EMPTY_MESSAGE = 'There are no shipments in this queue.';
  static readonly NOTHING_SELECTED = 'No shipments selected';
  static readonly GRID_REQUEST = '/Bumpbar/ShippingBumpbarData';
  static readonly COMPLETE_REQUEST = '/Bumpbar/MarkShipmentsComplete';
  readonly path = '/Customers/PendingInvoices';

  readonly heading: Locator;
  readonly selectAllButton: Locator;
  readonly moveToCompleteButton: Locator;
  readonly nothingSelectedToast: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page);
    // The h3 also holds the "Status Info" help link, so its name is matched by the prefix.
    this.heading = page.getByRole('heading', { name: /^Pending Shipment Invoices/, level: 3 });
    // Both are `<a>` without href: no button or link role.
    this.selectAllButton = page.getByText('Select All', { exact: true });
    this.moveToCompleteButton = page.getByText('Move to Complete', { exact: true });
    this.nothingSelectedToast = page
      .getByRole('alert')
      .getByText(PendingShipmentInvoicesPage.NOTHING_SELECTED);
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Auto Tender Method' }) }),
      PendingShipmentInvoicesPage.EMPTY_MESSAGE,
    );
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL((url) => url.pathname === this.path, { timeout: 30_000 });
    await expect(this.page).toHaveTitle(PendingShipmentInvoicesPage.TITLE);
    await expect(this.heading).toBeVisible();
  }

  /** Opens the page and waits until the shipments have been loaded. */
  override async goto(): Promise<this> {
    const shipments = this.page.waitForResponse(
      (response) => new URL(response.url()).pathname === PendingShipmentInvoicesPage.GRID_REQUEST,
      { timeout: 60_000 },
    );
    await this.page.goto(this.path);
    await this.expectLoaded();
    await shipments;
    await this.waitForIdle();
    return this;
  }

  /** Named column headers in order (the two trailing action columns have no caption). */
  async namedColumns(): Promise<string[]> {
    return (await this.grid.headerNames()).filter(Boolean);
  }

  /**
   * Aborts every "mark complete" request, so the page cannot change a shipment. Returns the live list of attempted
   * requests (empty = nothing was sent).
   */
  async blockCompletion(): Promise<readonly string[]> {
    const attempts: string[] = [];
    await this.page.route(
      (url) => url.pathname === PendingShipmentInvoicesPage.COMPLETE_REQUEST,
      async (route) => {
        attempts.push(`${route.request().method()} ${new URL(route.request().url()).pathname}`);
        await route.abort();
      },
    );
    return attempts;
  }

  async moveToComplete(): Promise<void> {
    await this.moveToCompleteButton.click();
  }
}
