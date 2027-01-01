import { test, expect, useRole } from '../../../src/fixtures/test';
import { getRole } from '../../../src/config/roles';
import { UserDialogComponent } from '../../../src/components/user-dialog.component';
import { UsersPage } from '../../../src/pages/users.page';
import {
  MENU_ROLES,
  NON_TECH_USER_FIRST_NAME,
  SPECIAL_PERMISSIONS,
  SPECIFIC_ROLES,
  SPECIFIC_ROLE_HINTS,
  USER_ROLES,
  verifyNonTechUserBaseline,
} from './rbac.data';

const XSS_PROBE = '<script>alert(1)</script>';
/** Free-text contact field used for the non-permission change of 04-RBAC-USR-07 / -10. */
const CONTACT_FIELD = 'Address Line 2';

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 04 - Users and role definitions.
 * Cake & Wedding Cottage, Configuration > Users; read-only unless @writes-cwc (QA-safe `non_tech_user` record,
 * verified restore). Not automated ("Clarification needed"): 04-RBAC-USR-08, -09, -11, -12.
 */
test.describe('Group 04 - Users and role definitions', { tag: ['@regression', '@rbac'] }, () => {
  test.use(useRole('tech_user'));

  test.beforeEach(async ({ usersPage }) => {
    await usersPage.goto();
  });

  test(
    '04-RBAC-USR-01: Users page shows filters, buttons and grid columns',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '04-RBAC-USR-01' } },
    async ({ usersPage }) => {
      // Step 1: heading, Add User + allotted users, filters with defaults, Search / Reset, no Roles filter.
      await expect(usersPage.heading).toBeVisible();
      await expect(usersPage.addUserLink).toBeVisible();
      await expect(usersPage.allottedUsers).toBeVisible();
      for (const filter of [
        usersPage.firstNameFilter,
        usersPage.lastNameFilter,
        usersPage.userNameFilter,
        usersPage.userNumberFilter,
      ]) {
        await expect(filter).toBeVisible();
      }
      await expect(usersPage.selectedOption(usersPage.webLoginFilter, 'Both')).toBeAttached();
      await expect(usersPage.selectedOption(usersPage.posLoginFilter, 'Both')).toBeAttached();
      await expect(usersPage.selectedOption(usersPage.activeFilter, 'Active')).toBeAttached();
      await expect(usersPage.searchButton).toBeVisible();
      await expect(usersPage.resetButton).toBeVisible();
      await expect(usersPage.rolesFilter).toHaveCount(0);

      // Step 2: grid columns; company users listed without the signed-in Tech User.
      expect(await usersPage.grid.headerNames()).toEqual([...UsersPage.COLUMNS]);
      await expect(usersPage.grid.rows.first()).toBeVisible();
      const userNames = (await usersPage.grid.columnValues('User Name')).map((u) =>
        u.toLowerCase(),
      );
      expect(userNames).not.toContain(getRole('tech_user').username.toLowerCase());
      test.info().annotations.push({
        type: 'observation',
        description: `Users listed: ${await usersPage.grid.total()}`,
      });
    },
  );

  test(
    '04-RBAC-USR-02: Combined user filters return the intersection and Reset clears them',
    { annotation: { type: 'tc', description: '04-RBAC-USR-02' } },
    async ({ usersPage }) => {
      // Step 1: Active = Active, Web Login = Yes, POS Login = Yes.
      await usersPage.search({ active: 'Active', webLogin: 'Yes', posLogin: 'Yes' });
      await expect(usersPage.grid.rows.first()).toBeVisible();
      for (const [column, value] of [
        ['Active', 'Active'],
        ['Web Login Enabled', 'Yes'],
        ['POS Login Enabled', 'Yes'],
      ] as const) {
        const values = await usersPage.grid.columnValues(column);
        expect(
          values.filter((v) => v !== value),
          column,
        ).toEqual([]);
      }
      test.info().annotations.push({
        type: 'observation',
        description: `Users matching all three filters: ${await usersPage.grid.rows.count()}`,
      });

      // Step 2: Reset → filters back to their defaults.
      await usersPage.reset();
      await expect(usersPage.firstNameFilter).toHaveValue('');
      await expect(usersPage.selectedOption(usersPage.webLoginFilter, 'Both')).toBeAttached();
      await expect(usersPage.selectedOption(usersPage.posLoginFilter, 'Both')).toBeAttached();
      await expect(usersPage.selectedOption(usersPage.activeFilter, 'Active')).toBeAttached();
    },
  );

  test(
    '04-RBAC-USR-03: User search with no match shows an empty grid',
    { annotation: { type: 'tc', description: '04-RBAC-USR-03' } },
    async ({ usersPage, serverErrors }) => {
      await usersPage.search({ firstName: 'zzzz-no-such' });
      // REQ-GRID-002: no data rows, the registered message, no range label.
      await usersPage.grid.expectEmptyMessage(UsersPage.EMPTY_STATE);
      expect(serverErrors).toEqual([]);
    },
  );

  test(
    '04-RBAC-USR-14: Users grid columns sort and toggle',
    { annotation: { type: 'tc', description: '04-RBAC-USR-14' } },
    async ({ usersPage }) => {
      test.setTimeout(240_000);
      await usersPage.goto();
      await expect(usersPage.grid.rows.first()).toBeVisible();
      // Active holds identical values: only its sort icon can be asserted (grid-register.md GRID-RBAC-01).
      await usersPage.grid.expectColumnsSortable([
        { name: 'Last Name' },
        { name: 'First Name' },
        { name: 'User Name' },
        { name: 'User Number', kind: 'number' },
        { name: 'Active' },
        { name: 'Web Login Enabled' },
        { name: 'POS Login Enabled' },
      ]);
      await usersPage.grid.expectNotSortable('Last Activity Time(Web)');
    },
  );

  test(
    '04-RBAC-USR-04: User search handles special characters safely',
    { annotation: { type: 'tc', description: '04-RBAC-USR-04' } },
    async ({ usersPage, dialogs, serverErrors }) => {
      await usersPage.search({ firstName: XSS_PROBE });
      await expect(usersPage.grid.emptyState.or(usersPage.grid.rows.first())).toBeVisible();
      await expect(usersPage.firstNameFilter).toHaveValue(XSS_PROBE);
      expect(dialogs, 'no script executed').toEqual([]);
      expect(serverErrors).toEqual([]);
    },
  );

  test(
    '04-RBAC-USR-05: User record shows roles, permissions and logon settings',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '04-RBAC-USR-05' } },
    async ({ usersPage }) => {
      const dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
      try {
        // Step 1: User Roles.
        await dialog.openTab('Cloud User Roles/Permissions');
        for (const role of USER_ROLES) {
          await expect(dialog.roleItem('User Roles', role), role).toBeVisible();
        }
        // Step 2: Menu Roles.
        for (const role of MENU_ROLES) {
          await expect(dialog.roleItem('Menu Roles', role), role).toBeVisible();
        }
        // Step 3: Specific Roles with their hints.
        for (const role of SPECIFIC_ROLES) {
          await expect(dialog.specificRoleRow(role), role).toBeVisible();
        }
        for (const [role, hint] of Object.entries(SPECIFIC_ROLE_HINTS)) {
          await expect(dialog.specificRoleRow(role), role).toContainText(hint);
        }
        // Step 4: Special Permissions note and groups.
        await expect(dialog.specialPermissionsNote).toBeVisible();
        for (const { group, label } of SPECIAL_PERMISSIONS) {
          await expect(dialog.specialPermission(group, label), label).toBeVisible();
        }
        // Step 5: Details → Pomodo Cloud Logon and Cloud and POS.
        await dialog.openTab('Details');
        await expect(dialog.username).toBeVisible();
        await expect(dialog.cloudPasswordManaged).toBeVisible();
        await expect(dialog.enableWebLoginToggle).toBeVisible();
        await expect(dialog.activeToggle).toBeVisible();
      } finally {
        await dialog.cancel();
      }
    },
  );

  test(
    '04-RBAC-USR-06: User dialog shows its four tabs',
    { annotation: { type: 'tc', description: '04-RBAC-USR-06' } },
    async ({ usersPage }) => {
      const dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
      try {
        // Details is open on start; Bootstrap sets aria-expanded only on a tab it switches to, so it is
        // clicked last (after the other three).
        const [details, ...others] = UserDialogComponent.TABS;
        for (const tab of [...others, details]) {
          await dialog.openTab(tab);
          await expect(dialog.tab(tab), tab).toHaveAttribute('aria-expanded', 'true');
        }
      } finally {
        await dialog.cancel();
      }
    },
  );

  test(
    '04-RBAC-USR-07: Cancel closes the user dialog without saving',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '04-RBAC-USR-07' } },
    async ({ usersPage }) => {
      // Step 1: Save, Save & Add, Cancel.
      let dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
      await expect(dialog.saveButton).toBeVisible();
      await expect(dialog.saveAndAddButton).toBeVisible();
      await expect(dialog.cancelButton).toBeVisible();

      // Step 2: change a text field, Cancel → closed.
      const field = dialog.contactField(CONTACT_FIELD);
      const original = await field.inputValue();
      await field.fill(`QA-AUTO-${Date.now()}-cancel`);
      await dialog.cancel();

      // Step 3: reopen → unchanged.
      dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
      await expect(dialog.contactField(CONTACT_FIELD)).toHaveValue(original);
      await dialog.cancel();
    },
  );

  test(
    '04-RBAC-USR-13: Non-Tech User permission baseline matches the recorded state',
    { annotation: { type: 'tc', description: '04-RBAC-USR-13' } },
    async ({ usersPage }) => {
      await verifyNonTechUserBaseline(usersPage);
      await expect(usersPage.dialog.root, 'closed with Cancel, nothing saved').toBeHidden();
    },
  );

  test.describe('non_tech_user contact change (serial-state)', () => {
    /** Original contact value while a change is unrestored; undefined = nothing to restore. */
    let pendingRestore: string | undefined;

    test.afterEach(async ({ usersPage }) => {
      if (pendingRestore === undefined) return;
      await usersPage.goto();
      const dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
      await dialog.contactField(CONTACT_FIELD).fill(pendingRestore);
      await dialog.save();
      pendingRestore = undefined;
    });

    test(
      '04-RBAC-USR-10: Double-click on Save creates one change only',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '04-RBAC-USR-10' } },
      async ({ usersPage, serverErrors }) => {
        const usersBefore = await usersPage.grid.total();
        const changed = `QA-AUTO-${Date.now()}-USR10`;

        // Step 1: change a contact value and double-click Save → one save, no duplicate, no error.
        let dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
        const field = dialog.contactField(CONTACT_FIELD);
        const original = await field.inputValue();
        await field.fill(changed);
        pendingRestore = original;
        await dialog.doubleClickSave();
        expect(serverErrors).toEqual([]);
        await usersPage.goto();
        expect(await usersPage.grid.total(), 'no duplicate user').toBe(usersBefore);
        await expect(usersPage.userRow(NON_TECH_USER_FIRST_NAME)).toHaveCount(1);
        dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
        await expect(dialog.contactField(CONTACT_FIELD)).toHaveValue(changed);

        // Step 2: restore the original value → shown again.
        await dialog.contactField(CONTACT_FIELD).fill(original);
        await dialog.save();
        pendingRestore = undefined;
        await usersPage.goto();
        dialog = await usersPage.openUser(NON_TECH_USER_FIRST_NAME);
        await expect(dialog.contactField(CONTACT_FIELD)).toHaveValue(original);
        await dialog.cancel();
      },
    );
  });
});
