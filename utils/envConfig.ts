export const envConfig ={
    BASE_URL : "https://www.saucedemo.com/",
    USERNAME : "standard_user",
    PASSWORD : "secret_sauce"
}


const ENV_URL = {
    dev : "https://www.saucedemo.com/",
    qa :"https://www.saucedemo.com/",
    stg :"https://www.saucedemo.com/",
    prod: "https://www.saucedemo.com/"
}


const ENV = process.env.ENV ||"prod"
export const BASE_URL = (ENV_URL as any)[ENV]
export const USERNAME = "standard_user"
export const  PASSWORD = "secret_sauce"


//$env:ENV="qa"
//npx playwright test