import {test, expect} from "@playwright/test"
test("work with fixture - page -method2",async ({page})=>{

                await page.goto("https://www.amazon.com/")
                await page.waitForTimeout(5000)
                let title:string = await page.title()
                console.log("Title="+title)
                let cUrl:string = page.url()
                console.log("current url --->"+cUrl)


})


test.only("Assertion",async ({page})=>{

                await page.goto("https://www.amazon.com/")
                await page.waitForTimeout(5000)
                console.log("A")
                //await expect(page).toHaveTitle("Amazon.com")//hard assert
                await expect.soft(page).toHaveTitle("Amazon.com")//soft assert
                await expect.soft(page).toHaveURL("https://www.amazon-sales.com/")
                console.log("B")
                page.get
                

})