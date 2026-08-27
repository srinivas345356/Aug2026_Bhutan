import {test,expect} from "@playwright/test"

test('work with select', async ({page}) => {

 await page.goto("https://www.timeanddate.com/")

 let month =page.locator("#month")
//indext- December
 await month.selectOption({index:11})
 await page.waitForTimeout(4000)

 //label - Feb

 await month.selectOption({label:'February'})
 await page.waitForTimeout(4000)

 //value - May
 await month.selectOption({value:"5"})
  await page.waitForTimeout(4000)
});


test.only('validation', async ({page}) => {
 let monthTosearch:string ="March"
 let temp:number=0
    
 await page.goto("https://www.timeanddate.com/")

 let allmonths =page.locator("//select[@id='month']/option")
 console.log("Total number of months --->"+await allmonths.count())
 await expect.soft(allmonths).toHaveCount(12)

 //print and validate 
 for(let i:number=0;i<await allmonths.count();i++){
  console.log(await allmonths.nth(i).textContent())
  if( await allmonths.nth(i).textContent()==monthTosearch){
   temp++
  }
 }
 expect(temp>0,monthTosearch +" does not exists").toBeTruthy()
});