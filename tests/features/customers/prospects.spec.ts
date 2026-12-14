import { test, expect, useRole } from '../../../src/fixtures/test';
import { ProspectListPage } from '../../../src/pages/prospect-list.page';
import { NO_MATCH, PROSPECT_COLUMNS, PROSPECT_SORT_COLUMNS } from './customers.data';

/**
 * qa/test-cases/customers.test-cases.md — Group 05 - Prospect List (read-only; Sub Retailer 1 at Evolve, SETUP-02).
 * Automated here: 05-CUS-PRS-01, -02 (GRID-CUS-02 sort, REQ-GRID-001), -03 (empty states, REQ-GRID-002). All three carry
 * the "Clarification needed" callout Q-CUS-015, whose stated default (Prospect List in scope) is asserted.
 */
test.describe('Group 05 - Prospect List', { tag: ['@regression', '@cus'] }, () => {
  test.use(useRole('sub_retailer_1'));

  test(
    '05-CUS-PRS-01: Prospect List opens',
    { annotation: { type: 'tc', description: '05-CUS-PRS-01' } },
    async ({ page, customersPage, prospectListPage: prospects }) => {
      // Step 1: My Customers → Prospect List → /Customers/ProspectList, "Prospects", Add, Search, Reset, Export Grid.
      await customersPage.goto();
      await customersPage.openSubModule('Prospect List');
      await expect(page).toHaveURL((url) => url.pathname === prospects.path);
      await prospects.expectLoaded();
      for (const [name, control] of Object.entries({
        Add: prospects.addLink,
        Search: prospects.searchButton,
        Reset: prospects.resetButton,
        'Export Grid': prospects.exportGridButton,
      })) {
        await expect(control, name).toBeVisible();
      }

      // Step 2: Search → "Showing 1 - 10 of N" with the saved columns Company, First Name, Last Name, Email.
      await prospects.search();
      await prospects.grid.expectRange(1, 10);
      expect(await prospects.grid.headerNames()).toEqual([...PROSPECT_COLUMNS]);
    },
  );

  test(
    '05-CUS-PRS-02: Prospects columns sort and toggle',
    { annotation: { type: 'tc', description: '05-CUS-PRS-02' } },
    async ({ prospectListPage: prospects }) => {
      test.setTimeout(180_000);
      await prospects.goto();

      // Step 1: Search, then each column twice → it flips to the opposite order; N does not change (REQ-GRID-001).
      await prospects.search();
      await expect(prospects.grid.rows.first()).toBeVisible();
      await prospects.grid.expectColumnsSortable(PROSPECT_SORT_COLUMNS, {
        gridRequest: ProspectListPage.GRID_REQUEST,
      });
    },
  );

  test(
    '05-CUS-PRS-03: Prospects search with no match',
    {
      annotation: [
        { type: 'tc', description: '05-CUS-PRS-03' },
        {
          type: 'issue',
          description:
            'BUG-010 (suspected CUS-D8): a first search after page load that finds nothing keeps "Click search or select a letter to find the matching customers."; step 2 fails until it is fixed',
        },
      ],
    },
    async ({ prospectListPage: prospects }) => {
      // Step 1: before any search → one message row (REQ-GRID-002).
      await prospects.goto();
      await prospects.grid.expectEmptyMessage(ProspectListPage.BEFORE_SEARCH);

      // Step 2: no match → one message row ("customers" on this page too); no range label, no data rows.
      await prospects.searchWith({ name: NO_MATCH });
      await prospects.grid.expectEmptyMessage(ProspectListPage.NO_MATCH);
      await expect(prospects.grid.rows, 'no data rows').toHaveCount(0);
    },
  );
});
