import { test, expect, useRole } from '../../../src/fixtures/test';
import { ReportParametersPage } from '../../../src/pages/report-parameters.page';
import { ROUTES } from './reports.data';

/**
 * qa/test-cases/reports.test-cases.md — Group 03 - Report execution.
 * Read-only: Product Sales By Date (`/MyHub/ProductSalesByDate`) stands in for "a date report" / "a report with a
 * free-text parameter"; reports are only viewed, nothing is exported or e-mailed.
 * 03-RPT-EXE-08 and -12 assert the stated requirement and fail while suspected defects RPT-D1 / RPT-D2 exist
 * (see qa/bugs/drafts/*BUG-DRAFT-019* and *BUG-DRAFT-020*).
 */
const GENERATE = /\/Report\/ProductSalesByDateReport/;
const reportPage = (page: ConstructorParameters<typeof ReportParametersPage>[0]) =>
  new ReportParametersPage(page, ROUTES.productSalesByDate, 'Product Sales By Date', GENERATE);

test.describe('Group 03 - Report execution', { tag: ['@regression', '@rpt'] }, () => {
  test.use(useRole('tech_user'));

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
});
