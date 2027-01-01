import { test, expect, useRole } from '../../../src/fixtures/test';
import { R2RCopyProductTabComponent } from '../../../src/components/r2r-copy-product-tab.component';
import { CompanyDetailPage } from '../../../src/pages/company-detail.page';
import { trackRequests } from '../../../src/fixtures/network';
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

  test(
    '03-SU-DET-05: Add form blocks saving with empty required fields',
    // Clicks Save on a global form: companies cannot be deleted, so it runs only when allowed for that run.
    { tag: ['@cascade'], annotation: { type: 'tc', description: '03-SU-DET-05' } },
    async ({ companyListingPage: listing, page }) => {
      const name = `QA-AUTO-${Date.now()}`;
      await listing.goto();
      const form = await listing.openAdd();
      await form.waitForIdle();
      const saves = trackRequests(page, 'POST', '/Admin/SaveRetailer');

      // Step 1: all empty, then Name, then Name + Company Code → each Save names the next missing field.
      await form.detailsSaveButton.click();
      await expect(form.requiredMessage('Company Name')).toBeVisible();
      await form.nameInput.fill(name);
      await form.detailsSaveButton.click();
      await expect(form.requiredMessage('Company Code')).toBeVisible();
      await form.companyCodeInput.fill(name);
      await form.detailsSaveButton.click();
      await expect(form.requiredMessage('Company Type')).toBeVisible();
      await expect(page).toHaveURL(/\/Admin\/Details\/0$/);
      expect(saves, 'save requests').toEqual([]);

      // No company was created: search by the entered values, active or not.
      await listing.goto();
      await listing.search({ name, active: 'Both' });
      expect(await listing.companyNames()).toEqual([]);
      await listing.goto();
      await listing.search({ companyCode: name, active: 'Both' });
      expect(await listing.companyNames()).toEqual([]);
    },
  );

  test(
    '03-SU-DET-06: Non-existent company id is handled without a stack trace',
    { annotation: { type: 'tc', description: '03-SU-DET-06' } },
    async ({ page, serverErrors }) => {
      const detail = new CompanyDetailPage(page, 999_999_999);

      // Step 1: a "company not found" message, no company data, no stack trace or server path.
      await detail.goto();
      await expect(detail.notFoundToast).toBeVisible({ timeout: 30_000 });
      await expect(detail.nameInput).toHaveValue('');
      await expect(detail.companyCodeInput).toHaveValue('');
      await expect(detail.accountNumberInput).toHaveValue('');
      await expect(detail.stackTraceText).toHaveCount(0);
      await expect(detail.serverErrorPage).toHaveCount(0);
      await expect(detail.serverPathText).toHaveCount(0);
      expect(serverErrors).toEqual([]);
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

  test(
    '03-SU-DET-11: R2R Copy Product tab offers the retailer controls',
    { annotation: { type: 'tc', description: '03-SU-DET-11' } },
    async ({ page }) => {
      // Read-only: no retailer is searched, added or removed.
      const detail = new CompanyDetailPage(page, cwc.id);
      await detail.goto();
      await detail.expectCompany(cwc.name);
      await detail.openTab('R2R Copy Product');
      const { r2rCopyProduct: r2r } = detail;

      // Step 1: caption and controls.
      await expect(r2r.caption).toBeVisible();
      await expect(r2r.availableFromToggle).toBeVisible();
      await expect(r2r.availableToToggle).toBeVisible();
      await expect(r2r.retailerSearchButton).toBeVisible();
      await expect(r2r.selectAllButton).toBeVisible();
      await expect(r2r.removeSelectedButton).toBeVisible();

      // Step 2: Products Available From Retailers (GRID-SU-07); CWC has no linked retailer.
      await expect(r2r.availableFromGridTitle).toBeVisible();
      for (const column of R2RCopyProductTabComponent.COLUMNS) {
        await expect(r2r.grid.columnHeader(column), column).toBeVisible();
      }
      await r2r.grid.expectEmptyMessage(R2RCopyProductTabComponent.EMPTY_MESSAGE);
    },
  );
});
