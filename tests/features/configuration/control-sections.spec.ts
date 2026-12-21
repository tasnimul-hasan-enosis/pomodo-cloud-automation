import { test, expect, useRole } from '../../../src/fixtures/test';
import { AccountReceivablePage } from '../../../src/pages/account-receivable.page';
import { CustomerLoyaltyPage } from '../../../src/pages/customer-loyalty.page';
import { R2RCopyProductsPage } from '../../../src/pages/r2r-copy-products.page';
import {
  CUSTOMER_CONTROL_LINKS_CWC,
  LINKS,
  LOYALTY_OPTIONS,
  ORDER_SALES_CONTROL_LINKS,
  PRODUCT_CONTROL_LINKS_CWC,
  REPORT_RECEIPT_CONTROL_LINKS,
  SECTIONS,
  SHIPPING_CONTROL_LINKS,
  linkTexts,
} from './configuration.data';

/**
 * qa/test-cases/configuration.test-cases.md — Groups 04 to 08 (Report & Receipt, Order/Sales, Customer,
 * Product & Inventory, Shipping & Delivery Control). Read-only: nothing is saved or copied.
 * Not automated ("Clarification needed"): 07-CFG-PIC-03 (Q-CFG-018).
 */
test.describe('Group 04 - Report & Receipt Control', { tag: ['@regression', '@cfg'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '04-CFG-RRC-01: Report & Receipt Control links',
    { annotation: { type: 'tc', description: '04-CFG-RRC-01' } },
    async ({ configurationPage }) => {
      await configurationPage.goto();
      await configurationPage.sidebar.expand(SECTIONS.reportReceipt);
      await expect(configurationPage.sidebar.links).toHaveText(
        linkTexts(REPORT_RECEIPT_CONTROL_LINKS),
      );
    },
  );
});

test.describe('Group 05 - Order/Sales Control', { tag: ['@regression', '@cfg'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '05-CFG-OSC-01: Order/Sales Control links',
    { annotation: { type: 'tc', description: '05-CFG-OSC-01' } },
    async ({ configurationPage }) => {
      await configurationPage.goto();
      await configurationPage.sidebar.expand(SECTIONS.orderSales);
      await expect(configurationPage.sidebar.links).toHaveText(
        linkTexts(ORDER_SALES_CONTROL_LINKS),
      );
    },
  );
});

