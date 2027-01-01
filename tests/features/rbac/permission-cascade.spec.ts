import { test, expect, useRole } from '../../../src/fixtures/test';
import { CompanyDetailPage } from '../../../src/pages/company-detail.page';
import { HomePage } from '../../../src/pages/home.page';
import { UsersPage } from '../../../src/pages/users.page';
import {
  BASELINE_SPECIAL_PERMISSION,
  COMPANIES,
  NON_TECH_USER_FIRST_NAME,
  SETUP_02_MODULES,
  verifyNonTechUserBaseline,
} from './rbac.data';

const { cakeAndWeddingCottage: cwc } = COMPANIES;
const CWC_ROLES = ['tech_user', 'non_tech_user'] as const;
/** Core Modules → Customers ↔ navbar "Customers" (super-user-company-detail.locators.md); never Orders (SETUP-01). */
const MODULE = SETUP_02_MODULES[0];
const NAVBAR_ENTRY = 'Customers';

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 05 - Permission cascade.
 * All TCs change shared state and run in `serial-state` (@writes-cwc) on Cake & Wedding Cottage (QA-safe).
 * Every change is restored in afterEach and verified; `non_tech_user` changes are verified with the
 * 04-RBAC-USR-13 baseline. Not automated ("Clarification needed"): 05-RBAC-CAS-02 … -05.
 */
test.describe('Group 05 - Permission cascade', { tag: ['@regression', '@rbac'] }, () => {
  test.describe('Super User module toggle', () => {
    test.use(useRole('super_user'));
    let moduleRestorePending = false;

    test.afterEach(async ({ page }) => {
      if (!moduleRestorePending) return;
      await new CompanyDetailPage(page, cwc.id).setModuleSelected(
        MODULE.section,
        MODULE.item,
        true,
      );
      moduleRestorePending = false;
    });

    test(
      '05-RBAC-CAS-01: Super User disables a module and company users lose it',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '05-RBAC-CAS-01' } },
      async ({ page, signInAs }) => {
        const navbarEntryFor = async (role: string) => {
          const home = new HomePage(await signInAs(role));
          await home.expectLoaded();
          return home.navbar.link(NAVBAR_ENTRY);
        };

        // Precondition: the module is in both users' navbar.
        for (const role of CWC_ROLES) await expect(await navbarEntryFor(role), role).toBeVisible();

        // Step 1: de-select the module and Save Modules (verified after reopening the tab).
        const cwcDetail = new CompanyDetailPage(page, cwc.id);
        moduleRestorePending = true;
        expect(await cwcDetail.setModuleSelected(MODULE.section, MODULE.item, false)).toBe(true);

        // Step 2: fresh sign-ins → the entry is gone for both users.
        for (const role of CWC_ROLES) await expect(await navbarEntryFor(role), role).toBeHidden();

        // Step 3: restore and save → the entry is back for both users.
        await cwcDetail.setModuleSelected(MODULE.section, MODULE.item, true);
        moduleRestorePending = false;
        for (const role of CWC_ROLES) await expect(await navbarEntryFor(role), role).toBeVisible();
      },
    );
  });

  test.describe('non_tech_user permission change', () => {
    test.use(useRole('tech_user'));
    let permissionRestorePending = false;

    test.afterEach(async ({ usersPage }) => {
      if (permissionRestorePending) {
        await usersPage.goto();
        const dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
        await dialog.openTab('Cloud User Roles/Permissions');
        const permission = dialog.specialPermission(
          BASELINE_SPECIAL_PERMISSION.group,
          BASELINE_SPECIAL_PERMISSION.label,
        );
        if (!(await dialog.isOn(permission))) await dialog.flip(permission);
        await dialog.save();
        permissionRestorePending = false;
      }
      // Restore check (04-RBAC-USR-13).
      await verifyNonTechUserBaseline(usersPage);
    });

    test(
      '05-RBAC-CAS-06: Permission change in a second tab does not corrupt the first session',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '05-RBAC-CAS-06' } },
      async ({ signInAs }) => {
        // Two tabs of the same Tech User session.
        const tab1 = await signInAs('tech_user');
        const tab2 = await tab1.context().newPage();
        const users1 = new UsersPage(tab1);
        const users2 = new UsersPage(tab2);
        await users2.goto();

        // Tab 1: remove a permission of the Non-Tech User and save.
        await users1.goto();
        const dialog = await users1.openUser(NON_TECH_USER_FIRST_NAME);
        await dialog.openTab('Cloud User Roles/Permissions');
        const permission = dialog.specialPermission(
          BASELINE_SPECIAL_PERMISSION.group,
          BASELINE_SPECIAL_PERMISSION.label,
        );
        await dialog.expectOn(permission, true);
        permissionRestorePending = true;
        await dialog.flip(permission);
        await dialog.save();

        // Tab 2: keep using the app → still signed in, data consistent.
        await users2.reload();
        await users2.expectLoaded();
        await expect(users2.userRow(NON_TECH_USER_FIRST_NAME)).toHaveCount(1);
        const home2 = new HomePage(tab2);
        await home2.goto();
        await users2.goto();
        const dialog2 = await users2.openUser(NON_TECH_USER_FIRST_NAME);
        await dialog2.openTab('Cloud User Roles/Permissions');
        expect(await dialog2.selectedLabels('User Roles')).toEqual(['Manager']);
        await dialog2.expectOn(
          dialog2.specialPermission(
            BASELINE_SPECIAL_PERMISSION.group,
            BASELINE_SPECIAL_PERMISSION.label,
          ),
          false,
        );
        await dialog2.cancel();
      },
    );
  });
});
