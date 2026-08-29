import {Locator, Page} from '@playwright/test'
export class Itemspage{

    firstitem:Locator
    page:Page
    

    constructor(page:Page){
    this.page=page
    this.firstitem= page.locator("(//*[@id=\"DealsGridScrollAnchor\"]/div[3]/div/div/div[2]/div/div/div/div[1]/div[2]/div[1]/a/div)[1]")
    
    }

    async clickonfirstitem(){
      await this.firstitem.click()
    }
   }