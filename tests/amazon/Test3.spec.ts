import {test,expect} from "@playwright/test"

test('Add an item to cart from ToysGames', async ({page}) => {

 await page.goto("https://www.amazon.com/")
 await page.waitForTimeout(5000)
 //click on dismiss
 try{
 await page.locator("//input[@data-action-type='DISMISS']").click({timeout:5000})
 }catch(error){
  console.log("Dismiss does not exists")
 }
 // const todaysdeal = page.locator("//a[text()=\"Today's Deals\"]")
 // await todaysdeal.click()
  await page.waitForTimeout(5000)
 //click on Todaysdeal
 await page.locator("//a[text()=\"Today's Deals\"]").click()
 await page.waitForTimeout(5000)
 //click on seemore
 await page.locator("(//a[text()='See more'])[1]").click()
 //select "Toysandgames" radio
await page.locator("//span[text()='Toys & Games']").click()
 //click on first item 
await page.locator("(//*[@id=\"DealsGridScrollAnchor\"]/div[3]/div/div/div[2]/div/div/div/div[1]/div[2]/div[1]/a/div)[1]").click()
 //click on add2cart
await page.locator("#add-to-cart-button").click()
 //print and verify succesmsg
let text:(string|null) =await page.locator("//h1[contains(text(),'Added to cart')]").textContent()
await expect(page.locator("//h1[contains(text(),'Added to cart')]")).toContainText("Added to cart")
console.log(text)

});