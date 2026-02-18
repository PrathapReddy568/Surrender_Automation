import { expect, Page } from "@playwright/test";
import { ExcelWriter } from "../Utils/ExcelWriteProposal";
import path from "path";

export class ProposalGenCls{
    ProposalNo: Page;
    ProposalGenAssert: any;
    ProposalSubmit: any;
    Done: any;
    selectedPlanName: string;
  
    

    constructor(page:Page,selectedPlanName:string){
        
        this.ProposalNo=page
        this.selectedPlanName=selectedPlanName;
        this.ProposalGenAssert=this.ProposalNo.getByText('Your proposal has been successfully submitted',{exact:true});
        this.ProposalSubmit=this.ProposalNo.getByText('Submit',{exact:true});
        this.Done=this.ProposalNo.getByText('Done',{exact:true});
       
        
    }
    async ProposalGenFn(){
        
       
        await expect(this.ProposalGenAssert).toBeVisible({timeout:30000});
        await this.ProposalSubmit.click();
        const CompleteText = (await this.ProposalNo.locator('label', { hasText: 'Proposal Number' }).innerText());
        const ProposalNo = CompleteText.split(':')[1].trim();
        console.log(ProposalNo);
        console.log(this.selectedPlanName); // retrive the plan name
        const selectedPlanName=await this.selectedPlanName;// retrive the plan name
        const excelPath = path.join(__dirname,'..','TestData','GeneratedProposals.xlsx');
        ExcelWriter.writeProposalNo(excelPath,'ProposalData',selectedPlanName,ProposalNo,);
        await this.Done.click();
        
    }

}