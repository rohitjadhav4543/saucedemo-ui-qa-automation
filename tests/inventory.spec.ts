import { test, expect } from '../fixtures/test-fixtures';
import { testUsers } from '../test-data/users';

test.describe('Inventory sanity', () => {
  for (const user of testUsers) {
    test(`SD-SAN-03 inventory content and loaded images for ${user.username}`, async ({
      loginPage,
      inventoryPage,
    }) => {
      await loginPage.open();
      await loginPage.login(user.username, user.password);
      await expect(inventoryPage.productsHeading).toBeVisible();
      await expect(inventoryPage.productCards.first()).toBeVisible();

      const products = await inventoryPage.productCards.all();
      expect(products.length, 'Inventory should contain at least one product card').toBeGreaterThan(0);

      await Promise.all(products.map(async (product) => {
        await expect(product.locator('.inventory_item_name')).toBeVisible();
        await expect(product.locator('.inventory_item_price')).toBeVisible();

        const image = product.locator('img');
        await expect(image).toBeVisible();
        await expect.poll(
          () => image.evaluate((element) => {
            const productImage = element as HTMLImageElement;
            return productImage.complete && productImage.naturalWidth > 0;
          }),
          { message: `Product image did not load for ${user.username}`, timeout: 15_000 },
        ).toBe(true);
      }));
    });
  }
});
