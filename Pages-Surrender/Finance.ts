import { Page }             from "@playwright/test";   
import { ExcelWriter }      from "../Utils/ExcelWriteProposal";
import path                 from "node:path";
import { Config }           from "../Config/Config";

export class FnA {
    page: Page;
    FNA:        import("playwright-core").Locator;
    UName:      import("playwright-core").Locator;
    Pword:      import("playwright-core").Locator;
    Login:      import("playwright-core").Locator;
    menu:       import("playwright-core").Locator;
    Transactions:import("playwright-core").Locator;
    PolicyServices: import("playwright-core").Locator;
    Payouts:    import("playwright-core").Locator;
    PayType:    import("playwright-core").Locator;
    TypeSurrender: import("playwright-core").Locator;
    FromDt:     import("playwright-core").Locator;
    Todate:     import("playwright-core").Locator;
    Search:     import("playwright-core").Locator;
    alert:      import("playwright-core").Locator;
    alertmsg:   import("playwright-core").Locator;
    dismissAlert: import("playwright-core").Locator;
    poliSearch: import("playwright-core").Locator;
    poli_Enter: import("playwright-core").Locator;
    Poli_Search:import("playwright-core").Locator;
    checkbox:   import("playwright-core").Locator;
    Verify:     import("playwright-core").Locator;
    NoDataFound:import("playwright-core").Locator;
    Remarks:    import("playwright-core").Locator;
    PaymentMode:import("playwright-core").Locator;
    AutoPayment:import("playwright-core").Locator;
    


