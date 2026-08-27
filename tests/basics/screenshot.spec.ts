import {test, expect} from "@playwright/test"

test("Takescreen shot- desktop image", async ({page}) => {
 await page.goto("https://www.opencart.com/")
 //screen shot
 await page.screenshot({path:"C:\\PlaywrightWithTypeScript\\Aug2026_playwright\\PlaywrightWithTS\\screeshots\\screen1.png"})

 
});

test("Takescreen shot- full image", async ({page}) => {
 await page.goto("https://www.opencart.com/")
 //screen shot
 await page.screenshot({path:"C:\\PlaywrightWithTypeScript\\Aug2026_playwright\\PlaywrightWithTS\\screeshots\\Fullscreen.png",fullPage:true})

 
});


test.only("Takescreen shot- Logo", async ({page}) => {
 await page.goto("https://www.opencart.com/")
 //screen shot
 await page.getByTitle("OpenCart - Open Source Shopping Cart Solution")
                   .screenshot({path:"C:\\PlaywrightWithTypeScript\\Aug2026_playwright\\PlaywrightWithTS\\screeshots\\Logo.png"})
 
});

