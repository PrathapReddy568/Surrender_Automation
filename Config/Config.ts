import dotenv from 'dotenv';
import path from 'node:path';

const env = process.env.TEST_ENV || 'uat';

/*here when Config file imported multiple times in Page.ts & test.spec.ts files then every time it .env file loads shows 
injecting env (0) from Env\.env.uat to avoid loading multiple times we use if condition where if Base URL is already loaded
 then it wont load the .env file again.*/

if (!process.env.BASE_URL) {
    dotenv.config({
        path: path.resolve(process.cwd(), 'Env', `.env.${env}`)
    });
}
console.log("TEST_ENV =", process.env.TEST_ENV);

export const Config = {

    BASE_URL: process.env.BASE_URL!,

    DEPLOY_URL: process.env.DEPLOY_URL!,

    ShriLife_URL: process.env.ShriLife_URL!,
    
    EXCEL_PATH: process.env.EXCEL_PATH!,
    
    ULIP_EXCEL_PATH : process.env.ULIP_EXCEL_PATH!,
    
    TRADITIONAL_EXCEL_PATH : process.env.TRADITIONAL_EXCEL_PATH!,

    PROCESSED_EXCEL_PATH : process.env.PROCESSED_EXCEL_PATH!,

    Surrender_SCREENSHOT_PATH: process.env.Surrender_SCREENSHOT_PATH!,

    QC_SCREENSHOT_PATH: process.env.QC_SCREENSHOT_PATH!,

    Aversion_SCREENSHOT_PATH: process.env.Aversion_SCREENSHOT_PATH!,

    Finance_SCREENSHOT_PATH:process.env.Finance_SCREENSHOT_PATH!,

    Payment_SCREENSHOT_PATH:process.env.Payment_SCREENSHOT_PATH!,

    quote_SCREENSHOT_PATH:process.env.quote_SCREENSHOT_PATH!,

    Acc_Download_Path:process.env.Acc_Download_Path!,

    Quote_Download_Path:process.env.Quote_Download_Path!,
};