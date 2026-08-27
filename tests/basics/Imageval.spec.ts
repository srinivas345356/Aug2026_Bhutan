import {test,expect} from "@playwright/test"


test('visual validataion',async ({page}) => {
 
 await page.goto("https://www.amazon.com/")
 //comparision of images
 const logo=page.locator("#nav-logo-sprites")
 await expect(logo).toHaveScreenshot("ExpLogo.png")
 
});