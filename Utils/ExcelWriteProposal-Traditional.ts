import * as XLSX from 'xlsx';
import fs from 'fs';

export class ExcelWriter {

  
  static SurrnederWrite(filePath: string,sheetName: string,PolicyNo?:any,PlanName?: any,
    Status?:any,DOC?:any,SurrenderDate?:any,DifferenceDays?:any,FUP?:any,SA?:any,PT?:any,PPT?:any,
    Frequency?:any,Installment?:any,BasicPremium?:any,AnnualPremium?:any,RiderPremium?:any,GrossAmt?:any,NetAmt?:any,DynamicTable?:Record<string, any>,
    BonusTable?:Record<string, any>[],GSVTable?:Record<string, any>,SSVTable?:Record<string, any>,alertmsg?:any,NoData?:any)
  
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
    const row: any = {
  Sno: serialNo,
  CapturedOn: new Date().toLocaleString()
};
    if(PolicyNo!==undefined) row.PolicyNo=PolicyNo;
    if(NoData!==undefined) row.NoData=NoData;
    if(PlanName!==undefined) row.PlanName=PlanName;
    if(Status!==undefined) row.Status=Status;
    if(DOC!==undefined) row.DOC=DOC;
    if(SurrenderDate!==undefined) row.SurrenderDate=SurrenderDate;
    if(DifferenceDays!==undefined) row.DifferenceDays=DifferenceDays;
    if(FUP!==undefined) row.FUP = FUP;
    if(SA!==undefined) row.SA=SA;
    if(PT!==undefined) row.PT=PT;
    if(PPT!==undefined) row.PPT=PPT;
    if(Frequency!==undefined) row.Frequency=Frequency;
    if(Installment!==undefined) row.Installment=Installment;
    if(BasicPremium!==undefined) row.BasicPremium=BasicPremium;
    if(AnnualPremium!==undefined) row.AnnualPremium=AnnualPremium;
    if(RiderPremium!==undefined) row.RiderPremium=RiderPremium;
    if(GrossAmt!==undefined) row.GrossAmt=GrossAmt;
    if(NetAmt!==undefined) row.NetAmt=NetAmt;
    //Benefit Dynamic table
    if(DynamicTable){Object.assign(row, DynamicTable);}
    //Bonus Dynamic table
    if (BonusTable?.length) {
    BonusTable.forEach((bonus, index) => {
        Object.entries(bonus).forEach(([key, value]) => {
            row[`Bonus${index + 1}_${key}`] = value;
        });
    });
  }
    if(GSVTable){Object.assign(row, GSVTable);}
    if(SSVTable){Object.assign(row, SSVTable);}
    if(alertmsg!==undefined) row.alertmsg=alertmsg;
    if(NoData!==undefined) row.NoData=NoData;

    data.push(row);
    //console.log(row);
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
