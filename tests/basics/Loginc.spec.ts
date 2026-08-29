import {test,expect} from "@playwright/test"

test('Login with cookies', async ({browser}) => {

 const context = await browser.newContext({
  storageState:'.\\auth.json'
 })

 const page = await context.newPage()
 await page.goto("https://demoblaze.com/")

 await page.waitForTimeout(5000);
 
});