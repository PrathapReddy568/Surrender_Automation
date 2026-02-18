import {Page} from "@playwright/test";
import { throwDeprecation } from "node:process";

export class LoginPage{
tsLogin
UserName 
password
Captcha
Loginbtn
CrtNewProp
NewProp
individual
ownlife
regular
continue
ULIP: any;
    adv: any;


constructor(page:Page){
this.tsLogin = page;
this.UserName=this.tsLogin.locator("#txtbxUserID");
this.password=this.tsLogin.locator("#txtbxPassword");
this.Captcha=this.tsLogin.locator("#txtbxCaptcha");
this.Loginbtn=this.tsLogin.getByText('Login',{exact:true});
//Prop Navigation
this.CrtNewProp=this.tsLogin.getByText('Create New Proposal',{exact:true});
this.NewProp=this.tsLogin.getByText('New Proposal',{exact:true});
//this.ULIP=this.tsLogin.getByText('ULIP',{exact:true});
this.individual=this.tsLogin.getByText('Individual',{exact:true});
this.ownlife=this.tsLogin.getByText('Own Life',{exact:true});
this.regular=this.tsLogin.getByLabel('Regular');
this.continue=this.tsLogin.getByText('Continue',{exact:true});
}
//Creating the below method & returning for category locator
GetTheCategory(category:string){
return this.ULIP=this.tsLogin.getByText(category,{exact:true});
}

async LunchURL(URL:string){
await this.tsLogin.goto(URL);
} 
async AppLogin(Uname:string,Pword:string){
await this.UserName.fill(Uname);
await this.password.fill(Pword);
//await this.tsLogin.waitForTimeout(10000);
await this.Captcha.fill("1234");
await this.Loginbtn.click();
}
async PropNavigate(category:string){ // passing the category as argument from excel file.
//Advatagement handling
this.adv=this.tsLogin.locator("//div[@class='ant-modal-body']//button/span");    
const advatage =this.tsLogin.locator("//div[@class='ant-modal-body']//button/span");    
 if(await advatage.isVisible({timeout:5000})){
    console.log("Advatage entered loop")
await this.adv.click();
 }
 await this.CrtNewProp.click();
 await this.NewProp.click();
 const Category=this.GetTheCategory(category); //gets the category from excel
 await Category.click();
 //await this.ULIP.click();
 await this.individual.click();
 await this.ownlife.click();
 await this.regular.click();
 await this.continue.click(); 
}
}
