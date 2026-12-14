import { test, expect } from '../../src/fixtures/test-fixtures';
import { users, products, customer } from '../../src/data/saucedemo.data';
import { savePageAsPdf, readPdfText, pdfContains } from '../../src/utils/pdf';

test.describe('SauceDemo - purchase flow @saucedemo', () => {
  // page.pdf() is only supported in headless Chromium
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'page.pdf() is only supported in Chromium',
  );

  test('login, buy a product, generate PDFs and validate their content', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }, testInfo) => {
    const productName = products.backpack;

    await test.step('Login', async () => {
      await loginPage.open();
      await loginPage.login(users.standard.username, users.standard.password);
      await expect(inventoryPage.pageTitle).toHaveText('Products');
    });

    const listedPrice = await inventoryPage.getPrice(productName);

    await test.step('Add product to cart', async () => {
      await inventoryPage.addToCart(productName);
      await expect(inventoryPage.cartBadge).toHaveText('1');
      await inventoryPage.openCart();
      await expect(cartPage.itemNames).toHaveText([productName]);
    });

    await test.step('Checkout - customer information', async () => {
      await cartPage.checkout();
      await checkoutPage.fillCustomerInfo(
        customer.firstName,
        customer.lastName,
        customer.postalCode,
      );
      await expect(page).toHaveURL(/checkout-step-two/);
    });

    // Capture order data from the UI and print the order summary page to PDF
    const summary = await checkoutPage.getOrderSummary();
    expect(summary.itemName).toBe(productName);
    expect(summary.itemPrice).toBe(listedPrice);

    const summaryPdf = await test.step('Generate PDF of order summary', () =>
      savePageAsPdf(page, testInfo, 'order-summary.pdf'));

    await test.step('Finish purchase', async () => {
      await checkoutPage.finish();
      await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    });

    const confirmationText = (await checkoutPage.completeText.innerText()).trim();
    const confirmationPdf = await test.step('Generate PDF of order confirmation', () =>
      savePageAsPdf(page, testInfo, 'order-confirmation.pdf'));

    await test.step('Validate order-summary PDF content', async () => {
      const text = await readPdfText(summaryPdf);
      for (const expected of [
        summary.itemName,
        summary.itemPrice,
        summary.paymentInfo,
        summary.shippingInfo,
        summary.subtotal,
        summary.tax,
        summary.total,
      ]) {
        expect(pdfContains(text, expected), `order-summary.pdf should contain "${expected}"`).toBe(true);
      }
    });

    await test.step('Validate order-confirmation PDF content', async () => {
      const text = await readPdfText(confirmationPdf);
      expect(pdfContains(text, 'Thank you for your order!')).toBe(true);
      expect(pdfContains(text, confirmationText)).toBe(true);
    });
  });
});
