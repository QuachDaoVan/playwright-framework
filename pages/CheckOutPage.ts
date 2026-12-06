import { Expect, Page } from "@playwright/test";
import { ProductPage } from "./ProductPage";
import { ProductPageLocator } from "../locators/ProductPageLocator";
import { CartPage } from "./CartPage";
import { CartPageLocator } from "../locators/CartPageLocator";
import { checkOutPageLocator } from "../locators/CheckOutPageLocator";


export class CheckOutPage{
    constructor (private page : Page){}

    async getCheckOutInfor(){
return{
    pageInfor: this.page.locator(checkOutPageLocator.pageInfor),
    continuetButton:  this.page.locator(checkOutPageLocator.continueButton),
    cancelButton : this.page.locator(checkOutPageLocator.cancelButton)
}
    }
    async getOverViewProduct(){
        const names = await this.page.locator(checkOutPageLocator.productName).allTextContents()
        const prices = await this.page.locator(checkOutPageLocator.productPrice).allTextContents()
        const inforAllProducts = names.map((name,i)=>({
            name : (name||"").trim(),
            price : (prices[i] ||"").trim()
        }
    )) 
    console.log(" All Product In checkOut cart", JSON.stringify((inforAllProducts),null,2))
    return inforAllProducts
    }

    async fillCheckoutinform  (firstName: string, lastName : string, zipCode : string ){
        await this.page.locator(checkOutPageLocator.firstNameTextBox).fill(firstName),
        await this.page.locator(checkOutPageLocator.lastNameTextBox).fill(lastName),
        await this.page.locator(checkOutPageLocator.zipCodTextBox).fill(zipCode)
    }

    async clickCancelButton(){
        await this.page.locator(checkOutPageLocator.cancelButton).click()
    }


   async getErrorMessage(){
    return await this.page.locator(checkOutPageLocator.errorMessage).textContent()
   }
   async clickContinueButton(){
        await this.page.locator(checkOutPageLocator.continueButton).click()
    }

    async getPaymentInformation(){
        const getItemTotal = await this.page.locator(checkOutPageLocator.itemTotal).innerText()
        const getTax = await this.page.locator(checkOutPageLocator.tax).innerText()
        const getTotal = await this.page.locator(checkOutPageLocator.summaryTotal).textContent()
        return{
        itemTotal: getItemTotal.replace('Item total: $',""),
        tax : getTax.replace('Tax: $',""),
            total: getTotal?.replace('Total: $',"")}

        
    }
    async getTotalPrice(){
        const toTal = await this.page.locator(checkOutPageLocator.itemTotal).textContent()
        return Number( toTal?.replace("Item total: $","". trim() || "0"))
    }
 async getTotalPrice01(){
    const toTal = await this.page.locator(checkOutPageLocator.itemTotal).textContent()
    return parseFloat(toTal!.replace("Item total: $","".trim()|| "0") )
 }

    async clickOnFinishButton(){
        await this.page.locator(checkOutPageLocator.finishButton).click()
    }

    async getSuccessMsg(){
        return await this.page.locator(checkOutPageLocator.successMsg).textContent()
    }
    async clickBackToHome(){
        await this.page.locator(checkOutPageLocator.backHomeButton).textContent()
    }

}