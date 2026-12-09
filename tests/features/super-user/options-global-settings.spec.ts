import { test, expect, useRole } from '../../../src/fixtures/test';

/**
 * qa/test-cases/super-user-portal.test-cases.md — Group 05 - Options and Global Settings.
 * Group precondition: signed in as Super User; no global action is clicked.
 */
test.describe('Group 05 - Options and Global Settings', { tag: ['@regression', '@su'] }, () => {
  test.use(useRole('super_user'));

  test.beforeEach(async ({ adminOptionsPage }) => {
    await adminOptionsPage.goto();
  });

  test(
    '05-SU-OPT-01: Retailer Groups tab shows filters and grid',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '05-SU-OPT-01' } },
    async ({ adminOptionsPage: options }) => {
      // Step 1: tabs.
      await expect(options.retailerGroupsTab).toBeVisible();
      await expect(options.messagesTab).toBeVisible();

      // Step 2: filters, buttons and grid columns of the Retailer Groups tab.
      await expect(options.groupNameFilter).toBeVisible();
      await expect(options.activeFilter).toBeVisible();
      await expect(options.searchButton).toBeVisible();
      await expect(options.clearFilterButton).toBeVisible();
      await expect(options.addGroupButton).toBeVisible();
      await expect(options.grid.columnHeader('Group Name')).toBeVisible();
      await expect(options.grid.columnHeader('Active')).toBeVisible();
      await expect(options.grid.columnHeader('Retailer Count')).toBeVisible();
      await expect(options.grid.columnHeader('Edit')).toBeVisible();
    },
  );

  test.describe('with a QA-AUTO retailer group', () => {
    let groupName = '';

    test.beforeEach(async ({ adminOptionsPage: options }) => {
      // QA has no retailer groups: create one (approved QA-AUTO- prefix, unique per run).
      groupName = `QA-AUTO-${Date.now()}-GRP`;
      await options.createGroup(groupName);
    });

    test.afterEach(async ({ adminOptionsPage: options }) => {
      // Restore: the UI offers no delete for retailer groups, so the group is deactivated.
      await options.goto();
      await options.deactivateGroup(groupName);
    });

    test(
      '05-SU-OPT-02: Retailer Groups filter and Clear Filter',
      { annotation: { type: 'tc', description: '05-SU-OPT-02' } },
      async ({ adminOptionsPage: options }) => {
        // Reference: the full (default-filter) list, which now contains the new group.
        await options.searchGroups();
        await expect(options.groupRow(groupName)).toBeVisible();
        const fullList = await options.groupNames();

        // Step 1: a known group name → only matching groups.
        await options.searchGroups(groupName);
        await expect(options.grid.rows).toHaveCount(1);
        await expect(options.groupRow(groupName)).toBeVisible();

        // Step 2: Clear Filter → filters reset and the full list restored.
        await options.clearFilter();
        await expect(options.groupNameFilter).toHaveValue('');
        await expect(options.activeOption('Active')).toHaveCount(1);
        await expect.poll(() => options.groupNames()).toEqual(fullList);
      },
    );
  });
});
