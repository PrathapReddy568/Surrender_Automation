import { expect, Page } from "@playwright/test";
import path from "node:path";
import { ExcelWriter } from "../Utils/ExcelWriteProposal-Traditional";
import { log } from "node:console";
import { Config } from '../Config/Config';
import { config } from "dotenv";

export class Traditional_Surrender{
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
        this.ReqReceivedFrom = page.locator('div.float-label').filter({ hasText: 'Request Received From' }).locator('.ant-select-content');
        this.PolicyHolder = page.getByText('Policyholder',{exact:true})
        this.ReqRecThrought = page.locator('div.float-label').filter({ hasText: 'Received Through' }).locator('.ant-select-content');
        this.ByHand = page.getByText('By Hand',{exact:true});
        this.ByHandName = page.locator('div.float-label').filter({ hasText: 'By Hand'}).locator('.ant-input');
        this.DateTime = page.locator("//div[@class='ant-picker-input']");
        this.DateNow = page.getByText('Now',{exact:true});
        this.signYes = page.locator("//span[normalize-space()='Signature Matched']/following-sibling::div//button[@role='switch']");
        this.BondYes = page.locator("//span[normalize-space()='Policy Bond Available']/following-sibling::div//button[@role='switch']");
        this.aversionYes = page.locator("//span[normalize-space()='Emergency Aversion']/following-sibling::div//button[@role='switch']");

        this.BenDetails = page.getByText('Beneficiary Details',{exact:true});
        this.nationality = page.locator('div.float-label').filter({ hasText: 'Residential Status' }).locator('.ant-select-content');
        this.indian = page.locator("//div[@title='Indian']");
        this.payMode = page.locator('div.float-label').filter({ hasText: 'Payment Mode' }).locator('.ant-select-content');
        this.mobileNo = page.locator('div.float-label').filter({ hasText: 'Confirmation Mobile No.'}).locator('input[type="text"]');
        this.cheque = page.getByText('Cheque',{exact:true});
        this.NEFT = page.getByText('EFT',{exact:true});
        
        this.NoDataFound = page.locator("//div[@class='ant-empty-description']");
        this.SurrenderValue = page.getByText('Surrender Value',{exact:true});
        this.EligibleSV = page.getByText('Eligible Surrender Value',{exact:true});
        this.PopCls = page.locator('button:has-text("Close")').nth(1); 

        this.docs = page.getByText('Requirement',{exact:true});
        this.DocStatus = page.locator('div.float-label').filter({ hasText: 'Status'}).locator('.ant-select-content').nth(1);
        this.DocReceived = page.getByText('Received',{exact:true});
        this.ReceiveDate = page.locator('div.float-label').filter({ hasText: 'Received Date and Time'}).locator('.custom-datepicker').nth(1);
        this.ReceiveDate1 = page.getByText('Now',{exact:true}).last();
        this.remark = page.locator("#surrender-entry-column-remarks-0");
        this.Upload = page.locator("//input[@type='file']")
        this.Save = page.locator('button:has-text("Save")');     
        this.alert =page.locator("//div[@role='alert']")
        this.alertmsg = page.locator("//div[@class='Toastify__toast-body']");
        this.dismissAlert = page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")


    }

