import { test, expect, useRole } from '../../../src/fixtures/test';
import { ReportParametersPage } from '../../../src/pages/report-parameters.page';
import { ROUTES } from './reports.data';

/**
 * qa/test-cases/reports.test-cases.md — Group 03 - Report execution, 03-RPT-EXE-17.
 * Kept apart from execution.spec.ts because trace / video / screenshot can only be switched off per file: they would
 * store report content and the document ID. Assertions print statuses and booleans only.
 * Fails while a report document is readable without a session (BUG-DRAFT-035).
 */
test.use({ ...useRole('sub_retailer_1'), trace: 'off', video: 'off', screenshot: 'off' });

test.describe('Group 03 - Report execution', { tag: ['@regression', '@rpt'] }, () => {
  test(
    '03-RPT-EXE-17: A report document cannot be read without a session',
    { annotation: { type: 'tc', description: '03-RPT-EXE-17' } },
    async ({ page, newAnonymousPage }) => {
      test.setTimeout(120_000);
      const report = new ReportParametersPage(
        page,
        ROUTES.productSalesByDate,
        'Product Sales By Date',
        /\/Report\/ProductSalesByDateReport/,
      );
      const anonymous = (await newAnonymousPage()).context();

      // Precondition: a generated report. Its owner can read it, so the requests below are valid ones.
      await report.goto();
      const document = await report.showReportAndCaptureDocument();
      const owner = await report.requestDocument(page.context().request, document);

      // Step 1: the same requests from a context that holds no cookies.
      const cookieNames = (await anonymous.cookies()).map((cookie) => cookie.name);
      expect(cookieNames, 'cookies of the anonymous context').toEqual([]);
      const access = await report.requestDocument(anonymous.request, document);
      await report.leaveReport();

      expect(owner.documentData.contentReturned, 'owner reads the document data').toBe(true);
      expect(owner.firstPage.contentReturned, 'owner reads the first report page').toBe(true);
      expect
        .soft(access.viewerPage.redirectedToLogin, 'viewer page without a session goes to login')
        .toBe(true);
      expect
        .soft(
          access.documentData.contentReturned,
          `document data without a session (HTTP ${access.documentData.status}) returns content`,
        )
        .toBe(false);
      expect
        .soft(
          access.firstPage.contentReturned,
          `report page without a session (HTTP ${access.firstPage.status}) returns content`,
        )
        .toBe(false);
    },
  );
});