test.describe('Group 06 - Customer Control', { tag: ['@regression', '@cfg'] }, () => {
  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '06-CFG-CCT-01: Customer Control links at CWC',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '06-CFG-CCT-01' } },
      async ({ configurationPage }) => {
        const { sidebar } = configurationPage;

        // Step 1: the seven CWC links.
        await configurationPage.goto();
        await sidebar.expand(SECTIONS.customer);
        await expect(sidebar.links).toHaveText(linkTexts(CUSTOMER_CONTROL_LINKS_CWC));

        // Step 2: Account Receivable Options is not listed.
        await expect(sidebar.link(LINKS.accountReceivable)).toHaveCount(0);
      },
    );

    test(
      '06-CFG-CCT-05: Customer Loyalty rewards grid columns sort and toggle',
      { annotation: { type: 'tc', description: '06-CFG-CCT-05' } },
      async ({ customerLoyaltyPage }) => {
        test.setTimeout(180_000);
        await customerLoyaltyPage.goto();
        await customerLoyaltyPage.expectLoaded();
        // Status holds identical values: only its sort icon is asserted (GRID-CFG-02). Needs 2+ reward levels.
        await expect(customerLoyaltyPage.rewardsGrid.rows.nth(1)).toBeVisible();
        await customerLoyaltyPage.rewardsGrid.expectColumnsSortable([
          { name: 'Reward Name' },
          { name: 'Points', kind: 'number' },
          { name: 'Status' },
        ]);
      },
    );

    test(
      '06-CFG-CCT-03: Customer Loyalty page structure',
      { annotation: { type: 'tc', description: '06-CFG-CCT-03' } },
      async ({ configurationPage, customerLoyaltyPage }) => {
        // Step 1: tabs Configuration and Products.
        await configurationPage.goto();
        await configurationPage.openLink(SECTIONS.customer, LINKS.customerLoyalty);
        await customerLoyaltyPage.expectLoaded();
        for (const tab of CustomerLoyaltyPage.TABS) {
          await expect(customerLoyaltyPage.tab(tab), tab).toBeVisible();
        }

        // Step 2: Configuration tab fields and options.
        await expect(customerLoyaltyPage.pointsEarnedLabel).toBeVisible();
        await expect(customerLoyaltyPage.rewardNameFilter).toBeVisible();
        await expect(customerLoyaltyPage.rewardPointsFilter).toBeVisible();
        for (const option of LOYALTY_OPTIONS) {
          await expect(customerLoyaltyPage.option(option), option).toBeVisible();
        }
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '06-CFG-CCT-02: Customer Control links at Distribu-HQ',
      { annotation: { type: 'tc', description: '06-CFG-CCT-02' } },
      async ({ configurationPage }) => {
        const { sidebar } = configurationPage;

        // Step 1: Account Receivable Options is listed.
        await configurationPage.goto();
        await sidebar.expand(SECTIONS.customer);
        await expect(sidebar.link(LINKS.accountReceivable)).toBeVisible();

        // Step 2: Customer Loyalty is not listed.
        await expect(sidebar.link(LINKS.customerLoyalty)).toHaveCount(0);
      },
    );

    test(
      '06-CFG-CCT-06: Payment Terms grid columns sort and toggle',
      { annotation: { type: 'tc', description: '06-CFG-CCT-06' } },
      async ({ accountReceivablePage }) => {
        test.setTimeout(180_000);
        await accountReceivablePage.goto();
        await accountReceivablePage.expectLoaded();
        await expect(accountReceivablePage.grid.rows.first()).toBeVisible();
        // Active holds identical values: only its sort icon is asserted (GRID-CFG-03).
        await accountReceivablePage.grid.expectColumnsSortable([
          { name: 'Name' },
          { name: 'Days Due After Invoice Date', kind: 'number' },
          { name: 'Active' },
        ]);
      },
    );

    test(
      '06-CFG-CCT-07: Payment Terms search with no match shows an informational message',
      { annotation: { type: 'tc', description: '06-CFG-CCT-07' } },
      async ({ accountReceivablePage }) => {
        await accountReceivablePage.goto();
        await accountReceivablePage.expectLoaded();
        await accountReceivablePage.searchPaymentTerms('zzzz-no-such');
        await expect(accountReceivablePage.grid.rows).toHaveCount(0);
        await accountReceivablePage.grid.expectEmptyMessage(AccountReceivablePage.EMPTY_STATE);
      },
    );

    test(
      '06-CFG-CCT-04: Account Receivable Options page structure',
      { annotation: { type: 'tc', description: '06-CFG-CCT-04' } },
      async ({ accountReceivablePage }) => {
        // Step 1: three tabs; Payment Terms has Add Payment Terms and the "Days Due …" column.
        await accountReceivablePage.goto();
        for (const tab of AccountReceivablePage.TABS) {
          await expect(accountReceivablePage.tab(tab), tab).toBeVisible();
        }
        await expect(accountReceivablePage.addPaymentTermsLink).toBeVisible();
        await expect(
          accountReceivablePage.gridColumn(AccountReceivablePage.DAYS_DUE_INVOICE_DATE),
        ).toBeVisible();

        // Step 2: Add Payment Terms dialog shows both "Days Due" fields.
        await accountReceivablePage.openAddPaymentTerms();
        await expect(
          accountReceivablePage.dialogLabel(AccountReceivablePage.DAYS_DUE_THIS_DATE),
        ).toBeVisible();
        await expect(
          accountReceivablePage.dialogLabel(AccountReceivablePage.DAYS_DUE_INVOICE_DATE),
        ).toBeVisible();

        // Step 3: Cancel closes the dialog without saving.
        await accountReceivablePage.cancelAddPaymentTerms();

        // Step 4: Statements and Other options tabs.
        await accountReceivablePage.openTab('Statements');
        await expect(accountReceivablePage.footerOnCustomerStatementButton).toBeVisible();
        await accountReceivablePage.openTab('Other options');
        await expect(accountReceivablePage.showBalanceForwardButton).toBeVisible();
      },
    );
  });
});

