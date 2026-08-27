import {test,expect} from "@playwright/test"

test('Work with Tabs', async ({browser}) => {

 const context = await browser.newContext()
 const page = await context.newPage()
 await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
 //Regiter occurance of tab
 await expect.soft(page.getByRole('link',{name:"OrangeHRM, Inc"})).toBeVisible()
 await expect.soft(page.getByRole('link',{name:"OrangeHRM, Inc"})).toBeEnabled()
 const newTab = context.waitForEvent('page')
//click on link
await page.getByRole('link',{name:"OrangeHRM, Inc"}).click()
const tab = await newTab;

await tab.getByPlaceholder("Your email address").fill("srinivas.narayan97@gmail.com")
await tab.waitForTimeout(4000)

await tab.close()
await page.waitForTimeout(4000)

//in the main window Enter text in the username
await page.getByPlaceholder("Username").fill("Srinivas Narayan")
await page.waitForTimeout(4000)



});