import { test, expect, useRole } from '../../../src/fixtures/test';
import { CompanyDetailPage } from '../../../src/pages/company-detail.page';
import { COMPANIES, DIS_CODE } from './super-user.data';

const { distribuHq, cakeAndWeddingCottage: cwc } = COMPANIES;

/**
 * qa/test-cases/super-user-portal.test-cases.md — Group 03 - Company details.
 * Group precondition: signed in as Super User; read-only checks use Distribu-HQ (Id 282).
 */
test.describe('Group 03 - Company details', { tag: ['@regression', '@su'] }, () => {
  test.use(useRole('super_user'));

  test(
    '03-SU-DET-01: Open a company detail page from the listing',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '03-SU-DET-01' } },
    async ({ companyListingPage: listing, page }) => {
      await listing.goto();
      await listing.search({ companyCode: DIS_CODE });
      const detail = await listing.openCompany(distribuHq.name);
      await expect(page).toHaveURL(/\/Admin\/Details\/\d+$/);
      await detail.expectCompany(distribuHq.name);
    },
  );

  test(
    '03-SU-DET-02: Add opens an empty new-company form',
    { annotation: { type: 'tc', description: '03-SU-DET-02' } },
    async ({ companyListingPage: listing, page }) => {
      // Precondition: the form is never saved.
      await listing.goto();
      const form = await listing.openAdd();
      await expect(page).toHaveURL(/\/Admin\/Details\/0$/);
      await expect(form.generalInformationHeading).toBeVisible();
      await expect(form.accountNumberInput).toHaveValue('');
      await expect(form.nameInput).toHaveValue('');
      await expect(form.companyCodeInput).toHaveValue('');
      await expect(form.descriptionInput).toHaveValue('');
    },
  );

  test.describe('Distribu-HQ (read only)', () => {
    let detail: CompanyDetailPage;

    test.beforeEach(async ({ page }) => {
      detail = new CompanyDetailPage(page, distribuHq.id);
      await detail.goto();
      await detail.expectCompany(distribuHq.name);
    });

    test(
      '03-SU-DET-03: Detail page shows all 13 tabs',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '03-SU-DET-03' } },
      async ({ serverErrors }) => {
        // Step 1: the 13 tabs in order.
        expect(await detail.tabNames()).toEqual([...CompanyDetailPage.TABS]);

        // Step 2: each tab opens its panel. Details is shown initially and only gets aria-expanded
        // after it is re-selected, so it is clicked last.
        const [first, ...others] = CompanyDetailPage.TABS;
        for (const tab of [...others, first]) {
          await test.step(`open "${tab}"`, async () => {
            await detail.openTab(tab);
          });
        }
        expect(serverErrors).toEqual([]);
      },
    );

    test(
      '03-SU-DET-04: Details tab shows General Information fields',
      { annotation: { type: 'tc', description: '03-SU-DET-04' } },
      async () => {
        // Step 1: General Information fields.
        await expect(detail.generalInformationHeading).toBeVisible();
        await expect(detail.accountNumberInput).toBeVisible();
        await expect(detail.nameInput).toBeVisible();
        await expect(detail.companyCodeInput).toBeVisible();
        await expect(detail.descriptionInput).toBeVisible();
        await expect(detail.companyTypeSelect).toBeVisible();
        await expect(detail.companyTypeOption(distribuHq.type)).toHaveCount(1);
        await expect(detail.retailerGroupNamesList).toBeAttached();
        await expect(detail.selectGroupNamesButton).toBeVisible();
        await expect(detail.enabledButton).toBeVisible();
        await expect(detail.activeButton).toBeVisible();
        await expect(detail.infoButton).toBeVisible();
        await expect(detail.companyImageHeading).toBeVisible();
        await expect(detail.chooseFileButton).toBeVisible();

        // Step 2: required markers — the asterisk is part of the accessible name.
        await expect(detail.nameInput).toHaveAccessibleName(/^Name \*/);
        await expect(detail.companyCodeInput).toHaveAccessibleName(/^Company Code \*/);
        await expect(detail.companyTypeSelect).toHaveAccessibleName(/^Company Type \*/);
      },
    );

    test(
      '03-SU-DET-07: Reload of the detail page keeps the same company',
      { annotation: { type: 'tc', description: '03-SU-DET-07' } },
      async ({ serverErrors }) => {
        await detail.reload();
        await detail.expectLoaded();
        await detail.expectCompany(distribuHq.name);
        expect(serverErrors).toEqual([]);
      },
    );
  });

  test(
    '03-SU-DET-09: Company Users grid columns sort and toggle',
    { annotation: { type: 'tc', description: '03-SU-DET-09' } },
    async ({ page }) => {
      test.setTimeout(180_000);
      // Cake & Wedding Cottage has several users (7 on 2026-12-11); read-only. GRID-SU-02.
      const detail = new CompanyDetailPage(page, cwc.id);
      await detail.goto();
      await detail.openTab('Users');
      await expect(detail.usersGrid.rows.first()).toBeVisible();
      await detail.usersGrid.expectColumnsSortable([
        { name: 'Last Name' },
        { name: 'First Name' },
        { name: 'User Name' },
        { name: 'User Number', kind: 'number' },
      ]);
      await detail.usersGrid.expectNotSortable('Roles');
    },
  );
});
