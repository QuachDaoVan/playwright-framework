import { errors, Page } from "@playwright/test";
import {CartPageLocator} from "../locators/CartPageLocator";
import { ProductPageLocator } from "../locators/ProductPageLocator";

export class CartPage {
    constructor (private page:Page){}

    async clickOnCOntinueShopping(){
        await this.page.locator(CartPageLocator.continueShoppingButton).click()           
        }

   
        async getCartPageElements(){
            return{
               cartTitle : this.page.locator(CartPageLocator.cartTitle),
               checkOut :  this.page.locator(CartPageLocator.checkOutButton)  }
            
        }
async getAllProductsInCart (){
    const ProductNamesInCart = await this.page.locator(CartPageLocator.productName).allTextContents()
    const allProductDes = await this.page.locator(CartPageLocator.productDesc).allTextContents()
    const allProductPrices = await this.page.locator(CartPageLocator.productPrice).allTextContents()

    const specificProductDetail = ProductNamesInCart.map((name,i)=>({
        name : (name ||"").trim(),
        des :(allProductDes[i] ||"").trim(),
        price : (allProductPrices[i]||"").trim()
    }))
    console.log("Added Product InCart", JSON.stringify(specificProductDetail,null,2))
    return specificProductDetail

}
async getFirstProductInCart(){
    const name = await this.page.locator(CartPageLocator.productName).first().textContent()
    const des = await this.page.locator(CartPageLocator.productDesc).first().textContent()
    const price = await this.page.locator(CartPageLocator.productPrice).first().textContent()
        return{
            name : name?. trim(),
            des : des?. trim(),
            price: price?.trim()
        }
    

}
async getSpecificProductDetail(specificName : string[]){
    const allProductNames = await this.page.locator(CartPageLocator.productName).allTextContents()
    const allProductsDesc = await this.page.locator(CartPageLocator.productDesc).allTextContents()
    const allProductPrices = await this.page.locator(CartPageLocator.productPrice).allTextContents()
     
    const specificProductDetail = allProductNames.map((name,i)=>({
         name : (name||"").trim(),
         des : (allProductsDesc[i]||"").trim(),
         price : (allProductPrices[i]||"").trim()
              
    }))
 
    const filteredProducts =specificProductDetail.filter(p => specificName.includes(p.name))
     console.log("Filtered products:", JSON.stringify(filteredProducts, null, 2))
    return filteredProducts
}

async removeFistProductInCart(){
    await this.page.locator(CartPageLocator.removeIcon).first().click()
}
 async clickCheckOutButton (){
    await this.page.locator(CartPageLocator.checkOutButton).click()
 }

}