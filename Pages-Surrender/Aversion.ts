import{Page}                    from '@playwright/test'
import path                     from 'node:path';
import { pathToFileURL }        from 'node:url';
import { ExcelWriter }          from '../Utils/ExcelWriteProposal';
import { Surrender_Download }   from '../Utils/QuoteDownload';
import { Config }               from '../Config/Config';


export class Aversion{
    page: Page;
    UName:          import("playwright-core").Locator;
    Pword:          import("playwright-core").Locator;
    Login:          import("playwright-core").Locator;
    menu:           import("playwright-core").Locator;
    PolicyServices: import("playwright-core").Locator;
    Payouts:        import("playwright-core").Locator;
    Avers:          import("playwright-core").Locator;
    PolicySearch:   import("playwright-core").Locator;
    PolicySearch1:  import("playwright-core").Locator;
    SearchBtn:      import("playwright-core").Locator;
    Transactions:   import("playwright-core").Locator;
    NoDataFound:    import("playwright-core").Locator;
    QuoteDownload:  import("playwright-core").Locator;
    alert:          import("playwright-core").Locator;
    alertmsg:       import("playwright-core").Locator;
    dismissAlert:   import("playwright-core").Locator;
    Query:          import("playwright-core").Locator;
    Request:        import("playwright-core").Locator;
    Edit:           import("playwright-core").Locator;
    Status:         import("playwright-core").Locator;
    Remarks:        import("playwright-core").Locator;
    Submit:         import("playwright-core").Locator;
    //Dynamic Locator ,declare it as a class property
    Reason = (reason: string) => this.page.locator('.rc-virtual-list-holder').getByText(reason, { exact: true });
    Consentmethod:  import("playwright-core").Locator;
    ConsentUpload:  import("playwright-core").Locator;
    Upload:         import("playwright-core").Locator;
    vendor:         import("playwright-core").Locator;
    Vendor1:        import("playwright-core").Locator;
    Subvendor:      import("playwright-core").Locator;
    Subvendor1:     import("playwright-core").Locator;

