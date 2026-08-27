import {test,expect} from "@playwright/test"

test('upload single File', async ({page}) => {

 await page.goto("https://www.w3schools.com/howto/howto_html_file_upload_button.asp")
 //upload 
 await page.locator("#myFile")
       .setInputFiles("C:\\Users\\Shrinivas\\Downloads\\Typescript for Playwright.pdf")
 await page.waitForTimeout(5000)
})


test.only('upload two File', async ({page}) => {

 await page.goto("https://pdf2doc.com/")
 //upload 
 await page.locator("//span[text()='UPLOAD FILES']")
      .setInputFiles(["C:\\Users\\Shrinivas\\Downloads\\Typescript for Playwright.pdf","C:\\Users\\Shrinivas\\Downloads\\Playwright Automation Testing.pdf"])
 await page.waitForTimeout(5000)
})