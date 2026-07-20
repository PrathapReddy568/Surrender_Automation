import { Page,expect } from "@playwright/test";
import { Config } from "../Config/Config";
import path from "path";
import { ExcelWriter } from "../Utils/ExcelWriteProposal";

export class FRclose{
page: Page;
    UName: import("playwright-core").Locator;
    Pword: import("playwright-core").Locator;
    Login: import("playwright-core").Locator;
    menu: import("playwright-core").Locator;
    Transactions: import("playwright-core").Locator;
    PolicyServices: import("playwright-core").Locator;
    Payouts: import("playwright-core").Locator;
    SurrenderProcess: import("playwright-core").Locator;
    SelectMonth: import("playwright-core").Locator;
    PolicySearch: import("playwright-core").Locator;
    Searchmonth: import("playwright-core").Locator;
    SearchBtn: import("playwright-core").Locator;
    NoDataFound: import("playwright-core").Locator;
    PolicySearch1: any;
    Open: import("playwright-core").Locator;
    Open1: import("playwright-core").Locator;
    Remarks: import("playwright-core").Locator;
    status: import("playwright-core").Locator;
    Resolved: import("playwright-core").Locator;
    upload: import("playwright-core").Locator;
    Save: import("playwright-core").Locator;
    Resolved1: import("playwright-core").Locator;
    Closed: import("playwright-core").Locator;

constructor(page:Page){
this.page=page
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
this.Open = page.getByText('Open',{exact:true});
this.Open1 = page.locator('td').filter({hasText:'Open'});
this.Remarks = page.locator('td').locator("//input[@type='text']");
this.status = page.locator('td').locator(".ant-select-selector");
this.Resolved = page.locator('.ant-select-item.ant-select-item-option').filter({hasText:'Resolved'});
this.upload = page.locator('td').locator("//input[@name='file']");
this.Save = page.getByRole("button",{name:'save'});
this.Resolved1 = page.locator('td').filter({hasText:'Resolved'}).nth(1);
this.Closed = page.locator('.ant-select-item.ant-select-item-option').filter({hasText:'Closed'});
}

async FRResolve(UserName:any,Password:any,SelectMonth:any,PolicyNo:any){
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
        //if condition for handling the selection of months
        if(SelectMonth!== undefined){
        await this.SelectMonth.fill(SelectMonth);
        //await this.page.keyboard.press('Tab');
        await this.page.waitForTimeout(5000)
        await this.Searchmonth.click();
        await this.page.waitForTimeout(7000)
        await this.Searchmonth.click();
        await this.page.waitForLoadState('networkidle');
        }
        await this.PolicySearch.click();
        await this.PolicySearch1.fill(PolicyNo);
        await this.SearchBtn.click();
        const NoData = await this.NoDataFound.isVisible();
                if(NoData){
                    const NoData = await this.NoDataFound.innerText();
                    await this.page.screenshot({path: `Screenshots/FRclose/${NoData}.png`});
                    const excelPath = path.join(__dirname,'..','TestData','FRdetails.xlsx');
                                        ExcelWriter.SurrnederWrite(excelPath,'FRcloseDetails',PolicyNo,NoData);
                                await this.page.waitForTimeout(3000);   
                                return; 
                }
        await this.Resolved1.click();
        await this.status.click();
        await this.Closed.click();
        try{
        await this.Save.click();
        console.log("FR Closed")
        }catch(error){
            await this.page.screenshot({path: `Screenshots/FRclose/${PolicyNo}.png`});
            console.log("FR not Closed facing issue while Save/Closed: Refer screenshot at Screenshots/FRclose/")
            return;
        }
}
}
