import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}
  readonly checkoutButton = this.page.locator('#checkout');

  item(name: string) { return this.page.locator('.cart_item').filter({ hasText: name }); }
  async expectItem(name: string) { await expect(this.item(name)).toBeVisible(); }
  async removeItem(name: string) { await this.item(name).locator('button').click(); }
  async checkout() { await this.checkoutButton.click(); }
}