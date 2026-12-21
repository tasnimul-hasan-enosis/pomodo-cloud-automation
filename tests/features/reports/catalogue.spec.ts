import { test, expect, useRole } from '../../../src/fixtures/test';
import { ReportsPage } from '../../../src/pages/reports.page';
import { CWC_REPORTS, CWC_ROLES, REQUIRED_REPORTS } from './reports.data';

/**
 * qa/test-cases/reports.test-cases.md — Group 02 - Report catalogue.
 * Read-only: the category is expanded, no report is opened or run (nothing is sent for E-mail Reports).
 * Asserts the live Cake & Wedding Cottage catalogue for `tech_user` and `non_tech_user` (same company); extra entries
 * versus the TCs are recorded in reports.data.ts (sync proposal). Not run for `master_retailer`: its catalogue is not
 * explored yet (02-RPT-CAT-08/09/10 are Clarification-needed or manual).
 */
type Category = keyof typeof CWC_REPORTS;

/** Step 1: select the category → it opens. Step 2: the report names are listed (every TC-named report, in order). */
async function openCatalogue(
  reportsPage: ReportsPage,
  asRole: (role: string) => Promise<ConstructorParameters<typeof ReportsPage>[0]>,
  category: Category,
): Promise<[string, string[]][]> {
  // tech_user on this test's page; precondition: repeat for non_tech_user (same company).
  const runs: [string, ReportsPage][] = [
    ['tech_user', reportsPage],
    ...(await Promise.all(
      CWC_ROLES.slice(1).map(
        async (role) => [role, new ReportsPage(await asRole(role))] as [string, ReportsPage],
      ),
    )),
  ];

  const listed: [string, string[]][] = [];
  for (const [role, reports] of runs) {
    await reports.goto();
    await reports.expectCategoryReports(category, CWC_REPORTS[category]);
    listed.push([role, await reports.categories.linkNames()]);
  }
  return listed;
}

/** TC-named reports that a role does not see (empty when every named report is listed). */
function missingNamedReports(listed: [string, string[]][], category: Category): string[] {
  return listed.flatMap(([role, names]) =>
    REQUIRED_REPORTS[category].filter((name) => !names.includes(name)).map((n) => `${role}: ${n}`),
  );
}

test.describe('Group 02 - Report catalogue', { tag: ['@regression', '@rpt'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '02-RPT-CAT-01: Sales Reports lists eight reports',
    { annotation: { type: 'tc', description: '02-RPT-CAT-01' } },
    async ({ reportsPage, asRole }) => {
      expect(
        missingNamedReports(
          await openCatalogue(reportsPage, asRole, 'Sales Reports'),
          'Sales Reports',
        ),
      ).toEqual([]);
    },
  );

  test(
    '02-RPT-CAT-02: Customer Reports lists three reports',
    { annotation: { type: 'tc', description: '02-RPT-CAT-02' } },
    async ({ reportsPage, asRole }) => {
      expect(
        missingNamedReports(
          await openCatalogue(reportsPage, asRole, 'Customer Reports'),
          'Customer Reports',
        ),
      ).toEqual([]);
    },
  );

  test(
    '02-RPT-CAT-03: Inventory Reports lists nine reports',
    { annotation: { type: 'tc', description: '02-RPT-CAT-03' } },
    async ({ reportsPage, asRole }) => {
      expect(
        missingNamedReports(
          await openCatalogue(reportsPage, asRole, 'Inventory Reports'),
          'Inventory Reports',
        ),
      ).toEqual([]);
    },
  );

  test(
    '02-RPT-CAT-04: E-mail Reports lists Em@il Reports',
    { annotation: { type: 'tc', description: '02-RPT-CAT-04' } },
    async ({ reportsPage, asRole }) => {
      expect(
        missingNamedReports(
          await openCatalogue(reportsPage, asRole, 'E-mail Reports'),
          'E-mail Reports',
        ),
      ).toEqual([]);
    },
  );

  test(
    '02-RPT-CAT-05: POS Reports lists four reports',
    { annotation: { type: 'tc', description: '02-RPT-CAT-05' } },
    async ({ reportsPage, asRole }) => {
      expect(
        missingNamedReports(await openCatalogue(reportsPage, asRole, 'POS Reports'), 'POS Reports'),
      ).toEqual([]);
    },
  );

  test(
    '02-RPT-CAT-06: User Reports lists Time Clock',
    { annotation: { type: 'tc', description: '02-RPT-CAT-06' } },
    async ({ reportsPage, asRole }) => {
      expect(
        missingNamedReports(
          await openCatalogue(reportsPage, asRole, 'User Reports'),
          'User Reports',
        ),
      ).toEqual([]);
    },
  );

  test(
    '02-RPT-CAT-07: Accounting Reports lists two reports',
    { annotation: { type: 'tc', description: '02-RPT-CAT-07' } },
    async ({ reportsPage, asRole }) => {
      expect(
        missingNamedReports(
          await openCatalogue(reportsPage, asRole, 'Accounting Reports'),
          'Accounting Reports',
        ),
      ).toEqual([]);
    },
  );
});
