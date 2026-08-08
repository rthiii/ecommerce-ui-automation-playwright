import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private readonly page: Page) {}
  readonly title = this.page.locator('.title');
  readonly inventoryItems = this.page.locator('.inventory_item');
  readonly cartLink = this.page.locator('.shopping_cart_link');
  readonly sortDropdown = this.page.locator('[data-test="product-sort-container"]');

  get currentPage() { return this.page; }
  productCard(name: string) { return this.page.locator('.inventory_item').filter({ hasText: name }); }
  addButton(name: string) { return this.productCard(name).locator('button'); }

  async expectLoaded() {
    await expect(this.title).toHaveText('Products');
    await expect(this.inventoryItems.first()).toBeVisible();
  }
  async addProduct(name: string) { await this.addButton(name).click(); }
  async openCart() { await this.cartLink.click(); }
  async sortBy(value: string) { await this.sortDropdown.selectOption(value); }
}