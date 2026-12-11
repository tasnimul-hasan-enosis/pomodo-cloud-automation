import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { ModalComponent } from '../components/modal.component';
import { BasePage } from './base.page';

/**
 * Configuration → Customer Control → Account Receivable Options (`/Configuration/AccountReceivable`),
 * offered to Distribu-HQ. Read-only use: nothing is saved; the Add Payment Terms dialog is closed with
 * Cancel. Locators: qa/exploration/configuration.locators.md → "master_retailer".
 */
export class AccountReceivablePage extends BasePage {
  static readonly TITLE = 'Account Receivable Options';
  static readonly TABS = ['Payment Terms', 'Statements', 'Other options'] as const;
  static readonly EMPTY_STATE = 'There are no Payment Terms matching your search.';
  static readonly DAYS_DUE_THIS_DATE = 'Days Due After This Date';
  static readonly DAYS_DUE_INVOICE_DATE = 'Days Due After Invoice Date';
  readonly path = '/Configuration/AccountReceivable';

  readonly heading: Locator;
  readonly addPaymentTermsLink: Locator;
  readonly paymentTermsGrid: Locator;
  /** Payment Terms grid as a data grid (REQ-GRID-001/002 helpers). */
  readonly grid: DataGridComponent;
  readonly nameFilter: Locator;
  readonly searchButton: Locator;
  readonly addPaymentTermsDialog: ModalComponent;
  readonly footerOnCustomerStatementButton: Locator;
  readonly showBalanceForwardButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Account Receivable Options', level: 3 });
    this.addPaymentTermsLink = page.getByRole('link', { name: 'Add Payment Terms' });
    this.paymentTermsGrid = page.getByRole('table').filter({
      has: page.getByRole('columnheader', { name: AccountReceivablePage.DAYS_DUE_INVOICE_DATE }),
    });
    this.grid = new DataGridComponent(
      page,
      this.paymentTermsGrid,
      AccountReceivablePage.EMPTY_STATE,
    );
    // Visible only: the Add Payment Terms dialog (closed) holds a second "Name" textbox.
    this.nameFilter = page
      .getByRole('textbox', { name: 'Name', exact: true })
      .filter({ visible: true });
    this.searchButton = page.getByRole('button', { name: /^\W*Search$/ });
    this.addPaymentTermsDialog = ModalComponent.withHeading(page, 'Add Payment Terms');
    this.footerOnCustomerStatementButton = page.getByRole('button', {
      name: 'Footer on Customer Statement',
    });
    this.showBalanceForwardButton = page.getByRole('button', { name: 'Show Balance Forward' });
  }

  tab(name: string): Locator {
    return this.page.getByRole('tab', { name, exact: true });
  }

  /** Column header of the Payment Terms grid. */
  gridColumn(name: string): Locator {
    return this.paymentTermsGrid.getByRole('columnheader', { name });
  }

  /** Visible label text inside the Add Payment Terms dialog (each label is shown once). */
  dialogLabel(text: string): Locator {
    return this.addPaymentTermsDialog.root.getByText(text, { exact: true });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(AccountReceivablePage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }

  async openTab(name: string): Promise<void> {
    await this.waitForIdle();
    await this.tab(name).click();
  }

  /** Payment Terms filter by Name, then Search (grid refresh is asserted by the caller). */
  async searchPaymentTerms(name: string): Promise<void> {
    await this.waitForIdle();
    await this.nameFilter.fill(name);
    await this.searchButton.click();
  }

  async openAddPaymentTerms(): Promise<void> {
    await this.waitForIdle();
    await this.addPaymentTermsLink.click();
    await this.addPaymentTermsDialog.expectVisible();
  }

  /** Closes the Add Payment Terms dialog with Cancel (nothing saved). */
  async cancelAddPaymentTerms(): Promise<void> {
    await this.addPaymentTermsDialog.button('Cancel', true).click();
    await this.addPaymentTermsDialog.expectHidden();
  }
}
