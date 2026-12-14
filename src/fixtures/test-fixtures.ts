import { test as base } from '@playwright/test';
import { CapitalsPage } from '../pages/capitals/CapitalsPage';
import { PlaywrightHomePage } from '../pages/playwright-site/PlaywrightHomePage';
import { LoginPage } from '../pages/saucedemo/LoginPage';
import { InventoryPage } from '../pages/saucedemo/InventoryPage';
import { CartPage } from '../pages/saucedemo/CartPage';
import { CheckoutPage } from '../pages/saucedemo/CheckoutPage';

type Fixtures = {
  // capitals site
  capitalsPage: CapitalsPage;
  // playwright.dev
  homePage: PlaywrightHomePage;
  // saucedemo
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Fixtures>({
  capitalsPage: async ({ page }, use) => use(new CapitalsPage(page)),
  homePage: async ({ page }, use) => use(new PlaywrightHomePage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
});

export { expect } from '@playwright/test';
