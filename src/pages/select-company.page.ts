import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * "Select a Company" (`/Account/SelectRetailer`) — shown after login only to a Master Retailer with at
 * least one linked sub-retailer (QA decision 2026-12-10); sub-retailer users sign in straight to the
 * dashboard. Locators: qa/exploration/select-a-company.locators.md, hq-select-a-company.locators.md.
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

  columnHeader(name: string): Locator {
    return this.grid.getByRole('columnheader', { name, exact: true });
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
  selectAction(row: Locator): Locator {
    // eslint-disable-next-line playwright/no-raw-locators
    return row.getByText('Select', { exact: true }).or(row.locator('a.btn'));
  }

  /** "Select" control of the row with the given company code (hq-select-a-company.locators.md). */
  selectButton(code: string): Locator {
    return this.selectAction(this.rowByCode(code));
  }

  /** 4th-column marker of the active company, shown when the grid is reopened from the user menu. */
  currentSelection(code: string): Locator {
    return this.rowByCode(code).getByRole('cell', { name: 'Current Selection' });
  }

  /** Company codes of the listed rows, in grid order (waits for the asynchronously loaded body). */
  async companyCodes(): Promise<string[]> {
    await expect(this.companyRows.first()).toBeVisible({ timeout: 30_000 });
    const codes: string[] = [];
    for (const row of await this.companyRows.all()) {
      const cells = await row.getByRole('cell').allInnerTexts();
      codes.push((cells[1] ?? '').trim());
    }
    return codes;
  }

  /**
   * After opening `/Account/SelectRetailer` directly: waits until the page has settled — either the app
   * left the route (redirect / denial) or the asynchronously loaded grid shows the user's own company
   * (`ownCode`). Prevents absence checks on rows from passing against a grid that has not loaded yet.
   */
  async waitUntilSettled(ownCode: string): Promise<void> {
    await expect
      .poll(async () => !(await this.isCurrent()) || (await this.rowByCode(ownCode).isVisible()), {
        message: `Select a Company left or loaded (own company ${ownCode})`,
        timeout: 30_000,
      })
      .toBe(true);
  }

  /** Opens Select a Company (unless already there) and selects the company — e.g. to switch back. */
  async switchTo(code: string): Promise<void> {
    if (!(await this.isCurrent())) await this.goto();
    await this.selectCompany(code);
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
