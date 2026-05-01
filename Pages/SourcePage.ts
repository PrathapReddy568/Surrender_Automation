import{test,expect, Page} from '@playwright/test'
export class SourcePage{
Source: Page
    SourceYes: any;
    SourceBy: any;
    SourceBy1: any;
    sourceCode: any;
    sourceCode1: any;
    Next: any;
    SourceConfirm: any;
    sourceCode2: any;
    sourceCode3: any;
   sourceCode4: any;



constructor(page:Page){
this.Source=page;
this.SourceYes=this.Source.locator("(//span[normalize-space()='Yes'])[1]");
this.SourceBy=this.Source.locator("//div[@name='SourceBy1']");
this.SourceBy1=this.Source.getByText('Direct',{exact:true});
this.sourceCode=this.Source.locator("//div[@name='SourceCode1']");
this.sourceCode2=this.Source.getByText('M04139-MAYUR BAROT',{exact:true});
this.sourceCode1=this.Source.getByText('J02076-JEET YOGESH KANSARA	',{exact:true});
this.sourceCode3=this.Source.getByText('S12250-SATYARANJAN BEHERA',{exact:true});
this.sourceCode4=this.Source.getByText('A07116-ARTI AKASH THITE	',{exact:true});
this.Next=this.Source.getByText('Next',{exact:true});
this.SourceConfirm=this.Source.locator("(//button[@type='button'])[6]");

}
async SourcePageFn(UserID:string){
   await this.SourceYes.click();
   await this.SourceBy.click();
   await this.SourceBy1.click();
   await this.sourceCode.click();
//Switch statement is used to select the Source code.
switch (UserID) {
  case "M04139":
    await this.sourceCode2.click();
    break;
  case "J02076":
    await this.sourceCode1.click();
    break;
  case "S12250":
    await this.sourceCode3.click();
    break;
  default:
   //A07116
    await this.sourceCode4.click();
}
   await this.Next.click(); 
   await this.SourceConfirm.click();
   
}
}