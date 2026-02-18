import { expect, Page } from "@playwright/test";
import path from "node:path";

export class DocUploadCls{
    Documents: Page;
    AgeProof: any;
    DocAssert: any;
    IdProof: any;
    IdProof1: any;
    IdProofUpload: any;
    AddProof: any;
    AddProof1: any;
    AddProofUpload: any;
    Diclaration: any;
    Next: any;
    IncProof: any;
    IncProof1: any;
    IncProofUpload: any;

    constructor(page:Page){
        this.Documents=page;
        this.DocAssert=this.Documents.getByText('Documents Upload',{exact:true});
        this.AgeProof=this.Documents.locator("(//input[@id='upload[object Object]'])[1]");
        
        this.IdProof=this.Documents.locator("//div[@name='IDPRDoc']");
        this.IdProof1=this.Documents.getByText('Ration card',{exact:true});
        this.IdProofUpload=this.Documents.locator("(//input[@id='upload[object Object]'])[2]");
        
        this.AddProof=this.Documents.locator("//div[@name='AddPRDoc']");
        this.AddProof1=this.Documents.getByText('Electricity Bill',{exact:true});
        this.AddProofUpload=this.Documents.locator("(//input[@id='upload[object Object]'])[3]");

        this.IncProof=this.Documents.locator("//div[@name='IncoPRDoc']");
        this.IncProof1=this.Documents.getByText('IT Returns last 2 years',{exact:true});
        this.IncProofUpload=this.Documents.locator("(//input[@id='upload[object Object]'])[5]");

        this.Diclaration=this.Documents.locator("(//input[@id='upload[object Object]'])[4]");
        
        this.Next=this.Documents.getByText('Next',{exact:true});

        
    }
async DocUploadFn(){
    await expect(this.DocAssert).toBeVisible({timeout:30000});
    const AgeProof= path.join(__dirname,"../TestData/Photo.jpg");
    await this.AgeProof.setInputFiles(AgeProof);
    const IdProof = path.join(__dirname,'..','TestData','Photo1.jpg');
    await this.IdProof.click();
    await this.IdProof1.click();
    await this.IdProofUpload.setInputFiles(IdProof);
    const AddProof=path.join(__dirname,"../TestData/Photo2.jpg");
    await this.AddProof.click();
    await this.AddProof1.click();
    await this.AddProofUpload.setInputFiles(AddProof);
    const Diclaraion = path.join(__dirname,'..','TestData','Photo3.jpg');
    await this.Diclaration.setInputFiles(Diclaraion);
    await this.IncProof.click();
    await this.IncProof1.click();
    const IncProofDoc=path.join(__dirname,"../TestData/Photo2.jpg");
    await this.IncProofUpload.setInputFiles(IncProofDoc);
    await this.Documents.waitForTimeout(5000);
    await this.Next.click();

}
}