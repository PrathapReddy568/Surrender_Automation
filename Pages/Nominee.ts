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


constructor(page:Page){
        this.Nominee1 = page;
    this.NomineeAssert=this.Nominee1.getByText('Nominee Details',{exact:true});
    this.NomineeSal=this.Nominee1.locator("//div[@name='Salut']");
    this.NomineeSal1=this.Nominee1.getByText('Mr.',{exact:true});
    this.NomineeFName=this.Nominee1.getByPlaceholder('First Name');
    this.nomineeLName=this.Nominee1.getByPlaceholder('Last Name');
    this.NomineeDOB=this.Nominee1.locator("//input[@name='dbn']");
    this.NomineeGender=this.Nominee1.getByText('Male',{exact:true});
    this.NomineeRelation=this.Nominee1.locator("//div[@name='reln']");
    this.NomineeRelation1=this.Nominee1.getByText('Father',{exact:true});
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
    await this.Next.click();
}  
}
