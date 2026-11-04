import { expect, Page }         from "@playwright/test";
import path                     from "node:path";
import { ExcelWriter }          from "../Utils/ExcelWriteProposal-Traditional";
import { log }                  from "node:console";
import { Config }               from '../Config/Config';
import { config }               from "dotenv";

export class Traditional_Surrender{
    page: Page;
    ReqDetails:         import("playwright-core").Locator;
    ReqReceivedFrom:    import("playwright-core").Locator;
    PolicyHolder:       import("playwright-core").Locator;
    ReqRecThrought:     import("playwright-core").Locator;
    ByHand:             import("playwright-core").Locator;
    ByHandName:         import("playwright-core").Locator;
    DateTime:           import("playwright-core").Locator;
    DateNow:            import("playwright-core").Locator;
    signYes:            import("playwright-core").Locator;
    BondYes:            import("playwright-core").Locator;
    aversionYes:        import("playwright-core").Locator;
    BenDetails:         import("playwright-core").Locator;
    nationality:        import("playwright-core").Locator;
    indian:             import("playwright-core").Locator;
    payMode:            import("playwright-core").Locator;
    cheque:             import("playwright-core").Locator;
    DocStatus:          import("playwright-core").Locator;
    docs:               import("playwright-core").Locator;
    DocReceived:        import("playwright-core").Locator;
    ReceiveDate:        import("playwright-core").Locator;
    ReceiveDate1:       import("playwright-core").Locator;
    remark:             import("playwright-core").Locator;
    Upload:             import("playwright-core").Locator;
    Save:               import("playwright-core").Locator;
    alert:              import("playwright-core").Locator;
    alertmsg:           import("playwright-core").Locator;
    dismissAlert:       import("playwright-core").Locator;
    mobileNo:           import("playwright-core").Locator;
    SurrenderValue:     import("playwright-core").Locator;
    EligibleSV:         import("playwright-core").Locator;
    PopCls:             import("playwright-core").Locator;
    NEFT:               import("playwright-core").Locator;
    NoDataFound:        import("playwright-core").Locator;



    constructor(page:Page){
        this.page = page;
        this.ReqDetails =       page.getByText('Request Details',{exact:true});
        this.ReqReceivedFrom =  page.locator('div.float-label').filter({ hasText: 'Request Received From' }).locator('.ant-select-content');
        this.PolicyHolder =     page.getByText('Policyholder',{exact:true})
        this.ReqRecThrought =   page.locator('div.float-label').filter({ hasText: 'Received Through' }).locator('.ant-select-content');
        this.ByHand =           page.getByText('By Hand',{exact:true});
        this.ByHandName =       page.locator('div.float-label').filter({ hasText: 'By Hand'}).locator('.ant-input');
        this.DateTime =         page.locator("//div[@class='ant-picker-input']");
        this.DateNow =          page.getByText('Now',{exact:true});
        this.signYes =          page.locator("//span[normalize-space()='Signature Matched']/following-sibling::div//button[@role='switch']");
        this.BondYes =          page.locator("//span[normalize-space()='Policy Bond Available']/following-sibling::div//button[@role='switch']");
        this.aversionYes =      page.locator("//span[normalize-space()='Emergency Aversion']/following-sibling::div//button[@role='switch']");

        this.BenDetails =       page.getByText('Beneficiary Details',{exact:true});
        this.nationality =      page.locator('div.float-label').filter({ hasText: 'Residential Status' }).locator('.ant-select-content');
        this.indian =           page.locator("//div[@title='Indian']");
        this.payMode =          page.locator('div.float-label').filter({ hasText: 'Payment Mode' }).locator('.ant-select-content');
        this.mobileNo =         page.locator('div.float-label').filter({ hasText: 'Confirmation Mobile No.'}).locator('input[type="text"]');
        this.cheque =           page.getByText('Cheque',{exact:true});
        this.NEFT =             page.getByText('EFT',{exact:true});
        
        this.NoDataFound =      page.locator("//div[@class='ant-empty-description']");
        this.SurrenderValue =   page.getByText('Surrender Value',{exact:true});
        this.EligibleSV =       page.getByText('Eligible Surrender Value',{exact:true});
        this.PopCls =           page.locator('button:has-text("Close")').nth(1); 

        this.docs =             page.getByText('Requirement',{exact:true});
        this.DocStatus =        page.locator('div.float-label').filter({ hasText: 'Status'}).locator('.ant-select-content').nth(1);
        this.DocReceived =      page.getByText('Received',{exact:true});
        this.ReceiveDate =      page.locator('div.float-label').filter({ hasText: 'Received Date and Time'}).locator('.custom-datepicker').nth(1);
        this.ReceiveDate1 =     page.getByText('Now',{exact:true}).last();
        this.remark =           page.locator("#surrender-entry-column-remarks-0");
        this.Upload =           page.locator("//input[@type='file']")
        this.Save =             page.locator('button:has-text("Save")');     
        this.alert =            page.locator("//div[@role='alert']")
        this.alertmsg =         page.locator("//div[@class='Toastify__toast-body']");
        this.dismissAlert =     page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")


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
                const NoData = "Account not available for NEFT Payment mode"
            await this.page.screenshot({path:path.join(Config.Surrender_SCREENSHOT_PATH, `AccountNotAvailable_${Policy}.png`)}); 
                                ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Eligible',Policy,NoData);
                        await this.page.waitForTimeout(3000);  

            }

}
    await this.mobileNo.fill(String(MobileNo));

    const PolicyNo = await this.page.locator('p').filter({ hasText: 'Policy No' }).locator('span.detail-value').innerText();
    const PlanName = await this.page.locator('p').filter({hasText:'Plan Name'}).locator('span.detail-value').innerText();
    const Status = await this.page.locator('p').filter({hasText:'Policy Status'}).locator('span.detail-value').innerText();
    const DOC = await this.page.locator('p').filter({hasText:'D.O.C'}).locator('span.detail-value').innerText();
    const FUP = await this.page.locator('p').filter({hasText:'F.U.P'}).locator('span.detail-value').innerText();
    const SA = await this.page.locator('p').filter({hasText:'Sum Assured'}).locator('span.detail-value').innerText();
    const PT = await this.page.locator('p').filter({hasText:'Policy Term'}).locator('span.detail-value').innerText();
    const PPT = await this.page.locator('p').filter({hasText:'Premium / Payment Term'}).locator('span.detail-value').innerText();
    const Frequency = await this.page.locator('p').filter({hasText:'Premium Mode'}).locator('span.detail-value').innerText();
    const Installment = await this.page.locator('p').filter({hasText:'Installment Premium'}).locator('span.detail-value').innerText();
    const BasicPrem = await this.page.locator('p').filter({hasText:'Basic Premium'}).locator('span.detail-value').innerText();
    const AnnualPrem = await this.page.locator('p').filter({hasText:'Annual Premium'}).locator('span.detail-value').innerText();
    const RiderPrem = await this.page.locator('p').filter({hasText:'Rider Premium'}).locator('span.detail-value').innerText();    
