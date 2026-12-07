import { test, expect } from '../fixtures/test-fixtures';
import { testUsers } from '../test-data/users';

test.describe('Cart sanity', () => {
  for (const user of testUsers) {
    test(`SD-SAN-07 add and remove product for ${user.username}`, async ({
      loginPage,
      inventoryPage,
      cartPage,
    }) => {
      await loginPage.open();
      await loginPage.login(user.username, user.password);

      const productName = await inventoryPage.firstProductName();
      await inventoryPage.addProductToCart(productName);
      await expect(inventoryPage.removeButton(productName)).toBeVisible();
      await expect(inventoryPage.cartBadge).toHaveText('1');

      await cartPage.open();
      await expect(cartPage.items).toHaveCount(1);
      await expect(cartPage.item(productName)).toBeVisible();
      await cartPage.continueShopping();

      await inventoryPage.removeProductFromCart(productName);
      await expect(
        inventoryPage.addButton(productName),
        `Remove should restore Add to cart for ${productName} (${user.username})`,
      ).toBeVisible();
      await expect(inventoryPage.cartBadge).toBeHidden();

      await cartPage.open();
      await expect(cartPage.items).toHaveCount(0);
    });
  }
});
