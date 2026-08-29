import {Locator, Page,expect} from '@playwright/test'
export class Successmsgpage{

    successmsg:Locator
    page:Page
    

    constructor(page:Page){
    this.page=page
    this.successmsg= page.locator('#NATC_SMART_WAGON_CONF_MSG_SUCCESS')
    
    }

    async verifysuccesmsg(){
     //print and validate
      console.log("text="+await this.successmsg.textContent())
      await expect(this.successmsg).toContainText("Added to cart") // pass
      //await expect(this.successmsg).toHaveText("Added to cart") //Fail
    }
   }