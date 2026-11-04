/* This script basically covers DO login upto Policy search.
    here we also taking the screenshots for which policy is not eligible for surrender */
import { expect, Page }         from "@playwright/test";
import path                     from "node:path";
import { Config }               from '../Config/Config.ts';
import { ExcelWriter }          from "../Utils/ExcelWriteProposal.ts";
import { Surrender_Download }   from "../Utils/QuoteDownload.ts";

export class Query{
    page: Page;
    UName:          import("playwright-core").Locator;
    Pword:          import("playwright-core").Locator;
    Login:          import("playwright-core").Locator;
    menu:           import("playwright-core").Locator;
    Transactions:   import("playwright-core").Locator;
    PolicyServices: import("playwright-core").Locator;
    Payouts:        import("playwright-core").Locator;
    SurrenderProcess:import("playwright-core").Locator;
    NewRequest:     import("playwright-core").Locator;
    enterPolicyNo:  import("playwright-core").Locator;
    search:         import("playwright-core").Locator;
    alert:          import("playwright-core").Locator;
    alertmsg:       import("playwright-core").Locator;
    dismissAlert:   import("playwright-core").Locator;
    Query:          import("playwright-core").Locator;
    downloads:      import("playwright-core").Locator;
    downloadDropdown:import("playwright-core").Locator;
    QuoteDownload:  import("playwright-core").Locator;

    //Dynamic Locator ,declare it as a class property
    
    Value = (value: string) => this.page.locator("//div[@class='rc-virtual-list-holder-inner']").getByText(value, { exact: true });
    close: import("playwright-core").Locator;
    

    constructor(page:Page){
        this.page = page;
        this.UName =        page.locator('#customInputUsername')
        this.Pword =        page.locator('#customInputPassword')
        this.Login =        page.locator('#login')
//Surrender Process
        this.menu =         page.locator("button:has(.anticon-menu)").first();
        this.Transactions = page.getByRole('link',{name:'TRANSACTIONS'})
        this.PolicyServices=page.getByRole('link',{name:'POLICY SERVICES'})
        this.Payouts =      page.getByRole('link',{name:'PAYOUTS'}).nth(0)
        this.SurrenderProcess=page.getByRole('link',{name:'SURRENDER DISCONTINUANCE REQUEST'})
        this.NewRequest =   page.getByText('Create New Request',{exact:true})
        this.Query =        page.locator("//input[@class='ant-radio-input']").nth(0);
        this.enterPolicyNo =page.locator('div.float-label').filter({ hasText: 'Search By' }).locator('input');
        this.search =       page.locator("//button[@id='undefinedsearchButton']")
        this.alert =        page.locator("//div[@role='alert']")
        this.alertmsg =     page.locator("//div[@class='Toastify__toast-body']");
        this.dismissAlert = page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")
        this.downloads =    page.getByText('Downloads',{exact:true});
        this.downloadDropdown=page.locator("//div[contains(@class,'float-label')]").filter({ hasText: 'Downloads' }).locator(".ant-select");
        //this.DropdownValue = page.locator("//div[@class='rc-virtual-list-holder-inner']").getByText('Surrender Quotation',{exact: true});
       
        this.QuoteDownload= page.locator("//button[@type='button']").filter({hasText:'Download'});
        this.close =        page.locator("//button[@type='button']").filter({hasText:'Close'});

    }
async SELogin(Uname:string,Password:string){

    await this.page.            goto(Config.BASE_URL,{waitUntil:"domcontentloaded"});
    await this.UName.           fill(Uname);
    await this.Pword.           fill(Password);
    await this.page.            pause(); // Pause the execution to enter the Captcha manually
    await this.Login.           click();
}
async QueryProcess(PolicyNo:string,Quote:string,value:string){
    await this.menu.            click();
    await this.Transactions.    click();
    await this.PolicyServices.  click();
    await this.Payouts.         click();
    await this.SurrenderProcess.click();
    await this.NewRequest.      click();
    await this.Query.           click();
    await this.enterPolicyNo.   fill(PolicyNo)
    await this.search.          click();
    await this.page.waitForLoadState('networkidle');
    const surrendernoteligible =  await this.alert.isVisible();
// If statement to handle the cases which is not eligible for surrender / already surrender request saved/submited  
    if(surrendernoteligible){ // NN011809118349
        const alertmsg = await this.alertmsg.innerText();
        console.log(alertmsg)
        await this.page.screenshot({path: path.join(Config.quote_SCREENSHOT_PATH, `${alertmsg}_${PolicyNo}.png`)});
        console.log(`${PolicyNo} is not Eligible for Surrender ${alertmsg} && screenshot saved in '${Config.quote_SCREENSHOT_PATH}'`);
            ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Query',PolicyNo,alertmsg);
            await this.page.waitForTimeout(3000);   
        await this.dismissAlert.click();
    }
    else{
        await this.downloads.click();
        await this.downloadDropdown.click();
        await this.Value(value).click();

        await Surrender_Download.Quote_download(this.page,Quote,this.QuoteDownload,PolicyNo,value);
        
        await this.close.click();
    
            
    }
}

}