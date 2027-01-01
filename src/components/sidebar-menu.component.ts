import { expect, type Locator, type Page } from '@playwright/test';
import { escapeRegExp } from '../pages/base.page';
import { cleanText } from './data-grid.component';
import { BaseComponent } from './base.component';

/** Accessible name with icon-font glyphs / spaces around the visible label (e.g. " Tech Control  "). */
export function glyphName(label: string): RegExp {
  return new RegExp(`^\\W*${escapeRegExp(label)}\\W*$`);
}

/**
 * Accordion sidebar of the retailer module landing pages (Configuration, Reports): a tablist whose
 * sections are `tab → heading[level=4] → button`, each expanding a tabpanel of links.
 * Locators: qa/exploration/retailer-module-pages.locators.md → "Accordion sidebar".
 *
 * The root is filtered by the h4 headings because the R2R Copy Products page has a second tablist
 * (Copy Products / History / …) without them.
 */
export class SidebarMenuComponent extends BaseComponent {
  readonly sectionButtons: Locator;
  readonly links: Locator;

  constructor(page: Page) {
    super(page, page.getByRole('tablist').filter({ has: page.getByRole('heading', { level: 4 }) }));
    this.sectionButtons = this.root.getByRole('heading', { level: 4 }).getByRole('button');
    this.links = this.root.getByRole('tabpanel').getByRole('link');
  }

  section(name: string): Locator {
    return this.root
      .getByRole('heading', { level: 4 })
      .getByRole('button', { name: glyphName(name) });
  }

  link(name: string): Locator {
    return this.root.getByRole('tabpanel').getByRole('link', { name: glyphName(name) });
  }

  /** Section captions without glyphs, in sidebar order. */
  async sectionNames(): Promise<string[]> {
    await expect(this.sectionButtons.first()).toBeVisible({ timeout: 30_000 });
    return (await this.sectionButtons.allInnerTexts()).map(cleanText);
  }

  /**
   * Waits until no panel is opening or closing. Bootstrap ignores a toggle (click / Enter) while a
   * panel animates, so the next toggle must wait for this (configuration.locators.md → "Accordion animation").
   */
  async waitForTransition(): Promise<void> {
    // CSS justified: the animation state is only exposed by Bootstrap's `collapsing` class (no role/ARIA).
    // eslint-disable-next-line playwright/no-raw-locators
    await expect(this.root.locator('.collapsing')).toHaveCount(0);
  }

  async expand(name: string): Promise<void> {
    const button = this.section(name);
    if ((await button.getAttribute('aria-expanded')) !== 'true') await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await this.waitForTransition();
  }

  async collapse(name: string): Promise<void> {
    const button = this.section(name);
    if ((await button.getAttribute('aria-expanded')) === 'true') await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await this.waitForTransition();
  }

  /** Expands every section (several can be open at the same time). */
  async expandAll(): Promise<void> {
    for (const name of await this.sectionNames()) await this.expand(name);
  }

  /** Names of every link in the expanded sections, without glyphs. */
  async linkNames(): Promise<string[]> {
    return (await this.links.allInnerTexts()).map(cleanText).filter(Boolean);
  }

  async open(section: string, link: string): Promise<void> {
    await this.expand(section);
    await this.link(link).click();
  }
}
