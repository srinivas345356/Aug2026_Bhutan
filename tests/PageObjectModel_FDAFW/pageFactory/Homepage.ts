//locators + BusinessLogics
import {Locator, Page} from '@playwright/test'
export class Homepage{

    dismiss:Locator
    todaysdeal:Locator
    page:Page
    

    constructor(page:Page){
    this.page=page
    this.dismiss= page.getByRole('button', { name: 'Submit' }).first()
    this.todaysdeal=page.getByRole('link', { name: 'Today\'s Deals' })
    }
    async openurl(){
     await this.page.goto("https://www.amazon.com/")
    }
    async clickondismiss(){
     try{
      await this.dismiss.click({timeout:5000})
     }catch(error){}
    }

    async clickontodaysdeal(){
      await this.todaysdeal.click()
    }



}