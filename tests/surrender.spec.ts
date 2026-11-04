import{test,expect}           from '@playwright/test'
import { Surrender }          from '../Pages-Surrender/surrender'
import { QCcomplete }         from '../Pages-Surrender/QCcomplete';
import { ExcelUtils }         from '../Utils/ExcelUtils';
import path                   from 'node:path';
import { Aversion }           from '../Pages-Surrender/Aversion';
import { FnA }                from '../Pages-Surrender/Finance';
import { PayProcess }         from '../Pages-Surrender/PaymentProcess';
import { Config }             from '../Config/Config';
import { Traditional_Surrender } from '../Pages-Surrender/Traditional_Surrender';
import { ULIP_Surrender }     from '../Pages-Surrender/ULIP_Surrender';
import { shouldRunTest }      from "../Utils/ExecutionControl";

//const filepath1 = path.join(__dirname,'../TestData/SurrenderData.xlsx')
const filepath =      Config.EXCEL_PATH
const sheetname =    'SurrenderReq'
const QCsheetname =  'QCComplete'
const Avrsheetname = 'Aversion'
const FinSheetName = 'Finance'
const PaySheetName = 'Payment'

let Surrenderdata: any
let QCdata:any
let Avrdata:any
let FAdata:any
let Paydata :any

try {
  // Read test data from the Excel sheet before creating any tests.
  Surrenderdata = ExcelUtils.GetExcelData(filepath, sheetname);
} catch (error) {
  console.log('File Not found', filepath);
  console.log(error);
}


  test(`Surrender`,async({page})=>{
  test.skip(!shouldRunTest("Surrender"), "Disabled from Excel");
    //object creation
    const surrenderObj =        new Surrender(page);
    const TraditionalTracker =  new Traditional_Surrender(page);
    const ULIPTracker =         new ULIP_Surrender(page);

   //function calling using object, if dont mentioned await then test will fail with  timeout
  await test.step('Surrender_DOLogin',async()=>{
   await surrenderObj.SELogin(Surrenderdata[0].Uname,Surrenderdata[0].Password); 
   })
   for (const Data of Surrenderdata) {
   await test.step('Surrender_Process',async()=>{
   const Eligible = await surrenderObj.SurrnederProcess(Data.Policy);
/* if statement is writen to terminate/break the execution based on status of 'SurrenderProcess()' function
 if policy not eligible for surrender */
// return --> is used to terminate the execution of entire function 
//Break  --> is used to terminate the execution of Loops -- For , while , Switch

if(Eligible){
    return; 
   }else if(Data.PolicyType.trim()==='Traditional'){
    console.log('Entered Traditional loop in surrender tracker');
   await TraditionalTracker.Tracker(Data.Policy,Data.RequestThrough,Data.PayMode_NEFT,Data.MobileNo,Data.Remarks);
   }else{
    console.log('Entered ULIP loop in surrender tracker');
   await ULIPTracker.Tracker(Data.Policy,Data.RequestThrough,Data.PayMode_NEFT,Data.MobileNo,Data.Remarks,Data.PolicyType)
  }
  })
}
})
// ------------- QC COmplete -----------------
try {
  // Read test data from the Excel sheet before creating any tests.
  QCdata = ExcelUtils.GetExcelData(filepath, QCsheetname);
} catch (error) {
  console.log('File Not found', filepath);
  console.log(error);
}

test('QCcomplete',async({ page }) => {
test.skip(!shouldRunTest("QCcomplete"), "Disabled from Excel");
  const QCcompleteObj = new QCcomplete(page);
  // Login only once
  await test.step('QClogin',async()=>{
    await QCcompleteObj.Login(QCdata[0].UserName,QCdata[0].Password);
    })
//Process the all policies 
await test.step('QCProcess',async()=>{
    for(const Data of QCdata){
  await QCcompleteObj.QCprocess(Data.PolicyNo,Data.DORemarks,Data.SelectMonth);
}

})
})
// -------------Aversion-----------------
try {
  // Read test data from the Excel sheet before creating any tests.
  Avrdata = ExcelUtils.GetExcelData(filepath, Avrsheetname);
} catch (error) {
  console.log('File Not found', filepath);
  console.log(error);
}

test('Aversion',async({page})=>{
test.skip(!shouldRunTest("Aversion"), "Disabled from Excel");
  //Object creation
const AvrObj = new Aversion(page);
await AvrObj.AvrLogin(Avrdata[0].UserName,Avrdata[0].Password);

for(const Data of Avrdata){
  await AvrObj.AvrProcess(Data.PolicyNo,Data.reason,Data.Remarks,Data.Quote,Data.value);
}

})

//-------------F & A-----------------
try {
  // Read test data from the Excel sheet before creating any tests.
  FAdata = ExcelUtils.GetExcelData(filepath, FinSheetName);
} catch (error) {
  console.log('File Not found', filepath);
  console.log(error);
}

test('Finance',async({page})=>{
test.skip(!shouldRunTest("Finance"), "Disabled from Excel");
  //Object creation
const FAObj = new FnA(page);
//Login in once
const loginsuccess = await FAObj.FAlogin(FAdata[0].UserName,FAdata[0].Password,FAdata[0].FromDt,FAdata[0].Todate);
if(!loginsuccess){
  return;
}
//Process multiple policies
for(const Data of FAdata){
await FAObj.FAprocess(Data.PolicyNo,Data.PayMode_NEFT,Data.Remarks);
}
})

//-------------Payment Process-----------------

try {
Paydata = ExcelUtils.GetExcelData(filepath,PaySheetName);
}
catch(error){
  console.log(error);
}

test('Payments', async ({ page }) => {
test.skip(!shouldRunTest("Payments"), "Disabled from Excel");
  // Object creation for 'PayProcess' page class
    const PayObj = new PayProcess(page);

    // Login once using first row
await PayObj.Login(Paydata[0].UserName,Paydata[0].Password);
    // Process all rows
    for(const Data of Paydata){
        await PayObj.BatchIDGen(Data.Server,Data.PayOuts);
        
    }

});