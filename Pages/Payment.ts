import { expect, Page } from "@playwright/test";
import { TIMEOUT } from "dns/promises";
import path from "path";

export class PaymentCls{
    payment: Page;
    SinglePay: any;
    SinglePay1: any;
    PayAssert: any;
    Cheque: any;
    Cheque1: any;
    ChequeNo: any;
    BankName: any;
    BranchName: any;
    DepositBank: any;
    Pay: any;
    CreditLimit: any;


    constructor(page:Page){
        this.payment=page
        this.SinglePay=this.payment.getByRole('button',{name:'Single'});
        this.SinglePay1=this.payment.getByRole('button',{name:'Submit'});
        this.PayAssert=this.payment.getByText('Choose a payment type',{exact:true})
        this.Cheque=this.payment.getByText('Cheque/DD',{exact:true});
        this.Cheque1=this.payment.getByText('Cheque',{exact:true});
        this.ChequeNo=this.payment.locator("//input[@maxlength='6']");
        this.BankName=this.payment.locator("(//input[@role='combobox'])[1]");
        this.BranchName=this.payment.locator("//input[@maxlength='100']");
        this.DepositBank=this.payment.locator("(//input[@role='combobox'])[2]");
        this.Pay=this.payment.getByText('Pay',{exact:true});
        this.CreditLimit=this.payment.getByText(' the credit limit is in a disabled mode');
    }
async paymentFn(){

    await this.SinglePay.click();
    await this.SinglePay1.click();
    await expect(this.PayAssert).toBeVisible({timeout:30000});
    await this.Cheque.click();
    await this.Cheque1.click();
    await this.ChequeNo.fill("654321");
    await this.BankName.pressSequentially('state bank of india');
    await this.payment.keyboard.press('Enter');
    await this.BranchName.fill("Karankote");
    await this.DepositBank.pressSequentially('H');
    await this.payment.keyboard.press('Enter');
    await this.Pay.click();
   
    await this.payment.screenshot({path:'Screenshots/creditLimitExpired.png'});
   
}
}