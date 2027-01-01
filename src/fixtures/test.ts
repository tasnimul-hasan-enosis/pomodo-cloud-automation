import { test as base, expect, type Browser, type Page } from '@playwright/test';
import { env } from '../config/env';
import { getRole, storageStateFor } from '../config/roles';
import { LoginPage } from '../pages/login.page';
import { SelectCompanyPage } from '../pages/select-company.page';
import { WelcomePage } from '../pages/welcome.page';
import { HomePage } from '../pages/home.page';
import { CompanyListingPage } from '../pages/company-listing.page';
import { CompanyDetailPage } from '../pages/company-detail.page';
import { AdminOptionsPage } from '../pages/admin-options.page';
import { GlobalSettingsPage } from '../pages/global-settings.page';
import { InventoryPage } from '../pages/inventory.page';
import { ConfigurationPage } from '../pages/configuration.page';
import { ReportsPage } from '../pages/reports.page';
import { CustomersPage } from '../pages/customers.page';
import { R2RCopyProductsPage } from '../pages/r2r-copy-products.page';
import { AccountDetailsPage } from '../pages/account-details.page';
import { RetailerCompanyDetailsPage } from '../pages/retailer-company-details.page';
import { LocationQuantitiesPage } from '../pages/location-quantities.page';
import { UsersPage } from '../pages/users.page';
import { ForgotPasswordPage } from '../pages/forgot-password.page';
import { ProfilePage } from '../pages/profile.page';
import { DashboardPage } from '../pages/dashboard.page';
import { VirtualTerminalPage } from '../pages/virtual-terminal.page';
import { OrdersPage } from '../pages/orders.page';
import { OrderEditPage } from '../pages/order-edit.page';
import { ProductEditPage } from '../pages/product-edit.page';
import { TechUserOptionsPage } from '../pages/tech-user-options.page';
import { ProductImportPage } from '../pages/product-import.page';
import { CustomerLoyaltyPage } from '../pages/customer-loyalty.page';
import { AccountReceivablePage } from '../pages/account-receivable.page';
import { BumpbarConfigurationPage } from '../pages/bumpbar-configuration.page';
import { BumpbarQueuePage } from '../pages/bumpbar-queue.page';
import { ProductsPage } from '../pages/products.page';
import { ProductQuickAddPage } from '../pages/product-quick-add.page';
import { PriceCheckPage } from '../pages/price-check.page';
import { PurchaseOrdersPage } from '../pages/purchase-orders.page';
import { InventoryTransfersPage } from '../pages/inventory-transfers.page';
import { BuyDownPage } from '../pages/buy-down.page';
import { VendorsPage } from '../pages/vendors.page';
import { VendorEditPage } from '../pages/vendor-edit.page';
import { ManufacturersPage } from '../pages/manufacturers.page';
import { DepartmentsPage } from '../pages/departments.page';
import { InventorySnapshotPage } from '../pages/inventory-snapshot.page';
import { PhysicalInventoryPage } from '../pages/physical-inventory.page';
import { CustomerListPage } from '../pages/customer-list.page';
import { ProspectListPage } from '../pages/prospect-list.page';
import { CustomerEditPage } from '../pages/customer-edit.page';
import { CustomerPaymentsPage } from '../pages/customer-payments.page';
import { PendingShipmentInvoicesPage } from '../pages/pending-shipment-invoices.page';
import { AccountsReceivableSummaryPage } from '../pages/accounts-receivable-summary.page';
import { AdditionalContactCustomRolesPage } from '../pages/additional-contact-custom-roles.page';
import { CustomCustomerFieldsPage } from '../pages/custom-customer-fields.page';
import { TenderTypesPage } from '../pages/tender-types.page';
import { PosStationsPage } from '../pages/pos-stations.page';
import { ShippingCarriersPage } from '../pages/shipping-carriers.page';
import { TaxGroupPage } from '../pages/tax-group.page';
import { PackageTypePage } from '../pages/package-type.page';
import { ProductConfigurationPage } from '../pages/product-configuration.page';
import { MarkupsPage } from '../pages/markups.page';
import { DiscountPricingPage } from '../pages/discount-pricing.page';
import { ReceiptControlPage } from '../pages/receipt-control.page';
import { AutoApplyArCreditsPage } from '../pages/auto-apply-ar-credits.page';
import { CustomerStatementsPage } from '../pages/customer-statements.page';
import { UnitOfMeasurePage } from '../pages/unit-of-measure.page';
import { blockMiniProfiler, trackDialogs, trackServerErrors } from './network';