console.log("Surrender policy data captured")
//Surrender Value
    await this.SurrenderValue.click();
    const GrossAmt = await this.page.locator('span').filter({hasText:'Gross Amount Payable :'}).locator('span.readonly-values').textContent();
    const NetAmt = await this.page.locator('span').filter({hasText:'Net Amount Payable :'}).locator('span.readonly-values').textContent();

// Capturing the Surrende Benefit details  
    const BenefitRows = this.page.locator("table").first().locator("tbody.ant-table-tbody tr");
    const DynamicTable: Record<string, any> = {};
for (let i = 0; i < await BenefitRows.count(); i++) {
    const cols = BenefitRows.nth(i).locator("td");
    const key = (await cols.nth(0).textContent())?.trim() ?? "";
    const value = (await cols.nth(2).textContent())?.trim() ?? "";
    DynamicTable[key] = value;
    
}
console.log("Surrender Benefit details captured")

// Capturing the Surrender Bonus details
    const bonusSection = this.page.locator('.SV-col-2').filter({hasText: 'Bonus Matched Status'});
    const table = bonusSection.locator('table');
    const headers = await table.locator("thead th").allTextContents();
//console.log(headers);
    const BonusRows = table.locator("tbody tr");
    const BonusTable: Record<string, any>[] = [];
for (let i = 0; i < await BonusRows.count(); i++) {
    const cols = BonusRows.nth(i).locator("td");
    const rowData: Record<string, any> = {};
    for (let j = 0; j < await cols.count(); j++) {
        const header = headers[j];
        const value =(await cols.nth(j).textContent())?.trim() ?? "";
        rowData[header] = value;
    }
    BonusTable.push(rowData);
}
console.log("Surrender Bonus details captured")
//Clicking on Hyperlink
    await this.EligibleSV.click();

    const SurrenderDate = await this.page.locator('span').filter({hasText:'Date of Request: '}).locator('span.com-req-dates-values').textContent();
    const DifferenceDays = await this.page.locator('span').filter({hasText:'Difference Days: '}).locator('span.com-req-dates-values').textContent();

    await this.page.mouse.wheel(0,300);

console.log("SSV & GSV Hyperlink clicked & captured the Surrender Date & Difference Days");
    
    const GSVRows = this.page.locator(".gsv-table").first().locator("tbody.ant-table-tbody tr");
    const GSVTable: Record<string, any> = {};
for (let i = 0; i < await GSVRows.count(); i++) {
    const cols = GSVRows.nth(i).locator("td");
    const key = (await cols.nth(0).textContent())?.trim() ?? "";
    const value = (await cols.nth(1).textContent())?.trim() ?? "";
    GSVTable[key] = value;
} 
console.log("GSV values captured to excel file")

const SSVRows = this.page.locator(".ssv-table").first().locator("tbody.ant-table-tbody tr");
    const SSVTable: Record<string, any> = {};
for (let i = 0; i < await SSVRows.count(); i++) {
    const cols = SSVRows.nth(i).locator("td");
    const key = (await cols.nth(0).textContent())?.trim() ?? "";
    const value = (await cols.nth(1).textContent())?.trim() ?? "";
    SSVTable[key] = value;
} 

    console.log("SSV values captured to excel file")
//Excel writing the values    
   // const excelPath = path.join(__dirname,'..','TestData','Traditional','SurrenderProcessed.xlsx');
            ExcelWriter.SurrnederWrite(Config.TRADITIONAL_EXCEL_PATH,'SurrenderData',PolicyNo,PlanName,Status,DOC,SurrenderDate,DifferenceDays,
                FUP,SA,PT,PPT,Frequency,Installment,BasicPrem,AnnualPrem,RiderPrem,GrossAmt,NetAmt,DynamicTable,BonusTable,GSVTable,SSVTable);

    await this.page.waitForTimeout(3000);            
    await this.PopCls.click();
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
        const alrMsg = await this.alertmsg.innerText();
        console.log(alrMsg);
        if(!alrMsg?.includes('successfully')){
            ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Eligible',PolicyNo,alrMsg,alrMsg);
            await this.dismissAlert.click();
            return;
        }
    }
const alertMessage = 'Surrender Details Saved Successfully';
ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Eligible',PolicyNo,alertMessage);
console.log(`Surrender Details Saved Successfully for ${PolicyNo} and captured to ${Config.PROCESSED_EXCEL_PATH}`)
}
}
