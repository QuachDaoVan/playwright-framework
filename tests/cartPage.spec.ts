import { test,Expect, Page, expect} from "@playwright/test";
import { CartPage } from "../pages/CartPage";
import { envConfig } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { dataProductsToCart } from "../test-data/products";

test.describe("Action in Cart Page", ()=>{
    let loginPage: LoginPage
    let productPage: ProductPage
    let  cartPage : CartPage

    test.beforeEach(async ({page})=> {
        loginPage = new LoginPage(page)
        productPage = new ProductPage(page)
        cartPage = new CartPage(page)

        await page.goto(envConfig.BASE_URL)
        await loginPage.login(envConfig.USERNAME, envConfig.PASSWORD)      
    })

    test("Validate cart page URL and UI elements", async({page})=>{
        await productPage.addFirstProductToCart()
        await productPage.clickToCartLink();
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
        const ui = await  cartPage.getCartPageElements()
        await expect(ui.cartTitle).toBeVisible();
        await expect(ui.checkOut).toBeVisible()
    })

    test("Continue Shopping button function",async ({page})=>{
        await productPage.addFirstProductToCart()
        await productPage.clickToCartLink()
        await cartPage.clickOnCOntinueShopping()
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    })


    test('Validate single product in the Cart Page',async ({page})=>{
        const firtProduct = await  productPage.getFirtProductDetail()
        await productPage.addFirstProductToCart()
        await productPage.clickToCartLink()
       const firstProductInCart = await  cartPage.getFirstProductInCart()
      //console.log(firstProductInCart)
       expect(firtProduct).toEqual(firstProductInCart)

    })

    test('Add All Product Add to Cart', async({page})=>{
        const allProducts = await productPage.addAllProductToCart()
        await productPage.clickToCartLink()

        const allProductInCart = await cartPage.getAllProductsInCart()
        const uiInCartPage = await cartPage.getCartPageElements()

        await expect(uiInCartPage.cartTitle).toBeVisible()
        await expect(uiInCartPage.checkOut).toBeVisible()
         expect(allProducts).toEqual(allProductInCart)
    })

    test('Add specific Product Into Cart', async({page})=>{
        const productAddToCart = await productPage.getSpecificProductDetail(dataProductsToCart)
        //console.log("ProductAddToCart :", JSON.stringify(productAddToCart,null,2))

         await productPage.addSpecificToCart(dataProductsToCart)
         await productPage.clickToCartLink()
        const addedProductInCartPage = await cartPage.getSpecificProductDetail(dataProductsToCart)
        expect(productAddToCart.length).toBe(addedProductInCartPage.length)  
    })

    test.only('Valide remove function button in cart page',async ({page})=>{
        await productPage.addAllProductToCart()
        const initialProduct = await productPage.getAllProductDetail()
        console.log(initialProduct)
        //await page.waitForTimeout(3000)

        await productPage.clickToCartLink()
        await page.waitForTimeout(3000)

       await cartPage.removeFistProductInCart()
       await page.waitForTimeout(3000)

      const updatedProducts = await cartPage.getAllProductsInCart()
        expect(updatedProducts.length).toBe(initialProduct.length-1)



    })


})