import { test, expect, useRole } from '../../../src/fixtures/test';
import { ReportParametersPage } from '../../../src/pages/report-parameters.page';

/**
 * qa/test-cases/customers.test-cases.md — Group 09 - Auto Apply AR Credits and Customer Statements, and Group 10 - UI
 * copy (read-only: nothing is applied, printed, e-mailed or added).
 * Automated here: 09-CUS-ARC-01 (fails while BUG-046 exists), 10-CUS-CPY-01 (fails while BUG-047 exists).
 */
test.describe(
  'Group 09 - Auto Apply AR Credits and Customer Statements',
  { tag: ['@regression', '@cus'] },
  () => {
    test.use(useRole('master_retailer'));

    test(
      '09-CUS-ARC-01: Lists do not claim there are no records before a search',
      {
        annotation: [
          { type: 'tc', description: '09-CUS-ARC-01' },
          {
            type: 'bug',
            description: 'BUG-046 — fails while the defect exists ("There are no … yet.")',
          },
        ],
      },
      async ({ autoApplyArCreditsPage, customerStatementsPage }) => {
        test.setTimeout(120_000);
        // Steps 1-2 on Auto Apply AR Credits, step 3 on Customer Statements.
        for (const screen of [autoApplyArCreditsPage, customerStatementsPage]) {
          await test.step(screen.path, async () => {
            await screen.goto();
            await screen.waitForIdle();
            // An empty grid shows a message (REQ-GRID-002), but not one that denies the existing records.
            await expect(screen.grid.cells.first(), 'message before a search').toBeVisible();
            await expect
              .soft(screen.grid.cells.first(), screen.path)
              .not.toHaveText(/There are no /);

            await screen.search();
            await expect(screen.grid.rows.first()).toBeVisible();
            expect(await screen.grid.total(), 'matching customers').toBeGreaterThan(0);
          });
        }
      },
    );
  },
);

test.describe('Group 10 - UI copy', { tag: ['@regression', '@cus'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '10-CUS-CPY-01: Button, report header and empty-list messages are spelled correctly',
    {
      annotation: [
        { type: 'tc', description: '10-CUS-CPY-01' },
        { type: 'bug', description: 'BUG-047 — fails while the five faulty texts exist' },
      ],
    },
    async ({
      page,
      autoApplyArCreditsPage,
      customerStatementsPage,
      unitOfMeasurePage,
      physicalInventoryPage,
    }) => {
      test.setTimeout(180_000);

      // Step 1: Auto Apply AR Credits → "Uncheck All Customers".
      await autoApplyArCreditsPage.goto();
      await expect(autoApplyArCreditsPage.uncheckAllButton).toBeVisible();
      await expect
        .soft(autoApplyArCreditsPage.uncheckAllButton)
        .toHaveText('Uncheck All Customers');

      // Step 2: Customer Statements before a search.
      await customerStatementsPage.goto();
      const statements = customerStatementsPage.grid.cells.first();
      await expect(statements).toBeVisible();
      await expect.soft(statements).not.toHaveText('There are no customers statements yet.');

      // Step 3: Unit of Measure → "units of measure".
      await unitOfMeasurePage.gotoAndWaitForGrid();
      await expect.soft(unitOfMeasurePage.grid.cells.first()).toContainText('units of measure');

      // Step 4: Physical Inventory (the exact correct wording is not required).
      await physicalInventoryPage.gotoAndWaitForGrid();
      const physical = physicalInventoryPage.grid.cells.first();
      await expect(physical).toBeVisible();
      await expect
        .soft(physical)
        .not.toHaveText('There are no physical inventory in the system yet.');

      // Step 5: Customer List report header → "Generated On:".
      const report = new ReportParametersPage(
        page,
        '/MyHub/CustomerList',
        'Customer List',
        /\/Report\/CustomerListReport/,
      );
      await report.goto();
      const header = (await report.showReportAndReadTexts()).filter((t) => /^Generat/.test(t));
      expect(header, 'report header').toHaveLength(1);
      expect.soft(header[0]).toMatch(/^Generated On:/);
    },
  );
});
