/* This script basically covers DO login upto Policy search.
    here we also taking the screenshots for which policy is not eligible for surrender 
    / already surrender request saved/submited.
    returning the true/false value & passing those to "Surrender.spec.ts" where based on Return execution terminats
*/
import { expect, Page }     from "@playwright/test";
import { ExcelWriter }      from "../Utils/ExcelWriteProposal-Traditional";
import path                 from "node:path";
import { Config }           from "../Config/Config";



export class Surrender{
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
    

    constructor(page:Page){
        this.page =         page;
        this.UName =        page.locator('#customInputUsername')
        this.Pword =        page.locator('#customInputPassword')
        this.Login =        page.locator('#login')
//Surrender Process
        this.menu =         page.locator("button:has(.anticon-menu)").first();
        this.Transactions = page.getByRole('link',{name:'TRANSACTIONS'})
        this.PolicyServices=page.getByRole('link',{name:'POLICY SERVICES'})
        this.Payouts =      page.getByRole('link',{name:'PAYOUTS'}).nth(0)
        this.SurrenderProcess = page.getByRole('link',{name:'SURRENDER DISCONTINUANCE REQUEST'})
        this.NewRequest =   page.getByText('Create New Request',{exact:true})
        this.enterPolicyNo= page.locator('div.float-label').filter({ hasText: 'Search By' }).locator('input');
        this.search =       page.locator("//button[@id='undefinedsearchButton']")
        this.alert =        page.locator("//div[@role='alert']")
        this.alertmsg =     page.locator("//div[@class='Toastify__toast-body']");
        this.dismissAlert = page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")
    }
async SELogin(Uname:string,Password:string){

    await this.page.goto(Config.BASE_URL,{waitUntil:"domcontentloaded"});
    await this.UName.fill(Uname);
    await this.Pword.fill(Password);
    await this.page.pause(); // Pause the execution to enter the Captcha manually
    await this.Login.click();
}
async SurrnederProcess(PolicyNo:string){
    console.log("Logged in to DO user")
    await this.menu.click();
    await this.Transactions.click();
    await this.PolicyServices.click();
    await this.Payouts.click();
    await this.SurrenderProcess.click();
    await this.NewRequest.click();
    await this.enterPolicyNo.fill(PolicyNo)
    await this.search.click();
    await this.page.waitForLoadState('networkidle');
    const surrendernoteligible =  await this.alert.isVisible();

// If statement to handle the cases which is not eligible for surrender / already surrender request saved/submited  
    if(surrendernoteligible){ 
        //const alertMessage = await this.alert.innerText();
        const alertmsg = await this.alertmsg.innerText();
        await this.page.screenshot({path: path.join(Config.Surrender_SCREENSHOT_PATH, `${alertmsg}_${PolicyNo}.png`)});      
        console.log("Screenshot saved to:",Config.Surrender_SCREENSHOT_PATH );
        ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Eligible',PolicyNo,alertmsg);
        console.log(`Policy No ${PolicyNo} is not eligible for surrender & Data saved to Excel file - ${Config.PROCESSED_EXCEL_PATH}`);
        await this.page.waitForTimeout(3000);   
        await this.dismissAlert.click();
      return true;
    } return false;
        
}

}