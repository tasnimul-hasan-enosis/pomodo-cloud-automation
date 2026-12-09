import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * "Select a Company" (`/Account/SelectRetailer`) — shown after login for users with a company choice
 * (e.g. sub_retailer_1 → Evolve). Locators: qa/exploration/select-a-company.locators.md.
 */
export class SelectCompanyPage extends BasePage {
  readonly path = '/Account/SelectRetailer';

  readonly grid: Locator;
  /** Company rows = rows that carry the "Select" action cell. */
  readonly companyRows: Locator;

  constructor(page: Page) {
    super(page);
    this.grid = page.getByRole('table');
    this.companyRows = this.grid
      .getByRole('row')
      .filter({ has: page.getByRole('cell', { name: 'Select', exact: true }) });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Account\/SelectRetailer/);
    await expect(this.page).toHaveTitle('Select a Company');
  }

  async isCurrent(): Promise<boolean> {
    return /\/Account\/SelectRetailer/.test(new URL(this.page.url()).pathname);
  }

  rowByCode(code: string): Locator {
    return this.companyRows.filter({
      has: this.page.getByRole('cell', { name: code, exact: true }),
    });
  }

  /**
   * "Select" is an `<a class="btn">` without href (Knockout click binding): no link/button role, and a
   * click on the cell centre does nothing (suspected D5). The inner text is the verified target; the
   * CSS `a.btn` inside the same row is the documented fallback (automation-plan §4.7 item 3).
   */
  private selectAction(row: Locator): Locator {
    // eslint-disable-next-line playwright/no-raw-locators
    return row.getByText('Select', { exact: true }).or(row.locator('a.btn'));
  }

  /**
   * Selects the company with the given code, or the only listed company when no code is given.
   * The grid body loads asynchronously, so wait for the row first.
   */
  async selectCompany(code?: string): Promise<void> {
    await this.expectLoaded();
    let row: Locator;
    if (code) {
      row = this.rowByCode(code);
    } else {
      await expect(this.companyRows).toHaveCount(1);
      row = this.companyRows;
    }
    await expect(row).toBeVisible();
    await this.selectAction(row).click();
    await expect(this.page).not.toHaveURL(/\/Account\/SelectRetailer/, { timeout: 30_000 });
  }
}
