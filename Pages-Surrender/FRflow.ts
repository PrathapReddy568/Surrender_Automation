import { Expect,Page } from "@playwright/test";
import path from "node:path";
import { ExcelWriter } from "../Utils/ExcelWriteProposal";
import { Config } from "../Config/Config";

export class FRflow {
page: Page;
    PolicySearch: import("playwright-core").Locator;
    PolicySearch1: import("playwright-core").Locator;
    SearchBtn: import("playwright-core").Locator;
    NoDataFound: import("playwright-core").Locator;
    edit: import("playwright-core").Locator;
    Requirements: import("playwright-core").Locator;
    RaiseFR: import("playwright-core").Locator;
    FRDetails: import("playwright-core").Locator;
    FRSubmit: import("playwright-core").Locator;
    UName: import("playwright-core").Locator;
    Pword: import("playwright-core").Locator;
    Login: import("playwright-core").Locator;
    menu: import("playwright-core").Locator;
    Transactions: import("playwright-core").Locator;
    PolicyServices: import("playwright-core").Locator;
    Payouts: import("playwright-core").Locator;
    SurrenderProcess: import("playwright-core").Locator;
    Save: import("playwright-core").Locator;
    SelectMonth: import("playwright-core").Locator;
    Searchmonth: import("playwright-core").Locator;

constructor(page:Page){
this.page = page
this.UName = page.locator('#customInputUsername')
this.Pword = page.locator('#customInputPassword')
this.Login = page.locator('#login')
//Surrender Process
this.menu = page.locator("//button[@class='ant-btn css-1m63z2v ant-btn-text ant-btn-color-default ant-btn-variant-text ant-btn-icon-only']")
this.Transactions = page.getByRole('link',{name:'TRANSACTIONS'})
this.PolicyServices = page.getByRole('link',{name:'POLICY SERVICES'})
this.Payouts = page.getByRole('link',{name:'PAYOUTS'}).nth(0)
this.SurrenderProcess = page.getByRole('link',{name:'SURRENDER DISCONTINUANCE REQUEST'})
this.SelectMonth = page.locator('.ant-picker-input').locator('input')
this.Searchmonth = page.locator('.ant-btn.css-1m63z2v.ant-btn-round.ant-btn-default.ant-btn-color-default.ant-btn-variant-outlined.custom-antd-button.undefined').nth(0)
this.PolicySearch = page.locator('th',{hasText:'Policy Number'}).locator('.ant-dropdown-trigger.ant-table-filter-trigger');
this.PolicySearch1 = page.locator("//input[@class='ant-input css-1m63z2v ant-input-outlined']");
this.SearchBtn = page.locator("//button[@class='ant-btn css-1m63z2v ant-btn-default ant-btn-color-default ant-btn-variant-outlined custom-antd-button undefined']").nth(0);
this.NoDataFound = page.locator("//div[@class='ant-empty-description']");
this.edit = page.locator('td').locator('.anticon.anticon-eye.mx-4');
this.Requirements = page.getByText('Requirement',{exact:true});
this.RaiseFR = page.locator('#surrender-entry-column-raise-fr-tooltip-button-0');
this.FRDetails = page.locator('.ant-input.css-1m63z2v.ant-input-outlined').nth(2);
this.FRSubmit = page.locator('.ant-btn.css-1m63z2v.ant-btn-round.ant-btn-default.ant-btn-color-default.ant-btn-variant-outlined.custom-antd-button.undefined').filter({hasText:'Submit'});
this.Save = page.locator('.ant-btn.css-1m63z2v.ant-btn-round.ant-btn-default.ant-btn-color-default.ant-btn-variant-outlined.custom-antd-button.undefined');

}
 async FRflowInDOsurrender(UserName:any,Password:any,SelectMonth:any,PolicyNo:any,FRDetails:any){
    await this.page.goto(Config.BASE_URL)
    await this.page.waitForLoadState('networkidle');
    await this.UName.fill(UserName)
    await this.Pword.fill(Password)
    await this.page.pause();
    await this.Login.click();
    await this.menu.click();
    await this.Transactions.click()
    await this.PolicyServices.click();
    await this.Payouts.click()
    await this.SurrenderProcess.click();
    console.log("Surrender Screen opened to raise the FR")
    //if condition for handling the selection of months
    if(SelectMonth!== undefined){
    await this.SelectMonth.fill(SelectMonth);
    //await this.page.keyboard.press('Tab');
    await this.Searchmonth.click();
    await this.Searchmonth.click();
    await this.page.waitForLoadState('networkidle');
    console.log("Given Month selected")
    }
    await this.PolicySearch.click();
    await this.PolicySearch1.fill(PolicyNo);
    await this.SearchBtn.click();
    const NoData = await this.NoDataFound.isVisible();
            if(NoData){
                const NoData = await this.NoDataFound.innerText();
                await this.page.screenshot({path: `Screenshots/FRraise/${NoData}.png`});
                const excelPath = path.join(__dirname,'..','TestData','FRDetails.xlsx');
                                    ExcelWriter.SurrnederWrite(excelPath,'FRRaiseDetails',PolicyNo,NoData);
                            await this.page.waitForTimeout(3000);   
            console.log("Given policy not available in selected month")
                            return; 
                        }
    const open = await this.page.locator('td').locator('.anticon.anticon-sync').filter({hasText:'Open'}).isVisible();
    if(open){
        console.log("Already Open FR is available");
        return;
    }
    await this.edit.click()
    await this.Requirements.click();
    await this.RaiseFR.click()
    await this.FRDetails.fill(FRDetails)
    await this.FRSubmit.click();
    await this.Save.click();
    console.log('FR Details Saved')

}

}