/**
 * Custom test fixtures — import `test` and `expect` from HERE in every spec:
 *
 *   import { test, expect } from '@fixtures/test';
 *
 * Adds:
 *   - page objects (loginPage, ...)  → register new pages in `PageFixtures`
 *   - asRole('admin')                → a new, already-logged-in Page for that role (saved session)
 *   - signInAs('admin')              → a new Page signed in with a FRESH login (own session/cookies),
 *                                       for tests that sign out or need re-evaluated permissions
 *   - newAnonymousPage()             → a new Page in its own isolated, signed-out context
 *   - serverErrors / dialogs         → HTTP >= 500 responses and native dialogs seen by `page`
 *
 * Every browser context blocks the MiniProfiler panel (it intercepts clicks on QA).
 *
 * To run a whole spec file as a role:   test.use(useRole('admin'));
 * To run a spec logged out:             test.use(useAnonymous());
 */
type PageFixtures = {
  loginPage: LoginPage;
  // <generated-page-fixtures> — write-automation skill adds new page fixtures here
  selectCompanyPage: SelectCompanyPage;
  welcomePage: WelcomePage;
  homePage: HomePage;
  companyListingPage: CompanyListingPage;
  companyDetailPage: CompanyDetailPage;
  adminOptionsPage: AdminOptionsPage;
  globalSettingsPage: GlobalSettingsPage;
  inventoryPage: InventoryPage;
  configurationPage: ConfigurationPage;
  reportsPage: ReportsPage;
  customersPage: CustomersPage;
  r2rCopyProductsPage: R2RCopyProductsPage;
  accountDetailsPage: AccountDetailsPage;
  retailerCompanyDetailsPage: RetailerCompanyDetailsPage;
  locationQuantitiesPage: LocationQuantitiesPage;
  usersPage: UsersPage;
  forgotPasswordPage: ForgotPasswordPage;
  profilePage: ProfilePage;
  dashboardPage: DashboardPage;
  virtualTerminalPage: VirtualTerminalPage;
  ordersPage: OrdersPage;
  orderEditPage: OrderEditPage;
  productEditPage: ProductEditPage;
  techUserOptionsPage: TechUserOptionsPage;
  productImportPage: ProductImportPage;
  customerLoyaltyPage: CustomerLoyaltyPage;
  accountReceivablePage: AccountReceivablePage;
  bumpbarConfigurationPage: BumpbarConfigurationPage;
  bumpbarQueuePage: BumpbarQueuePage;
  productsPage: ProductsPage;
  productQuickAddPage: ProductQuickAddPage;
  priceCheckPage: PriceCheckPage;
  purchaseOrdersPage: PurchaseOrdersPage;
  inventoryTransfersPage: InventoryTransfersPage;
  buyDownPage: BuyDownPage;
  vendorsPage: VendorsPage;
  vendorEditPage: VendorEditPage;
  manufacturersPage: ManufacturersPage;
  departmentsPage: DepartmentsPage;
  inventorySnapshotPage: InventorySnapshotPage;
  physicalInventoryPage: PhysicalInventoryPage;
  customerListPage: CustomerListPage;
  prospectListPage: ProspectListPage;
  customerEditPage: CustomerEditPage;
  customerPaymentsPage: CustomerPaymentsPage;
  pendingShipmentInvoicesPage: PendingShipmentInvoicesPage;
  accountsReceivableSummaryPage: AccountsReceivableSummaryPage;
  additionalContactCustomRolesPage: AdditionalContactCustomRolesPage;
  customCustomerFieldsPage: CustomCustomerFieldsPage;
  tenderTypesPage: TenderTypesPage;
  posStationsPage: PosStationsPage;
  shippingCarriersPage: ShippingCarriersPage;
  taxGroupPage: TaxGroupPage;
  packageTypePage: PackageTypePage;
  productConfigurationPage: ProductConfigurationPage;
  markupsPage: MarkupsPage;
  discountPricingPage: DiscountPricingPage;
  receiptControlPage: ReceiptControlPage;
  autoApplyArCreditsPage: AutoApplyArCreditsPage;
  customerStatementsPage: CustomerStatementsPage;
  unitOfMeasurePage: UnitOfMeasurePage;
};

