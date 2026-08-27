import {test,expect} from "@playwright/test"

test('Navigate', async ({page}) => {
  await page.goto("https://www.rediff.com/")
  await page.locator("#prof_icon").click() //login
   await page.waitForTimeout(4000)
 //navigate back to home page
 await page.goBack()
  await page.waitForTimeout(4000)
 //navigate forward to login page
 await page.goForward()
 await page.waitForTimeout(4000)
 await page.locator("#login1").fill("Tester")

 await page.waitForTimeout(4000)
 //Refresh page
 await page.reload()

  await page.waitForTimeout(4000)

})