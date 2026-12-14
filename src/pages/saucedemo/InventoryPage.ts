import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  private product(name: string): Locator {
    return this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });
  }

  async addToCart(name: string): Promise<void> {
    await this.product(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async getPrice(name: string): Promise<string> {
    return (await this.product(name).locator('[data-test="inventory-item-price"]').innerText()).trim();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
