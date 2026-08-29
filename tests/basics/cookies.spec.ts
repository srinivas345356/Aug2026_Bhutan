import {test,expect} from "@playwright/test"

test('Auto login', async ({browser}) => {

 const context = await browser.newContext({
   storageState:"./auth.json"
 })
 const page = await context.newPage()
 await page.goto("https://demoblaze.com//")
 await page.waitForTimeout(5000)
 
 
});
//http authentication

test.only("http authentication", async ({browser})=>{
    
                const context =await browser.newContext({
                
                 httpCredentials:{
                  username:"admin",
                  password:"admin"
                 }
                })

                const page =await context.newPage()
                await page.goto("https://the-internet.herokuapp.com/digest_auth")
                await page.waitForTimeout(5000)
})
