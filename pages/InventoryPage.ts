import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  private readonly page: Page;

  readonly productsHeading: Locator;
  readonly productCards: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsHeading = page.getByText('Products', { exact: true });
    this.productCards = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  productCard(productName: string): Locator {
    return this.productCards.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
  }

  async firstProductName(): Promise<string> {
    const productName = this.productCards.first().locator('.inventory_item_name');
    await productName.waitFor({ state: 'visible' });
    return (await productName.innerText()).trim();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.productCard(productName).getByRole('button', { name: 'Remove' }).click();
  }

  addButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Add to cart' });
  }

  removeButton(productName: string): Locator {
    return this.productCard(productName).getByRole('button', { name: 'Remove' });
  }
}
