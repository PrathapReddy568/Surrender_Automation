import { expect, Page } from "@playwright/test";
import { BI_Download } from "../Utils/BI";

export class ULIP{
    page: Page;
    PlanName: any;
    AgeProof: any;
    AgeProof1: any;
    LifeCover: any;
    LifeCover1: any;
    deathBenOpt: any;
    deathBenOpt1: any;
    PremiumFreq: any;
    PremiumFreq1: any;
    PT: any;
    PT1: any;
    PPT: any;
    PPT1: any;
    WealthPPT: any;
    PremiumAmt: any;
    SA: any;
    AddFund: any;
    AddFund1: any;
    FundPer: any;
    FundAdd: any;
    PlanValidate: any;
    PlanValidateAssertion: any;
    Calculate: any;
    calcAssertion: any;
    Next: any;
    PPTSlab: any;
    PPTSlab1: any;
    GrowthBINo: any;
    WeathBINo: any;
    BINo: any;
    BIYes: any;
    BIDownloaded: any;


    constructor(page:Page){
        this.page=page;
    this.AgeProof=this.page.locator("//div[@name='AgeProofType']");
    this.AgeProof1=this.page.getByText('School Certificate-Standard',{exact:true});
    this.LifeCover=this.page.locator("//div[@name='Option']");
    this.LifeCover1=this.page.getByText('Option I',{exact:true});
    this.deathBenOpt=this.page.locator("//div[@name='Deathbenefit']");
    this.deathBenOpt1=this.page.getByText('Option I-Lumpsum',{exact:true});
    this.PremiumFreq=this.page.locator("//div[@name='PremFreqmode']");
    this.PremiumFreq1=this.page.getByText('Yearly',{exact:true}).last();
    this.PT=this.page.locator("//div[@name='PolicyTerm']");
    this.PT1=this.page.locator("div[title='10'] div[class='ant-select-item-option-content']");
    this.PPTSlab=this.page.locator("//div[@name='PremiumTermSlab']");
    this.PPTSlab1=this.page.getByText('Regular',{exact:true});
    this.PPT=this.page.locator("//div[@name='PermiumTerm']");
    this.PPT1=this.page.locator("//div[@class='ant-select-item ant-select-item-option']//div[@class='ant-select-item-option-content'][normalize-space()='10']");
    this.WealthPPT=this.page.locator("//div[@class='ant-select-item ant-select-item-option ant-select-item-option-active']//div[@class='ant-select-item-option-content'][normalize-space()='10']");
    this.PremiumAmt=this.page.locator("//input[@name='PremiumContribtuion']");
    this.SA=this.page.locator("//input[@name='SumAssured']");
    this.AddFund=this.page.locator("//div[@class='add-fund-div-proposal']");
    this.AddFund1=this.page.getByText('Maximus',{exact:true});
    this.FundPer=this.page.locator("//input[@name='Percentage']");
    this.FundAdd=this.page.locator("//button[normalize-space()='Ok']");
    this.PlanValidate=this.page.locator("//button[@id='Newplan_Cal']");
    this.PlanValidateAssertion=this.page.getByText('Calculate',{exact:true});
    this.Calculate=this.page.locator("//button[@id='Newplan_Cal']");
    this.calcAssertion=this.page.getByText('Plan Calculated Successfully',{exact:true});
    this.Next=this.page.getByText('Next',{exact:true});
    this.BINo=this.page.locator("//div[@class='BI_mainModal_footer']//child::div[@class='outline']/button");
    this.BIYes=this.page.locator("//div[@class='BI_mainModal_footer']//child::div[@class='Custom_button']/button");
    this.BIDownloaded=this.page.locator("//div[@class='Bi_Confirm_Modal_btn']//button[@type='button']");

    this.WeathBINo=this.page.locator("(//button[@type='button'])[6]");
    this.GrowthBINo=this.page.locator("(//button[@type='button'])[5]");

}
//Creating the method for getting the planname & returning the same
getPlanLocator(PlanName:string){
    return this.PlanName = this.page.getByText(PlanName,{exact:true});
}
async Growth_V03(PLANname:string,BI:string,PremiumAmt:number,SumAssured:number,FundPer:number,Sno:number){
    //console.log(PLANname);
const Plan = this.getPlanLocator(PLANname);
await Plan.click();
await this.AgeProof.click();
await this.AgeProof1.click();
await this.LifeCover.click();
await this.LifeCover1.click();
await this.deathBenOpt.click();
await this.deathBenOpt1.click();
await this.PremiumFreq.click();
await this.PremiumFreq1.click();
await this.PT.click();
await this.PT1.click();
await this.PPT.click();
await this.PPT1.click();
await this.PremiumAmt.fill(String(PremiumAmt));
await this.SA.fill(String(SumAssured));
await this.AddFund.click();
await this.AddFund1.click();
await this.FundPer.fill(String(FundPer));
await this.FundAdd.click();
await this.PlanValidate.click();
await expect(this.PlanValidateAssertion).toBeVisible({timeout:30000});
await this.Calculate.click();
await expect(this.calcAssertion).toBeVisible({timeout:30000});
await this.Next.click();
const BI_Yes = this.BIYes;
const BI_No = this.BINo;
const BIDownloaded = this.BIDownloaded;
BI_Download.Bi_download(this.page,BI,PLANname,Sno,BI_Yes,BI_No,BIDownloaded);

//await this.GrowthBINo.click();
}
async ULIP_wealthPro(PLANname:string,BI:string,PremiumAmt:number,SumAssured:number,FundPer:number,Sno:number){// passing the PlanName as argument from excel file.
    const plan = this.getPlanLocator(PLANname); //Storing the planLocator into plan variable
    await plan.click();
    await this.AgeProof.click();
    await this.AgeProof1.click();
    await this.LifeCover.click();
    await this.LifeCover1.click();
    await this.deathBenOpt.click();
    await this.deathBenOpt1.click();
    await this.PremiumFreq.click();
    await this.PremiumFreq1.click();
    await this.PT.click();
    await this.PT1.click();
    await this.PPTSlab.click();
    await this.PPTSlab1.click();
    await this.PPT.click();
    await this.WealthPPT.click();
    await this.PremiumAmt.fill(String(PremiumAmt));
    await this.SA.fill(String(SumAssured));
    await this.AddFund.click();
    await this.AddFund1.click();
    await this.FundPer.fill(String(FundPer));
    await this.FundAdd.click();
    await this.PlanValidate.click();
    await expect(this.PlanValidateAssertion).toBeVisible({timeout:30000});
    await this.Calculate.click();
    await expect(this.calcAssertion).toBeVisible({timeout:30000});
    await this.Next.click();
    const BI_Yes = this.BIYes;
    const BI_No = this.BINo;
    const BIDownloaded = this.BIDownloaded;
    BI_Download.Bi_download(this.page,BI,PLANname,Sno,BI_Yes,BI_No,BIDownloaded);
    //await this.WeathBINo.click();

       
}

async SelectPlan():Promise<string>{
    const  planname= await this.PlanName.innerText(); 
    //console.log(planname);
    return planname;
   
}
}