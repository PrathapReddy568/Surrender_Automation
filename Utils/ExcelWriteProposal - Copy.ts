import * as XLSX from 'xlsx';
import fs from 'fs';

export class ExcelWriter {

  
  static SurrnederWrite(filePath: string,sheetName: string,PolicyNo?: any,DO?:any,PlanName?: any,
    Status?:any,DOC?:any,SurrenderDate?:any,DifferenceDays?:any,FUP?:any,SA?:any,PT?:any,PPT?:any,
    Frequency?:any,Installment?:any,BasicPremium?:any,AnnualPremium?:any,RiderPremium?:any,
    TolPremPaidValue?:any,GSVtolBonusValue?:any,GSVfactorValue?:any,GSVvalue?:any,CVBfactor?:any,CVBvalue?:any,
    PaidUpSAValue?:any,SSVBonus?:any,SSVfactorValue?:any,SSVvalue1?:any,GrossAmt?:any,NetAmt?:any,alertmsg?:any,NoData?:any)
  
     {
    let workbook: XLSX.WorkBook;
    let worksheet: XLSX.WorkSheet;
    let data: any[] = [];

    // Load or create workbook
    if (fs.existsSync(filePath)) {
      workbook = XLSX.readFile(filePath);
      worksheet = workbook.Sheets[sheetName];

      if (worksheet) {
        data = XLSX.utils.sheet_to_json(worksheet);
      }
    } else {
      workbook = XLSX.utils.book_new();
    }
    const serialNo = data.length+1; // append new Serial no
    // Append new row
    data.push({
      Sno:serialNo,
      PolicyNo: PolicyNo,
      DO:DO,
      PlanName: PlanName,
      Status:Status,
      DOC:DOC,
      SurrenderDate:SurrenderDate,
      DifferenceDays:DifferenceDays,
      FUP:FUP,
      SA:SA,
      PT:PT,
      PPT:PPT,
      Frequency:Frequency,
      Installment:Installment,
      BasicPremium:BasicPremium,
      AnnualPremium:AnnualPremium,
      RiderPremium:RiderPremium,
      TolPremPaidValue:TolPremPaidValue,
      GSVtolBonusValue:GSVtolBonusValue,
      GSVfactorValue:GSVfactorValue,
      GSVvalue:GSVvalue,
      CVBfactor:CVBfactor,
      CVBvalue:CVBvalue,
      PaidUpSAValue:PaidUpSAValue,
      SSVBonus:SSVBonus,
      SSVfactorValue:SSVfactorValue,
      SSVvalue1:SSVvalue1,
      GrossAmt:GrossAmt,
      NetAmt : NetAmt,
      Remarks:alertmsg, // alertmsg capturing into excel file for not eligible policies UNDER surrender.ts file.
      Comments: NoData,
      CapturedOn: new Date().toLocaleString()
    });
    // Convert back to sheet
    const newSheet = XLSX.utils.json_to_sheet(data);

    // Replace or add sheet safely
    workbook.Sheets[sheetName] = newSheet;

    if (!workbook.SheetNames.includes(sheetName)) {
      workbook.SheetNames.push(sheetName);
    }

    // Write file
    XLSX.writeFile(workbook, filePath);
  }
}