test.describe('Group 07 - Product & Inventory Control', { tag: ['@regression', '@cfg'] }, () => {
  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '07-CFG-PIC-01: Product & Inventory Control links at CWC',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '07-CFG-PIC-01' } },
      async ({ configurationPage }) => {
        await configurationPage.goto();
        await configurationPage.sidebar.expand(SECTIONS.product);
        await expect(configurationPage.sidebar.links).toHaveText(
          linkTexts(PRODUCT_CONTROL_LINKS_CWC),
        );
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '07-CFG-PIC-02: Physical Inventory is absent at Distribu-HQ',
      { annotation: { type: 'tc', description: '07-CFG-PIC-02' } },
      async ({ configurationPage }) => {
        const { sidebar } = configurationPage;
        await configurationPage.goto();
        await sidebar.expand(SECTIONS.product);
        await sidebar.expand(SECTIONS.customer);
        // Both sections have rendered their links before the absence checks.
        await expect(sidebar.link(LINKS.r2r)).toBeVisible();
        await expect(sidebar.link(LINKS.accountReceivable)).toBeVisible();
        await expect(sidebar.link(LINKS.physicalInventory)).toHaveCount(0);
        await expect(sidebar.link(LINKS.customerLoyalty)).toHaveCount(0);
      },
    );

    test(
      '07-CFG-PIC-04: R2R Copy Products page as Master Retailer',
      { annotation: { type: 'tc', description: '07-CFG-PIC-04' } },
      async ({ configurationPage, r2rCopyProductsPage }) => {
        // Steps 1–2 of 07-CFG-PIC-03 (revised 2026-12-11): heading, tabs, retailer selector.
        await configurationPage.goto();
        await configurationPage.openLink(SECTIONS.product, LINKS.r2r);
        await r2rCopyProductsPage.expectLoaded();
        for (const tab of R2RCopyProductsPage.TABS) {
          await expect(r2rCopyProductsPage.tab(tab), tab).toBeVisible();
        }
        await expect(r2rCopyProductsPage.selectRetailerLabel).toBeVisible();
        await expect(r2rCopyProductsPage.retailerSelect).toBeVisible();
        await expect(r2rCopyProductsPage.retailerPlaceholder).toHaveCount(1);
      },
    );
  });
});

test.describe('Group 08 - Shipping & Delivery Control', { tag: ['@regression', '@cfg'] }, () => {
  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '08-CFG-SDC-01: Shipping & Delivery Control links',
      { annotation: { type: 'tc', description: '08-CFG-SDC-01' } },
      async ({ configurationPage }) => {
        await configurationPage.goto();
        await configurationPage.sidebar.expand(SECTIONS.shipping);
        await expect(configurationPage.sidebar.links).toHaveText(linkTexts(SHIPPING_CONTROL_LINKS));
      },
    );

    test(
      '08-CFG-SDC-02: Bumpbar Configuration heading at CWC',
      { annotation: { type: 'tc', description: '08-CFG-SDC-02' } },
      async ({ configurationPage, bumpbarConfigurationPage }) => {
        await configurationPage.goto();
        await configurationPage.openLink(SECTIONS.shipping, LINKS.bumpbar);
        await bumpbarConfigurationPage.expectLoaded();
        // OBS-040: the Bumpbar module is on at CWC → h1 "Bumpbar Configuration" with the settings form.
        await expect(bumpbarConfigurationPage.moduleOnHeading).toBeVisible();
        await bumpbarConfigurationPage.expectModuleOn();
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ selected)', () => {
    test.use(useRole('master_retailer'));

    test(
      '08-CFG-SDC-03: Bumpbar Configuration is not valid for HQ',
      { annotation: { type: 'tc', description: '08-CFG-SDC-03' } },
      async ({ configurationPage, bumpbarConfigurationPage }) => {
        await configurationPage.goto();
        await configurationPage.openLink(SECTIONS.shipping, LINKS.bumpbar);
        await bumpbarConfigurationPage.expectLoaded();
        await expect(bumpbarConfigurationPage.notValidForHq).toBeVisible();
        await expect(bumpbarConfigurationPage.heading).toHaveCount(0);
      },
    );
  });
});
