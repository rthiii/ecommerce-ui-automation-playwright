import { test, expect } from '../src/fixtures/test.fixture';
import { users } from '../test-data/users';

test.describe('Product catalogue', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('@smoke products page displays catalogue', async ({ productsPage }) => {
    await productsPage.expectLoaded();
    await expect(productsPage.inventoryItems).toHaveCount(6);
  });

  test('@regression product sorting works', async ({ productsPage }) => {
    await productsPage.expectLoaded();
    await productsPage.sortBy('lohi');
    const prices = await productsPage.currentPage.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map(p => Number(p.replace('$', '')));
    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
  });
});