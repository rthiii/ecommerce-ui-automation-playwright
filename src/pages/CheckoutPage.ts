import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}
  readonly firstName = this.page.locator('#first-name');
  readonly lastName = this.page.locator('#last-name');
  readonly postalCode = this.page.locator('#postal-code');
  readonly continueButton = this.page.locator('#continue');
  readonly finishButton = this.page.locator('#finish');
  readonly confirmation = this.page.locator('.complete-header');

  async enterCustomerDetails(firstName: string, lastName: string, postalCode: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }
  async finishOrder() { await this.finishButton.click(); }
  async expectConfirmation() { await expect(this.confirmation).toHaveText('Thank you for your order!'); }
}