import {test} from "@playwright/test"

test('Work with browser - method1 with browser fixture', async ({browser}) => {
 
          const context = await browser.newContext()
          const page1 = await context.newPage()
          await page1.goto("https://www.amazon.com/")

          const page2 = await context.newPage()
          await page2.goto("https://www.flipkart.com/")
          await page2.waitForTimeout(5000)

          await page2.close()
         await page1.waitForTimeout(5000)
          await context.close()
});

test.only("work with fixture - page -method2",async ({page})=>{

                await page.goto("https://www.google.com/")
                await page.waitForTimeout(5000)

})