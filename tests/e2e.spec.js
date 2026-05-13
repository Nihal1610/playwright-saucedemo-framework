const { test } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { ProductsPage } = require("../pages/ProductsPage");
const { CartPage } = require("../pages/CartPage");

test.describe("SauceDemo E2E Flow", () => {
  test("should complete a full purchase flow", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Login
    await page.goto("/");
    await loginPage.login("standard_user", "secret_sauce");
    await loginPage.verifyLoginSuccess();

    // Add product to cart
    await productsPage.addProductToCart();
    await productsPage.verifyProductAddedToCart();

    // Open cart and verify product
    await productsPage.openCart();
    await cartPage.verifyProductInCart("Sauce Labs Backpack");

    // Optional: Logout (not explicitly requested in flow, but good practice)
    // await page.locator("#react-burger-menu-btn").click();
    // await page.locator("#logout_sidebar_link").click();
    // await expect(page).toHaveURL("https://www.saucedemo.com/");
  });
});
