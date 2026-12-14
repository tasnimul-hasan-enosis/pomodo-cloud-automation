import type { Page } from '@playwright/test';
import { CustomerSearchPage } from './customer-list.page';

/**
 * Customers → Prospect List (`/Customers/ProspectList`, title and h3 "Prospects", GRID-CUS-02; listed for
 * Distribu-HQ and Evolve). Same component, Grid Options request and grid endpoint as the Customer List; the
 * empty-state texts say "customers" here too.
 *
 * Locators: qa/exploration/customers.locators.md → "Other Customers sub-module grids", "Automation-stage verification".
 */
export class ProspectListPage extends CustomerSearchPage {
  readonly path = '/Customers/ProspectList';

  constructor(page: Page) {
    super(page, 'Prospects');
  }
}
