import { test, expect } from '../fixtures/test-fixtures';
import { standardUser } from '../test-data/users';

test.describe('Checkout sanity', () => {
  test('SD-SAN-09 empty checkout information shows observed First Name validation', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);

    const productName = await inventoryPage.firstProductName();
    await inventoryPage.addProductToCart(productName);
    await cartPage.open();
    await cartPage.checkoutButton.click();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);

    await checkoutPage.continueWithEmptyInformation();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(checkoutPage.errorAlert).toContainText('Error: First Name is required');
  });

  test('SD-SAN-11 standard_user completes purchase with observed totals', async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await loginPage.open();
    await loginPage.login(standardUser.username, standardUser.password);

    const productName = 'Sauce Labs Backpack';
    await inventoryPage.addProductToCart(productName);
    await cartPage.open();
    await cartPage.checkoutButton.click();
    await checkoutPage.enterInformation('AI', 'Explorer', '411001');
    await checkoutPage.continueButton.click();

    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(page.getByText('Item total: $29.99', { exact: true })).toBeVisible();
    await expect(page.getByText('Tax: $2.40', { exact: true })).toBeVisible();
    await expect(page.getByText('Total: $32.39', { exact: true })).toBeVisible();

    await checkoutPage.finishButton.click();

    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutPage.completionMessage).toBeVisible();
  });
});
