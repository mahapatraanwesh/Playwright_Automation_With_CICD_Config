import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { env } from '../../utils/env';

export class CapitalsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto(env.capitalsUrl);
  }

  /** Dynamic XPath: finds the country cell, then the next cell = capital. */
  capitalCell(country: string): Locator {
    return this.page
      .locator(`xpath=//td[normalize-space()="${country}"]/following-sibling::td[1]`)
      .first();
  }

  async getCapital(country: string): Promise<string> {
    return (await this.capitalCell(country).innerText()).trim();
  }
}
