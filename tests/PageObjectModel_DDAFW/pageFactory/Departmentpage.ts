import {Locator,Page} from "@playwright/test"

export class Departmentpage{
   seemore:Locator
   movieandtv:Locator
   software:Locator
   toysandgames:Locator
   page:Page

   constructor(page:Page){
    this.page=page
    this.seemore=page.getByText('See more').nth(1)
    this.movieandtv=page.getByTestId('filter-departments-2625374011').getByText('Movies & TV')
    this.software=page.locator("//span[text()='Software']")
    this.toysandgames=page.locator("//span[text()='Toys & Games']")
    
   }

   async clickonseemore(){
    await this.seemore.click()
   }
   async selectdepartment(department:string){
     if (department == "movieandtv")
            await this.movieandtv.click()
     else  if (department == "software")
            await this.software.click()
      else  if (department == "toysandgames")
            await this.toysandgames.click() 
   }

}