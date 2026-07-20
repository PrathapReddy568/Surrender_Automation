import { Page, Locator, expect } from "@playwright/test";
import { Config } from "../Config/Config";
import path from "node:path";
import { ExcelWriter } from "../Utils/ExcelWriteProposal";

export class PayProcess {

    page: Page;
    login: Locator;
    Uname: Locator;
    Pword: Locator;
    Menu: Locator;
    PayOuts: Locator;
    Server: Locator;
    SelectPayOut: Locator;
    ProcessPayOut: Locator;
    ProcessStatus: Locator;
    ReverseFeedUpload: Locator;

    constructor(page: Page) {

        this.page = page;
        this.Uname = page.locator('#UserName');
        this.Pword = page.locator('#Password');
        this.login = page.getByText('Login');
        this.Menu = page.locator('#openSidebarBtn');
        this.PayOuts = page.getByRole('link', { name: 'Payouts' });
        this.Server = page.locator('#SelectedDBServer');
        this.SelectPayOut = page.locator('#SelectedActionItemId');
        this.ProcessPayOut = page.getByText('Process Payout',{ exact: true });
        this.ProcessStatus = page.locator("//*[@id='metaStatus']");
        this.ReverseFeedUpload = page.locator("//*[@id='ReverseFeedFile']");
    }
//Login once  using 'Login' method & process multiple steps using 'BatchIDGen' function.

    async Login(UserName: string,Password: string) {
        await this.page.goto(Config.DEPLOY_URL);
        await this.Uname.fill(UserName);
        await this.Pword.fill(Password);
        await this.login.click();
        await this.Menu.click();
        await this.PayOuts.click();
    }

    async BatchIDGen(Server: string,PayOuts: string) {
        await this.Server.selectOption(Server);
        await this.SelectPayOut.selectOption(PayOuts);
//Reverse Feed file upload if Condition.     
        if(PayOuts === 'HDFC reverse feed upload'){
            const FeedFile = path.join(__dirname,"../TestData/ReverseFeed.xlsx");
                await this.ReverseFeedUpload.setInputFiles(FeedFile);
                await this.page.waitForTimeout(3000);
                console.log("Reverse Feed File Uploaded")
            }
        await this.page.waitForTimeout(3000);    
        await this.ProcessPayOut.click();
        await this.page.waitForTimeout(3000);
        await expect.poll(async () => (await this.ProcessStatus.textContent())?.trim(),{ timeout: 300000 }).toMatch(/Completed|Failed/);
const status =(await this.ProcessStatus.textContent())?.trim();

console.log(`Final Status-${PayOuts}: ${status}`);

const excelPath = path.join(__dirname,'..','TestData','SurrenderProcessed.xlsx');
                    ExcelWriter.SurrnederWrite(excelPath,'PaymentProcess',PayOuts,status);
            await this.page.waitForTimeout(7000);
        await this.page.screenshot({path: `Screenshots/PaymentProcess/${PayOuts}_${status}.png`});
        await this.page.waitForTimeout(3000);
    }

}