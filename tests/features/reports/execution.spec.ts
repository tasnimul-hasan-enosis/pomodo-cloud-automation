import { test, expect, useRole } from '../../../src/fixtures/test';
import { ReportParametersPage, toIsoMinute } from '../../../src/pages/report-parameters.page';
import { ROUTES, gridFigures, pickProduct, reportProducts } from './reports.data';

/**
 * qa/test-cases/reports.test-cases.md — Group 03 - Report execution.
 * Read-only: Product Sales By Date (`/MyHub/ProductSalesByDate`) stands in for "a date report" / "a report with a
 * free-text parameter"; reports are only viewed, nothing is exported or e-mailed.
 * 03-RPT-EXE-05 and -09 fail while the candidate defects CD-17 / CD-18 exist.
 * 03-RPT-EXE-08 and -12 assert the stated requirement and fail while suspected defects RPT-D1 / RPT-D2 exist
 * (see qa/bugs/verified/*BUG-020* and *BUG-021*); 03-RPT-EXE-16 does so for BUG-DRAFT-034.
 * 03-RPT-EXE-17 is in document-access.spec.ts (it needs file-level artifact settings).
 */
const GENERATE = /\/Report\/ProductSalesByDateReport/;
const reportPage = (page: ConstructorParameters<typeof ReportParametersPage>[0]) =>
  new ReportParametersPage(page, ROUTES.productSalesByDate, 'Product Sales By Date', GENERATE);

/** Any clear empty-state wording (Q-RPT-011). */
const NO_DATA_TEXT =
  /\b(no|not any)\b.*\b(data|records?|sales|results?|products?|transactions?)\b|not found|nothing/i;

/** The day before a date-box value such as `12/29/2026 12:00AM`, in the same format. */
const dayBefore = (value: string): string => {
  const [date = '', time = ''] = value.split(' ');
  const [month, day, year] = date.split('/').map(Number);
  const previous = new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, (day ?? 1) - 1));
  const [y, m, d] = previous.toISOString().slice(0, 10).split('-');
  return `${m}/${d}/${y} ${time}`;
};

