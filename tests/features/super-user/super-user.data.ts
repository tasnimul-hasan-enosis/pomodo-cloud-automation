/**
 * Live reference data for the Super User slice (recorded 2026-12-09 in
 * qa/exploration/super-user-company-listing.locators.md and super-user-company-detail.locators.md).
 * Read-only companies: Distribu-HQ, Evolve, Distribu-Houston. QA-safe company for state changes:
 * Cake & Wedding Cottage (QA decision 2026-12-09).
 */
export const COMPANIES = {
  distribuHq: { id: 282, name: 'Distribu-HQ', code: 'dishq', type: 'HQ' },
  distribuHouston: { id: 283, name: 'Distribu-Houston', code: 'dismn', type: 'Sub' },
  evolve: { id: 284, name: 'Evolve', code: 'diswh', type: 'Sub' },
  cakeAndWeddingCottage: { id: 191, name: 'Cake & Wedding Cottage', type: 'Single' },
} as const;

/** Company code prefix shared by Distribu-HQ, Distribu-Houston and Evolve. */
export const DIS_CODE = 'dis';

/** Signed-in label of the super_user account in the portal's user menu. */
export const SUPER_USER_DISPLAY_NAME = 'Super User PomodoTech';

/** Company types shown in the listing's Type column (REQ-SU-011). */
export const COMPANY_TYPES = ['Single', 'HQ', 'Sub'] as const;

/** SETUP-01 module (automation-plan §2.4): Core Modules → Orders for Cake & Wedding Cottage. */
export const SETUP_01_MODULE = { section: 'Core Modules', item: 'Orders' } as const;

/**
 * SETUP-02 modules (automation-plan §2.4, `07-SU-SET-02`): Evolve's operational modules. Labels from
 * qa/exploration/super-user-company-detail.locators.md (Modules tab, Evolve 284, 2026-12-09).
 */
export const SETUP_02_MODULES = [
  { section: 'Core Modules', item: 'Customers' },
  { section: 'Core Modules', item: 'Inventory' },
  { section: 'Core Modules', item: 'Orders' },
  { section: 'Company Control', item: 'Company Details' },
  { section: 'Company Control', item: 'Locations' },
  { section: 'Company Control', item: 'Taxes' },
  { section: 'Company Control', item: 'Tender Types & Credit Cards' },
  { section: 'Company Control', item: 'Accounting' },
] as const;

/** SETUP-02 needs at least one selected item in this section (Reports; no single item is required). */
export const SETUP_02_ANY_OF_SECTION = 'Reports';

/** Navbar of `sub_retailer_1` (Evolve) after SETUP-02 and the HQ enablement (app-shell.locators.md, 2026-12-10). */
export const EVOLVE_NAVBAR = [
  'Home',
  'Reports',
  'Customers',
  'Inventory',
  'Orders',
  'Configuration',
  'Support',
] as const;

/** Portal pages that need Super User rights (06-SU-ACC-09); 191 = Cake & Wedding Cottage, 0 = Add form. */
export const PORTAL_PATHS = [
  '/Admin/Index',
  '/Admin/Details/191',
  '/Admin/Details/0',
  '/Admin/Options',
  '/Admin/GlobalSettings',
] as const;
