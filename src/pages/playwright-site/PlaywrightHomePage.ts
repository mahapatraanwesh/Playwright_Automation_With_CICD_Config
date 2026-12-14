import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class PlaywrightHomePage extends BasePage {
  readonly getStartedLink: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.heading = page.getByRole('heading', { level: 1 });
  }

  async open(): Promise<void> {
    await this.goto('/');
  }

  async clickGetStarted(): Promise<void> {
    await this.getStartedLink.click();
  }
}
