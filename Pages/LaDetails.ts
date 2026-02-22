import { Page } from "@playwright/test"
import { dropdown } from "../Utils/Dropdown"

export class LaEntry {
    Ladet
    LaSalution 
    LaSalution1
    LaFName
    LaMName: any
    LaLName: any
    LaDOB: any
    LaGender: any
    LaMarritalStatus: any
    LaFatherName: any
    LaAnnualIncome: any
    LaIncomeRange: any
    LaIncomeRange1: any
    PreferredLanguage: any
    PreferredLanguage1: any
    Education: any
    Education1: any
    ObjOfInsurance: any
    ObjOfInsurance1: any
    PEP: any
    Risk: any
    Risk1: any
    Disability: any
    Occupation: any
    Occupation1: any
    Suboccupation: any
    Suboccupation1: any
    EiA: any
    Nationality: any
    Nationality1: any
    Next: any
    LaAnnualIncome1: any
    LaAnnualIncome2: any
    NatureOfDuties: any
    NatureOfDuties1: any
    Smoke: any
    smoke1: any
    PAN: any
   

    constructor(page:Page) {
     this.Ladet = page
     this.LaSalution=this.Ladet.locator("//div[@name='LATitle']");
     this.LaSalution1=this.Ladet.getByText('Mr.');
     this.LaFName=this.Ladet.locator('#LAFN');
     this.LaMName=this.Ladet.locator('#LAMN');
     this.LaLName=this.Ladet.locator('#LALN');
     this.LaDOB=this.Ladet.locator("//input[@name='LADOB']");
     this.LaGender=this.Ladet.locator("//button[@name='LAGN'][1]");
     this.LaMarritalStatus=this.Ladet.locator("//button[@name='LAMS'][2]");
     this.LaFatherName=this.Ladet.locator("input#LAFS");
     this.PAN=this.Ladet.locator("//input[@id='LAPAN']");
     this.LaIncomeRange=this.Ladet.locator("//div[@name='LAAnInR']");
     this.LaIncomeRange1=this.Ladet.getByText('100001-200000');
     //this.LaAnnualIncome=this.Ladet.locator("input#LAAnIn");
     this.LaAnnualIncome1=this.Ladet.locator("(//input[@id='LAAnIn'])[1]");
     this.LaAnnualIncome2=this.Ladet.locator("(//input[@id='LAAnIn'])[2]");
     this.PreferredLanguage=this.Ladet.locator("//div[@name='LAPL']//span[@class='ant-select-selection-item']"); 
     this.PreferredLanguage1=this.Ladet.getByText('English');
     this.Education=this.Ladet.locator("//div[@name='LAEduQual']//span[@class='ant-select-selection-item']");
     this.Education1=this.Ladet.getByText('Graduation').nth(1);
     this.NatureOfDuties=this.Ladet.locator("//div[@name='NOd1']");
     this.NatureOfDuties1= this.Ladet.getByText('Agriculture',{exact:true});
     this.ObjOfInsurance=this.Ladet.locator("//div[@name='LAOBJINS']//span[@class='ant-select-selection-item']");
     this.ObjOfInsurance1=this.Ladet.getByText('Protection');
     this.Smoke=this.Ladet.locator("//div[@name='Doyousmoke']");
     this.smoke1=this.Ladet.locator("//div[@class='ant-select-item-option-content'][normalize-space()='No']");
     this.PEP=this.Ladet.locator("(//button[@name='LAPEP'])[2]");
     this.Risk=this.Ladet.locator("//div[@name='LARisk_App']//span[@class='ant-select-selection-item']");
     this.Risk1=this.Ladet.locator("//div[@title='Low']");
     this.Disability=this.Ladet.locator("//button[@name='livi_dis'][2]");
     this.Occupation=this.Ladet.locator("//div[@name='Occ']");
     this.Occupation1=this.Ladet.getByText('Salaried Employee');
     this.Suboccupation=this.Ladet.locator("//div[@name='SubOccSalEmp']");
     this.Suboccupation1=this.Ladet.getByText('Salaried Employee - Office Work');
     this.EiA=this.Ladet.locator("//button[@name='CustEIANo'][2]");
     this.Nationality=this.Ladet.locator("//div[@name='Nationality']");
     this.Nationality1=this.Ladet.getByText('Indian');
     this.Next=this.Ladet.getByRole('button',{name:'Next'});
     }
async LaDetailFn(LaFName:string,LaMName:string,LaLName:string,LaDOB:string,LaFatherName:string,category:string,PremiumAmt:number,PAN:any,NatureOfDuties:string){
    await this.LaSalution.click();
    await this.LaSalution1.click();
    await this.LaFName.fill(LaFName);
    await this.LaMName.fill(LaMName);
    await this.LaLName.fill(LaLName);
    await this.LaDOB.fill(LaDOB);
    await this.LaGender.click();
    await this.LaMarritalStatus.click();
    await this.LaFatherName.fill(LaFatherName);
    //if statement for validating the PAN 
    if(PremiumAmt>=50000){
        await this.PAN.fill(PAN)  
    }
    await this.LaIncomeRange.click();
    await this.LaIncomeRange1.click();
    await this.LaAnnualIncome1.fill("190000");
    //await this.LaAnnualIncome2.fill("190000");
    await this.PreferredLanguage.click();
    await this.PreferredLanguage1.click();
    await this.Education.click();
    await this.Education1.click();
    //If category POS then will run the below IF Statements
    if(category?.trim().toUpperCase() === "POS"){    
    //KeyBoard function & for Loop we used to handle the virtualized dropdown
        const natureofDuties = await this.NatureOfDuties;
        await dropdown.selectFromVirtualDropdown(this.Ladet,natureofDuties,NatureOfDuties) //(Page,Locator,Value)
    //     for (let i=0;i<=26;i++){
    // //iterating to select the Business option
    //         await this.Ladet.keyboard.press('ArrowDown');
    //      }
    //      await this.Ladet.keyboard.press('Enter');
    // //await this.NatureOfDuties1.click();
    await this.Smoke.click();
    await this.smoke1.click();
    }
    await this.ObjOfInsurance.click();
    await this.ObjOfInsurance1.click();
    await this.PEP.click();
    await this.Risk.click();
    await this.Risk1.click();
    await this.Disability.click();
    await this.Occupation.click();
    await this.Occupation1.click();
    await this.Suboccupation.click();
    await this.Suboccupation1.click();
    await this.EiA.click();
    await this.Nationality.click();
    await this.Nationality1.click();
    await this.Next.click();
    await console.log("git log");
    
}
}

