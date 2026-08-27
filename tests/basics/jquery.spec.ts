import {test,expect} from "@playwright/test"

test('Work with jquery', async ({page}) => {
 
 await page.goto("https://jqueryui.com/")
 //click on selectable
 await page.getByRole('link',{name:"Selectable"}).click()
 //click on item4
 //await page.locator("//li[text()='Item 4']").click()
 //const frame1=page.frameLocator("//iframe")
 const frame1=page.frameLocator(".demo-frame")
 //await frame1.getByRole("listitem",{name:"Item 4"}).click()
 await frame1.locator("//li[text()='Item 4']").click()
 await page.waitForTimeout(4000)
 //droppable link in the mainpage
 await page.getByRole('link',{name:"Droppable"}).click()
  await page.waitForTimeout(4000)
});


test.only("Nested frame",async ({page})=>{
 await page.goto("https://demoqa.com/nestedframes")

 const pFrame = page.frameLocator("#frame1")
 const cFrame = pFrame.frameLocator("//iframe")

 let text:(string|null) =await cFrame.locator("body > p").textContent()
 console.log("text="+text)

})    