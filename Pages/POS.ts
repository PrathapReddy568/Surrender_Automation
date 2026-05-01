import { expect, Page } from "@playwright/test";
import { time } from "node:console";
import { BI_Download } from "../Utils/BI";
export class POS{
Plandetail
    PlanName: any;
    AgeProof: any;
    AgeProof1: any;
    LifeCover: any;
    LifeCover1: any;
    MatBenefit: any;
    MatBenefit1: any;
    MatPayOut: any;
    MatPayFreq: any;
    MatPayPeriod: any;
    MatPayPeriod1: any;
    deathBenOpt: any;
    DeathBen1: any;
    SAMultiplier: any;
    SAMultiplier1: any;
    PremiumFreq: any;
    SL_PremFreq: any; 
    PT: any;
    SL_PT: any;
    PPT: any;
    SL_PPT: any;
    PremiumAmt: any;
    PlanValidate: any;
    PlanValidateAssertion: any;
    Calculate: any;
    calcAssertion: any;
    Next: any;   
    SL_BIno: any;
    BINo: any;
    BIYes: any;
    BIDownloaded: any;
    AIPMat: import("playwright-core").Locator;
    AIPDeath: import("playwright-core").Locator;
    AIPDeath1: import("playwright-core").Locator;
    AIPDeathFreq: import("playwright-core").Locator;
    AIP_PT: import("playwright-core").Locator;
    AIP_PPT: import("playwright-core").Locator;
    
constructor(page:Page){
this.Plandetail=page;
//this.PlanName=this.Plandetail.getByText('Shriram Life Wealth Pro V02',{exact:true});
this.AgeProof=this.Plandetail.locator("//div[@name='AgeProofType']");
this.AgeProof1=this.Plandetail.getByText('School Certificate-Standard',{exact:true});
this.LifeCover=this.Plandetail.locator("//div[@name='Option']");
this.LifeCover1=this.Plandetail.getByText('Basic Cover');
this.MatBenefit=this.Plandetail.locator("//div[@name='MaturityBenfit']");
this.MatBenefit1=this.Plandetail.getByText('Income Plus-Installments',{exact:true});
this.MatPayOut=this.Plandetail.locator("//div[@name='MaturityPayoutMode']");
this.MatPayFreq=this.Plandetail.locator("//div[@class='ant-select-item-option-content'][normalize-space()='Yearly']");
this.MatPayPeriod=this.Plandetail.locator("//div[@name='MatPayoutPeriod']");
this.MatPayPeriod1=this.Plandetail.locator("//div[@class='ant-select-item-option-content'][normalize-space()='10']");
this.deathBenOpt=this.Plandetail.locator("//div[@name='Deathbenefit']");
this.DeathBen1=this.Plandetail.locator("//div[@class='ant-select-item-option-content'][normalize-space()='Life Option-Lumpsum']");
this.SAMultiplier=this.Plandetail.locator("//div[@name='SAMultiplier']");
this.SAMultiplier1=this.Plandetail.locator("//div[@class='ant-select-item-option-content'][normalize-space()='7']");
this.PremiumFreq=this.Plandetail.locator("//div[@name='PremFreqmode']");
this.SL_PremFreq=this.Plandetail.locator("//div[@class='ant-select-item ant-select-item-option'][normalize-space()='Yearly']");
this.PT=this.Plandetail.locator("//div[@name='PolicyTerm']");
this.SL_PT=this.Plandetail.locator("//div[@class='ant-select-item-option-content'][normalize-space()='11']");
this.PPT=this.Plandetail.locator("//div[@name='PermiumTerm']");
this.SL_PPT=this.Plandetail.locator("//div[@class='ant-select-item ant-select-item-option ant-select-item-option-active']//div[@class='ant-select-item-option-content'][normalize-space()='7']");
this.PremiumAmt=this.Plandetail.locator("//input[@name='PremiumContribtuion']");
this.PlanValidate=this.Plandetail.locator("//button[@id='Newplan_Cal']");
this.PlanValidateAssertion=this.Plandetail.getByText('Calculate',{exact:true});
this.Calculate=this.Plandetail.locator("//button[@id='Newplan_Cal']");
this.calcAssertion=this.Plandetail.getByText('Plan Calculated Successfully',{exact:true});
this.Next=this.Plandetail.getByText('Next',{exact:true});
this.BINo=this.Plandetail.locator("//div[@class='BI_mainModal_footer']//child::div[@class='outline']/button");
this.BIYes=this.Plandetail.locator("//div[@class='BI_mainModal_footer']//child::div[@class='Custom_button']/button");
this.BIDownloaded=this.Plandetail.locator("//div[@class='Bi_Confirm_Modal_btn']//button[@type='button']");
//AIP V06 POS locators
this.AIPMat=this.Plandetail.getByText('Assured Income-Installments',{exact:true}).first();
this.AIPDeath=this.Plandetail.getByText('Assured Income-Installments',{exact:true}).last();
this.AIPDeath1=this.Plandetail.locator("//div[@name='DeathPayoutMode']");
this.AIPDeathFreq=this.Plandetail.locator("div[title='Yearly'] div[class='ant-select-item-option-content']")
this.AIP_PT=this.Plandetail.locator("//div[@class='ant-select-item-option-content'][normalize-space()='10']")
this.AIP_PPT=this.Plandetail.locator("//div[@class='ant-select-item ant-select-item-option ant-select-item-option-active']//div[@class='ant-select-item-option-content'][normalize-space()='10']")

}
//Creating the mathod for getting the planName locator & returing the same
getPLanLocator(PlanName:string){
    return this.PlanName=this.Plandetail.getByText(PlanName,{exact:true});
}
async POS_SL(PLANname:string,BI:string,PremiumAmt:number,Sno:number){// passing the PlanName as argument from excel file.
    const plan = this.getPLanLocator(PLANname); //Storing the planLocator into plan variable
    await plan.click();
    await this.AgeProof.click();
    await this.AgeProof1.click();
    await this.LifeCover.click();
    await this.LifeCover1.click();
    await this.MatBenefit.click();
    await this.MatBenefit1.click();
    await this.MatPayOut.click();
    await this.MatPayFreq.click();
    await this.MatPayPeriod.click();
    await this.MatPayPeriod1.click();
    await this.deathBenOpt.click();
    await this.DeathBen1.click();
    await this.SAMultiplier.click();
    await this.SAMultiplier1.click();
    await this.PremiumFreq.click();
    await this.SL_PremFreq.click();
    await this.PT.click();
    await this.SL_PT.click();
    await this.PPT.click();
    await this.SL_PPT.click();
    await this.PremiumAmt.fill(String(PremiumAmt));
    await this.PlanValidate.click();
    await expect(this.PlanValidateAssertion).toBeVisible({timeout:30000});
    await this.Calculate.click();
    await expect(this.calcAssertion).toBeVisible({timeout:30000});
    await this.Next.click();
    const BI_Yes= this.BIYes;
    const BI_No = this.BINo;
    const BI_downloaded = this.BIDownloaded;
    await BI_Download.Bi_download(this.Plandetail,BI,PLANname,Sno,BI_Yes,BI_No,BI_downloaded);

}
async POS_AIP(PLANname:string,BI:string,PremiumAmt:number,Sno:number){// passing the PlanName as argument from excel file.
    const plan = this.getPLanLocator(PLANname); //Storing the planLocator into plan variable
    await plan.click();
    await this.AgeProof.click();
    await this.AgeProof1.click();
    await this.LifeCover.click();
    await this.LifeCover1.click();
    await this.MatBenefit.click();
    await this.AIPMat.click();
    await this.MatPayOut.click();
    await this.MatPayFreq.click();
    await this.deathBenOpt.click();
    await this.AIPDeath.click();
    await this.AIPDeath1.click();
    await this.AIPDeathFreq.click();
    await this.PremiumFreq.click();
    await this.SL_PremFreq.click();
    await this.PT.click();
    await this.AIP_PT.click();
    await this.PPT.click();
    await this.AIP_PPT.click();
    await this.PremiumAmt.fill(String(PremiumAmt));
    await this.PlanValidate.click();
    await expect(this.PlanValidateAssertion).toBeVisible({timeout:30000});
    await this.Calculate.click();
    await expect(this.calcAssertion).toBeVisible({timeout:30000});
    await this.Next.click();
    const BI_Yes= this.BIYes;
    const BI_No = this.BINo;
    const BI_downloaded = this.BIDownloaded;
    await BI_Download.Bi_download(this.Plandetail,BI,PLANname,Sno,BI_Yes,BI_No,BI_downloaded);

}

// we have return this plan name to pass the value as argument in "ProposalNo.ts" page, to write plan name to excel file
async SelectPlan():Promise<string>{
    const  planname= await this.PlanName.innerText(); 
    //console.log(planname);
    return planname;
   
}

}