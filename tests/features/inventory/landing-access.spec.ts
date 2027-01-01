import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { getRole } from '../../../src/config/roles';
import { ProductEditPage } from '../../../src/pages/product-edit.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import {
  CWC_ABSENT_SUB_MODULES,
  CWC_PRODUCT_ID,
  CWC_SUB_MODULES,
  EVOLVE_SUB_MODULES,
  HQ_ABSENT_SUB_MODULES,
  HQ_PRODUCT,
  HQ_SUB_MODULES,
  ROUTES,
} from './inventory.data';

/**
 * qa/test-cases/inventory.test-cases.md — Group 01 - Inventory landing page and access (read-only).
 * Automated here: the revised TCs 01-INV-NAV-02, -03, -04, -05, -06, -07, -08, -11.
 * Not automated (callout "Clarification needed"): 01-INV-NAV-01 (Q-INV-022), 01-INV-NAV-09 (Q-INV-016/-018,
 * blocked by INV-D1), 01-INV-NAV-12 (Q-INV-023).
 */
test.describe(
  'Group 01 - Inventory landing page and access',
  { tag: ['@regression', '@inv'] },
  () => {
    test.describe('Non-Tech User (Cake & Wedding Cottage)', () => {
      test.use(useRole('non_tech_user'));

      test(
        '01-INV-NAV-02: non_tech_user sees the CWC sub-modules plus Inventory Snapshot',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '01-INV-NAV-02' } },
        async ({ page, homePage, inventoryPage }) => {
          // Step 1: Inventory in the navbar → /Inventory/Index.
          await homePage.goto();
          await homePage.navbar.goTo('Inventory');
          await expect(page).toHaveURL((url) => url.pathname === inventoryPage.path);
          await inventoryPage.expectLoaded();

          // Step 2: the same 10 sub-modules as for tech_user (01-INV-NAV-01).
          for (const name of CWC_SUB_MODULES) {
            await expect(inventoryPage.sidebarLink(name), name).toBeVisible();
          }
          for (const name of CWC_ABSENT_SUB_MODULES) {
            await expect(inventoryPage.sidebarLink(name), name).toHaveCount(0);
          }

          // Step 3: Inventory Snapshot is listed.
          await expect(inventoryPage.sidebarLink('Inventory Snapshot')).toBeVisible();
        },
      );
    });

    test.describe('Tech User (Cake & Wedding Cottage)', () => {
      test.use(useRole('tech_user'));

      test(
        '01-INV-NAV-04: tech_user opens Inventory Snapshot from the menu and by direct URL',
        { annotation: { type: 'tc', description: '01-INV-NAV-04' } },
        async ({ page, inventoryPage, inventorySnapshotPage }) => {
          // Step 1: direct URL → heading Inventory Snapshot.
          await inventorySnapshotPage.goto();

          // Step 2: Inventory → Inventory Snapshot in the sub-module list → the same page.
          await inventoryPage.goto();
          await inventoryPage.sidebarLink('Inventory Snapshot').click();
          await expect(page).toHaveURL((url) => url.pathname === inventorySnapshotPage.path);
          await inventorySnapshotPage.expectLoaded();
        },
      );

      test(
        '01-INV-NAV-07: tech_user opens a sub-module not enabled for CWC by URL',
        { annotation: { type: 'tc', description: '01-INV-NAV-07' } },
        async ({ page, serverErrors }) => {
          // Step 1: /Inventory/Manufacturers → "not activated" page, no filters, no grid, no server error.
          const manufacturers = new RestrictedRoutePage(page, ROUTES.manufacturers);
          await manufacturers.goto();
          await expect(manufacturers.moduleHeading('Manufacturers')).toBeVisible();
          await expect(manufacturers.notActivatedText).toBeVisible();
          await expect(manufacturers.formControls).toHaveCount(0);
          await expect(manufacturers.tables).toHaveCount(0);
          await expect(manufacturers.serverErrorText).toHaveCount(0);

          // Step 2: /Inventory/LocationQuantities → "This option is not valid for current user."
          const locationQuantities = new RestrictedRoutePage(page, ROUTES.locationQuantities);
          await locationQuantities.goto();
          await expect(locationQuantities.notValidForUser).toBeVisible();
          await expect(locationQuantities.formControls).toHaveCount(0);
          await expect(locationQuantities.tables).toHaveCount(0);
          await expect(locationQuantities.serverErrorText).toHaveCount(0);

          // Step 3: no Manufacturers or Location Quantities data on either page (no grid, asserted above).
          expect(serverErrors).toEqual([]);
        },
      );
    });

    test.describe('Master Retailer (Distribu-HQ selected)', () => {
      test.use(useRole('master_retailer'));

      test(
        '01-INV-NAV-03: master_retailer sees the HQ Inventory sub-modules',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '01-INV-NAV-03' } },
        async ({ page, homePage, inventoryPage }) => {
          // Step 1: Inventory in the navbar → /Inventory/Index.
          await homePage.goto();
          await homePage.navbar.goTo('Inventory');
          await expect(page).toHaveURL((url) => url.pathname === inventoryPage.path);
          await inventoryPage.expectLoaded();

          // Step 2: the 10 Distribu-HQ sub-modules are listed.
          for (const name of HQ_SUB_MODULES) {
            await expect(inventoryPage.sidebarLink(name), name).toBeVisible();
          }

          // Step 3: Vendors and Physical Inventory are not listed.
          for (const name of HQ_ABSENT_SUB_MODULES) {
            await expect(inventoryPage.sidebarLink(name), name).toHaveCount(0);
          }
        },
      );

      test(
        '01-INV-NAV-08: master_retailer opens a sub-module not enabled for HQ by URL',
        { annotation: { type: 'tc', description: '01-INV-NAV-08' } },
        async ({ page, serverErrors }) => {
          // Step 1: /Inventory/Vendors → "This option is not valid for HQ", no filters, no grid.
          const vendors = new RestrictedRoutePage(page, ROUTES.vendors);
          await vendors.goto();
          await expect(vendors.notValidForHq).toBeVisible();
          await expect(vendors.formControls).toHaveCount(0);
          await expect(vendors.tables).toHaveCount(0);
          await expect(vendors.serverErrorText).toHaveCount(0);

          // Step 2: /Inventory/PhysicalInventories → "Physical Inventory" + "not activated", no filters, no grid.
          const physical = new RestrictedRoutePage(page, ROUTES.physicalInventories);
          await physical.goto();
          await expect(physical.moduleHeading('Physical Inventory')).toBeVisible();
          await expect(physical.notActivatedText).toBeVisible();
          await expect(physical.formControls).toHaveCount(0);
          await expect(physical.tables).toHaveCount(0);

          // Step 3: no Vendors or Physical Inventory data is displayed.
          expect(serverErrors).toEqual([]);
        },
      );

      test(
        '01-INV-NAV-11: master_retailer cannot read another company record by editing an ID in the URL',
        { annotation: { type: 'tc', description: '01-INV-NAV-11' } },
        async ({ asRole, productEditPage: product, serverErrors }) => {
          test.setTimeout(180_000);
          // Precondition: the CWC record exists; its values are read in its own company.
          const own = new ProductEditPage(await asRole('tech_user'));
          await own.openProduct(CWC_PRODUCT_ID);
          await expect(own.itemCodeInput).not.toHaveValue('', { timeout: 30_000 });
          const itemCode = await own.itemCodeInput.inputValue();

          // Step 1: a Distribu-HQ product opens.
          await product.openProduct(HQ_PRODUCT.id);
          await expect(product.itemCodeInput).toHaveValue(HQ_PRODUCT.itemCode, { timeout: 30_000 });

          // Step 2: the ID of the CWC product → a clear message, no CWC data, no server error.
          await product.openProduct(CWC_PRODUCT_ID);
          await expect(product.notFoundToast).toBeVisible({ timeout: 30_000 });
          await expect(product.itemCodeInput).toHaveValue('');
          await expect(product.descriptionInput).toHaveValue('');
          await expect(product.recordHeading).not.toContainText(itemCode);
          await expect(product.serverErrorPage).toHaveCount(0);
          expect(serverErrors).toEqual([]);
        },
      );
    });

    test.describe('Sub Retailer 1 (Evolve)', () => {
      test.use(useRole('sub_retailer_1'));

      test(
        '01-INV-NAV-05: sub_retailer_1 requesting Inventory gets no server error',
        { annotation: { type: 'tc', description: '01-INV-NAV-05' } },
        async ({ inventoryPage, serverErrors }) => {
          // Step 1: /Inventory/Index → not HTTP 500.
          const status = await inventoryPage.visitForStatus();
          expect(status, 'HTTP status of /Inventory/Index').not.toBe(500);
          await inventoryPage.expectLoaded();

          // Step 2: a working Inventory page with the 11 Evolve sub-modules; no stack trace or server error.
          for (const name of EVOLVE_SUB_MODULES) {
            await expect(inventoryPage.sidebarLink(name), name).toBeVisible();
          }
          await expect(inventoryPage.stackTraceText).toHaveCount(0);
          await expect(inventoryPage.serverErrorPage).toHaveCount(0);
          expect(serverErrors).toEqual([]);
        },
      );
    });

    test.describe('Anonymous', () => {
      test.use(useAnonymous());

      test(
        '01-INV-NAV-06: Anonymous access to Inventory redirects to login',
        { annotation: { type: 'tc', description: '01-INV-NAV-06' } },
        async ({ page, loginPage, productsPage, inventoryPage }) => {
          // Step 1: /Inventory/Products → /Account/Login?ReturnUrl=%2FInventory%2FProducts, no Inventory content.
          await productsPage.visit();
          await loginPage.expectShownFor(productsPage.path);
          await expect(productsPage.heading).toHaveCount(0);

          // Step 2: /Inventory/Index → login page with ReturnUrl, no Inventory content.
          await inventoryPage.visit();
          await loginPage.expectShownFor(inventoryPage.path);
          await expect(inventoryPage.heading).toHaveCount(0);

          // Step 3: log in as Tech User there → the requested page /Inventory/Index opens.
          const { username, password } = getRole('tech_user');
          await loginPage.login(username, password);
          await expect(page).toHaveURL((url) => url.pathname === inventoryPage.path, {
            timeout: 30_000,
          });
          await inventoryPage.expectLoaded();
        },
      );
    });
  },
);