test.describe('Group 03 - Report execution', { tag: ['@regression', '@rpt'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '03-RPT-EXE-02: Run one report per category with default parameters',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '03-RPT-EXE-02' } },
    async ({ page }) => {
      test.setTimeout(300_000);
      // Step 1: Product List. Step 2: Customer List and Vendor List.
      for (const [route, name, endpoint] of [
        [ROUTES.productList, 'Product List', /\/Report\/ProductList/],
        [ROUTES.customerList, 'Customer List', /\/Report\/CustomerListReport/],
        [ROUTES.vendorList, 'Vendor List', /\/Report\/Vendor/],
      ] as const) {
        await test.step(name, async () => {
          const report = new ReportParametersPage(page, route, name, endpoint);
          await report.goto();
          await report.showReport();
          await report.waitForOutcome(90_000);
          await expect(report.errorToast, `${name}: no error`).toBeHidden();
          await report.expectReportReady();
        });
      }
    },
  );

  test(
    '03-RPT-EXE-05: Date report with start date after end date',
    {
      annotation: [
        { type: 'tc', description: '03-RPT-EXE-05' },
        {
          type: 'issue',
          description: 'Candidate CD-17: the report is generated with no message, so this fails',
        },
      ],
    },
    async ({ page }) => {
      test.setTimeout(120_000);
      const report = reportPage(page);
      await report.goto();

      // Step 1: From a day of next month, To today → a message about the range; no report, no error.
      await report.selectCustomPeriod();
      await report.calendar.pickNextMonth(report.from, 15);
      await report.showReport();
      await expect
        .soft(report.dateRangeMessage.first(), 'message that the date range is invalid')
        .toBeVisible({ timeout: 30_000 });
      expect(await report.viewerCount(), 'no report is produced').toBe(0);
      await expect(report.serverErrorPage).toHaveCount(0);
    },
  );

  test(
    '03-RPT-EXE-06: Report with a required parameter blank or invalid',
    { annotation: { type: 'tc', description: '03-RPT-EXE-06' } },
    async ({ page }) => {
      const report = new ReportParametersPage(
        page,
        ROUTES.customerSales,
        'Customer Sales Totals By Month/Year',
        /\/Report\/CustomerSalesByMonthYearReport/,
      );
      await report.goto();

      // Step 1: Year cleared + Show Report → asks for a valid year; no report.
      await report.yearInput.clear();
      await report.showReport();
      // The server checks the year, so the message can take as long as a report.
      await expect(report.yearMessage).toBeVisible({ timeout: 60_000 });
      expect(await report.viewerCount(), 'no report is produced').toBe(0);
    },
  );

  test(
    '03-RPT-EXE-08: Server error or network drop while generating a report',
    { annotation: { type: 'tc', description: '03-RPT-EXE-08' } },
    async ({ page }) => {
      const report = reportPage(page);
      await report.goto();
      const restore = await report.abortGenerateRequests();

      // Step 1: run a report and abort the request → a friendly error, no stuck spinner, recoverable UI.
      await report.showReport();
      await expect(report.errorToast, 'friendly error after the aborted request').toBeVisible();
      await expect(report.progressToast, 'no stuck "Generating report..."').toBeHidden();
      await expect(report.showReportButton, 'Show Report is usable again').toBeEnabled();

      // Recovery: with the network back, the report can be run.
      await restore();
      await report.showReport();
      await report.expectReportReady();
    },
  );

  test(
    '03-RPT-EXE-11: Report over a single day and same start/end date',
    { annotation: { type: 'tc', description: '03-RPT-EXE-11' } },
    async ({ page }) => {
      const report = reportPage(page);
      await report.goto();

      // Step 1: Custom period whose From and To fall on the same day → the report is produced (or an empty state).
      await report.selectCustomPeriod();
      const [fromText, toText] = [await report.from.inputValue(), await report.to.inputValue()];
      expect(fromText.split(' ')[0], 'From and To are the same day').toBe(toText.split(' ')[0]);
      await report.showReport();
      await report.waitForOutcome();
      await expect(report.errorToast).toBeHidden();
      await report.expectReportReady();
    },
  );

  test(
    '03-RPT-EXE-12: Special characters in free-text report parameters',
    { annotation: { type: 'tc', description: '03-RPT-EXE-12' } },
    async ({ page }) => {
      const report = reportPage(page);
      const dialogs = report.watchDialogs();
      await report.goto();

      // Step 1: markup in a free-text parameter (Item Description) → escaped in the output, no script runs, no error.
      await report.expandFilters();
      await report.itemDescription.fill('<script>alert(1)</script>');
      await report.showReport();
      await report.waitForOutcome();
      await expect(report.errorToast, 'no error for markup text').toBeHidden();
      await report.expectReportReady();
      expect(dialogs.messages, 'no script ran').toEqual([]);
    },
  );

  test(
    '03-RPT-EXE-14: Double-click on Run or Export yields one result',
    { annotation: { type: 'tc', description: '03-RPT-EXE-14' } },
    async ({ page }) => {
      const report = reportPage(page);
      await report.goto();
      const requests = report.watchGenerateRequests();

      // Step 1: double-click Show Report → one request, one result.
      await report.showReportButton.click({ clickCount: 2 });
      await report.expectReportReady();
      expect(requests.count(), 'report generation requests').toBe(1);
      expect(await report.viewerCount(), 'viewer iframes').toBe(1);
    },
  );

  test(
    '03-RPT-EXE-16: A date typed in From/To is the date the report uses',
    { annotation: { type: 'tc', description: '03-RPT-EXE-16' } },
    async ({ page }) => {
      test.setTimeout(180_000);
      const runs = [
        { report: reportPage(page), key: 'Tab' },
        {
          report: new ReportParametersPage(
            page,
            ROUTES.detailedSales,
            'Detailed Sales By Invoices Report',
            /\/Report\/DetailedSalesReport/,
          ),
          key: 'Enter',
        },
      ] as const;

      // Step 1: Product Sales By Date with Tab. Step 2: Detailed Sales By Invoices with Enter. No calendar Apply.
      for (const { report, key } of runs) {
        await test.step(`${report.reportName}: type From and press ${key}`, async () => {
          await report.goto();
          await report.selectCustomPeriod();
          const today = await report.from.inputValue();
          // A date near today keeps the period short.
          const typed = dayBefore(today);
          await report.typeFrom(typed, key);
          await expect(report.from, 'the From box shows the typed date').toHaveValue(typed);

          const start = await report.showReportAndReadPeriodStart();
          const expected = toIsoMinute(typed);
          expect
            .soft(start.requested, `${report.reportName}: From sent with the request`)
            .toBe(expected);
          expect
            .soft(start.printed, `${report.reportName}: From printed on the report`)
            .toBe(expected);
        });
      }
    },
  );

  test(
    '03-RPT-EXE-18: Product List report values match the Products grid',
    { annotation: { type: 'tc', description: '03-RPT-EXE-18' } },
    async ({ page, productsPage }) => {
      test.setTimeout(240_000);
      const report = new ReportParametersPage(
        page,
        ROUTES.productList,
        'Product List',
        /\/Report\/ProductList/,
      );

      // Step 1: run Product List with default filters and read a product's row from the report (its CSV export).
      await report.goto();
      await report.showReport();
      await report.expectReportReady(120_000);
      const product = pickProduct(reportProducts(await report.exportCsv()));

      // Step 2: the same item code in Inventory → Products shows the same figures.
      const row = await productsPage.readProductRow(product.itemCode);
      expect(
        gridFigures(row),
        `Products grid vs Product List report, item ${product.itemCode}`,
      ).toEqual(product.figures);
    },
  );
});

test.describe('Group 03 - Report execution (Distribu-HQ)', { tag: ['@regression', '@rpt'] }, () => {
  test.use(useRole('master_retailer'));

  test(
    '03-RPT-EXE-09: Report over a date range with no data',
    {
      annotation: [
        { type: 'tc', description: '03-RPT-EXE-09' },
        {
          type: 'issue',
          description: 'Candidate CD-18: $0.00 totals and no empty-state message, so this fails',
        },
      ],
    },
    async ({ page }) => {
      test.setTimeout(120_000);
      const report = reportPage(page);
      await report.goto();

      // Step 1: one day of next month, which cannot have sales → an empty-state message, not an error.
      await report.selectCustomPeriod();
      await report.calendar.pickNextMonth(report.from, 15);
      await report.calendar.pickNextMonth(report.to, 15);
      const texts = await report.showReportAndReadTexts();
      await expect(report.errorToast, 'no error').toBeHidden();
      expect(
        texts.filter((text) => NO_DATA_TEXT.test(text)),
        `empty-state message among: ${texts.join(' | ')}`,
      ).not.toEqual([]);
    },
  );
});
