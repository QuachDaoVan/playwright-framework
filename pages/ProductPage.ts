import { ProductPageLocator } from "../locators/ProductPageLocator";
import { errors, Page } from "@playwright/test";

export class ProductPage{ 
    constructor (private page:Page){

    }
    async aboutLink(){
await  this.page.click(ProductPageLocator.settingIcon),
await this.page.click(ProductPageLocator.aboutLink)

    }
    async logout (){
        await this.page.click(ProductPageLocator.settingIcon),
        await this.page.click(ProductPageLocator.logoutLink)
    }

    async validateAllProductsDisplayed(){
        const names = await this.page.locator(ProductPageLocator.productName).allTextContents()
        const descriptions = await this.page.locator(ProductPageLocator.productDesc).allTextContents()
        const prices = await this.page.locator(ProductPageLocator.productPrice).allTextContents()
        const buttonCounts = await this.page.locator(ProductPageLocator.addToCartButton).count()

        if(names.length ===0){
            throw new Error("No products founds")
            if(names.length!==descriptions.length||names.length !==prices.length ||names.length!==buttonCounts){
                throw new Error("Mismatch between the product Details")

            }
        }
    }
    
    async addFirstProductToCart(){
        await this.page.locator(ProductPageLocator.addToCartButton).first().click()

    }

    async addAllProductToCart(){
const allProducts  = await this.getAllProductDetail()
        const buttons00 = this.page.locator(ProductPageLocator.addToCartButton)
        //const buttons = this.page.getByText('Add to cart')
        const count = await buttons00.count();

        for(let i=0; i< count;i++){
            await buttons00.first().click();
            await this.page.waitForTimeout(3000)
        }
        return allProducts;
    }
    async addSpecificToCart(productName: string[] ){

        const products = this.page.locator(ProductPageLocator.productContainer)
        const count = await products.count()

        for(let i=0; i<count;i++){
            const product = products.nth(i);
            const name = await product.locator(ProductPageLocator.productName).textContent();
            if(name && productName.includes(name.trim())){

                //await product.locator(ProductPageLocator.addToCartButton).click();
                await product.locator("button").click()
                await this.page.waitForTimeout(3000)
               
            }
        }
    }
async sortProductOption(selectedValue : string){
    await this.page.locator(ProductPageLocator.sortDropdown).selectOption({label : selectedValue});
    await this.page.waitForTimeout(3000)
}

async getPricesByName(nameProduct : string){
    const product =  this.page.locator(ProductPageLocator.productContainer).filter({hasText : nameProduct })
    const prices = await product.locator(ProductPageLocator.productPrice).allTextContents();
    console.log(prices.map(price =>parseFloat(price.replace('$',''))))
    return prices.map(price =>parseFloat(price.replace('$','')))
        
}
async getAllProductPrices(){
    const prices = await this.page.locator(ProductPageLocator.productPrice).allTextContents();
    return prices.map(price => parseFloat(price.replace('$','')))


}
 
async getPricesOfAllProduct(){
  const allprices = await this.page.locator(ProductPageLocator.productPrice).allTextContents()
  return allprices.map(price => parseFloat(price.replace('$','')))
}

async getFirtProductDetail(){
    const name  = await this.page.locator(ProductPageLocator.productName).first().textContent()
    const price = await this.page.locator(ProductPageLocator.productPrice).first().textContent()
    const des = await this.page.locator(ProductPageLocator.productDesc).first().textContent()
    return{
        name : name?.trim(),
        price:price?.trim(),
        des : des?.trim()

    }
}

async getAllProducts (){
   const allNames =  await this.page.locator(ProductPageLocator.productName).allTextContents()
   const allDesc = await this.page.locator(ProductPageLocator.productDesc).allTextContents()
   const allPrices =  await this.page.locator(ProductPageLocator.productPrice).allTextContents()

   const allProducts =allNames.map((name, i)=> ({
    name : (name[i] || "").trim(),
    des: (allDesc[i] || "").trim(),
    price :( allPrices[i] || "").trim()

   }))
   return { allProducts
    // array of object[{name, description, prices},{},{}]

   }
}

async getAllProductDetail(){
    const allProductNames = await this.page.locator(ProductPageLocator.productName).allTextContents()
    const allProductDesc = await this.page.locator(ProductPageLocator.productDesc).allTextContents()
    const allProductsPrices = await this.page.locator(ProductPageLocator.productPrice).allTextContents()

    const allProductDetail = allProductNames.map((name,i)=>({
        name :(name ||"").trim(),
        des : (allProductDesc[i]||"").trim(),
        price : (allProductsPrices[i]||"").trim()
      }))
      return allProductDetail
}

async getSpecificProductDetail(specificName : string[]){
    const allProductNames = await this.page.locator(ProductPageLocator.productName).allTextContents()
    const allProductsDesc = await this.page.locator(ProductPageLocator.productDesc).allTextContents()
    const allProductPrices = await this.page.locator(ProductPageLocator.productPrice).allTextContents()
     
    const specificProductDetail = allProductNames.map((name,i)=>({
         name : (name||"").trim(),
         des : (allProductsDesc[i]||"").trim(),
         price : (allProductPrices[i]||"").trim()
              
    }))
 
    const filteredProducts =specificProductDetail.filter(p => specificName.includes(p.name))
     console.log("Filtered products:", JSON.stringify(filteredProducts, null, 2))
    return filteredProducts
}

async clickToCartLink(){
    await this.page.locator(ProductPageLocator.cartLink).click();  
}
}