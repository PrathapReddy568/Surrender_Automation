import { Page } from "@playwright/test";


export class OtherDetails {
    OtherDetail:Page
    OtherQ1: any;
    OtherQ2: any;
    OtherQ3: any;
    OtherQ4: any;
    AddMem: any;
    MemName: any;
    MemAge: any;
    MemRelationship: any;
    MemRelationship1: any;
    MemStatus: any;
    MemStatusA: any;
    MemHeathStatus: any;
    MemHeathStatusG: any;
    Mem1Done: any;
    MemRelationship2: any;
    Next: any;
    MemStatusA1: any;
    MemHeathStatusG1: any;
    
    
    constructor(page:Page){
    this.OtherDetail=page;
    this.OtherQ1=this.OtherDetail.locator("(//button[@type='button'])[2]");
    this.OtherQ2=this.OtherDetail.locator("(//button[@type='button'])[4]");
    this.OtherQ3=this.OtherDetail.locator("(//button[@type='button'])[6]");
    this.OtherQ4=this.OtherDetail.locator("(//button[@type='button'])[8]");
   //Father Details
    this.AddMem=this.OtherDetail.locator("//button[@class='ant-btn css-zg0ahe ant-btn-default col-xl-3 col-lg-3 col-md-6 col-10 mt-0 addFMBtn']");
    this.MemName=this.OtherDetail.locator("//input[@name='name']");
    this.MemAge=this.OtherDetail.locator("//input[@name='age']");
    this.MemStatus=this.OtherDetail.locator("//div[@name='status']");
    this.MemStatusA=this.OtherDetail.getByText('Alive',{exact:true});
    this.MemRelationship=this.OtherDetail.locator("//div[@name='relationship']");
    this.MemRelationship1=this.OtherDetail.getByText('Father',{exact:true});
    
    this.MemHeathStatus=this.OtherDetail.locator("//div[@name='healthStatus']");
    this.MemHeathStatusG=this.OtherDetail.getByText('Good',{exact:true});
    this.Mem1Done=this.OtherDetail.getByText('Done',{exact:true});
   //Mother Details 
    this.MemRelationship2=this.OtherDetail.getByText('Mother',{exact:true});
    this.MemStatusA1=this.OtherDetail.locator("(//div[contains(text(),'Alive')])[1]");
    this.MemHeathStatusG1=this.OtherDetail.locator("(//div[contains(text(),'Good')])[1]");
    
    this.Next=this.OtherDetail.getByText('Next',{exact:true});
}
    async OtherDetailFn(category:any,FatherName:any,FatherAge:any,MotherName:any,MotherAge:any){
        await this.OtherDetail.waitForTimeout(3000);
        await this.OtherQ1.click();
        await this.OtherQ2.click();
        await this.OtherQ3.click();
        await this.OtherQ4.click();
//IF statement to handle Family details where these not required for POS version
        if(category!=="POS"){
        //Father Details
        await this.AddMem.click();
        await this.MemName.fill(FatherName);
        await this.MemAge.fill(String(FatherAge));
        await this.MemStatus.click();
        await this.MemStatusA.click();
        await this.MemRelationship.click();
        await this.MemRelationship1.click();
        
        await this.MemHeathStatus.click();
        await this.MemHeathStatusG.click();
        await this.Mem1Done.click();
        //Mother Details
        await this.AddMem.click();
        await this.MemName.fill(MotherName);
        await this.MemAge.fill(String(MotherAge));
        await this.MemRelationship.click();
        await this.MemRelationship2.click();
        await this.MemStatus.click();
        await this.MemStatusA1.click();
        await this.MemHeathStatus.click();
        await this.MemHeathStatusG1.click();
        await this.Mem1Done.click();
       }
        await this.Next.click();
    }
}