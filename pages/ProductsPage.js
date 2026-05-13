const { expect } = require("@playwright/test");

exports.ProductsPage = class ProductsPage {
  /**
   * @param {import("@playwright/test").Page} page
   */
  constructor(page) {
    this.page = page;
    this.addToCartButton = page.locator("[data-test^=\"add-to-cart\"]").first();
    this.shoppingCartLink = page.locator(".shopping_cart_link");
  }

  async addProductToCart() {
    await this.addToCartButton.click();
  }

  async openCart() {
    await this.shoppingCartLink.click();
  }

  async verifyProductAddedToCart() {
    await expect(this.shoppingCartLink).toHaveText("1");
  }
};
