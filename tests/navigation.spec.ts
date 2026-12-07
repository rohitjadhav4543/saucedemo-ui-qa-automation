import { test, expect } from '../fixtures/test-fixtures';
import { standardUser } from '../test-data/users';

test('SD-SAN-13 standard_user logout returns to login', async ({ page, loginPage }) => {
  await loginPage.open();
  await loginPage.login(standardUser.username, standardUser.password);

  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByRole('button', { name: 'Logout' }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(loginPage.usernameInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
});
