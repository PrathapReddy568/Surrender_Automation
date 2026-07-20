import{test,expect,} from '@playwright/test'
import { FRflow } from '../Pages-Surrender/FRflow.js'
import { FRclose } from '../Pages-Surrender/FRclose.js'
import { Config } from '../Config/Config.js'
import { ExcelUtils } from '../Utils/ExcelUtils.js'

const filepath = Config.EXCEL_PATH
const sheetname = 'FRraise'
const sheetname1 = 'FRclose'

let FRData :any
let FRcloseData :any
try{
    // Read test data from the Excel sheet before creating any tests.
      FRData = ExcelUtils.GetExcelData(filepath, sheetname);
}
catch(error){
console.log('File Not found', filepath);
console.log(error);
}

test('FRraise',async({page})=>{
const FRobj = new FRflow(page)
for(let Data of FRData){
await FRobj.FRflowInDOsurrender(Data.UserName,Data.Password,Data.SelectMonth,Data.PolicyNo,Data.FRDetails);
}
})
//-------FR Close ----------------
try{
    // Read test data from the Excel sheet before creating any tests.
      FRcloseData = ExcelUtils.GetExcelData(filepath, sheetname1);
}
catch(error){
console.log('File Not found', filepath);
console.log(error);
}
test('FRclose',async({page})=>{
const FRcloseobj = new FRclose(page);
for(let Data of FRcloseData){
  await FRcloseobj.FRResolve(Data.UserName,Data.Password,Data.SelectMonth,Data.PolicyNo);
}

})
