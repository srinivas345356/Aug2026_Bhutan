import {test,expect} from "@playwright/test"

test('WebTable', async ({page}) => {
  let itemTosearch:string="SSPDL_1"
  let temp:number=0
  await page.goto("https://money.rediff.com/gainers/bse/daily/groupall?_gl=1*1mhjqfk*_gcl_au*MjA5NTM3NDEwNC4xNzgxMDc3NjE2*_ga*OTcxNTc3NjIuMTc4MTA3NzYxNg..*_ga_3FM4PW27JR*czE3ODc4MTk0ODEkbzkkZzAkdDE3ODc4MTk0ODIkajU5JGwwJGgw")
  const allitems =  page.locator("//*[@id=\"leftcontainer\"]/table/tbody/tr/td")

  console.log("Total rows --->"+await allitems.count())

  for(let i:number=0;i<await allitems.count();i++){
   //console.log(await allitems.nth(i).textContent())
   if(await allitems.nth(i).textContent() == itemTosearch){
    temp++;
    break;
   }
  }
  expect(temp>0,itemTosearch+" does not exists").toBeTruthy()

})