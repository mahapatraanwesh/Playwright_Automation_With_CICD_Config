import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

export interface OrderSummary {
  itemName: string;
  itemPrice: string;
  paymentInfo: string;
  shippingInfo: string;
  subtotal: string; // e.g. "Item total: $29.99"
  tax: string;      // e.g. "Tax: $2.40"
  total: string;    // e.g. "Total: $32.39"
}

export class CheckoutPage extends BasePage {
  // step one
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  // step two (overview)
  readonly finishButton: Locator;
  // complete
  readonly completeHeader: Locator;
  readonly completeText: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
  }

  async fillCustomerInfo(first: string, last: string, zip: string): Promise<void> {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
    await this.continueButton.click();
  }

  private text(testId: string): Promise<string> {
    return this.page.locator(`[data-test="${testId}"]`).innerText().then((t) => t.trim());
  }

  async getOrderSummary(): Promise<OrderSummary> {
    return {
      itemName: await this.text('inventory-item-name'),
      itemPrice: await this.text('inventory-item-price'),
      paymentInfo: await this.text('payment-info-value'),
      shippingInfo: await this.text('shipping-info-value'),
      subtotal: await this.text('subtotal-label'),
      tax: await this.text('tax-label'),
      total: await this.text('total-label'),
    };
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
