import{expect,Page} from '@playwright/test'

export class Medicals{
    Medical: Page
    weight: any;
    height: any;
    Smoke: any;
    Alcohol: any;
    Defermity: any;
    Narcotics: any;
    MedLeave: any;
    Injury: any;
    Ailments: any;
    HIV: any;
    Astama: any;
    Diabetes: any;
    AnyIllness: any;
    EyeDisorder: any;
    IllnessIn5Yrs: any;
    BloodDisorder: any;
    Next: any;

    constructor(page:Page){
        this.Medical=page
        this.weight=this.Medical.getByText('Weight',{exact:true});
        this.height=this.Medical.locator("(//input[@id='Cms'])[1]");
        this.Smoke=this.Medical.locator("(//button[@id='Smoke'])[2]");
        this.Alcohol=this.Medical.locator("(//button[@id='ConAlcoh'])[2]");
        this.Defermity=this.Medical.locator('#BodyDef').last();
        this.Narcotics=this.Medical.locator('#Drugs').last();
        this.MedLeave=this.Medical.locator("(//button[@id='LeaveMG'])[2]");
        this.Injury=this.Medical.locator("(//button[@id='AcciMdTr'])[2]");
        this.Ailments=this.Medical.locator("(//button[@id='AilmOrg'])[2]");
        this.HIV=this.Medical.locator("(//button[@id='HIV/AIDS'])[2]");
        this.Astama=this.Medical.locator("(//button[@id='RespDis'])[2]");
        this.Diabetes=this.Medical.locator("(//button[@id='BP/Diab'])[2]");
        this.AnyIllness=this.Medical.locator("(//button[@id='OthIll'])[2]");
        this.EyeDisorder=this.Medical.locator("(//button[@id='Eye/EarDis'])[2]");
        this.IllnessIn5Yrs=this.Medical.locator("(//button[@id='HospIll'])[2]");
        this.BloodDisorder=this.Medical.locator("(//button[@id='BloodDis'])[2]");
        this.Next=this.Medical.locator("//button[@id='MD_Next']");
    }
async MedicalsFn(category:any,Weight:number,Height:number){
await this.weight.fill(String(Weight));
await this.height.fill(String(Height));
//IF statement to handle the smoke question, since for POS version Smoke Q available at LA Details
if(category!="POS"){
await this.Smoke.click();
}
await this.Alcohol.click();
await this.Defermity.click();
await this.Narcotics.click();
await this.MedLeave.click();
await this.Injury.click();
await this.Ailments.click();
await this.HIV.click();
await this.Astama.click();
await this.Diabetes.click();
await this.AnyIllness.click();
await this.EyeDisorder.click();
await this.IllnessIn5Yrs.click();
await this.BloodDisorder.click();
await this.Next.click();
} 
}