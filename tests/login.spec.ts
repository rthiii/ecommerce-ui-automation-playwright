import { test, expect } from '../src/fixtures/test.fixture';
import { users } from '../test-data/users';

test.describe('Login', () => {
  test('@smoke valid user can login', async ({ loginPage, productsPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await productsPage.expectLoaded();
  });

  test('@regression invalid credentials show an error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectLoginError();
    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });

  test('@regression empty credentials are rejected', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', '');
    await loginPage.expectLoginError();
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });
});