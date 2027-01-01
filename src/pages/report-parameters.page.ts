import { readFile } from 'node:fs/promises';
import { expect, type APIRequestContext, type Locator, type Page } from '@playwright/test';
import { env } from '../config/env';
import { DateTimePickerComponent } from '../components/date-time-picker.component';
import { BasePage } from './base.page';
import { parseCsv } from './customer-list.page';

/** Start of the period a report run used, as `YYYY-MM-DDTHH:mm` (null when it was not found). */
export interface ReportPeriodStart {
  /** Start date in the request that generates the report. */
  requested: string | null;
  /** "From Date/Time" printed on the first page of the report. */
  printed: string | null;
}

/** A generated report document as the viewer addresses it. The ID gives access to the content: never log it. */
export interface ReportDocument {
  documentId: string;
  /** The viewer's own request for the first page. */
  pageUrl: string;
}

/** Outcome of requesting a report resource. Holds no report content and no document ID, so it is safe to print. */
export interface ReportAccess {
  status: number;
  redirectedToLogin: boolean;
  contentReturned: boolean;
}

/** `12/28/2026 12:00AM` (date box) or `12/28/2026 12:00:00 AM` (report) → `2026-12-28T00:00`; null when no date. */
export function toIsoMinute(text: string): string | null {
  const match = /(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::\d{2})?\s*([AP])M/i.exec(
    text,
  );
  if (!match) return null;
  const [, month = '', day = '', year = '', hour = '', minute = '', half = ''] = match;
  const hours = (Number(hour) % 12) + (half.toUpperCase() === 'P' ? 12 : 0);
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T${String(hours).padStart(2, '0')}:${minute}`;
}

/** Texts of a DevExpress page answer (nested "bricks" with `{ Key: 'text', Value }` entries), in document order. */
function brickTexts(node: unknown): string[] {
  if (Array.isArray(node)) return node.flatMap(brickTexts);
  if (node === null || typeof node !== 'object') return [];
  const { Key: key, Value: value } = node as { Key?: unknown; Value?: unknown };
  if (key === 'text') return typeof value === 'string' ? [value] : [];
  return Object.values(node).flatMap(brickTexts);
}

/**
 * Parameter page of a report (`/MyHub/<Report>`): collapsible filter panel, "Show Report" and the DevExpress viewer
 * rendered into an iframe. Built for Product Sales By Date (`/MyHub/ProductSalesByDate`); other reports share
 * the layout, except that Detailed Sales By Invoices shows its filters without a collapsible panel. Locators: qa/exploration/reports.locators.md → "Report parameter page".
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
  /** Customer Sales Totals By Month/Year only. */
  readonly yearInput: Locator;
  readonly showReportButton: Locator;
  readonly progressToast: Locator;
  readonly errorToast: Locator;
  /** Toasts other than the progress toast. */
  readonly notices: Locator;
  /** Any message that the date range is invalid; the wording is not specified (Q-RPT-001). */
  readonly dateRangeMessage: Locator;
  /** "Please enter a valid year to generate the report." */
  readonly yearMessage: Locator;
  readonly calendar: DateTimePickerComponent;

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
    this.from = page.getByRole('textbox', { name: 'From', exact: true });
    // Exact: "To" is also part of "Customer Name" on Detailed Sales By Invoices.
    this.to = page.getByRole('textbox', { name: 'To', exact: true });
    this.itemDescription = page.getByRole('textbox', { name: 'Item Description' });
    this.yearInput = page.getByRole('spinbutton', { name: 'Year' });
    this.showReportButton = page.getByRole('button', { name: 'Show Report' });
    this.notices = page
      .getByRole('alert')
      .filter({ hasText: /\w/, hasNotText: 'Generating report' });
    this.dateRangeMessage = page.getByText(
      /\b(start|from|end|to)\b.{0,40}\b(before|after|earlier|later|greater|less)\b|invalid date|date range/i,
    );
    this.yearMessage = page.getByText(/valid year/i);
    this.calendar = new DateTimePickerComponent(page);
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
    // Detailed Sales By Invoices has no filter panel: its period select is visible at once.
    if ((await this.filterToggle.count()) > 0) await this.expandFilters();
    await this.timePeriod.selectOption('Custom');
    await expect(this.from).toBeVisible();
  }

  /** Replaces the From value by typing and leaves the box with `key`; the calendar's Apply is not used. */
  async typeFrom(value: string, key: 'Tab' | 'Enter'): Promise<void> {
    await this.from.fill(value);
    await this.from.press(key);
  }

  async showReport(): Promise<void> {
    await this.showReportButton.click();
  }

  /**
   * Shows the report and returns every text the user gets: the toasts and the texts of the first page (drawn as an
   * image in the viewer, so they are read from the page data).
   */
  async showReportAndReadTexts(): Promise<string[]> {
    const firstPage = this.waitForFirstPage().catch(() => null);
    await this.showReport();
    const notice = this.notices
      .first()
      .waitFor({ timeout: 60_000 })
      .then(() => null)
      .catch(() => null);
    const response = await Promise.race([firstPage, notice]);
    const texts = response ? brickTexts(await response.json()) : [];
    return [...(await this.notices.allInnerTexts()), ...texts];
  }

  /** Shows the report and returns the period start it was requested with and the one it prints. */
  async showReportAndReadPeriodStart(): Promise<ReportPeriodStart> {
    const generate = this.page.waitForRequest(
      (request) => request.method() === 'POST' && this.generateUrl.test(request.url()),
    );
    const firstPage = this.waitForFirstPage();
    await this.showReport();
    const form = new URLSearchParams((await generate).postData() ?? '');
    await this.expectReportReady();
    const texts = brickTexts(await (await firstPage).json());
    // The value follows its label: "From Date/Time:" → "12/29/2026 12:00:00 AM".
    const label = texts.findIndex((text) => text.startsWith('From Date/Time'));
    return {
      // Product Sales By Date sends StartDate, Detailed Sales By Invoices sends FromDate.
      requested: (form.get('StartDate') ?? form.get('FromDate'))?.slice(0, 16) ?? null,
      printed: label < 0 ? null : toIsoMinute(texts.slice(label, label + 2).join(' ')),
    };
  }

  /** Shows the report and returns how the viewer addresses the generated document. */
  async showReportAndCaptureDocument(): Promise<ReportDocument> {
    const firstPage = this.waitForFirstPage();
    await this.showReport();
    const pageUrl = (await firstPage).url();
    await this.expectReportReady();
    const arg = JSON.parse(new URL(pageUrl).searchParams.get('arg') ?? '{}') as {
      documentId?: string;
    };
    if (!arg.documentId) throw new Error('The viewer page request carries no document ID.');
    return { documentId: arg.documentId, pageUrl };
  }

  private waitForFirstPage() {
    return this.page.waitForResponse(
      (response) => new URL(response.url()).searchParams.get('actionKey') === 'getPage',
      { timeout: 60_000 },
    );
  }

  /** Requests the report viewer page, the document data and the first report page with the given client. */
  async requestDocument(
    client: APIRequestContext,
    document: ReportDocument,
  ): Promise<Record<'viewerPage' | 'documentData' | 'firstPage', ReportAccess>> {
    const read = async (pending: ReturnType<APIRequestContext['get']>): Promise<ReportAccess> => {
      const response = await pending;
      const body = (await response.json().catch(() => null)) as {
        success?: boolean;
        result?: unknown;
      } | null;
      return {
        status: response.status(),
        redirectedToLogin: new URL(response.url()).pathname === env.loginPath,
        contentReturned: body?.success === true && Boolean(body.result),
      };
    };
    return {
      viewerPage: await read(client.get('/MyHub/DevExpressReportViewer')),
      documentData: await read(
        client.post('/DXXRDV.axd', {
          form: { actionKey: 'getDocumentData', arg: document.documentId },
        }),
      ),
      firstPage: await read(client.get(document.pageUrl)),
    };
  }

  /** Clears the tab, so that no report content is left on screen for failure artifacts. */
  async leaveReport(): Promise<void> {
    await this.page.goto('about:blank');
  }

  /** Exports the open report as CSV from the viewer toolbar; returns its records and deletes the file. */
  async exportCsv(): Promise<string[][]> {
    const exportMenu = this.viewer.getByRole('menu', { name: 'Export To' });
    // Icon-only entry without a name. The formats open in an overlay outside the menu element (linked by aria-owns).
    const toggle = exportMenu.getByRole('menuitem').first();
    // The overlay is fixed inside the iframe and cannot be scrolled to once open, so the page is scrolled first.
    await toggle.evaluate((element) => element.scrollIntoView({ block: 'center' }));
    await toggle.click();
    const pending = this.page.waitForEvent('download', { timeout: 60_000 });
    await this.viewer.getByRole('menuitem', { name: 'CSV', exact: true }).click();
    const download = await pending;
    const records = parseCsv(await readFile(await download.path(), 'utf8'));
    await download.delete();
    return records;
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
