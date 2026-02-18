import { expect, Page } from "@playwright/test";
import { time, timeStamp } from "console";
import { BI_Download } from "../Utils/BI";
export class NonPOS{
Plandetail
    PlanName: any;
    AgeProof: any;
    AgeProof1: any;
    deathBenOpt: any;
    LifeCover: any;
    LifeCover1: any;
    MatBenefit: any;
    MatPayOut: any;
    MatPayFreq: any;
    AIP_Mat: any;
    AIP_Death: any;
    AIP_deathPayMode: any;
    AIP_deathPayMode1: any;
    PremiumFreq: any;
    PremiumFreq1: any;
    PT: any;
    PT1: any;
    PPT1: any;
    PPT: any;
    PremiumAmt: any;
    PlanValidate: any;
    PlanValidateAssertion: any;
    UncheckStepUpRider: any;
    Calculate: any;
    calcAssertion: any;
    Next: any;
    AIP_BINo: any;
    AIP_BIYes: any;
    AIP_BIDownloaded: any;
    
    

constructor(page:Page){
this.Plandetail=page;
this.AgeProof=this.Plandetail.locator("//div[@name='AgeProofType']");
this.AgeProof1=this.Plandetail.getByText('School Certificate-Standard',{exact:true});
this.LifeCover=this.Plandetail.locator("//div[@name='Option']");
this.LifeCover1=this.Plandetail.getByText('Basic Cover');
this.MatBenefit=this.Plandetail.locator("//div[@name='MaturityBenfit']");
this.AIP_Mat=this.Plandetail.getByText('Assured Income-Installments',{exact:true});
this.MatPayOut=this.Plandetail.locator("//div[@name='MaturityPayoutMode']");
this.MatPayFreq=this.Plandetail.locator("//div[@class='ant-select-item-option-content'][normalize-space()='Yearly']");
this.deathBenOpt=this.Plandetail.locator("//div[@name='Deathbenefit']");
this.AIP_Death=this.Plandetail.locator("//div[@class='ant-select-item ant-select-item-option ant-select-item-option-active']//div[@class='ant-select-item-option-content'][normalize-space()='Assured Income-Installments']");
this.AIP_deathPayMode=this.Plandetail.locator("//div[@name='DeathPayoutMode']")
this.AIP_deathPayMode1=this.Plandetail.locator("//div[@class='ant-select-item ant-select-item-option']//div[@class='ant-select-item-option-content'][normalize-space()='Yearly']");
this.PremiumFreq=this.Plandetail.locator("//div[@name='PremFreqmode']");
this.PremiumFreq1=this.Plandetail.getByText('Yearly',{exact:true}).last();
this.PT=this.Plandetail.locator("//div[@name='PolicyTerm']");
this.PT1=this.Plandetail.locator("div[title='10'] div[class='ant-select-item-option-content']");
this.PPT=this.Plandetail.locator("//div[@name='PermiumTerm']");
this.PPT1=this.Plandetail.locator("//div[@class='ant-select-item ant-select-item-option ant-select-item-option-active']//div[@class='ant-select-item-option-content'][normalize-space()='10']");
this.PremiumAmt=this.Plandetail.locator("//input[@name='PremiumContribtuion']");
this.PlanValidate=this.Plandetail.locator("//button[@id='Newplan_Cal']");
this.PlanValidateAssertion=this.Plandetail.getByText('Calculate',{exact:true});
this.UncheckStepUpRider=this.Plandetail.locator("(//input[@type='checkbox'])[6]");
this.Calculate=this.Plandetail.locator("//button[@id='Newplan_Cal']");
this.calcAssertion=this.Plandetail.getByText('Plan Calculated Successfully',{exact:true});
this.Next=this.Plandetail.getByText('Next',{exact:true});
this.AIP_BINo=this.Plandetail.locator("//div[@class='BI_mainModal_footer']//child::div[@class='outline']/button");
this.AIP_BIYes=this.Plandetail.locator("//div[@class='BI_mainModal_footer']//child::div[@class='Custom_button']/button");
this.AIP_BIDownloaded=this.Plandetail.locator("//div[@class='Bi_Confirm_Modal_btn']//button[@type='button']");


}


//Creating the mathod for getting the planName locator & returing the same
getPLanLocator(PlanName:string){
    return this.PlanName=this.Plandetail.getByText(PlanName,{exact:true});
}

async AIP_07(planname:string,PremiumAmt:number,Sno:number,BI:string){
   const Plan=await this.getPLanLocator(planname);
    await Plan.click();
    await this.AgeProof.click();
    await this.AgeProof1.click();
    await this.LifeCover.click();
    await this.LifeCover1.click();
    await this.MatBenefit.click();
    await this.AIP_Mat.click();
    await this.MatPayOut.click();
    await this.MatPayFreq.click();
    await this.deathBenOpt.click();
    await this.AIP_Death.click();
    await this.AIP_deathPayMode.click();
    await this.AIP_deathPayMode1.click();
    await this.PremiumFreq.click();
    await this.PremiumFreq1.click();
    await this.PT.click();
    await this.PT1.click();
    await this.PPT.click();
    await this.PPT1.click();
    await this.PremiumAmt.fill(String(PremiumAmt));
    await this.PlanValidate.click();
    await expect(this.PlanValidateAssertion).toBeVisible({timeout:30000});
    await this.UncheckStepUpRider.click();
    await this.Calculate.click();
    await expect(this.calcAssertion).toBeVisible({timeout:30000});
    await this.Next.click();
    const BI_Yes= this.AIP_BIYes;
    const BI_No = this.AIP_BINo;
    const BI_downloaded = this.AIP_BIDownloaded;
    // BI Method Calling 
    await BI_Download.Bi_download(this.Plandetail,BI,planname,Sno,BI_Yes,BI_No,BI_downloaded);
   
}
// we have return this plan name to pass the value as argument in "ProposalNo.ts" page, to write plan name to excel file
async SelectPlan():Promise<string>{
    const  planname= await this.PlanName.innerText(); 
    //console.log(planname);
    return planname;
   
}

}