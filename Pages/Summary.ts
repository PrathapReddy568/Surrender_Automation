import { Page } from "@playwright/test";

export class SummaryCls{
Summary: Page;
    DocCheckBox: any;
    DocConfirm: any;
    NEXT: any;

constructor(page:Page){
this.Summary=page;
this.DocCheckBox=this.Summary.locator("//input[@class='ant-checkbox-input']");
this.DocConfirm=this.Summary.getByRole('button',{name:'Confirm'});
this.NEXT=this.Summary.getByText('Next',{exact:true});

}
async SummaryFn(){
    await this.DocCheckBox.check();
    await this.DocConfirm.click();
    await this.NEXT.click();
    
}
}