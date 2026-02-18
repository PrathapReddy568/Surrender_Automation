import { expect, Page } from "@playwright/test";
import path from "node:path";

export class Diclaration {
Diclaration: Page;
    DiclarationAssert: any;
    Photo: any;
    photoAssert: any;
    LAVerify: any;
    LAVerify1: any;
    LaOTPSend: any;
    OTPAssert: any;
    OTPSubmit: any;
    AgentVerify: any;
    AgentVerify1: any;
    AgentOTP: any;
    AgentOTPAssert: any;
    AgentOTPSubmit: any;
    Consent: any;
    Consent1: any;
    NEXT: any;
    AgentSign: any;
    ConsentAgree: any;
    LASign: any;
    LASign1: any;
    LASign2: any;
    AgentSign_withoutOTP: any;
    AgentSign_withOTP: any;
constructor(page:Page){
    this.Diclaration=page;
    this.DiclarationAssert=this.Diclaration.getByText('Declaration  ');
    this.Photo=this.Diclaration.locator(".upload-photo input");
    this.photoAssert=this.Diclaration.getByText('Photo.jpg');
    this.LAVerify=this.Diclaration.locator("//div[@name='LAVerify']");
    this.LAVerify1=this.Diclaration.getByText('LA OTP',{exact:true});
    this.LaOTPSend=this.Diclaration.getByRole('button', { name:'LA OTP'});
    this.OTPAssert=this.Diclaration.getByText('   Please enter the One Time Proposal Confirmation Code that has been sent to your');
    this.OTPSubmit=this.Diclaration.getByText('Confirm',{exact:true});

    this.LASign=this.Diclaration.locator("//div[@name='LAVerify']");
    this.LASign1=this.Diclaration.locator("//div[contains(text(),'Signature of the LA')]");
    this.LASign2=this.Diclaration.locator("//div[@class='ant-col ant-col-xs-24 ant-col-sm-12 ant-col-md-12 ant-col-lg-6 ant-col-xl-6 css-zg0ahe']//input[@id='upload0']");

    this.AgentVerify=this.Diclaration.locator("//div[@name='AgentVerify']");
    this.AgentVerify1=this.Diclaration.getByText('Signature of the Agent',{exact:true});
    this.AgentSign=this.Diclaration.locator("(//input[@id='upload0'])[3]");
    this.AgentSign_withoutOTP=this.Diclaration.locator("(//input[@id='upload0'])[3]");
    this.AgentSign_withOTP=this.Diclaration.locator("(//input[@id='upload0'])[2]");
    //this.AgentVerify1=this.Diclaration.getByText('Agent OTP',{exact:true});
    //this.AgentOTP=this.Diclaration.getByRole('button', { name: 'Agent OTP' });
    //this.AgentOTPAssert=this.Diclaration.getByText('   Please enter the One Time Proposal Confirmation Code that has been sent to your Agent');
    //this.AgentOTPSubmit=this.Diclaration.getByText('Confirm',{exact:true}); 
    this.Consent=this.Diclaration.locator("(//input[@class='ant-checkbox-input'])[1]");
    this.Consent1=this.Diclaration.locator("(//input[@class='ant-checkbox-input'])[2]");
    this.NEXT=this.Diclaration.getByText('Next',{exact:true});   
    this.ConsentAgree=this.Diclaration.getByText('Agree',{exact:true});
}
async DiclarationFn(cat:string){
await expect(this.DiclarationAssert).toBeVisible({timeout:30000});
const Photo = path.join(__dirname,"../TestData/Photo.jpg");
await this.Photo.setInputFiles(Photo);
await expect(this.photoAssert).toBeVisible({timeout:30000});
//if ULIP then will run the IF statements
if(cat?.trim().toUpperCase()==="ULIP"){
await this.LAVerify.click();
await this.LAVerify1.click();
await this.LaOTPSend.click();
await expect(this.OTPAssert).toBeVisible({timeout:30000});
await this.Diclaration.waitForTimeout(30000);
await this.OTPSubmit.click();
await this.AgentVerify.click();
await this.AgentVerify1.click();
const Photo1= path.join(__dirname,'..','TestData','Photo1.jpg');
await this.AgentSign_withOTP.setInputFiles(Photo1);
await this.Consent.click();
await this.Consent1.click();
await this.NEXT.click();
await this.ConsentAgree.click();
}else
    {
await this.LASign.click();
await this.LASign1.click();
const photo2= path.join(__dirname,'..','TestData','Photo2.jpg');
await this.LASign2.setInputFiles(photo2);
await this.AgentVerify.click();
await this.AgentVerify1.click();
const Photo1= path.join(__dirname,'..','TestData','Photo1.jpg');
await this.AgentSign_withoutOTP.setInputFiles(Photo1);
await this.Consent.click();
await this.Consent1.click();
await this.NEXT.click();
await this.ConsentAgree.click();
}
//await this.AgentVerify1.click();
//await this.AgentOTP.click();
//await expect(this.AgentOTPAssert).toBeVisible({timeout:30000});
//await this.Diclaration.waitForTimeout(30000);
//await this.AgentOTPSubmit.click();
}
}