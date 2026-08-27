import {test,expect} from "@playwright/test"

test('Retrive all links', async ({page}) => {
 
 await page.goto("https://www.opencart.com/")
 
  let alllinks =page.locator("//a")
  //print and validate number of links
  console.log("Total o f links --->"+await alllinks.count())
  await expect.soft(alllinks).toHaveCount(82)
  console.log("First element --->"+await alllinks.first().textContent()) //empty
  console.log("Last element --->"+await alllinks.last().textContent()) //Twitter
  console.log("Fourth element--->"+await alllinks.nth(3).textContent()) //Marketplace

  console.log("-------------------------All links in the page-----------------------------")
  for(let i:number=0;i<await alllinks.count();i++){
   console.log(await alllinks.nth(i).textContent())
  }


});


test.only('validate link', async ({page}) => {

 let explink:string ="Login"
 let temp:number=0;

 await page.goto("https://www.opencart.com/")
 
  let alllinks =page.locator("//a")
  //print and validate number of links
  console.log("Total o f links --->"+await alllinks.count())
  await expect.soft(alllinks).toHaveCount(82)
  console.log("First element --->"+await alllinks.first().textContent()) //empty
  console.log("Last element --->"+await alllinks.last().textContent()) //Twitter
  console.log("Fourth element--->"+await alllinks.nth(3).textContent()) //Marketplace

  console.log("-------------------------validation-----------------------------")
  for(let i:number=0;i<await alllinks.count();i++){
      if(await alllinks.nth(i).textContent()==explink){
        temp++;
        break;
      }
  }
 // expect(temp>0,explink+" does not exists").toBe(true)
 expect(temp>0, explink+" does not exists").toBeTruthy()


});