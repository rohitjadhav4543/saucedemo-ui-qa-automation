import { test, expect } from '../fixtures/test-fixtures';
import { testUsers } from '../test-data/users';

test.describe('Authentication sanity', () => {
  for (const user of testUsers) {
    test(`SD-SAN-01 valid login for ${user.username}`, async ({ page, loginPage, inventoryPage }) => {
      await loginPage.open();
      await loginPage.login(user.username, user.password);

      await expect(page).toHaveURL(/\/inventory\.html$/);
      await expect(inventoryPage.productsHeading).toBeVisible();
    });
  }

  const invalidLoginAttempts = [
    { name: 'empty username', username: '', password: 'secret_sauce' },
    { name: 'empty password', username: 'standard_user', password: '' },
    { name: 'invalid credentials', username: 'invalid_user', password: 'secret_sauce' },
  ];

  for (const attempt of invalidLoginAttempts) {
    test(`SD-SAN-02 rejects ${attempt.name}`, async ({ page, loginPage }) => {
      await loginPage.open();
      await loginPage.enterCredentials(attempt.username, attempt.password);
      await loginPage.submit();

      await expect(page).toHaveURL(/\/$/);
      await expect(loginPage.errorAlert).toBeVisible();
    });
  }
});
