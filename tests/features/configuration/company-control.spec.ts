import { test, expect, useRole } from '../../../src/fixtures/test';
import { AccountDetailsPage } from '../../../src/pages/account-details.page';
import { TaxGroupPage } from '../../../src/pages/tax-group.page';
import { TenderTypesPage } from '../../../src/pages/tender-types.page';
import {
  COMPANIES,
  COMPANY_CONTROL_LINKS,
  LINKS,
  NON_EXISTING_COMPANY_CODE,
  ROUTES,
  SCRIPT_FILTER_VALUE,
  SECTIONS,
  UNKNOWN_RECORD_ID,
  hrefOf,
  linkTexts,
} from './configuration.data';

const { cakeAndWeddingCottage: cwc, distribuHq, distribuHouston, evolve } = COMPANIES;

/**
 * qa/test-cases/configuration.test-cases.md — Group 02 - Company Control.
 * Read-only: filters are typed and searched, the Update Company dialog is closed without saving.
 * Not automated ("Clarification needed"): 02-CFG-COM-08 (Q-CFG-016).
 */
test.describe('Group 02 - Company Control', { tag: ['@regression', '@cfg'] }, () => {
  test.describe('Tech User', () => {
    test.use(useRole('tech_user'));

    test(
      '02-CFG-COM-01: Company Control links',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '02-CFG-COM-01' } },
      async ({ configurationPage }) => {
        const { sidebar } = configurationPage;

        // Step 1: Company Control lists its five links.
        await configurationPage.goto();
        await sidebar.expand(SECTIONS.company);
        await expect(sidebar.links).toHaveText(linkTexts(COMPANY_CONTROL_LINKS));

        // Step 2: Your Pomodo Account Details targets `/Configuration/Locations`.
        await expect(sidebar.link(LINKS.accountDetails)).toHaveAttribute(
          'href',
          hrefOf(ROUTES.accountDetails),
        );
      },
    );

    test(
      '02-CFG-COM-02: Your Pomodo Account Details page structure',
      { annotation: { type: 'tc', description: '02-CFG-COM-02' } },
      async ({ configurationPage, accountDetailsPage }) => {
        // Step 1: filters, buttons and grid columns.
        await configurationPage.goto();
        await configurationPage.openLink(SECTIONS.company, LINKS.accountDetails);
        await accountDetailsPage.expectLoaded();
        await expect(accountDetailsPage.companyCodeFilter).toBeVisible();
        await expect(accountDetailsPage.companyNameFilter).toBeVisible();
        await expect(accountDetailsPage.searchButton).toBeVisible();
        await expect(accountDetailsPage.resetButton).toBeVisible();
        expect(await accountDetailsPage.grid.headerNames()).toEqual([
          ...AccountDetailsPage.COLUMNS,
        ]);

        // Step 2: only the user's own company is listed.
        expect(await accountDetailsPage.companyNames()).toEqual([cwc.name]);
      },
    );

    test(
      '02-CFG-COM-03: Account Details search and Reset',
      { annotation: { type: 'tc', description: '02-CFG-COM-03' } },
      async ({ accountDetailsPage: details }) => {
        await details.goto();
        const [code] = await details.companyCodes();
        const [name] = await details.companyNames();
        expect(name).toBe(cwc.name);

        // Step 1: Company Code from the grid + Search → the own company.
        await details.search({ companyCode: code });
        expect(await details.companyCodes()).toEqual([code]);

        // Step 2: Reset, Company Name from the grid + Search → the own company.
        await details.reset();
        await expect(details.companyCodeFilter).toHaveValue('');
        await details.search({ companyName: name });
        expect(await details.companyNames()).toEqual([name]);

        // Step 3: Reset → both filters are cleared.
        await details.reset();
        await expect(details.companyCodeFilter).toHaveValue('');
        await expect(details.companyNameFilter).toHaveValue('');
      },
    );

    test(
      '02-CFG-COM-04: Update Company dialog opens and cancels',
      { annotation: { type: 'tc', description: '02-CFG-COM-04' } },
      async ({ accountDetailsPage }) => {
        await accountDetailsPage.goto();
        const rowsBefore = await accountDetailsPage.grid.rows.allInnerTexts();

        // Step 1: clicking the CWC row opens Update Company.
        const dialog = await accountDetailsPage.openCompany(cwc.name);
        await expect(dialog.title).toHaveText('Update Company');

        // Step 2: Close without saving → closed, grid unchanged.
        await accountDetailsPage.closeCompanyDialog();
        await expect(accountDetailsPage.grid.rows).toHaveText(rowsBefore, { useInnerText: true });
      },
    );

    test(
      '02-CFG-COM-05: Account Details search for a non-existing company',
      { annotation: { type: 'tc', description: '02-CFG-COM-05' } },
      async ({ accountDetailsPage }) => {
        await accountDetailsPage.goto();
        await accountDetailsPage.search({ companyCode: NON_EXISTING_COMPANY_CODE });
        // REQ-GRID-002: no data rows, the registered message, no range label.
        await accountDetailsPage.grid.expectEmptyMessage(AccountDetailsPage.EMPTY_STATE);
        await expect(accountDetailsPage.serverErrorPage).toHaveCount(0);
      },
    );

    test(
      '02-CFG-COM-06: Account Details filter with special characters',
      { annotation: { type: 'tc', description: '02-CFG-COM-06' } },
      async ({ accountDetailsPage, dialogs }) => {
        await accountDetailsPage.goto();

        // Step 1: script text → no script runs, error toast "Input is not valid".
        await accountDetailsPage.search({ companyName: SCRIPT_FILTER_VALUE });
        await expect(accountDetailsPage.invalidInputToast).toBeVisible();
        expect(dialogs).toEqual([]);

        // Step 2: Reset → filters cleared, own company listed again.
        await accountDetailsPage.reset();
        await expect(accountDetailsPage.companyCodeFilter).toHaveValue('');
        await expect(accountDetailsPage.companyNameFilter).toHaveValue('');
        expect(await accountDetailsPage.companyNames()).toEqual([cwc.name]);
        expect(dialogs).toEqual([]);
      },
    );

    test(
      '02-CFG-COM-10: Payment Types grid columns sort and toggle',
      { annotation: { type: 'tc', description: '02-CFG-COM-10' } },
      async ({ tenderTypesPage }) => {
        test.setTimeout(240_000);
        await tenderTypesPage.goto();
        await expect(tenderTypesPage.grid.rows.nth(1)).toBeVisible();
        // The helper stops at the first column that fails, so Type (BUG-DRAFT-027) is checked last.
        await tenderTypesPage.grid.expectColumnsSortable(
          [
            { name: 'Name' },
            { name: 'Description' },
            { name: 'Display Order', kind: 'number' },
            { name: 'Opens Drawer' },
            { name: 'Show on Cloud' },
            { name: 'Type' },
          ],
          { gridRequest: TenderTypesPage.GRID_REQUEST },
        );
      },
    );

    test(
      '02-CFG-COM-11: Tax Group address with an unknown ID shows no data',
      { annotation: { type: 'tc', description: '02-CFG-COM-11' } },
      async ({ configurationPage, taxGroupPage, serverErrors }) => {
        expect(await taxGroupPage.openById(UNKNOWN_RECORD_ID)).toBe(200);
        // The toast appears once the data request is answered, so Name is read after the load.
        await taxGroupPage.toast.expectMessage(TaxGroupPage.UNEXPECTED_ERROR);
        await expect(taxGroupPage.nameField).toHaveValue('');
        await expect(taxGroupPage.serverErrorPage).toHaveCount(0);
        expect(serverErrors).toEqual([]);

        // The session stays valid.
        await configurationPage.goto();
        await expect(configurationPage.heading).toBeVisible();
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '02-CFG-COM-09: Account Details grid columns sort and toggle',
      { annotation: { type: 'tc', description: '02-CFG-COM-09' } },
      async ({ accountDetailsPage }) => {
        test.setTimeout(240_000);
        await accountDetailsPage.goto();
        await expect(accountDetailsPage.grid.rows.first()).toBeVisible();
        // State and # of Registers hold identical values: only their sort icon is asserted (GRID-CFG-01).
        await accountDetailsPage.grid.expectColumnsSortable([
          { name: 'Code' },
          { name: 'Name' },
          { name: 'Address' },
          { name: 'City' },
          { name: 'State' },
          { name: '# of Registers', kind: 'number' },
        ]);
      },
    );

    test(
      "02-CFG-COM-07: Account Details lists only the Master Retailer's company",
      { annotation: { type: 'tc', description: '02-CFG-COM-07' } },
      async ({ configurationPage, accountDetailsPage }) => {
        await configurationPage.goto();
        await configurationPage.openLink(SECTIONS.company, LINKS.accountDetails);
        await accountDetailsPage.expectLoaded();
        await expect(accountDetailsPage.companyCodeFilter).toBeVisible();
        await expect(accountDetailsPage.companyNameFilter).toBeVisible();
        await expect(accountDetailsPage.searchButton).toBeVisible();
        await expect(accountDetailsPage.resetButton).toBeVisible();
        expect(await accountDetailsPage.grid.headerNames()).toEqual([
          ...AccountDetailsPage.COLUMNS,
        ]);
        // Distribu-HQ and its enabled sub-retailers — no other company (revised 2026-12-11).
        expect((await accountDetailsPage.companyNames()).sort()).toEqual(
          [distribuHouston.name, distribuHq.name, evolve.name].sort(),
        );
      },
    );
  });
});
