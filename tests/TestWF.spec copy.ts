// import{test,expect} from '@playwright/test'
// import { LoginPage } from '../Pages/AstraLogin'
// import {LaEntry} from  '../Pages/LaDetails'
// import{Address} from '../Pages/Address'
// import { planDetailsClass } from '../Pages/PlanDetails'
// import { SourcePage } from '../Pages/SourcePage'
// import { Medicals } from '../Pages/Medicals'
// import { OtherDetails } from '../Pages/OtherDetails'
// import { NomineeCls } from '../Pages/Nominee'
// import { ExcelUtils } from '../Utils/ExcelUtils'
// import path, { join } from 'node:path'

// const filepath= path.join(__dirname,"../TestData/Data.xlsx");
// const sheetname='ScrutinyData'
// let journeydata:any
// try{
// journeydata=ExcelUtils.GetExcelData(filepath,sheetname);
// }catch(error){
//             console.log("File Not found", filepath);
//             console.log(error);
//         }

//         test.describe.configure({ mode: 'serial' }); // run all the tests in serial in same web page.

// for(let Data of journeydata){
// test(`ProposalNavigation${Data.Sno}`,async({page})=>{
// const Loginobj = new LoginPage(page)
// await Loginobj.LunchURL(Data.URL);
// await Loginobj.AppLogin(Data.UserID,Data.Pword);
// await Loginobj.PropNavigate();
// })
// test(`LaEntry${Data.Sno}`,async({page})=>{
// const LadetailObj = new LaEntry(page);
// await LadetailObj.LaDetailFn(Data.LaFirstName,Data.LaMiddleName,Data.LaLastName,Data.LaDOB,Data.LaFatherName);
// })
// test(`address${Data.Sno}`,async({page})=>{
// const AddressObj = new Address(page);
// await AddressObj.addressFn(Data.DoorNumber,Data.Street,Data.PIN,Data.LaMobileNo);
// })
// test(`PlanDetail${Data.Sno}`,async({page})=>{
// const PlanDetilObj = new planDetailsClass(page);
// await PlanDetilObj.PlandetailFn();
// })
// test(`SourceBy${Data.Sno}`,async({page})=>{
// const SourcePageObj= new SourcePage(page);
// await SourcePageObj.SourcePageFn();
// })
// test(`Medicals${Data.Sno}`,async({page})=>{
// const MedicalsObj = new Medicals(page);
// await MedicalsObj.MedicalsFn();
// })
// test(`OtherDetails${Data.Sno}`,async({page})=>{
//     const OtherDetailObj = new OtherDetails(page);
//     await OtherDetailObj.OtherDetailFn();
// })
// test(`Nominee${Data.Sno}`,async({page})=>{
// const NomineeObj = new NomineeCls(page);
// await NomineeObj.NomineeFn();
// })
// }