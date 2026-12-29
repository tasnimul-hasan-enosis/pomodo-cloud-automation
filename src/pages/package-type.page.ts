import type { Locator, Page } from '@playwright/test';
import { BasePage, readServiceResult, type ServiceResult } from './base.page';

/**
 * Configuration → Package Types → one package type (`/Configuration/PackageType/{id}`). Read-only: Save is never clicked.
 * Locators: qa/exploration/configuration.locators.md → "Automation-stage verification 2026-12-29".
 */
export class PackageTypePage extends BasePage {
  readonly path = '/Configuration/PackageType';

  /**
   * Package Contents Count, Package Type Name and Total Each Count: the only textboxes of the page. They have no
   * accessible name, so they are addressed together.
   */
  readonly recordFields: Locator;

  constructor(page: Page) {
    super(page);
    this.recordFields = page.getByRole('textbox');
  }

  /**
   * Opens the address of one package type and returns the answer of the page's own data request, or undefined when the
   * page sends none (e.g. because the address itself is refused).
   */
  async openById(id: number): Promise<ServiceResult | undefined> {
    const dataResponse = this.page
      .waitForResponse(
        (r) => new URL(r.url()).pathname === `/Configuration/PackageTypeData/${id}`,
        { timeout: 20_000 },
      )
      .catch(() => undefined);
    await this.page.goto(`${this.path}/${id}`);
    const response = await dataResponse;
    const result = response && (await readServiceResult(response));
    await this.waitForIdle();
    return result;
  }

  /** Values of the record fields; empty strings when no package data is filled in. */
  async recordValues(): Promise<string[]> {
    const values: string[] = [];
    for (const field of await this.recordFields.all()) values.push(await field.inputValue());
    return values;
  }
}
