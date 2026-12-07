import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly items: Locator;
  readonly cartLink: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.locator('.cart_item');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  item(productName: string): Locator {
    return this.items.filter({ hasText: productName });
  }

  async open(): Promise<void> {
    await this.cartLink.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