    constructor(page:Page){
        this.page = page;
        this.UName = page.locator('#customInputUsername')
        this.Pword = page.locator('#customInputPassword')
        this.Login = page.locator('#login')
        this.menu = page.locator("button:has(.anticon-menu)").first();
        this.Transactions = page.getByRole('link',{name:'TRANSACTIONS'})
        this.PolicyServices = page.getByRole('link',{name:'POLICY SERVICES'})
        this.Payouts = page.getByRole('link',{name:'PAYOUTS'}).nth(0)
        this.FNA = page.getByRole('link',{name:'F&A PAYMENT APPROVAL'});
        this.PayType = page.locator('div.float-label.undefined').filter({hasText:'Payout Type'}).locator('.ant-select-content')
        
        this.TypeSurrender = page.getByText('Surrender',{exact:true});
        this.FromDt = page.locator('.ant-picker-input').locator("input[aria-invalid='false']").nth(0);
        this.Todate = page.locator('.ant-picker-input').locator("input[aria-invalid='false']").nth(1);
        this.Search = page.getByText('Search',{exact:true});
        this.alert =page.locator("//div[@role='alert']")
        this.alertmsg = page.locator("//div[@class='Toastify__toast-body']");
        this.dismissAlert = page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")
        this.poliSearch = page.locator('th',{hasText:'Policy No.'}).locator('.ant-dropdown-trigger.ant-table-filter-trigger')
        this.poli_Enter = page.locator('div.float-label').filter({ hasText: 'Search Policy No.' }).locator('input');
        this.Poli_Search = page.getByText('Search',{exact:true}).nth(1);
        this.NoDataFound = page.locator("//div[@class='ant-empty-description']");
        this.checkbox = page.locator('td').locator('.ant-checkbox-input').nth(1);
        this.Verify = page.locator('.verify-btn').filter({hasText:'Verify'}).locator('button');
        this.Remarks = page.locator('td').locator("//input[@type='text']").nth(0);
        this.PaymentMode = page.locator("#eligible-payment-fa-payment-dropdown-0").locator("xpath=ancestor::div[contains(@class,'ant-select-show-arrow')]");
        this.AutoPayment = page.locator(".ant-select-item.ant-select-item-option").filter({hasText:'Auto'});
        
    }
async FAlogin(UserName:any,Password:any,FromDt:any,Todate:any){
    await this.page.goto(Config.BASE_URL);
    
    await this.page.waitForLoadState('networkidle');
    await this.UName.fill(UserName)
    await this.Pword.fill(Password)
    await this.page.pause();
    await this.Login.click();
    await this.menu.click();
    await this.Transactions.click();
    await this.PolicyServices.click()
    await this.Payouts.click();
    await this.FNA.click();
    await this.PayType.click()
    await this.TypeSurrender.click();
    await this.FromDt.fill(FromDt);
    await this.page.keyboard.press('Tab');
    await this.Todate.fill(Todate);
    await this.page.keyboard.press('Tab');
    await this.Search.click();
    await this.page.waitForLoadState("networkidle");
//Here takes screenshot if policies are not available in selected date range.
    const FinanceNoData =  await this.alert.isVisible();
    if(FinanceNoData){ // 
            const alertmsg = await this.alertmsg.innerText();
            console.log(alertmsg)
            await this.page.screenshot({path: path.join(Config.Finance_SCREENSHOT_PATH,`${alertmsg}.png`)});
            console.log("Srennshot saved to:",Config.Finance_SCREENSHOT_PATH);
           
            ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Finance',alertmsg,alertmsg);
            console.log(`No Data available in selected date Range: ${FromDt} && ${Todate}  & data saved to :`,Config.PROCESSED_EXCEL_PATH)
                await this.page.waitForTimeout(3000);    
            await this.dismissAlert.click();
            return false; // will close the execution
    }
    return true;
}    

async FAprocess(PolicyNo:any,PayMode_NEFT:any,Remarks:any){    
    await this.poliSearch.click();
    await this.poli_Enter.fill(PolicyNo)
    await this.Poli_Search.click();
//here takes screenshot if policy no is not finding    
    const NoData = await this.NoDataFound.isVisible();
        console.log(NoData);
        if(NoData){
            const NoData = await this.NoDataFound.innerText();
            await this.page.screenshot({path: path.join(Config.Finance_SCREENSHOT_PATH, `${NoData}_${PolicyNo}.png`)});
                console.log("Srennshot saved to:",Config.Finance_SCREENSHOT_PATH);
            ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Finance',PolicyNo,NoData,NoData);
                console.log("Finance data not available & Data Saved to:",Config.PROCESSED_EXCEL_PATH)
                    await this.page.waitForTimeout(3000);   
            return; // will close the execution since no data found. 
        }

    await this.page.screenshot({path: path.join(Config.Finance_SCREENSHOT_PATH, `${PolicyNo}.png`)});
    await this.checkbox.click();
//If statement to handle the payOut modes
    const PayOut:string = PayMode_NEFT;
if(PayOut.toLowerCase()==='no'){
    await this.Remarks.fill(Remarks)
    
}else{
    await this.PaymentMode.click();
    await this.AutoPayment.click();
    await this.Remarks.fill(Remarks)
}
    //if Policy is unable to verify due to ULIP process not completed or any other reason will take screenshot
    
    try{
    const responsePromise =  this.page.waitForResponse(response =>
            response.url().includes("UpdateAllPayFADet") &&
            response.request().method() === "POST");
            await this.Verify.click();
    const response =  await responsePromise;
    const body = await response.json();

    if(body.ErrorCode==="200"&&body.ErrorMsg ==="Verified Successfully" ){
    ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Finance',PolicyNo,body.ErrorMsg,body.ErrorMsg);  
        console.log(`body.ErrorMsg : ${PolicyNo}`);
}
    console.log(body.ErrorMsg, PolicyNo);

    }catch{
    const Unableverify =  await this.alert.isVisible();
    if(Unableverify){
            const alertmsg = await this.alertmsg.innerText();
            await this.page.screenshot({path: path.join(Config.Finance_SCREENSHOT_PATH,`${alertmsg}_${PolicyNo}.png`)});
            console.log(`alertmsg : screenshot saved to`,Config.Finance_SCREENSHOT_PATH);         
                        ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Finance',PolicyNo,alertmsg,alertmsg);
                await this.page.waitForTimeout(3000);    
            await this.dismissAlert.click();
            return; // will close the execution
    }
    }


}
}