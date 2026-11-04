import{Page,expect}         from '@playwright/test';
import { ExcelWriter }      from '../Utils/ExcelWriteProposal';
import path                 from 'node:path';
import { Config }           from '../Config/Config';
export class QCcomplete{
    page: Page;
    Uname:          import("playwright-core").Locator;
    Password:       import("playwright-core").Locator;
    LoginBtn:       import("playwright-core").Locator;
    menu:           import("playwright-core").Locator;
    Transactions:   import("playwright-core").Locator;
    PolicyServices: import("playwright-core").Locator;
    Payouts:        import("playwright-core").Locator;
    SurrenderProcess:import("playwright-core").Locator;
    PolicySearch:   import("playwright-core").Locator;
    PolicySearch1:  import("playwright-core").Locator;
    SearchBtn:      import("playwright-core").Locator;
    viewIcon:       import("playwright-core").Locator;
    View:           import("playwright-core").Locator;
    DORemarks:      import("playwright-core").Locator;
    DORemarks1:     import("playwright-core").Locator;
    QCcomplete:     import("playwright-core").Locator;
    QCcomplete1:    import("playwright-core").Locator;
    NoDataFound:    import("playwright-core").Locator;
    SelectMonth:    import("playwright-core").Locator;
    Searchmonth:    import("playwright-core").Locator;
    alert: import("playwright-core").Locator;
    alertmsg: import("playwright-core").Locator;
    dismissAlert: import("playwright-core").Locator;

    constructor(page:Page){
        this.page=page;
        this.Uname =            page.locator('#customInputUsername');
        this.Password =         page.locator('#customInputPassword');
        this.LoginBtn =         page.locator('#login');
        this.menu =             page.locator("button:has(.anticon-menu)").first();
        this.Transactions =     page.getByRole('link',{name:'TRANSACTIONS'})
        this.PolicyServices =   page.getByRole('link',{name:'POLICY SERVICES'})
        this.Payouts =          page.getByRole('link',{name:'PAYOUTS'}).nth(0)
        this.SurrenderProcess = page.getByRole('link',{name:'SURRENDER DISCONTINUANCE REQUEST'})
        this.PolicySearch =     page.locator('th',{hasText:'Policy Number'}).locator('span.ant-dropdown-trigger.ant-table-filter-trigger')
        this.PolicySearch1 =    page.locator('div.float-label').filter({ hasText: 'Search Policy Number' }).locator('input');
        this.SearchBtn =        page.getByRole('button', { name: 'Search' }).nth(8);
        this.NoDataFound =      page.locator("//div[@class='ant-empty-description']");
        this.viewIcon =         page.locator("//span[@class='anticon anticon-eye mx-4']");
        this.View =             page.locator('tr').locator('td').filter({has:this.viewIcon})
        this.DORemarks =        page.getByText('DO Remarks',{exact:true});
        this.DORemarks1 =       page.locator('div.float-label').filter({ hasText: 'Remarks' }).locator('textarea');
        this.QCcomplete =       page.getByText('QC Completed',{exact:true});
        this.QCcomplete1 =      page.locator('button').filter({hasText:'Yes'});
        this.SelectMonth =      page.locator('.ant-picker-input').locator('input')
        this.Searchmonth =      page.locator("button").filter({ hasText: "Search" });
        this.alert =            page.locator("//div[@role='alert']")
        this.alertmsg =         page.locator("//div[@class='Toastify__toast-body']");
        this.dismissAlert =     page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")
    }
async Login(UserName:any,Password:any){
    await this.page.goto(Config.BASE_URL);
    await this.page.waitForLoadState('networkidle');
    await this.Uname.fill(UserName);
    await this.Password.fill(Password);
    await this.page.pause();
    await this.LoginBtn.click();
    await this.menu.click();
    await this.Transactions.click();
    await this.PolicyServices.click();
    await this.Payouts.click();
    await this.SurrenderProcess.click();
    await this.page.waitForLoadState('networkidle');
    console.log("QC Logged in");
}

async QCprocess(PolicyNo:any,DORemarks:any,SelectMonth:any){
    if(SelectMonth!== undefined){
    await this.SelectMonth.fill(SelectMonth);
    await this.Searchmonth.click();
    await this.page.waitForTimeout(10000);
    await this.Searchmonth.click();
    await this.page.waitForTimeout(5000);
    await this.page.waitForLoadState('networkidle');
        const NoData1 = await this.NoDataFound.isVisible();
    if(NoData1){
        console.log(`No data available in selected month - ${SelectMonth}`);
        return;
}
}
    await this.PolicySearch.click();
    await this.PolicySearch1.fill(PolicyNo);
    await this.SearchBtn.click();
    
    const NoData = await this.NoDataFound.isVisible();
    if(NoData){
        const NoData = await this.NoDataFound.innerText();
        await this.page.screenshot({path:path.join(Config.QC_SCREENSHOT_PATH,`${NoData}_${PolicyNo}.png`)});
        console.log("Screenshot saved to:",Config.QC_SCREENSHOT_PATH );
        
        ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'QCeligible',PolicyNo,NoData,NoData);
        console.log("QC data not available & Data Saved to:",Config.PROCESSED_EXCEL_PATH);                   
        await this.page.waitForTimeout(3000);    
    }else{

    await this.View.click();
    await this.page.waitForLoadState('networkidle');
    await this.DORemarks.click();
    await this.DORemarks1.fill(DORemarks);
    await this.QCcomplete.click();
    await this.page.screenshot({path: path.join(Config.QC_SCREENSHOT_PATH,`${PolicyNo}.png`)});
    console.log("Screenshot shot saved to:",Config.QC_SCREENSHOT_PATH );
    await this.QCcomplete1.click();
    const Validations =  await this.alert.isVisible();
    if(Validations){
            const alrMsg = await this.alertmsg.innerText();
            console.log(alrMsg);
            if(!alrMsg?.includes('Request saved successfully')){
                ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'QCeligible',PolicyNo,alrMsg,alrMsg);
                await this.page.screenshot({path: path.join(Config.QC_SCREENSHOT_PATH,`${PolicyNo}.png`)});
                console.log("Screenshot shot saved to:",Config.QC_SCREENSHOT_PATH );
                await this.dismissAlert.click();
                console.log(`QC not Completed for ${PolicyNo} & Data Saved to :`,Config.PROCESSED_EXCEL_PATH);  
                return;
            }else{
                const Data = "QC Completed"
ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'QCeligible',PolicyNo,Data,Data);
    console.log(`QC Completed for ${PolicyNo} & Data Saved to :`,Config.PROCESSED_EXCEL_PATH);    
    }
    
    
}
}}}