import { expect,Page,Response } from "@playwright/test";
import path                     from "node:path";
import { Config }               from "../Config/Config";
import { ExcelWriter } from "../Utils/ExcelWriteProposal-Traditional";

export class TransReport{
page: Page;
    ClickHere:              import("playwright-core").Locator;
    UserName:               import("playwright-core").Locator;
    Pword:                  import("playwright-core").Locator;
    LoginButton:            import("playwright-core").Locator;
    Reports:                import("playwright-core").Locator;
    AccountReports:         import("playwright-core").Locator;
    policyWiseTransReport:  import("playwright-core").Locator;
    policyNo:               import("playwright-core").Locator;
    FromDate:               import("playwright-core").Locator;
    ToDate:                 import("playwright-core").Locator;
    ReportName:             import("playwright-core").Locator;
    Generate:               import("playwright-core").Locator;
    ReportTry:              import("playwright-core").Locator;
    Close:                  import("playwright-core").Locator;


constructor(page:Page){
this.page = page;
    this.ClickHere =            page.locator("//td[@id='lblClick']");
    this.UserName =             page.locator("//input[@id='txtUserID']");
    this.Pword =                page.locator("//input[@id='txtPwd']");
    this.LoginButton =          page.locator("//input[@id='btLogin']");

    this.Reports =              page.locator("//td[@id='dm0m0i5tdT']");
    this.AccountReports =       page.locator("//td[@id='dm0m13i5tdT']");
    this.policyWiseTransReport= page.locator("//input[@name ='dgReportList$ctl10$ctl00']");
    this.policyNo =             page.locator("//input[@id='txtPolicy']");
    this.FromDate =             page.locator("//input[@id='UcFromDate_dateInput']");
    this.ToDate =               page.locator("//input[@id='UctoDate_dateInput']");
    this.ReportName =           page.locator("//input[@id='txtRepName']");
    this.Generate =             page.locator("//input[@id='btnShow']");
    this.ReportTry =            page.locator("//a[@id='LbtnRepTray']");
    this.Close =                page.locator("//input[@id='btnClose']");
}
async Login(UserName:string,Password:string){
await this.page.        goto(Config.ShriLife_URL);
await this.ClickHere.   click();
await this.UserName.    fill(UserName);
await this.Pword.       fill(Password);
await this.page.        pause();
await this.LoginButton. click();

}
async ReportSpool(PolicyNo:any,FromDt:any,Todate:any,FileName:any){
    await this.Reports.                   click();
    await this.AccountReports.            click();
    await this.policyWiseTransReport.     click();
    await this.policyNo.                  fill(PolicyNo);
    await this.FromDate.                  fill(FromDt);
    await this.ToDate.                    click();
    await this.page.waitForLoadState("networkidle");
    await this.ToDate.                    fill(Todate);
    await this.ReportName.                fill(FileName);
    //Alert Handling
    const [dialog] = await Promise.all([this.page.waitForEvent('dialog'),this.Generate.click()]);
console.log(`${FileName}_${dialog.message()}`);
if (dialog.message().includes('already')) {
 await dialog.accept();
 await this.Close.click();
 const Status = `PolicyWiseTransReport for ${PolicyNo} already exists`;
 console.log(Status);
 ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Accounts',PolicyNo,Status);
    return;
}
await dialog.accept();
await this.Close.click();
//PopUp handling

const [popup] = await Promise.all([this.page.waitForEvent('popup'),this.ReportTry.click()]);
//Verifying whether report is getting downloaded or not  

const statusCell = popup.locator("//td[@style='width: 100px; border: 0px solid White;']").nth(0);
const refreshLink = popup.locator("//a[@class='cellText']");
await expect.poll(async () => {await refreshLink.click();
    // Wait for the page/request to complete
    await popup.waitForLoadState('networkidle');
    // or wait for the specific API response if clicking Refresh makes an API call
    const status = (await statusCell.textContent())?.trim();
    console.log(`AccReport Status: ${status}`);
    return status;},
  {
    timeout: 300000,
    intervals: [5000] //Refresh every 5 sec
  }
).toMatch(/Generated/);

    const content =  (await popup.locator("//td[@style='width: 100px; border: 0px solid White;']").nth(0).textContent())?.trim();
    console.log(`Accounts_${content}`);
    const DownloadPromise = popup.waitForEvent('download');
    const [viewPopup] = await Promise.all([popup.waitForEvent('popup'),popup.locator("//a[@target='_blank']").nth(0).click()]);
    //await popup.locator("//a[@target='_blank']").nth(0).click();
    const download = await DownloadPromise;
    await download.saveAs(`${Config.Acc_Download_Path}/${PolicyNo}_PolicyWisereport.xlsx`)  
    //await download.saveAs(`${Config.Acc_D_PATH}/${PolicyNo}_PolicyWisereport.xlsx`)
    ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Accounts',PolicyNo,content);
    await viewPopup.close();
    await popup.close();
    console.log(`Policy Wise transaction report downloaded in '${Config.Acc_Download_Path}' folder`);

}
}