import { expect, Page } from "@playwright/test";
import path from "node:path";
import { ExcelWriter } from "../Utils/ExcelWriteProposal";
import { log } from "node:console";

export class ULIP_Surrender{
    page: Page;
    ReqDetails: import("playwright-core").Locator;
    ReqReceivedFrom: import("playwright-core").Locator;
    PolicyHolder: import("playwright-core").Locator;
    ReqRecThrought: import("playwright-core").Locator;
    ByHand: import("playwright-core").Locator;
    ByHandName: import("playwright-core").Locator;
    DateTime: import("playwright-core").Locator;
    DateNow: import("playwright-core").Locator;
    signYes: import("playwright-core").Locator;
    BondYes: import("playwright-core").Locator;
    aversionYes: import("playwright-core").Locator;
    BenDetails: import("playwright-core").Locator;
    nationality: import("playwright-core").Locator;
    indian: import("playwright-core").Locator;
    payMode: import("playwright-core").Locator;
    cheque: import("playwright-core").Locator;
    DocStatus: import("playwright-core").Locator;
    docs: import("playwright-core").Locator;
    DocReceived: import("playwright-core").Locator;
    ReceiveDate: import("playwright-core").Locator;
    ReceiveDate1: import("playwright-core").Locator;
    remark: import("playwright-core").Locator;
    Upload: import("playwright-core").Locator;
    Save: import("playwright-core").Locator;
    alert: import("playwright-core").Locator;
    alertmsg: import("playwright-core").Locator;
    dismissAlert: import("playwright-core").Locator;
    mobileNo: import("playwright-core").Locator;
    SurrenderValue: import("playwright-core").Locator;
    EligibleSV: import("playwright-core").Locator;
    PopCls: import("playwright-core").Locator;
    NEFT: import("playwright-core").Locator;
    NoDataFound: import("playwright-core").Locator;



