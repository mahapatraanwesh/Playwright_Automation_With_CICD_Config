import { test, expect } from '../../src/fixtures/test-fixtures';

test.describe('Playwright website', () => {
  test('home page loads @smoke', async ({ homePage, page }) => {
    await homePage.open();
    await expect(page).toHaveTitle(/Playwright/);
    await expect(homePage.heading).toBeVisible();
  });

  test('Get started navigates to docs @smoke', async ({ homePage, page }) => {
    await homePage.open();
    await homePage.clickGetStarted();
    await expect(page).toHaveURL(/.*intro/);
  });
});
