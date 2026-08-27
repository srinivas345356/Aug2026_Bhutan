import {test, expect} from "@playwright/test"
test("mouse Actions",async ({page})=>{

  await page.goto("https://www.rediff.com/")
  //mouse over 
  await page.getByRole('button',{name:"Money"}).hover()
  await page.waitForTimeout(5000)
  //left click
  //await page.getByRole('button',{name:"Money"}).click()
  //Right click
  await page.getByRole('button',{name:"Money"}).click({'button':'right'})
  await page.waitForTimeout(5000)
  //double click 
  //await page.getByRole('button',{name:"Money"}).dblclick()

  //scroll down to the end
  await page.getByRole('link',{name:"Terms of Service"}).scrollIntoViewIfNeeded()
 await page.waitForTimeout(5000)
 //scroll up to the top
 await page.getByRole('link',{name:"Cricket"}).first().scrollIntoViewIfNeeded()
 await page.waitForTimeout(5000)

})

test.only("drag and drop and keyboard actions",async ({page})=>{
  await page.goto("https://jqueryui.com/droppable/")
  const f1 = page.frameLocator(".demo-frame")
  await f1.locator("#draggable").dragTo(f1.locator("#droppable"))
  await page.waitForTimeout(5000)

  //keyboard actions
  for(let i:number=0;i<=10;i++){
  await page.keyboard.press('ArrowDown')
   await page.waitForTimeout(2000)
  }

  await page.keyboard.press("Control+a")
  await page.waitForTimeout(5000)
})