import { ProductPage } from "../pages/ProductPage";
import { LoginPage } from "../pages/LoginPage";
import { envConfig } from "../utils/envConfig";
import {test, expect} from '@playwright/test'
import { LoginLocators } from "../locators/LoginLocators";
import { ProductPageLocator } from "../locators/ProductPageLocator";
import { dataProductsToCart } from "../test-data/products";

test.describe('Action in Product page', ()=> {
    let loginPage: LoginPage
    let productPage: ProductPage

    test.beforeEach(async ({page})=>{
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await page.goto(envConfig.BASE_URL)
        await loginPage.login(envConfig.USERNAME, envConfig.PASSWORD)
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
       
    })

    test("Check logout function", async({page})=>{
        await productPage.logout()
        await expect(page.locator(LoginLocators.loginButton)).toBeVisible()
    })

    test("Check About function and Navigate Back", async ({page})=>{
        await productPage.aboutLink()
        await page.goBack()
        await expect(page.locator(ProductPageLocator.logoutLink)).toBeVisible()
    })
test("Validate product page", async({page})=>{
    await productPage.addAllProductToCart();
})

test("Add specific Product To Cart",async({page})=>{
    await productPage.addSpecificToCart(dataProductsToCart);
})

test("select sort option", async({page})=>{
    await productPage.sortProductOption("Price (low to high)")
    const prices = await productPage.getAllProductPrices()
    const sortPrices = [...prices].sort((a,b) =>a-b);
    expect (prices).toEqual(sortPrices);
    console.log(prices)
    console.log(sortPrices)
})

test.only("Selet sort from high to Low", async({page})=>{
    await productPage.sortProductOption("Price (high to low)")
    const allPrices = await productPage.getAllProductPrices()
    const sortPricesHighLow = [...allPrices].sort((a,b) => b-a)
    expect(allPrices).toEqual(sortPricesHighLow)
    console.log(allPrices)
    console.log(sortPricesHighLow)
})

test("Get Price By Name", async({page})=> {
    await productPage.getPricesByName("Sauce Labs Onesie")
})

} )