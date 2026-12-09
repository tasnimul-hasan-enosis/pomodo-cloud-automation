import { test, expect, useRole } from '../../src/fixtures/test';
import { CompanyDetailPage } from '../../src/pages/company-detail.page';
import { HomePage } from '../../src/pages/home.page';
import { InventoryPage } from '../../src/pages/inventory.page';
import {
  COMPANIES,
  EVOLVE_NAVBAR,
  SETUP_01_MODULE,
  SETUP_02_ANY_OF_SECTION,
  SETUP_02_MODULES,
} from '../features/super-user/super-user.data';

/**
 * QA environment prerequisites — project `qa-setup` (runs after `setup`, before every suite).
 * qa/test-cases/super-user-portal.test-cases.md — Group 07 - QA setup prerequisites.
 *
 * Persistent configuration approved by QA on 2026-12-09 (automation-plan §2.4): applied idempotently
 * (saved only when missing) and never restored.
 */
const { cakeAndWeddingCottage: cwc, evolve } = COMPANIES;

test.describe(
  'Group 07 - QA setup prerequisites',
  { tag: ['@regression', '@su', '@setup'] },
  () => {
    test.use(useRole('super_user'));
    // Prerequisites run in file order in one worker: SETUP-03 re-checks SETUP-01 and SETUP-02.
    test.describe.configure({ mode: 'default' });

    test(
      '07-SU-SET-01: SETUP-01: Orders is enabled for Cake & Wedding Cottage',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '07-SU-SET-01' } },
      async ({ page, companyListingPage, signInAs }) => {
        const { section, item } = SETUP_01_MODULE;

        // Step 1: find Cake & Wedding Cottage in the listing and open it.
        await companyListingPage.goto();
        const detail = await companyListingPage.openCompanyByName(cwc.name);
        await detail.expectCompany(cwc.name);

        // Step 2: read Core Modules → Orders.
        const modules = await detail.openModulesTab();
        const alreadySelected = await modules.isSelected(section, item);
        test.info().annotations.push({
          type: 'setup',
          description: `${section} → ${item} selected before setup: ${alreadySelected} (saved only if false)`,
        });

        // Step 3: save only when missing (idempotent); setModuleSelected() reopens the tab after a save.
        const saved = await new CompanyDetailPage(page, cwc.id).setModuleSelected(
          section,
          item,
          true,
        );
        expect(saved).toBe(!alreadySelected);
        await modules.expectSelected(section, item, true);

        // Step 4: fresh Tech User sign-in → Orders dropdown with Orders and Virtual Terminal.
        const home = new HomePage(await signInAs('tech_user'));
        await home.expectLoaded();
        await expect(home.navbar.link('Orders')).toBeVisible();
        await home.navbar.openDropdown('Orders');
        await expect(home.navbar.dropdownItem('Orders')).toHaveAttribute(
          'href',
          /\/Orders\/Index$/,
        );
        await expect(home.navbar.dropdownItem('Virtual Terminal')).toBeVisible();
      },
    );

    test(
      '07-SU-SET-02: SETUP-02: Operational modules are enabled for Evolve',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '07-SU-SET-02' } },
      async ({ page, companyListingPage, signInAs }) => {
        // Step 1: find Evolve in the listing and open it.
        await companyListingPage.goto();
        const detail = await companyListingPage.openCompanyByName(evolve.name);
        await detail.expectCompany(evolve.name);

        // Step 2: select only the missing required modules (idempotent), then verify after reload.
        const evolveDetail = new CompanyDetailPage(page, evolve.id);
        const saved = await evolveDetail.ensureModulesSelected(SETUP_02_MODULES);
        test.info().annotations.push({
          type: 'setup',
          description: saved.length
            ? `saved: ${saved.join(', ')}`
            : 'all required modules were already selected (nothing saved)',
        });
        const modules = await evolveDetail.openModulesTab();
        await expect(
          modules.selectedInSection(SETUP_02_ANY_OF_SECTION).first(),
          `at least one ${SETUP_02_ANY_OF_SECTION} item is selected`,
        ).toBeVisible();

        // Step 3: fresh Sub Retailer 1 sign-in → operational modules in the navbar.
        const home = new HomePage(await signInAs('sub_retailer_1'));
        await home.expectLoaded();
        for (const name of EVOLVE_NAVBAR) await expect(home.navbar.link(name)).toBeVisible();

        // Step 4: Inventory renders (no HTTP 500 error page).
        await home.navbar.goTo('Inventory');
        await new InventoryPage(home.page).expectLoaded();
      },
    );

    test(
      '07-SU-SET-03: Setup is idempotent on a second run',
      { annotation: { type: 'tc', description: '07-SU-SET-03' } },
      async ({ page }) => {
        // Runs after SETUP-01 and SETUP-02 (same worker, file order): nothing is left to save.
        const cwcSaved = await new CompanyDetailPage(page, cwc.id).setModuleSelected(
          SETUP_01_MODULE.section,
          SETUP_01_MODULE.item,
          true,
        );
        expect(cwcSaved, 'SETUP-01 saves nothing on a second run').toBe(false);

        const evolveDetail = new CompanyDetailPage(page, evolve.id);
        await evolveDetail.goto();
        const before = await (await evolveDetail.openModulesTab()).selectionSnapshot();
        const evolveSaved = await evolveDetail.ensureModulesSelected(SETUP_02_MODULES);
        expect(evolveSaved, 'SETUP-02 saves nothing on a second run').toEqual([]);
        const after = await evolveDetail.modules.selectionSnapshot();
        expect(after, 'no other module selection changed').toEqual(before);
      },
    );
  },
);
