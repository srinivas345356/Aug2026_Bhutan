import {test} from "@playwright/test"
import { Homepage } from "../pageFactory/Homepage.ts"
import { Departmentpage } from "../pageFactory/Departmentpage.ts";
import { Itemspage } from "../pageFactory/Itemspage.ts";
import { Add2cartpage } from "../pageFactory/Add2cartpage.ts";
import { Successmsgpage } from "../pageFactory/Successmsgpage.ts";
import data from "../utils/testdata.json"

data.departments.forEach((ele)=>{

test(`Add an item to cart from ${ele.dept}`, async ({page}) => {

let hp=new Homepage(page);
let dp= new Departmentpage(page)
let ip= new Itemspage(page)
let acp =new Add2cartpage(page)
let sp = new Successmsgpage(page)

await hp.openurl()
await hp.clickondismiss()
await hp.clickontodaysdeal()
await dp.clickonseemore()
await dp.selectdepartment(ele.dept)
await ip.clickonfirstitem()
await acp.clickonadd2cart()
await sp.verifysuccesmsg()
 
});
})