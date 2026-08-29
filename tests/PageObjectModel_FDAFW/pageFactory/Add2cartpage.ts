import {Locator, Page} from '@playwright/test'
export class Add2cartpage{

    add2cart:Locator
    page:Page
    

    constructor(page:Page){
    this.page=page
    this.add2cart= page.locator("#add-to-cart-button")
    
    }

    async clickonadd2cart(){
      await this.add2cart.click()
    }
   }