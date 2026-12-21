import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Parameter page of a report (`/MyHub/<Report>`): collapsible filter panel, "Show Report" and the DevExpress viewer
 * rendered into an iframe. Built for Product Sales By Date (`/MyHub/ProductSalesByDate`); other date reports share
 * the layout. Locators: qa/exploration/reports.locators.md → "Report parameter page".
 */
export class ReportParametersPage extends BasePage {
  readonly path: string;
  readonly reportName: string;
  /** Endpoint the page POSTs to when "Show Report" is clicked. */
  readonly generateUrl: RegExp;

  readonly heading: Locator;
  readonly filterToggle: Locator;
  readonly timePeriod: Locator;
  readonly from: Locator;
  readonly to: Locator;
  readonly itemDescription: Locator;
  readonly showReportButton: Locator;
  readonly progressToast: Locator;
  readonly errorToast: Locator;

  constructor(page: Page, path: string, reportName: string, generateUrl: RegExp) {
    super(page);
    this.path = path;
    this.reportName = reportName;
    this.generateUrl = generateUrl;
    this.heading = page.getByRole('heading', { name: reportName, level: 3 });
    this.filterToggle = page.getByRole('button', { name: /Report - Filter Options/ });
    // The select has no accessible name (its label is plain text), so it is found by its "Custom" option.
    this.timePeriod = page
      .getByRole('combobox')
      .filter({ has: page.getByRole('option', { name: 'Custom' }) });
    this.from = page.getByRole('textbox', { name: 'From' });
    this.to = page.getByRole('textbox', { name: 'To' });
    this.itemDescription = page.getByRole('textbox', { name: 'Item Description' });
    this.showReportButton = page.getByRole('button', { name: 'Show Report' });
    this.progressToast = page.getByRole('alert').filter({ hasText: 'Generating report' });
    this.errorToast = page
      .getByRole('alert')
      .filter({ hasText: /error|fail|unable|could not|try again/i });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(this.reportName, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
    await this.page.waitForLoadState('load');
    await this.waitForIdle();
    await expect(this.showReportButton).toBeEnabled();
  }

  /** The filter panel is collapsed on load. */
  async expandFilters(): Promise<void> {
    if ((await this.filterToggle.getAttribute('aria-expanded')) !== 'true')
      await this.filterToggle.click();
    await expect(this.filterToggle).toHaveAttribute('aria-expanded', 'true');
  }

  /** "Custom" period: From / To default to today 12:00AM – 11:59PM. */
  async selectCustomPeriod(): Promise<void> {
    await this.expandFilters();
    await this.timePeriod.selectOption('Custom');
    await expect(this.from).toBeVisible();
  }

  async showReport(): Promise<void> {
    await this.showReportButton.click();
  }

  /** Counts the POSTs the page sends to generate the report (call before clicking). */
  watchGenerateRequests(): { count: () => number } {
    let n = 0;
    this.page.on('request', (request) => {
      if (request.method() === 'POST' && this.generateUrl.test(request.url())) n += 1;
    });
    return { count: () => n };
  }

  /** Records JavaScript dialogs (alert/confirm/prompt) and dismisses them — an injected script would raise one. */
  watchDialogs(): { messages: string[] } {
    const messages: string[] = [];
    this.page.on('dialog', (dialog) => {
      messages.push(dialog.message());
      void dialog.dismiss();
    });
    return { messages };
  }

  /** Makes the generate request fail at network level. Returns a function that restores the network. */
  async abortGenerateRequests(): Promise<() => Promise<void>> {
    await this.page.route(this.generateUrl, (route) => route.abort('failed'));
    return () => this.page.unroute(this.generateUrl);
  }

  /** The DevExpress viewer iframe (one per page; the viewer's own inner iframe is not matched). */
  get viewer() {
    // CSS justified: the viewer is an untitled iframe with no role or accessible name (frameLocator is not flagged).
    return this.page.frameLocator('iframe');
  }

  /** Waits until the run ends either way: the viewer is ready or an error toast is shown. */
  async waitForOutcome(timeout = 60_000): Promise<void> {
    await expect
      .poll(
        async () =>
          (await this.errorToast.count()) +
          (await this.viewer.getByText('Document is ready').count()),
        { timeout, message: 'report ready or error toast' },
      )
      .toBeGreaterThan(0);
  }

  /** The viewer finished rendering: "Document is ready". */
  async expectReportReady(timeout = 60_000): Promise<void> {
    await expect(this.viewer.getByText('Document is ready')).toBeVisible({ timeout });
  }

  /** Number of viewer iframes on the page. */
  async viewerCount(): Promise<number> {
    // CSS justified: see `viewer`.
    // eslint-disable-next-line playwright/no-raw-locators
    return this.page.locator('iframe').count();
  }
}