    constructor(page:Page){
        this.page = page;
        this.ReqDetails = page.getByText('Request Details',{exact:true});
        this.ReqReceivedFrom = page.locator("//span[@class='ant-select-selection-item']").nth(0);
        this.PolicyHolder = page.getByText('Policyholder',{exact:true})
        this.ReqRecThrought = page.locator("//span[@class='ant-select-selection-item']").nth(1);
        this.ByHand = page.getByText('By Hand',{exact:true});
        this.ByHandName = page.locator("//input[@class='ant-input css-1m63z2v ant-input-outlined']");
        this.DateTime = page.locator("//div[@class='ant-picker-input']");
        this.DateNow = page.getByText('Now',{exact:true});
        this.signYes = page.locator("//button[@class='ant-switch css-1m63z2v']").nth(0);
        this.BondYes = page.locator("//button[@class='ant-switch css-1m63z2v']").nth(1);
        this.aversionYes = page.locator("//button[@class='ant-switch css-1m63z2v']").nth(0);

        this.BenDetails = page.getByText('Beneficiary Details',{exact:true});
        this.nationality = page.locator("//span[@class='ant-select-selection-item']").nth(3);
        this.indian = page.locator("//div[@title='Indian']");
        this.payMode = page.locator("//span[@class='ant-select-selection-item']").nth(4);
        this.mobileNo = page.locator("//input[@class='ant-input css-1m63z2v ant-input-outlined']").nth(1);
        this.cheque = page.getByText('Cheque',{exact:true});
        this.NEFT = page.getByText('EFT',{exact:true});
        this.NoDataFound = page.locator("//div[@class='ant-empty-description']");
        this.SurrenderValue = page.getByText('Surrender Value',{exact:true});
        this.EligibleSV = page.getByText('Eligible Surrender Value',{exact:true});
        this.PopCls = page.locator("//span[@class='anticon anticon-close-circle']").nth(2);

        this.docs = page.getByText('Requirement',{exact:true});
        this.DocStatus = page.locator("//span[@class='ant-select-selection-item']").nth(6);
        this.DocReceived = page.getByText('Received',{exact:true});
        this.ReceiveDate = page.locator("//div[@class='ant-picker ant-picker-outlined css-1m63z2v']").nth(1);
        this.ReceiveDate1 = page.getByText('Now',{exact:true}).last();
        this.remark = page.locator("#surrender-entry-column-remarks-0");
        this.Upload = page.locator("//input[@type='file']")
        this.Save = page.locator("//button[@class='ant-btn css-1m63z2v ant-btn-round ant-btn-default ant-btn-color-default ant-btn-variant-outlined custom-antd-button undefined']").nth(0)
        this.alert =page.locator("//div[@role='alert']")
        this.alertmsg = page.locator("//div[@class='Toastify__toast-body']");
        this.dismissAlert = page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")


    }

async Tracker(Policy:any,RequestThrough:string,PayMode_NEFT:any,MobileNo:any,Remarks:string){
// //Request Details
//     await this.ReqDetails.click();
//     await this.ReqReceivedFrom.click();
//     await this.PolicyHolder.click();
//     await this.ReqRecThrought.click();
//     await this.ByHand.click();
//     await this.ByHandName.fill(RequestThrough);
//     await this.DateTime.click();
//     await this.DateNow.click();
//     await this.signYes.click();
//     await this.BondYes.click();
//     await this.aversionYes.click();
//     console.log("Captured the Request Details card")
// //Beneficiary Details
//     await this.BenDetails.click();
//     await this.nationality.click();
//     await this.indian.click();
//     await this.payMode.click();
//     console.log("Captured the Beneficiary Details card")
// //Paymode handling ,here NEFT selected & if account not available then will capture screen & put the remarks into excel 
//     const PayMode:string = PayMode_NEFT;  
//     if(PayMode.toLowerCase()==='no') {
//          await this.cheque.click();
//          console.log("Cheque Payment mode selected")
// }else{
//     console.log("NEFT Payment mode selected")
//             await this.NEFT.click();
//             const NoData = await this.NoDataFound.isVisible();
//             if(NoData){
//                 const NoData = await this.NoDataFound.innerText();
//             await this.page.screenshot({path: `Screenshots/SurrenderTracker/AccNotAvailable_${Policy}.png`}); 
//             const excelPath = path.join(__dirname,'..','TestData','SurrenderProcessed.xlsx');
//                                 ExcelWriter.SurrnederWrite(excelPath,'Eligible',Policy,NoData);
//                         await this.page.waitForTimeout(3000);  

//             }

// }
//  await this.mobileNo.fill(String(MobileNo));
// Surrender Value
await this.SurrenderValue.click();
     console.log("Surrender Value card opened");
    
     const PolicyNo = await this.page.locator('p').filter({ hasText: 'Policy No' }).locator('span.detail-value').textContent();
     const PlanName = await this.page.locator('p').filter({hasText:'Plan Name'}).locator('span.detail-value').textContent();
     const Status = await this.page.locator('p').filter({hasText:'Policy Status'}).locator('span.detail-value').textContent();
     const DOC = await this.page.locator('p').filter({hasText:'D.O.C'}).locator('span.detail-value').textContent();
     const FUP = await this.page.locator('p').filter({hasText:'F.U.P'}).locator('span.detail-value').textContent();
     const SA = await this.page.locator('p').filter({hasText:'Sum Assured'}).locator('span.detail-value').textContent();
     const PT = await this.page.locator('p').filter({hasText:'Policy Term'}).locator('span.detail-value').textContent();
     const PPT = await this.page.locator('p').filter({hasText:'Premium / Payment Term'}).locator('span.detail-value').textContent();
     const Frequency = await this.page.locator('p').filter({hasText:'Premium Mode'}).locator('span.detail-value').textContent();
     const Installment = await this.page.locator('p').filter({hasText:'Installment Premium'}).locator('span.detail-value').textContent();
     const BasicPrem = await this.page.locator('p').filter({hasText:'Basic Premium'}).locator('span.detail-value').textContent();
     const AnnualPrem = await this.page.locator('p').filter({hasText:'Annual Premium'}).locator('span.detail-value').textContent();
     const RiderPrem = await this.page.locator('p').filter({hasText:'Rider Premium'}).locator('span.detail-value').textContent();
     const DO = await this.page.locator('p').filter({hasText:'Divisional Office'}).locator('span.detail-value').textContent();
     const GrossAmt = await this.page.locator('span').filter({hasText:'Gross Amount Payable :'}).locator('span.readonly-values').textContent();
     const NetAmt = await this.page.locator('span').filter({hasText:'Net Amount Payable :'}).locator('span.readonly-values').textContent();

console.log("Surrender policy data captured")
    
const rows = this.page.locator("table").first().locator("tbody.ant-table-tbody tr");
const DynamicTable: Record<string, any> = {};

for (let i = 0; i < await rows.count(); i++) {
    const cols = rows.nth(i).locator("td");
    const key = (await cols.nth(0).textContent())?.trim() ?? "";
    const value = (await cols.nth(2).textContent())?.trim() ?? "";
    DynamicTable[key] = value;
}
console.log("Surrender Benefit details captured")

 //Clicking on Hyperlink
 await this.page.pause();
await this.EligibleSV.click();
//await this.page.mouse.wheel(0,300);
//Capture the Fund Info
const rows1 = this.page.locator("table").nth(2).locator("tbody.ant-table-tbody tr");
const DynamicTable1: Record<string, any> = {};

for (let i = 0; i < await rows1.count(); i++) {
    const cols = rows1.nth(i).locator("td");
    const key = (await cols.nth(0).textContent())?.trim() ?? "";
    const values : string[] = [];
    for(let j=1;j < await cols.count(); j++){
        values.push((await cols.nth(j).textContent())?.trim() ?? "")
        console.log(values);
    }
    DynamicTable1[key] = values;
}

console.log(DynamicTable1);
console.log("Policy Fund details captured")


    
//Excel writing the values    
    const excelPath = path.join(__dirname,'..','TestData','ULIP','SurrenderProcessed.xlsx');
            ExcelWriter.SurrnederWrite(excelPath,'ULIP',PolicyNo,PlanName,Status,DOC,
                FUP,SA,PT,PPT,Frequency,Installment,BasicPrem,AnnualPrem,RiderPrem,DO,GrossAmt,NetAmt,
                DynamicTable,DynamicTable1);
    await this.page.waitForTimeout(3000);            
    await this.PopCls.click();
console.log("all the values captured to //SurrenderEnd2End1/TestData/SurrenderProcessed.xlsx")
//Document Details
    await this.docs.click();
    await this.DocStatus.click();
    await this.DocReceived.click();
    await this.ReceiveDate.click();
    await this.ReceiveDate1.click();
    await this.remark.fill(Remarks);
    const PSDoc= path.join(__dirname,"../TestData/Photo.jpg");
    await this.Upload.setInputFiles(PSDoc);
    console.log("Document uploaded")

//Save Request 
    await this.Save.click();
    await this.page.screenshot({path: `Screenshots/SurrenderTracker/SurrenderSaved${PolicyNo}.png`});
//if statement to Capturing the validations 
    await this.page.waitForLoadState('networkidle');
    const Validations =  await this.alert.isVisible();
    if(Validations){
        const alrMsg = await this.alertmsg.textContent();
        console.log(alrMsg);
        if(!alrMsg?.includes('Request saved successfully')){
        await this.dismissAlert.click();
        }
    }
    console.log(`Surrender request saved in DO Login -${PolicyNo}`);
}
}