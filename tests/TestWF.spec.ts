import{test,expect} from '@playwright/test'
import { LoginPage } from '../Pages/AstraLogin'
import {LaEntry} from  '../Pages/LaDetails'
import{Address} from '../Pages/Address'
import { NonPOS } from '../Pages/NonPOS'
import { SourcePage } from '../Pages/SourcePage'
import { Medicals } from '../Pages/Medicals'
import { OtherDetails } from '../Pages/OtherDetails'
import { NomineeCls } from '../Pages/Nominee'
import { ExcelUtils } from '../Utils/ExcelUtils'
import path, { join } from 'node:path'
import { Diclaration } from '../Pages/Diclaration'
import { DocUploadCls } from '../Pages/DocumentUpload'
import { NACHcls } from '../Pages/NACH'
import { SummaryCls } from '../Pages/Summary'
import { PaymentCls } from '../Pages/Payment'
import { ProposalGenCls } from '../Pages/ProposalNo'
import { ULIP } from '../Pages/ULIP'
import { POS } from '../Pages/POS'
import { setPriority } from 'node:os'

const filepath= path.join(__dirname,"../TestData/Data.xlsx");
const sheetname='ScrutinyData'
let journeydata:any
try{
journeydata=ExcelUtils.GetExcelData(filepath,sheetname);
}catch(error){
            console.log("File Not found", filepath);
            console.log(error);
        }

for(let Data of journeydata){
test.describe("ProposalJourney", async()=>{ // test.describe - will group the multiple test in report
test(`ProposalNavigation${Data.Sno}`,async({page})=>{
// Object creating to Class
const Loginobj = new LoginPage(page)
const LadetailObj = new LaEntry(page);
const AddressObj = new Address(page);
const NonPOSJourney = new NonPOS(page);
const ULIPJourney = new ULIP(page)
const POSJourney = new POS(page)
const SourcePageObj= new SourcePage(page);
const MedicalsObj = new Medicals(page);
const OtherDetailObj = new OtherDetails(page);
const NomineeObj = new NomineeCls(page);
const DiclarationObj = new Diclaration(page);
const DocumentsObj = new DocUploadCls(page);
const NachObj = new NACHcls(page);
const SummaryObj= new SummaryCls(page);
const paymentObj = new PaymentCls(page);

//Function Calling
await test.step("Astra Launch&Login",async()=>{ //test.step - will give steps in Report.
await Loginobj.LunchURL(Data.URL);
await Loginobj.AppLogin(Data.UserID,Data.Pword);
})
await test.step('ProposalCategory - '+Data.category, async()=>{ //test.step - will give steps in Report.
await Loginobj.PropNavigate(Data.category);
})
await test.step("LA Details",async()=>{ //test.step - will give steps in Report.
await LadetailObj.LaDetailFn(Data.LaFirstName,Data.LaMiddleName,Data.LaLastName,Data.LaDOB,Data.LaFatherName,Data.category,Data.AnnualPremium,Data.PAN,Data.NatureOfDuties);
})
await test.step("Address",async()=>{ //test.step - will give steps in Report.
await AddressObj.addressFn(Data.DoorNumber,Data.Street,Data.PIN,Data.LaMobileNo);
})
//If..else statement for ULIP vs POS
if(Data.PlanName?.trim()==="Shriram Life Wealth Pro V01"){
await test.step('PlanName - '+Data.PlanName,async()=>{ //test.step - will give steps in Report.    
    await ULIPJourney.ULIP_wealthPro(Data.PlanName,Data.BI,Data.AnnualPremium,Data.SumAssured,Data.FundPer,Data.Sno,);
})    
}else if(Data.PlanName?.trim()==="Shriram Life Sunishchit Laabh V03 POS"){
await test.step('PlanName - '+Data.PlanName,async()=>{ //test.step - will give steps in Report.
    await POSJourney.POS_SL(Data.PlanName,Data.BI,Data.AnnualPremium,Data.Sno);
})
}else if(Data.PlanName?.trim()==="Shriram Life Assured Income Plan V06"){
await test.step('PlanName - '+Data.PlanName,async()=>{ //test.step - will give steps in Report.
    await NonPOSJourney.AIP_07(Data.PlanName,Data.AnnualPremium,Data.Sno,Data.BI);
})
}else if(Data.PlanName?.trim()==="SHRIRAM LIFE GROWTH PLUS V03"){
await test.step('PlanName'+Data.PlanName,async()=>{ //test.step - will give steps in Report.
    await ULIPJourney.Growth_V03(Data.PlanName,Data.BI,Data.AnnualPremium,Data.SumAssured,Data.FundPer,Data.Sno);
})
}
await test.step("SourcePage",async()=>{ //test.step - will give steps in Report.
await SourcePageObj.SourcePageFn(Data.UserID);
})
await test.step("Medicals",async()=>{ //test.step - will give steps in Report.
await MedicalsObj.MedicalsFn(Data.category,Data.Weight,Data.Height);
})
await test.step("OtherDetails",async()=>{ //test.step - will give steps in Report.
await OtherDetailObj.OtherDetailFn(Data.category,Data.FatherName,Data.FatherAge,Data.MotherName,Data.MotherAge);
})
await test.step("Nominee",async()=>{ //test.step - will give steps in Report.
await NomineeObj.NomineeFn(Data.NomineeFirName,Data.NomineeLastName,Data.NomineeDOB);
})
await test.step("Diclaration",async()=>{ //test.step - will give steps in Report.
await DiclarationObj.DiclarationFn(Data.category);
})
await test.step("Documents",async()=>{ //test.step - will give steps in Report.
await DocumentsObj.DocUploadFn();
})
await test.step("NACH",async()=>{ //test.step - will give steps in Report.
await NachObj.NachFn(Data.category,Data.NACHAccHolderName,Data.NACHAccNumber,Data.NACHAccNumberReEnter,Data.IFSCcode);
})
await test.step("Summry",async()=>{ //test.step - will give steps in Report.
await SummaryObj.SummaryFn();
})
await test.step("Payments",async()=>{
await paymentObj.paymentFn();
})
if(Data.category?.trim()==="ULIP"){
const selectedPlanName=await ULIPJourney.SelectPlan(); // plan name stored from plan details page
const ProposalNoObj = new ProposalGenCls(page,selectedPlanName);// Pass the plan name
await ProposalNoObj.ProposalGenFn();//retrive the plan name
}else 
    if(Data.category?.trim()==="Non POS"){
const selectedPlanName=await NonPOSJourney.SelectPlan(); // plan name stored from plan details page
const ProposalNoObj = new ProposalGenCls(page,selectedPlanName);// Pass the plan name
await ProposalNoObj.ProposalGenFn();//retrive the plan name
} else{
const selectedPlanName=await POSJourney.SelectPlan(); // plan name stored from plan details page
const ProposalNoObj = new ProposalGenCls(page,selectedPlanName);// Pass the plan name
await ProposalNoObj.ProposalGenFn();//retrive the plan name
}
})
})
}