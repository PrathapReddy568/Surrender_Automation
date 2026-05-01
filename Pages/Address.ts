import { expect, Page } from "@playwright/test";
import { TIMEOUT } from "dns";



export class Address{
addr1
    DoorNo: any;
    Steet: any;
    PIN: any;
    AreaAssertion: any;
    Panchayath: any;
    Panchayath1: any;
    Area: any;
    area1: any;
    SameAddress: any;
    MobileNo: any;
    MobileNoVerify: any;
    mobileVerifyAssertion: any;
    WhatsApp: any;
    Next: any;
    SameMobileNo: any;
    RelationShip: any;
    RelationShip1: any;
    RelationShipOK: any;
    SameMobileNo1: any;
  area2: import("playwright-core").Locator;
  
  
constructor(page:Page){
this.addr1=page

this.DoorNo=this.addr1.getByPlaceholder('Door Number');
this.Steet=this.addr1.getByPlaceholder('Street');
this.PIN=this.addr1.getByPlaceholder('PinCode');
this.AreaAssertion=this.addr1.locator("//div[@name='GP_name_Per']//span[@class='ant-select-selection-item']");
this.Panchayath=this.addr1.locator("//div[@name='GP_name_Per']//span[@class='ant-select-selection-item']");
this.Panchayath1=this.addr1.locator('div').filter({ hasText: 'Karankote' }).last();
this.Area=this.addr1.locator("//div[@name='PerArea']");
this.area1=this.addr1.getByText('CCI Tandur');
this.area2=this.addr1.getByText('GACHIBOWLI',{exact:true});
this.SameAddress=this.addr1.locator("(//button[@type='button'])[1]");
this.MobileNo=this.addr1.getByPlaceholder('LA Mobile Number');
this.MobileNoVerify=this.addr1.getByText('Verify');
this.SameMobileNo=this.addr1.locator("(//div[@class='lstVerifyValue_div_text'])[1]");
this.RelationShip = this.addr1.locator("(//div[@class='ant-select ant-select-outlined css-zg0ahe ant-select-single ant-select-show-arrow'])[4]");
this.RelationShip1=this.addr1.getByText('Parents',{exact:true});
this.RelationShipOK=this.addr1.getByText('Ok',{exact:true});
this.mobileVerifyAssertion=this.addr1.getByText('Mobile Number Verified Successfully');
this.WhatsApp=this.addr1.locator("(//button[@type='button'])[5]");
this.Next=this.addr1.getByText('Next');

}
async addressFn(DoorNo:string,Street:string,PIN:any,LaMobileNo:any){
await this.DoorNo.fill(DoorNo);
await this.Steet.fill(Street);
await this.PIN.fill(String(PIN));
// wait API Response & Status here end point of API is GetBIMAGRAM_Pincode
const [response] = await Promise.all([
  this.addr1.waitForResponse(resp =>
    resp.url().includes('GetBIMAGRAM_Pincode') && resp.status() === 200),
]);
// here we storing the response body
const responseBody = await response.json();
  
// adjust based on actual API structure
const message =
  responseBody?.res?.errorMessage ||
  responseBody?.responseStatus?.responseMsg ||
  "";
// here it stores the true or false
const isUrban = message.includes("does not correspond to a rural area");

if (isUrban) {
  console.log("Entered UrbanLoop");
  if (PIN===501158){
  await this.Area.click();
  await this.area1.click();
  }else{
    //PIN - 500032
    await this.Area.click();
    await this.area2.click();
  }
} else {
  console.log("Entered RuralLoop");
  await this.Panchayath.click();
  await this.Panchayath1.click();
}

await this.SameAddress.click();
await this.MobileNo.fill(String(LaMobileNo));
await this.MobileNoVerify.click();
await this.addr1.waitForTimeout(5000);

//if statement used for handling if cust mobile no same as agent mobile no
const scroll = this.addr1.locator("//div[contains(@style,'overflow: auto')]");

if (await scroll.isVisible({ timeout: 30000 })) {
  await scroll.evaluate(el => {el.scrollTop=+1000;});
  const msg = await this.SameMobileNo.innerText();

  if (msg?.includes("* Please select the relationship for entering field sales person mobile no?")) {
    await this.RelationShip.click();
    await this.RelationShip1.click();
    await this.RelationShipOK.click();
  }
}

await expect(this.mobileVerifyAssertion).toBeVisible();
await this.WhatsApp.click();
await this.Next.click();
}
}
