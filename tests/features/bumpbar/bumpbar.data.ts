/**
 * Reference data for qa/test-cases/bumpbar.test-cases.md (live values recorded in
 * qa/exploration/configuration.locators.md and retailer-module-pages.locators.md, 2026-12-11 / 2026-12-15).
 */
export { LINKS, ROUTES, SECTIONS } from '../configuration/configuration.data';

/** Reports → category that holds the Delivery Bumpbar reports (`/MyHub/Index`). */
export const DELIVERY_BUMPBAR_CATEGORY = 'Delivery Bumpbar';

/** Delivery Bumpbar reports in side-list order (02-BMP-DLV-01). */
export const DELIVERY_BUMPBAR_REPORTS = ['My Trips', 'Activity Log', 'Status Report'] as const;

/** Top-level navbar entry (03-BMP-NAV-01): shown for companies with the Bumpbar module on. */
export const BUMPBAR_NAVBAR_ENTRY = 'Bumpbar';

/** Target of the Bumpbar navbar link (qa/exploration/configuration.locators.md, 2026-12-15). */
export const BUMPBAR_NAVBAR_HREF = '/Bumpbar/ShippingBumpBar';

/** Roles whose company (Cake & Wedding Cottage) has Bumpbar access; the first runs on the test's own page. */
export const ROLES_WITH_BUMPBAR = ['tech_user', 'non_tech_user'] as const;

/** Roles whose company has no Bumpbar access: no navbar entry. */
export const ROLES_WITHOUT_BUMPBAR = ['master_retailer', 'sub_retailer_1'] as const;

/** Toggles of the "Bumpbar options" group on Bumpbar Configuration (01-BMP-CFG-10). */
export const BUMPBAR_OPTIONS = [
  'Show Reference in Bumpbar',
  'Show Move to Complete',
  'Allow Tender in Shipped Tab',
  'Auto Move to Complete',
] as const;