    constructor(page:Page){
        this.page = page;
        this.UName =        page.locator('#customInputUsername')
        this.Pword =        page.locator('#customInputPassword')
        this.Login =        page.locator('#login')
        this.menu =         page.locator("button:has(.anticon-menu)").first();
        this.Transactions=  page.getByRole('link',{name:'TRANSACTIONS'})
        this.PolicyServices=page.getByRole('link',{name:'POLICY SERVICES'})
        this.Payouts =      page.getByRole('link',{name:'PAYOUTS'}).nth(0)
        this.Avers =        page.getByRole('link',{name:'SURRENDER AVERSION'});
        this.Query =        page.getByText('Query',{exact:true});
        this.Request =      page.getByText('Request',{exact:true});
        this.PolicySearch = page.locator('th',{hasText:'Policy No'}).locator('.ant-dropdown-trigger.ant-table-filter-trigger');
        this.PolicySearch1= page.locator("//label[normalize-space()='Search Policy No']/preceding-sibling::div//input");
        this.SearchBtn =    page.locator("//button[.//span[normalize-space()='Search']]");
        this.NoDataFound =  page.locator("//div[@class='ant-empty-description']");
       //Quotation download
        this.QuoteDownload= page.locator("//button[contains(@class,'QuotationBtn')]");
        this.alert =        page.locator("//div[@role='alert']")
        this.alertmsg =     page.locator("//div[@class='Toastify__toast-body']");
        this.dismissAlert = page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")
        this.Edit =         page.locator("//button[contains(@class,'add_btn_save')]");
        this.Status =       page.locator("//label[normalize-space()='Status']/preceding-sibling::div//div[contains(@class,'ant-select')]").nth(0);
        //Convinced
        this.Consentmethod= page.locator('td', {has: page.locator('label', { hasText: 'Consent Method' })}).locator('.ant-select-selection-item');
        this.ConsentUpload= page.locator('div').locator('[title="Upload Doc"]');
        this.Upload =       page.locator("//input[@accept='.tif,.tiff,.jpg,.jpeg,.pdf,.png,.bmp']");
        //Premium Financing
        this.vendor =       page.locator('td', {has: page.locator('label',{ hasText:'Vendor'})}).locator('.ant-select-selection-item').nth(0);
        this.Vendor1 =      page.locator('div').locator('[title="Briezi"]');
        this.Subvendor =    page.locator('td', {has: page.locator('label', { hasText: 'Sub Vendor' })}).locator('.ant-select-selection-item');
        this.Subvendor1 =   page.locator('div').locator('[title="RADIANT EQUITY MANAGEMENT PRIVATE LIMITED"]');

        this.Remarks =      page.locator("//label[normalize-space()='Remarks']/preceding-sibling::div//textarea");
        this.Submit =       page.locator("button.add_btn_save");
    
    }
async AvrLogin(UserName:any,Password:any){
    await this.page.        goto(Config.BASE_URL);
    await this.page.waitForLoadState('networkidle');
    await this.UName.       fill(UserName);
    await this.Pword.       fill(Password);
    await this.page.        pause();
    await this.Login.       click();
    console.log('Aversion User logged in')
    await this.menu.        click();
    await this.Transactions.click();
    await this.PolicyServices.click();
    await this.Payouts.     click();
    await this.Avers.       click();  
    await this.page.waitForTimeout(15000)
    await this.Query.       click();
    await this.page.waitForLoadState('networkidle');
    await this.Request.     click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(15000)
}
async AvrProcess(PolicyNo:any,reason:any,Remarks:any,Quote:any,value:any){

    await this.PolicySearch.    click();
    await this.PolicySearch1.   fill(PolicyNo);
    await this.SearchBtn.       click();
    
    const NoData = await this.NoDataFound.isVisible();
        if(NoData){
            const NoData = await this.NoDataFound.innerText();
            await this.page.screenshot({path: path.join(Config.Aversion_SCREENSHOT_PATH, `${NoData}_${PolicyNo}.png`)});
            console.log("Srennshot saved to:",Config.Aversion_SCREENSHOT_PATH);

            ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Aversion',PolicyNo,NoData);
            console.log("Aversion data not available & Data Saved to:",Config.PROCESSED_EXCEL_PATH)
            await this.page.waitForTimeout(3000);   
            return; 
        }

    // Quote download method we are calling
   await Surrender_Download.Quote_download(this.page,Quote,this.QuoteDownload,PolicyNo,value);
   //'Value' parameter given, in future if required we can donwload the other documents also.
    
    await this.Edit.    click();
    await this.Status.  click();
    //Dynamic Locator - await this.Reason(reason).click();
    switch (reason) {
        case "Not Convinced":
    await this.Reason(reason).click();          
            break;

        case "Convinced":
    await this.Reason(reason).click();
    await this.Consentmethod.click();
    await this.ConsentUpload.click();
    const ConsentLetter = path.join(__dirname,"../TestData/Photo.jpg");
    await this.Upload.setInputFiles(ConsentLetter);
            break;

        case "Not Contactable":
    await this.Reason(reason).click();              
            break;
        case "Premium Financing":
    await this.Reason(reason).click();              
    await this.vendor.click();
    await this.Vendor1.click();
    await this.Consentmethod.click();
    await this.ConsentUpload.click();
    const ConsentLetter1 = path.join(__dirname,"../TestData/Photo.jpg");
    await this.Upload.setInputFiles(ConsentLetter1);
    await this.Subvendor.click();
    await this.Subvendor1.click();
            break;

        default:
    
            break;
    }
    await this.Remarks.fill(Remarks);
    try{
    const responsePromise =  this.page.waitForResponse(response =>
            response.url().includes("UpdateAVersionTracker") &&
            response.request().method() === "POST");

    await this.Submit.click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(3000);
    const response = await responsePromise;
    if (response.ok()) {
    const Data = "Aversion Submitted"
    ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Aversion',PolicyNo,Data,Data);
    console.log(`Aversion Completed for ${PolicyNo} & Data Saved to :`,Config.PROCESSED_EXCEL_PATH);    
    }
    else{ 
    const Data = `API Failed (${response.status()})`;
    ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Aversion',PolicyNo,Data,Data);
    console.log(`Aversion Not Completed for ${PolicyNo} & Data Saved to :`,Config.PROCESSED_EXCEL_PATH);    
    }
    }
    catch(error){
    const Data = "Aversion not Submitted"
    ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Aversion',PolicyNo,Data,Data);
    console.log(`Aversion not Completed for ${PolicyNo} & Data Saved to :`,Config.PROCESSED_EXCEL_PATH);  

    }
    }
}
