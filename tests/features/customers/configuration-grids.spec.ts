import { test, expect, useRole } from '../../../src/fixtures/test';
import { AdditionalContactCustomRolesPage } from '../../../src/pages/additional-contact-custom-roles.page';
import { CustomCustomerFieldsPage } from '../../../src/pages/custom-customer-fields.page';
import { CUSTOM_FIELD_COLUMNS, CUSTOM_ROLE_COLUMNS } from './customers.data';

/**
 * qa/test-cases/customers.test-cases.md — Group 06 - Customer configuration grids (read-only; Cake & Wedding Cottage has
 * no custom contact roles and no custom customer fields). Automated here: 06-CUS-CFG-01 (GRID-CFG-04) and 06-CUS-CFG-02
 * (GRID-CFG-05), both REQ-GRID-002. Both carry the "Clarification needed" callout Q-CUS-021 (ownership by Slice 7 assumed).
 * Sort stays blocked until a role / field exists (grid-register).
 */
test.describe('Group 06 - Customer configuration grids', { tag: ['@regression', '@cus'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '06-CUS-CFG-01: Additional Contact Custom Roles empty state',
    { annotation: { type: 'tc', description: '06-CUS-CFG-01' } },
    async ({ additionalContactCustomRolesPage: roles }) => {
      // Step 1: open, Search → headers Role Name, Status and one message row; no data rows.
      await roles.goto();
      await roles.search();
      expect(await roles.grid.headerNames()).toEqual([...CUSTOM_ROLE_COLUMNS]);
      await roles.grid.expectEmptyMessage(AdditionalContactCustomRolesPage.NONE_YET);
    },
  );

  test(
    '06-CUS-CFG-02: Custom Fields for Customer empty state',
    { annotation: { type: 'tc', description: '06-CUS-CFG-02' } },
    async ({ customCustomerFieldsPage: fields }) => {
      // Step 1: heading, the six headers and one message row.
      await fields.goto();
      await expect(fields.heading).toBeVisible();
      await expect.poll(() => fields.grid.headerNames()).toEqual([...CUSTOM_FIELD_COLUMNS]);
      await fields.grid.expectEmptyMessage(CustomCustomerFieldsPage.NONE_YET);
    },
  );
});
