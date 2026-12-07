import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly errorAlert: Locator;
  readonly finishButton: Locator;
  readonly completionMessage: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.postalCodeInput = page.getByRole('textbox', { name: 'Zip/Postal Code' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.errorAlert = page.getByRole('alert');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.completionMessage = page.getByRole('heading', { name: 'Thank you for your order!' });
  }

  async continueWithEmptyInformation(): Promise<void> {
    await this.continueButton.click();
  }

  async enterInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }
}
