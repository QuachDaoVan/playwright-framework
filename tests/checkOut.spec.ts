import{test, expect, Page} from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"
import { ProductPage } from "../pages/ProductPage"
import { CartPage } from "../pages/CartPage"
import { CheckOutPage } from "../pages/CheckOutPage"
import { envConfig } from "../utils/envConfig"
import { dataProductsToCart } from "../test-data/products"

test.describe("Action in CheckOut page",()=>{
    let loginPage : LoginPage
    let productPage : ProductPage
    let cartPage : CartPage
    let checkOutPage : CheckOutPage

    test.beforeEach(async ({page})=>{
        loginPage = new LoginPage(page)
        productPage = new ProductPage(page)
        cartPage = new CartPage(page)
        checkOutPage = new CheckOutPage(page)
        await page.goto(envConfig.BASE_URL)
        await loginPage.login(envConfig.USERNAME, envConfig.PASSWORD)
    })

    test('Valid check out page', async({page})=>{
        const firstProduct = await productPage.getFirtProductDetail()
        console.log ("firsProduct: ", JSON.stringify(firstProduct,null,2))
        await productPage.addFirstProductToCart()
         await page.waitForTimeout(2000)

        await productPage.clickToCartLink()
        const productInCart = await  cartPage.getFirstProductInCart()
        console.log ("Product in Cart: ", JSON.stringify((productInCart),null,2))

      expect(firstProduct).toEqual(productInCart)

       await cartPage.clickCheckOutButton()

       await expect (page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
       const checkOutElements = await checkOutPage.getCheckOutInfor()
       await expect(checkOutElements.pageInfor).toBeVisible()
       await expect(checkOutElements.cancelButton).toBeVisible()
       await expect(checkOutElements.continuetButton).toBeVisible()
       await checkOutPage.clickContinueButton()
       const errorMsg = await checkOutPage.getErrorMessage();

       expect(errorMsg?.trim()).toBe("Error: First Name is required")
    
       await checkOutPage.fillCheckoutinform("test","van","123")
        await page.waitForTimeout(2000)
        await checkOutPage.clickContinueButton()
        
    })

test.only("Validate full checkout process", async({page})=>{
    await productPage.addSpecificToCart(dataProductsToCart)
    await page.waitForTimeout(2000)
    await productPage.clickToCartLink()
    await cartPage.clickCheckOutButton()
    await page.waitForTimeout(2000)
    await checkOutPage.fillCheckoutinform("test","van","123")
    await checkOutPage.clickContinueButton()
   
    const allProduct = await checkOutPage.getOverViewProduct()

    const calculatedTotal = allProduct.reduce((sum, {price} )=> sum + parseFloat(price.replace("$","")),0)
    
    //console.log(" All Product In checkOut cart", JSON.stringify((allProduct),null,2))

     const totalPriceInCheckOutPage = await checkOutPage.getTotalPrice()
    //console.log("All Infor Prices: ", JSON.stringify((priceInCheckOutPage),null,2))
    expect(calculatedTotal).toBe(totalPriceInCheckOutPage)
    await checkOutPage.clickOnFinishButton()
    await expect (page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
     expect(await checkOutPage.getSuccessMsg()).toEqual("Thank you for your order!")

})



    
})
