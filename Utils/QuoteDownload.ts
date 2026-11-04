import { Page, Locator, Response } from "@playwright/test";
import fs from "fs";
import { Config } from "../Config/Config";
import { ExcelWriter } from "./ExcelWriteProposal-Traditional";
import path from "path";

export class Surrender_Download {

    static async Quote_download(page: Page,Quote: string,QuoteDownload: Locator,PolicyNo: string,value: string): Promise<string> {
        
if (Quote?.trim().toUpperCase() !== "YES") {    
return "Quote Download selected as 'NO' ";
}
        const responsePromise = page.waitForResponse(
            (response: Response) =>(
                //checks for Surrender quote response url and status code
                response.url().includes("DocumentGenerationContoller/DownloadDoc") 
                //checks for Non-Surrender quote response url and status code
            ||  response.url().includes("DocumentGenerationContoller/DefaultDownloadDoc") 
            )&&
                response.status() === 200 &&
                response.request().method() === "POST");
      
        await QuoteDownload.click();
        try {
            const ValidationMsg = page.locator("//div[@class='Toastify__toast-body']");
            const AltDismiss = page.locator("//button[@class='Toastify__close-button Toastify__close-button--light']")
            await ValidationMsg.waitFor({state: "visible",timeout: 60000});
            const msg = await ValidationMsg.textContent();
            console.log(`Unable To Download_${value}_${PolicyNo}_Error Message: ${msg}`);
            ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Query',PolicyNo,msg);
            await page.screenshot({path: path.join(Config.quote_SCREENSHOT_PATH, `${value}_${PolicyNo}.png`)});
            console.log(`Screenshot saved in '${Config.quote_SCREENSHOT_PATH}' folder for ${value}_${PolicyNo}`);
            await AltDismiss.click();
            return `Download Failed - ${msg}`;
            
        } catch {        
    
        const response = await responsePromise;
        const pdfBase64 = await response.text();
        fs.writeFileSync(`${Config.Quote_Download_Path}/${PolicyNo}_${value}.pdf`,Buffer.from(pdfBase64, "base64"));
        const msg = `Quote Downloaded for ${PolicyNo}`;
        console.log(msg);    
        ExcelWriter.SurrnederWrite(Config.PROCESSED_EXCEL_PATH,'Query',PolicyNo,msg);
        console.log(`Quote Saved to '${Config.Quote_Download_Path}' ${PolicyNo}`);
        return 'Quote Downloaded'

        }
    }
}
