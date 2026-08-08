import { test, expect } from '../src/fixtures/test.fixture';
import { users, customer } from '../test-data/users';

test.describe('E-commerce checkout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('@smoke user can add product and complete checkout', async ({ productsPage, cartPage, checkoutPage }) => {
    const product = 'Sauce Labs Backpack';
    await productsPage.expectLoaded();
    await productsPage.addProduct(product);
    await productsPage.openCart();
    await cartPage.expectItem(product);
    await cartPage.checkout();
    await checkoutPage.enterCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutPage.finishOrder();
    await checkoutPage.expectConfirmation();
  });

  test('@regression user can remove product from cart', async ({ productsPage, cartPage }) => {
    const product = 'Sauce Labs Backpack';
    await productsPage.addProduct(product);
    await productsPage.openCart();
    await cartPage.expectItem(product);
    await cartPage.removeItem(product);
    await expect(cartPage.item(product)).toHaveCount(0);
  });
});