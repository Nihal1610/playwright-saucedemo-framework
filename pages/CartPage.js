const { expect } = require("@playwright/test");

exports.CartPage = class CartPage {
  /**
   * @param {import("@playwright/test").Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartItem = page.locator(".cart_item");
    this.productName = page.locator(".inventory_item_name");
  }

  async verifyProductInCart(productName) {
    await expect(this.cartItem).toBeVisible();
    await expect(this.productName).toHaveText(productName);
  }
};
