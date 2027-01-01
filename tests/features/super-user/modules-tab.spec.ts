import { test, expect, useRole } from '../../../src/fixtures/test';
import { ModulesTabComponent } from '../../../src/components/modules-tab.component';
import { CompanyDetailPage } from '../../../src/pages/company-detail.page';
import { HomePage } from '../../../src/pages/home.page';
import { COMPANIES, SETUP_01_MODULE } from './super-user.data';

const { distribuHq, cakeAndWeddingCottage: cwc } = COMPANIES;

/**
 * qa/test-cases/super-user-portal.test-cases.md — Group 04 - Modules tab.
 * Read-only TCs use Distribu-HQ. State-changing TCs (@writes-cwc) use Cake & Wedding Cottage (QA-safe),
 * run in the `serial-state` project (one worker, after the parallel suite), never remove the
 * SETUP-01 selection (Core Modules → Orders) and restore the original selection.
 * 04-SU-MOD-05 stays failing while BUG-003 exists; 04-SU-MOD-06 stays failing while BUG-004 exists.
 */
test.describe('Group 04 - Modules tab', { tag: ['@regression', '@su'] }, () => {
  test.use(useRole('super_user'));

  test.describe('Distribu-HQ (read only)', () => {
    let modules: ModulesTabComponent;

    test.beforeEach(async ({ page }) => {
      const detail = new CompanyDetailPage(page, distribuHq.id);
      await detail.goto();
      modules = await detail.openModulesTab();
    });

    test(
      '04-SU-MOD-01: Modules tab lists sections and Save Modules',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '04-SU-MOD-01' } },
      async () => {
        // Step 1: the 17 sections.
        for (const section of ModulesTabComponent.SECTIONS) {
          await expect(modules.sectionHeading(section), section).toBeVisible();
        }
        // Step 2: items marked * are explained as "Module not yet available".
        await expect(modules.starredItems.first()).toBeVisible();
        await expect(modules.legend).toBeVisible();
        // Step 3: Save Modules.
        await expect(modules.saveButton).toBeVisible();
      },
    );

    test(
      '04-SU-MOD-02: QA override banner is shown on the Modules tab',
      { annotation: { type: 'tc', description: '04-SU-MOD-02' } },
      async () => {
        await expect(modules.banner).toHaveText(ModulesTabComponent.BANNER);
      },
    );

    test(
      '04-SU-MOD-06: Module items are keyboard operable and expose their checked state',
      {
        annotation: [
          { type: 'tc', description: '04-SU-MOD-06' },
          {
            type: 'bug',
            description:
              'BUG-004 — fails while the defect exists (module items not keyboard operable, no checked state)',
          },
        ],
      },
      async ({ page }) => {
        // Precondition: no change is saved — the item is toggled back and the page is left unsaved.
        const { section, item: label } = SETUP_01_MODULE;
        const item = modules.item(section, label);
        const wasSelected = await modules.isSelected(section, label);

        // Step 1: keyboard focus and operation.
        await item.focus();
        await expect.soft(item, 'module item receives keyboard focus').toBeFocused();
        await page.keyboard.press('Space');
        await expect
          .soft(item, 'Space toggles the focused module item')
          .toHaveClass(wasSelected ? /\btoggle-inactive\b/ : /\btoggle-active\b/);
        await page.keyboard.press('Space');

        // Step 2: checkbox-like role with a checked/unchecked state.
        const accessible = modules.accessibleToggle(section, label);
        await expect(accessible, 'module item exposes a checkbox/switch role').toBeVisible();
        await expect(accessible).toHaveAttribute('aria-checked', String(wasSelected));
      },
    );
  });

  test.describe('Cake & Wedding Cottage (read only)', () => {
    test(
      '04-SU-MOD-08: Discount modules are listed on the Modules tab',
      { annotation: { type: 'tc', description: '04-SU-MOD-08' } },
      async ({ page }) => {
        // Nothing is toggled or saved.
        const detail = new CompanyDetailPage(page, cwc.id);
        await detail.goto();
        const modules = await detail.openModulesTab();
        await expect(modules.item('Products & Inventory', 'Discount Pricing')).toBeVisible();
        await expect(modules.item('Reports', 'Volume Discount Pricing')).toBeVisible();
      },
    );
  });

  test.describe('Cake & Wedding Cottage (QA-safe, state-changing)', () => {
    test.describe('Save Modules persistence', () => {
      /** Any item other than Core Modules → Orders (SETUP-01). Warehouse is off for CWC. */
      const MODULE = { section: 'Core Modules', item: 'Warehouse' } as const;
      let originalState: boolean | undefined;

      test.afterEach(async ({ page }) => {
        // Restore safety net if the test stopped before its own restore step.
        if (originalState === undefined) return;
        await new CompanyDetailPage(page, cwc.id).setModuleSelected(
          MODULE.section,
          MODULE.item,
          originalState,
        );
        originalState = undefined;
      });

      test(
        '04-SU-MOD-03: Save Modules persists the selection',
        { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '04-SU-MOD-03' } },
        async ({ page, companyListingPage, serverErrors }) => {
          const detail = new CompanyDetailPage(page, cwc.id);
          await detail.goto();
          const modules = await detail.openModulesTab();
          await modules.expectSelected(SETUP_01_MODULE.section, SETUP_01_MODULE.item);
          const originalSelection = await modules.selectionSnapshot();
          const original = await modules.isSelected(MODULE.section, MODULE.item);
          originalState = original;

          // Step 1: toggle one item that is not Core Modules → Orders.
          await modules.toggle(MODULE.section, MODULE.item);
          await modules.expectSelected(MODULE.section, MODULE.item, !original);

          // Step 2: Save Modules → Company Listing, no error.
          await modules.save();
          await companyListingPage.expectLoaded();
          expect(serverErrors).toEqual([]);

          // Step 3: reopen → the changed selection persists.
          await detail.goto();
          await detail.openModulesTab();
          await modules.expectSelected(MODULE.section, MODULE.item, !original);

          // Step 4: restore, save, reopen → the original selection.
          await modules.toggle(MODULE.section, MODULE.item);
          await modules.save();
          await detail.goto();
          await detail.openModulesTab();
          await modules.expectSelected(MODULE.section, MODULE.item, original);
          expect(await modules.selectionSnapshot()).toEqual(originalSelection);
          originalState = undefined;
        },
      );

      test(
        '04-SU-MOD-05: Double-click on Save Modules saves once',
        {
          tag: ['@writes-cwc'],
          annotation: [
            { type: 'tc', description: '04-SU-MOD-05' },
            {
              type: 'bug',
              description:
                'BUG-003 — fails while the defect exists (double-click on Save Modules saves twice)',
            },
          ],
        },
        async ({ page, companyListingPage, serverErrors }) => {
          // Precondition: selection unchanged.
          const detail = new CompanyDetailPage(page, cwc.id);
          await detail.goto();
          const modules = await detail.openModulesTab();
          const originalSelection = await modules.selectionSnapshot();

          // Step 1: double-click → one save, no error.
          const saves = modules.trackSaveRequests();
          await modules.doubleClickSave();
          await companyListingPage.expectLoaded();
          // Soft: a failed count must not stop the restore check in step 2.
          expect.soft(saves.count(), 'POST /Admin/SaveRetailerModules requests').toBe(1);
          expect(serverErrors).toEqual([]);

          // Step 2 + restore check: reload the Modules tab → selection consistent with the original.
          await detail.goto();
          await detail.openModulesTab();
          expect(await modules.selectionSnapshot()).toEqual(originalSelection);
        },
      );
    });

    test.describe('Module enablement effect', () => {
      /** Core Modules → Customers drives the "Customers" navbar entry (navbar mapping, detail map). */
      const MODULE = { section: 'Core Modules', item: 'Customers', navLink: 'Customers' } as const;
      let changed = false;

      test.afterEach(async ({ page }) => {
        // Restore: re-enable the module if the test disabled it and did not finish its own restore.
        if (!changed) return;
        await new CompanyDetailPage(page, cwc.id).setModuleSelected(
          MODULE.section,
          MODULE.item,
          true,
        );
        changed = false;
      });

      test(
        '04-SU-MOD-07: Disabling a module removes it from the retailer navbar',
        { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '04-SU-MOD-07' } },
        async ({ page, companyListingPage, signInAs }) => {
          // Precondition: the module is visible in the CWC navbar.
          const techBefore = new HomePage(await signInAs('tech_user'));
          await techBefore.expectLoaded();
          await expect(techBefore.navbar.link(MODULE.navLink)).toBeVisible();

          // Step 1: as Super User, find CWC, de-select the module and save.
          await companyListingPage.goto();
          const detail = await companyListingPage.openCompanyByName(cwc.name);
          const modules = await detail.openModulesTab();
          await modules.expectSelected(MODULE.section, MODULE.item, true);
          changed = true;
          await modules.toggle(MODULE.section, MODULE.item);
          await modules.expectSelected(MODULE.section, MODULE.item, false);
          await modules.save();
          const cwcDetail = new CompanyDetailPage(page, cwc.id);
          await cwcDetail.goto();
          await cwcDetail.openModulesTab();
          await modules.expectSelected(MODULE.section, MODULE.item, false);

          // Step 2: fresh Tech User sign-in → the module entry is gone.
          const techDisabled = new HomePage(await signInAs('tech_user'));
          await techDisabled.expectLoaded();
          await expect(techDisabled.navbar.link(MODULE.navLink)).toBeHidden();

          // Step 3: re-select, save, sign in again → the module entry is back.
          await cwcDetail.setModuleSelected(MODULE.section, MODULE.item, true);
          changed = false;
          const techRestored = new HomePage(await signInAs('tech_user'));
          await techRestored.expectLoaded();
          await expect(techRestored.navbar.link(MODULE.navLink)).toBeVisible();
        },
      );
    });
  });
});
