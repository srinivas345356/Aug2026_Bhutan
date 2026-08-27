import {test,expect} from "@playwright/test"


test('work with dialog',async ({page}) => {
 
 await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")
 //Register dialog
 page.on("dialog",async (alert) =>{
    await page.waitForTimeout(3000)
    console.log("Alert msg ->"+ alert.message())
     alert.accept() // handle alert with Ok button
     //alert.dismiss() // handle alert with Cancel button
 })

 await page.getByRole('button', { name: 'Log In' }).click(); // dialog
 await page.locator("#login1").fill("srinivas")
 await page.waitForTimeout(5000)
  await page.getByRole('button', { name: 'Log In' }).click(); // dialog


 
});