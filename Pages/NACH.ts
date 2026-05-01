import { expect, Page } from "@playwright/test";
import path from "node:path";

export class NACHcls{
    Nach: Page;
    NachAssert: any;
    NachReg: any;
    ManualNACH: any;
    AddManualNach: any;
    AccHolderName: any;
    AccNo: any;
    AccReEnter: any;
    IFSC: any;
    IFSCsearch: any;
    AccType: any;
    AccType1: any;
    PrefDate: any;
    PrefDate1: any;
    NEFTsameNACH: any;
    Save: any;
    NachPreviewOK: any;
    FrtPage: any;
    BackPage: any;
    bnkBook: any;
    NEXT: any;
    FrnPagePOS: any;
    BackPagePOS: any;
    bnkBookPOS: any;

    constructor(page:Page){
        this.Nach=page;
        this.NachAssert =this.Nach.getByRole('heading',{ name:'NACH Registration'});
        this.NachReg=this.Nach.locator("//div[@name='NachRegdr']");
        this.ManualNACH=this.Nach.getByText('Manual NACH',{exact:true});
        this.AddManualNach=this.Nach.getByText('Add NACH Bank Details',{exact:true});
        this.AccHolderName=this.Nach.getByPlaceholder('Account Holder Name',{exact:true});
        this.AccNo=this.Nach.getByPlaceholder('Enter Account Number',{exact:true});
        this.AccReEnter=this.Nach.locator("//input[@name='reEnterAccountnum']");
        this.IFSC=this.Nach.getByPlaceholder('IFSC Code',{exact:true});
        this.IFSCsearch=this.Nach.locator("//span[@aria-label='search']//*[name()='svg']");
        this.AccType=this.Nach.locator("//div[@name='AccountTypeMN']");
        this.AccType1=this.Nach.getByText('Saving').last();
        this.PrefDate=this.Nach.locator("//div[@name='PrefDebitDateMN']");
        this.PrefDate1=this.Nach.getByText('4',{exact:true});
        this.NEFTsameNACH=this.Nach.getByText('Yes',{exact:true});
        this.Save=this.Nach.getByText('Save',{exact:true});
        this.NachPreviewOK=this.Nach.getByRole('button',{name:'Ok'});
        this.FrtPage=this.Nach.locator("//div[@class='ant-upload ant-upload-select']//span[@class='ant-upload']//input[@id='upload1']"); //ULIP , NonPOS
        this.FrnPagePOS=this.Nach.locator("//div[@class='ant-upload ant-upload-select']//input[@id='upload0']") //POS
        this.BackPage=this.Nach.locator("//div[@class='ant-upload ant-upload-select']//span[@class='ant-upload']//input[@id='upload2']");//ULIP , NonPOS
        this.BackPagePOS=this.Nach.locator("//div[@class='ant-upload ant-upload-select']//input[@id='upload1']");//POS
        this.bnkBook=this.Nach.locator("//div[@class='ant-upload ant-upload-select']//span[@class='ant-upload']//input[@id='upload3']");//ULIP , NonPOS
        this.bnkBookPOS=this.Nach.locator("//div[@class='ant-upload ant-upload-select']//input[@id='upload2']");//POS
        this.NEXT=this.Nach.getByText('Next',{exact:true})

    }
    async NachFn(category:string,NACHAccHolderName:string,NACHAccNumber:any,NACHAccNumberReEnter:any,IFSCcode:string){
        await expect(this.NachAssert).toBeVisible({timeout:30000});
        await this.NachReg.click();
        await this.ManualNACH.click();
        await this.AddManualNach.click();
        await this.AccHolderName.fill(NACHAccHolderName);
        await this.AccNo.fill(String(NACHAccNumber));
        await this.AccReEnter.fill(String(NACHAccNumberReEnter));
        await this.IFSC.fill(IFSCcode);
        await this.IFSCsearch.click();
        await this.AccType.click();
        await this.AccType1.click();
        await this.PrefDate.click();
        await this.Nach.waitForTimeout(500);
        await this.PrefDate1.click();
        await this.NEFTsameNACH.click();
        await this.Save.click();
        await this.NachPreviewOK.click();
        await this.Nach.waitForTimeout(1500);
        if(category?.trim().toUpperCase()!="POS"){
        const FrtPageUpload= path.join(__dirname,'..','TestData','Photo.jpg'); // FrontPage
        await this.FrtPage.setInputFiles(FrtPageUpload);
        await this.Nach.waitForTimeout(3000);
        const BackPageUpload=path.join(__dirname,"../Testdata/Photo1.jpg")// BackPage
        await this.BackPage.setInputFiles(BackPageUpload);
        await this.Nach.waitForTimeout(3000);
        const bnkUpload = path.join(__dirname,'..','TestData','photo2.jpg');//Bank Proof
        await this.bnkBook.setInputFiles(bnkUpload);
        await this.Nach.waitForTimeout(3000);
    }else{
        const FrtPageUpload= path.join(__dirname,'..','TestData','Photo.jpg'); // FrontPage
        await this.FrnPagePOS.setInputFiles(FrtPageUpload);
        await this.Nach.waitForTimeout(3000);
        const BackPageUpload=path.join(__dirname,"../Testdata/Photo1.jpg")// BackPage
        await this.BackPagePOS.setInputFiles(BackPageUpload);
        await this.Nach.waitForTimeout(3000);
        const bnkUpload = path.join(__dirname,'..','TestData','photo2.jpg');//Bank Proof
        await this.bnkBookPOS.setInputFiles(bnkUpload);  
        await this.Nach.waitForTimeout(3000);
    }
        await this.Nach.waitForTimeout(3000);
        await this.NEXT.click();

    }
}