type RoleFixtures = {
  asRole: (role: string) => Promise<Page>;
  signInAs: (role: string) => Promise<Page>;
  newAnonymousPage: () => Promise<Page>;
};

type DiagnosticFixtures = {
  serverErrors: string[];
  dialogs: string[];
};

async function newContextPage(browser: Browser, storageState?: string): Promise<Page> {
  // browser.newContext() does not inherit `use` options from playwright.config.ts — set them explicitly.
  const context = await browser.newContext({
    storageState,
    baseURL: env.baseUrl,
    ignoreHTTPSErrors: true,
  });
  await blockMiniProfiler(context);
  return context.newPage();
}

async function newRolePage(browser: Browser, role: string): Promise<Page> {
  return newContextPage(browser, storageStateFor(role));
}

export const test = base.extend<PageFixtures & RoleFixtures & DiagnosticFixtures>({
  context: async ({ context }, use) => {
    await blockMiniProfiler(context);
    await use(context);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  // <generated-page-fixture-impl>
  selectCompanyPage: async ({ page }, use) => {
    await use(new SelectCompanyPage(page));
  },
  welcomePage: async ({ page }, use) => {
    await use(new WelcomePage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  companyListingPage: async ({ page }, use) => {
    await use(new CompanyListingPage(page));
  },
  companyDetailPage: async ({ page }, use) => {
    await use(new CompanyDetailPage(page));
  },
  adminOptionsPage: async ({ page }, use) => {
    await use(new AdminOptionsPage(page));
  },
  globalSettingsPage: async ({ page }, use) => {
    await use(new GlobalSettingsPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  configurationPage: async ({ page }, use) => {
    await use(new ConfigurationPage(page));
  },
  reportsPage: async ({ page }, use) => {
    await use(new ReportsPage(page));
  },
  customersPage: async ({ page }, use) => {
    await use(new CustomersPage(page));
  },
  r2rCopyProductsPage: async ({ page }, use) => {
    await use(new R2RCopyProductsPage(page));
  },
  accountDetailsPage: async ({ page }, use) => {
    await use(new AccountDetailsPage(page));
  },
  retailerCompanyDetailsPage: async ({ page }, use) => {
    await use(new RetailerCompanyDetailsPage(page));
  },
  locationQuantitiesPage: async ({ page }, use) => {
    await use(new LocationQuantitiesPage(page));
  },
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },
  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  virtualTerminalPage: async ({ page }, use) => {
    await use(new VirtualTerminalPage(page));
  },
  ordersPage: async ({ page }, use) => {
    await use(new OrdersPage(page));
  },
  orderEditPage: async ({ page }, use) => {
    await use(new OrderEditPage(page));
  },
  productEditPage: async ({ page }, use) => {
    await use(new ProductEditPage(page));
  },
  techUserOptionsPage: async ({ page }, use) => {
    await use(new TechUserOptionsPage(page));
  },
  productImportPage: async ({ page }, use) => {
    await use(new ProductImportPage(page));
  },
  customerLoyaltyPage: async ({ page }, use) => {
    await use(new CustomerLoyaltyPage(page));
  },
  accountReceivablePage: async ({ page }, use) => {
    await use(new AccountReceivablePage(page));
  },
  bumpbarConfigurationPage: async ({ page }, use) => {
    await use(new BumpbarConfigurationPage(page));
  },
  bumpbarQueuePage: async ({ page }, use) => {
    await use(new BumpbarQueuePage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  productQuickAddPage: async ({ page }, use) => {
    await use(new ProductQuickAddPage(page));
  },
  priceCheckPage: async ({ page }, use) => {
    await use(new PriceCheckPage(page));
  },
  purchaseOrdersPage: async ({ page }, use) => {
    await use(new PurchaseOrdersPage(page));
  },
  inventoryTransfersPage: async ({ page }, use) => {
    await use(new InventoryTransfersPage(page));
  },
  buyDownPage: async ({ page }, use) => {
    await use(new BuyDownPage(page));
  },
  vendorsPage: async ({ page }, use) => {
    await use(new VendorsPage(page));
  },
  vendorEditPage: async ({ page }, use) => {
    await use(new VendorEditPage(page));
  },
  manufacturersPage: async ({ page }, use) => {
    await use(new ManufacturersPage(page));
  },
  departmentsPage: async ({ page }, use) => {
    await use(new DepartmentsPage(page));
  },
  inventorySnapshotPage: async ({ page }, use) => {
    await use(new InventorySnapshotPage(page));
  },
  physicalInventoryPage: async ({ page }, use) => {
    await use(new PhysicalInventoryPage(page));
  },
  customerListPage: async ({ page }, use) => {
    await use(new CustomerListPage(page));
  },
  prospectListPage: async ({ page }, use) => {
    await use(new ProspectListPage(page));
  },
  customerEditPage: async ({ page }, use) => {
    await use(new CustomerEditPage(page));
  },
  customerPaymentsPage: async ({ page }, use) => {
    await use(new CustomerPaymentsPage(page));
  },
  pendingShipmentInvoicesPage: async ({ page }, use) => {
    await use(new PendingShipmentInvoicesPage(page));
  },
  accountsReceivableSummaryPage: async ({ page }, use) => {
    await use(new AccountsReceivableSummaryPage(page));
  },
  additionalContactCustomRolesPage: async ({ page }, use) => {
    await use(new AdditionalContactCustomRolesPage(page));
  },
  customCustomerFieldsPage: async ({ page }, use) => {
    await use(new CustomCustomerFieldsPage(page));
  },
  tenderTypesPage: async ({ page }, use) => {
    await use(new TenderTypesPage(page));
  },
  posStationsPage: async ({ page }, use) => {
    await use(new PosStationsPage(page));
  },
  shippingCarriersPage: async ({ page }, use) => {
    await use(new ShippingCarriersPage(page));
  },
  taxGroupPage: async ({ page }, use) => {
    await use(new TaxGroupPage(page));
  },
  packageTypePage: async ({ page }, use) => {
    await use(new PackageTypePage(page));
  },
  productConfigurationPage: async ({ page }, use) => {
    await use(new ProductConfigurationPage(page));
  },
  markupsPage: async ({ page }, use) => {
    await use(new MarkupsPage(page));
  },
  discountPricingPage: async ({ page }, use) => {
    await use(new DiscountPricingPage(page));
  },
  receiptControlPage: async ({ page }, use) => {
    await use(new ReceiptControlPage(page));
  },
  autoApplyArCreditsPage: async ({ page }, use) => {
    await use(new AutoApplyArCreditsPage(page));
  },
  customerStatementsPage: async ({ page }, use) => {
    await use(new CustomerStatementsPage(page));
  },
  unitOfMeasurePage: async ({ page }, use) => {
    await use(new UnitOfMeasurePage(page));
  },

  serverErrors: async ({ page }, use) => {
    await use(trackServerErrors(page));
  },
  dialogs: async ({ page }, use) => {
    await use(trackDialogs(page));
  },

  asRole: async ({ browser }, use) => {
    const opened: Page[] = [];
    await use(async (role: string) => {
      const rolePage = await newRolePage(browser, role);
      opened.push(rolePage);
      return rolePage;
    });
    await Promise.all(opened.map((p) => p.context().close()));
  },

  signInAs: async ({ browser }, use) => {
    const opened: Page[] = [];
    await use(async (role: string) => {
      const rolePage = await newContextPage(browser);
      opened.push(rolePage);
      const loginPage = new LoginPage(rolePage);
      await loginPage.goto();
      const result = await loginPage.signIn(getRole(role));
      expect(result, `fresh sign-in as "${role}"`).toBe('signed-in');
      return rolePage;
    });
    await Promise.all(opened.map((p) => p.context().close()));
  },

  newAnonymousPage: async ({ browser }, use) => {
    const opened: Page[] = [];
    await use(async () => {
      const anonymousPage = await newContextPage(browser);
      opened.push(anonymousPage);
      return anonymousPage;
    });
    await Promise.all(opened.map((p) => p.context().close()));
  },
});

export { expect } from '@playwright/test';

/** Run all tests in a file/describe as the given role (reuses saved session). */
export const useRole = (role: string) => ({ storageState: storageStateFor(role) });

/** Run all tests in a file/describe logged out. */
export const useAnonymous = () => ({ storageState: { cookies: [], origins: [] } });
