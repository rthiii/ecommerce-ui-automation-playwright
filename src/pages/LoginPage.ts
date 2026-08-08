import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}
  readonly username = this.page.locator('#user-name');
  readonly password = this.page.locator('#password');
  readonly loginButton = this.page.locator('#login-button');
  readonly errorMessage = this.page.locator('[data-test="error"]');

  async goto() { await this.page.goto('/'); }
  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
  async expectLoginError() { await expect(this.errorMessage).toBeVisible(); }
}