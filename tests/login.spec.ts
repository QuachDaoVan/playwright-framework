import {test, expect} from "@playwright/test";
import { envConfig } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";

test('Login to the page', async({page}) => {
const loginPage = new LoginPage(page)
await page.goto(envConfig.BASE_URL)
await loginPage.login(envConfig.USERNAME,envConfig.PASSWORD)
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")


})