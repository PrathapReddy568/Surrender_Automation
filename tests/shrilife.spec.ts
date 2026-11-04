import{test,expect}     from '@playwright/test'
import { TransReport }  from '../Pages-Shrilife/PolicyWiseTrans';
import { Config }       from '../Config/Config';
import { ExcelUtils }   from '../Utils/ExcelUtils';

const filepath =    Config.EXCEL_PATH
const sheetname =  'AccountReport'

let AccData:any

try{
    // Read test data from the Excel sheet before creating any tests.
      AccData = ExcelUtils.GetExcelData(filepath, sheetname);
}
catch(error){
console.log('File Not found', filepath);
console.log(error);
}

test('ShrilifePolicyWiseTrans',async({page})=>{

const shrilife = new TransReport(page); 

await test.step('ShrilifeLogin',async()=>{
await shrilife.Login(AccData[0].UserName,AccData[0].Password);
})
for(const Data of AccData){
await test.step('PolicyWiseTransDownload',async()=>{
await shrilife.ReportSpool(Data.PolicyNo,Data.FromDt,Data.Todate,Data.FileName);

})
}

})