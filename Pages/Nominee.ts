import { Page,expect } from "@playwright/test";
import { TIMEOUT } from "node:dns";


export class NomineeCls {
    Nominee1: any;
    NomineeAssert: any;
    NomineeSal: any;
    NomineeSal1: any;
    NomineeFName: any;
    nomineeLName: any;
    NomineeDOB: any;
    NomineeGender: any;
    NomineeRelation: any;
    NomineeRelation1: any;
    Next: any;
    NomineeShare: any;
    NomineeMobile: any;
    nomineeAccNo: any;
    nomineeIFSC: any;
    BankName: any;
    NomineeAdd: any;
    AddNominee: any;


constructor(page:Page){
        this.Nominee1 = page;
    this.NomineeAssert=this.Nominee1.getByText('Nominee Details',{exact:true});
    this.NomineeSal=this.Nominee1.locator("//div[@name='Salutation']");
    this.NomineeSal1=this.Nominee1.getByText('Mr.',{exact:true});
    this.NomineeFName=this.Nominee1.getByPlaceholder('First Name');
    this.nomineeLName=this.Nominee1.getByPlaceholder('Last Name');
    this.NomineeDOB=this.Nominee1.locator("//input[@name='DOB']");
    this.NomineeGender=this.Nominee1.getByText('Male',{exact:true});
    this.NomineeRelation=this.Nominee1.locator("//div[@name='Relationship']");
    this.NomineeRelation1=this.Nominee1.getByText('Father',{exact:true});
    this.NomineeShare = this.Nominee1.getByPlaceholder('Nominee Share %',{exact:true});
    this.NomineeMobile=this.Nominee1.getByPlaceholder('Mobile Number',{exact:true});
    this.nomineeAccNo = this.Nominee1.getByPlaceholder('Nominee Account Number',{exact:true});
    this.nomineeIFSC = this.Nominee1.getByPlaceholder('Nominee IFSC Code',{exact:true});
    this.BankName=this.Nominee1.getByPlaceholder('Nominee Bank Name',{exact:true});
    this.NomineeAdd = this.Nominee1.locator("//button[@name='IsSameAsPropAddr']");
    this.AddNominee = this.Nominee1.getByText('+ Add Nominee', { exact: true })
    this.Next=this.Nominee1.getByText('Next',{exact:true});
    
    }  
async NomineeFn(NomineeFirName:any,NomineeLastName:any,NomineeDOB:any){

    await expect(this.NomineeAssert).toBeVisible({timeout:30000});
    await this.NomineeSal.click();
    await this.NomineeSal1.click();
    await this.NomineeFName.fill(NomineeFirName);
    await this.nomineeLName.fill(NomineeLastName);
    await this.NomineeDOB.fill(NomineeDOB);
    await this.NomineeGender.click();
    await this.NomineeRelation.click();
    await this.NomineeRelation1.click();
    await this.NomineeShare.click().fill('100');
    await this.NomineeMobile.click().fill('9642914060');
    await this.nomineeAccNo.click().fill('621417986');
    await this.nomineeIFSC.click().fill('SBIN0020446');
    await this.Nominee1.keyboard.press('Tab');
    await expect(this.BankName).toHaveValue('STATE BANK OF INDIA');
    await this.NomineeAdd.click();
    await this.AddNominee.click();
    await this.Next.click();
}  
}
