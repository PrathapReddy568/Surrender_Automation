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



constructor(page:Page){
this.Source=page;
this.SourceYes=this.Source.locator("(//span[normalize-space()='Yes'])[1]");
this.SourceBy=this.Source.locator("//div[@name='SourceBy1']");
this.SourceBy1=this.Source.getByText('Direct',{exact:true});
this.sourceCode=this.Source.locator("//div[@name='SourceCode1']");
this.sourceCode2=this.Source.getByText('M04139-MAYUR BAROT',{exact:true});
this.sourceCode1=this.Source.getByText('J02076-JEET YOGESH KANSARA	',{exact:true});
this.Next=this.Source.getByText('Next',{exact:true});
this.SourceConfirm=this.Source.locator("(//button[@type='button'])[6]");

}
async SourcePageFn(UserID:string){
   await this.SourceYes.click();
   await this.SourceBy.click();
   await this.SourceBy1.click();
   await this.sourceCode.click();
   if(UserID=="M04139"){
    await this.sourceCode2.click();
   }else{
//User ID==J02076
   await this.sourceCode1.click();
   }
   await this.Next.click(); 
   await this.SourceConfirm.click();
   
}
}