async Tracker(Policy:any,RequestThrough:string,PayMode_NEFT:any,MobileNo:any,Remarks:string){
//Request Details
    await this.ReqDetails.click();
    await this.ReqReceivedFrom.click();
    await this.PolicyHolder.click();
    await this.ReqRecThrought.click();
    await this.ByHand.click();
    await this.ByHandName.fill(RequestThrough);
    await this.DateTime.click();
    await this.DateNow.click();
    await this.signYes.click();
    await this.BondYes.click();
    await this.aversionYes.click();
    console.log("Captured the Request Details card")
//Beneficiary Details
    await this.BenDetails.click();
    await this.nationality.click();
    await this.indian.click();
    await this.payMode.click();
  console.log("Captured the Beneficiary Details card")
//Paymode handling ,here NEFT selected & if account not available then will capture screen & put the remarks into excel 
    const PayMode:string = PayMode_NEFT;  
    if(PayMode.toLowerCase()==='no') {
         await this.cheque.click();
         console.log("Cheque Payment mode selected")
}else{
    console.log("NEFT Payment mode selected")
            await this.NEFT.click();
            const NoData = await this.NoDataFound.isVisible();
            if(NoData){
                const NoData = await this.NoDataFound.innerText();
            await this.page.screenshot({path: `Screenshots/SurrenderTracker/AccNotAvailable_${Policy}.png`}); 
            const excelPath = path.join(__dirname,'..','TestData','SurrenderProcessed.xlsx');
                                ExcelWriter.SurrnederWrite(excelPath,'Eligible',Policy,NoData);
                        await this.page.waitForTimeout(3000);  

            }

}
    await this.mobileNo.fill(String(MobileNo));
    

//Surrender Value
    await this.SurrenderValue.click();
    
    const GrossAmt = await this.page.locator('span').filter({hasText:'Gross Amount Payable :'}).locator('span.readonly-values').textContent();
    const NetAmt = await this.page.locator('span').filter({hasText:'Net Amount Payable :'}).locator('span.readonly-values').textContent();
    //Clicking on Hyperlink
    await this.EligibleSV.click();
    
    const PolicyNo = await this.page.locator('p').filter({ hasText: 'Policy No' }).locator('span.detail-value').nth(1).textContent();
    const PlanName = await this.page.locator('p').filter({hasText:'Plan Name'}).locator('span.detail-value').nth(1).textContent();
    const Status = await this.page.locator('p').filter({hasText:'Policy Status'}).locator('span.detail-value').nth(1).textContent();
    const DOC = await this.page.locator('p').filter({hasText:'D.O.C'}).locator('span.detail-value').nth(1).textContent();
    const SurrenderDate = await this.page.locator('span').filter({hasText:'Date of Request: '}).locator('span.com-req-dates-values').textContent();
    const DifferenceDays = await this.page.locator('span').filter({hasText:'Difference Days: '}).locator('span.com-req-dates-values').textContent();
    const FUP = await this.page.locator('p').filter({hasText:'F.U.P'}).locator('span.detail-value').nth(1).textContent();
    const SA = await this.page.locator('p').filter({hasText:'Sum Assured'}).locator('span.detail-value').nth(1).textContent();
    const PT = await this.page.locator('p').filter({hasText:'Policy Term'}).locator('span.detail-value').nth(1).textContent();
    const PPT = await this.page.locator('p').filter({hasText:'Premium / Payment Term'}).locator('span.detail-value').nth(1).textContent();
    const Frequency = await this.page.locator('p').filter({hasText:'Premium Mode'}).locator('span.detail-value').nth(1).textContent();
    const Installment = await this.page.locator('p').filter({hasText:'Installment Premium'}).locator('span.detail-value').nth(1).textContent();
    const BasicPrem = await this.page.locator('p').filter({hasText:'Basic Premium'}).locator('span.detail-value').nth(1).textContent();
    const AnnualPrem = await this.page.locator('p').filter({hasText:'Annual Premium'}).locator('span.detail-value').nth(1).textContent();
    const RiderPrem = await this.page.locator('p').filter({hasText:'Rider Premium'}).locator('span.detail-value').nth(1).textContent();
    const DO = await this.page.locator('p').filter({hasText:'Divisional Office'}).locator('span.detail-value').nth(1).textContent();
    await this.page.mouse.wheel(0,300);
    console.log("Surrender policy data captured")
    //GSV
    const TolPremPaid =  await this.page.locator('tr').filter({hasText:'Total Premium Paid'});
    const TolPremPaidValue =  await TolPremPaid.locator('td').nth(1).innerText();
    const tolBonus = await this.page.locator('tr').filter({hasText:'Total Bonus'});
    const GSVtolBonusValue = await tolBonus.locator('td').nth(1).innerText();
    const GSVfactor = await this.page.locator('tr').filter({hasText:'GSV Factor'});
    const GSVfactorValue = await GSVfactor.locator('td').nth(1).innerText();
    const GSV = await this.page.locator('tr').filter({hasText:'Guaranteed Surrender Value'});
    const GSVvalue = await GSV.locator('td').nth(1).innerText();
    const CVB = await this.page.locator('tr').filter({hasText:'CVB Factor'});
    const CVBfactor = await CVB.locator('td').nth(1).innerText();
    const CVB1 = await this.page.locator('tr').filter({hasText:'Cash Value Bonus'});
    const CVBvalue = await CVB1.locator('td').nth(1).innerText();
    console.log("GSV values captured to excel file")
    //SSV
    const PaidUpSA = await this.page.locator('tr').filter({hasText:'PaidUp Sum Assured'});
    const PaidUpSAValue = await PaidUpSA.locator('td').nth(1).innerText();
    const tolbonus1 = await this.page.locator('tr').filter({hasText:'Total Bonus'});
    const SSVBonus = await tolbonus1.locator('td').nth(1).innerText();
    const SSVfactor = await this.page.locator('tr').filter({hasText:'SSV Factor'});
    const SSVfactorValue = await SSVfactor.locator('td').nth(1).innerText();
    const SSVvalue = await this.page.locator('tr').filter({hasText:'SSV Value'});
    const SSVvalue1 = await SSVvalue.locator('td').nth(1).innerText();
    console.log("SSV values captured to excel file")
//Excel writing the values    
   // const excelPath = path.join(__dirname,'..','TestData','Traditional','SurrenderProcessed.xlsx');
            ExcelWriter.SurrnederWrite(Config.TRADITIONAL_EXCEL_PATH,'SurrenderData',PolicyNo,DO,PlanName,Status,DOC,SurrenderDate,DifferenceDays,
                FUP,SA,PT,PPT,Frequency,Installment,BasicPrem,AnnualPrem,RiderPrem,TolPremPaidValue,GSVtolBonusValue,
            GSVfactorValue,GSVvalue,CVBfactor,CVBvalue,PaidUpSAValue,SSVBonus,SSVfactorValue,SSVvalue1,GrossAmt,NetAmt);
    await this.page.waitForTimeout(3000);            
    await this.PopCls.click();
    await this.page.pause();
console.log(`all the values captured to ${Config.TRADITIONAL_EXCEL_PATH}`);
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