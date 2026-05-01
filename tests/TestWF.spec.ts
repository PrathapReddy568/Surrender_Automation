import { test, expect } from '@playwright/test'
import { LoginPage } from '../Pages/AstraLogin'
import { LaEntry } from '../Pages/LaDetails'
import { Address } from '../Pages/Address'
import { NonPOS } from '../Pages/NonPOS'
import { SourcePage } from '../Pages/SourcePage'
import { Medicals } from '../Pages/Medicals'
import { OtherDetails } from '../Pages/OtherDetails'
import { NomineeCls } from '../Pages/Nominee'
import { ExcelUtils } from '../Utils/ExcelUtils'
import path from 'node:path'
import { Diclaration } from '../Pages/Diclaration'
import { DocUploadCls } from '../Pages/DocumentUpload'
import { NACHcls } from '../Pages/NACH'
import { SummaryCls } from '../Pages/Summary'
import { PaymentCls } from '../Pages/Payment'
import { ProposalGenCls } from '../Pages/ProposalNo'
import { ULIP } from '../Pages/ULIP'
import { POS } from '../Pages/POS'

// Path to the Excel file containing test data.
const filepath = path.join(__dirname, '../TestData/Data.xlsx');
const sheetname = 'ScrutinyData'
let journeydata: any

try {
  // Read test data from the Excel sheet before creating any tests.
  journeydata = ExcelUtils.GetExcelData(filepath, sheetname);
} catch (error) {
  console.log('File Not found', filepath);
  console.log(error);
}

// Create one test case for every row in the Excel sheet.
for (const Data of journeydata) {
  test.describe('ProposalJourney', async () => {
    // Each iteration creates a separate Playwright test with a unique proposal number.
    test(`ProposalNavigation${Data.Sno}`, async ({ page }) => {
      test.setTimeout(600000);

      // Instantiate page object classes for each section of the application flow.
      const Loginobj = new LoginPage(page)
      const LadetailObj = new LaEntry(page)
      const AddressObj = new Address(page)
      const NonPOSJourney = new NonPOS(page)
      const ULIPJourney = new ULIP(page)
      const POSJourney = new POS(page)
      const SourcePageObj = new SourcePage(page)
      const MedicalsObj = new Medicals(page)
      const OtherDetailObj = new OtherDetails(page)
      const NomineeObj = new NomineeCls(page)
      const DiclarationObj = new Diclaration(page)
      const DocumentsObj = new DocUploadCls(page)
      const NachObj = new NACHcls(page)
      const SummaryObj = new SummaryCls(page)
      const paymentObj = new PaymentCls(page)

      // Login and initial application navigation.
      await test.step('Astra Launch&Login', async () => {
        await Loginobj.LunchURL(Data.URL)
        await Loginobj.AppLogin(Data.UserID, Data.Pword)
      })

      await test.step('ProposalCategory - ' + Data.category, async () => {
        await Loginobj.PropNavigate(Data.category)
      })

      // Enter life assured details.
      await test.step('LA Details', async () => {
        await LadetailObj.LaDetailFn(
          Data.LaFirstName,
          Data.LaMiddleName,
          Data.LaLastName,
          Data.LaDOB,
          Data.LaFatherName,
          Data.category,
          Data.AnnualPremium,
          Data.PAN,
          Data.NatureOfDuties,
        )
      })

      // Enter address details.
      await test.step('Address', async () => {
        await AddressObj.addressFn(Data.DoorNumber, Data.Street, Data.PIN, Data.LaMobileNo)
      })

      // Choose the plan path based on the plan name.
      if (Data.PlanName?.trim() === 'SHRIRAM LIFE WEALTH PRO V02') {
        await test.step('PlanName - ' + Data.PlanName, async () => {
          await ULIPJourney.ULIP_wealthPro(
            Data.PlanName,
            Data.BI,
            Data.AnnualPremium,
            Data.SumAssured,
            Data.FundPer,
            Data.Sno,
          )
        })
      } else if (Data.PlanName?.trim() === 'Shriram Life Sunishchit Laabh V03 POS') {
        await test.step('PlanName - ' + Data.PlanName, async () => {
          await POSJourney.POS_SL(Data.PlanName, Data.BI, Data.AnnualPremium, Data.Sno)
        })
      } else if (Data.PlanName?.trim() === 'Shriram Life Assured Income Plan V06 POS') {
        await test.step('PlanName - ' + Data.PlanName, async () => {
          await POSJourney.POS_AIP(Data.PlanName, Data.BI, Data.AnnualPremium, Data.Sno)
        })
      } else if (Data.PlanName?.trim() === 'Shriram Life Assured Income Plan V06') {
        await test.step('PlanName - ' + Data.PlanName, async () => {
          await NonPOSJourney.AIP_07(Data.PlanName, Data.AnnualPremium, Data.Sno, Data.BI)
        })
      } else if (Data.PlanName?.trim() === 'SHRIRAM LIFE GROWTH PLUS V03') {
        await test.step('PlanName - ' + Data.PlanName, async () => {
          await ULIPJourney.Growth_V03(
            Data.PlanName,
            Data.BI,
            Data.AnnualPremium,
            Data.SumAssured,
            Data.FundPer,
            Data.Sno,
          )
        })
      }

      // Continue through the remaining journey steps.
      await test.step('SourcePage', async () => {
        await SourcePageObj.SourcePageFn(Data.UserID)
      })

      await test.step('Medicals', async () => {
        await MedicalsObj.MedicalsFn(Data.category, Data.Weight, Data.Height)
      })

      await test.step('OtherDetails', async () => {
        await OtherDetailObj.OtherDetailFn(
          Data.category,
          Data.FatherName,
          Data.FatherAge,
          Data.MotherName,
          Data.MotherAge,
        )
      })

      await test.step('Nominee', async () => {
        await NomineeObj.NomineeFn(Data.NomineeFirName, Data.NomineeLastName, Data.NomineeDOB)
      })

      await test.step('Diclaration', async () => {
        await DiclarationObj.DiclarationFn(Data.category)
      })

      await test.step('Documents', async () => {
        await DocumentsObj.DocUploadFn()
      })

      await test.step('NACH', async () => {
        await NachObj.NachFn(
          Data.category,
          Data.NACHAccHolderName,
          Data.NACHAccNumber,
          Data.NACHAccNumberReEnter,
          Data.IFSCcode,
        )
      })

      await test.step('Summary', async () => {
        await SummaryObj.SummaryFn()
      })

      await test.step('Payments', async () => {
        await paymentObj.paymentFn()
      })

      // Generate proposal number after the flow completes.
      if (Data.category?.trim() === 'ULIP') {
        const selectedPlanName = await ULIPJourney.SelectPlan()
        const ProposalNoObj = new ProposalGenCls(page, selectedPlanName)
        await ProposalNoObj.ProposalGenFn()
      } else if (Data.category?.trim() === 'Non POS') {
        const selectedPlanName = await NonPOSJourney.SelectPlan()
        const ProposalNoObj = new ProposalGenCls(page, selectedPlanName)
        await ProposalNoObj.ProposalGenFn()
      } else {
        const selectedPlanName = await POSJourney.SelectPlan()
        const ProposalNoObj = new ProposalGenCls(page, selectedPlanName)
        await ProposalNoObj.ProposalGenFn()
      }
    })
  })
}
