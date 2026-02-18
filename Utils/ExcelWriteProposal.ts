import * as XLSX from 'xlsx';
import fs from 'fs';

export class ExcelWriter {

  static writeProposalNo(filePath: string,sheetName: string,selectedPlanName: string,proposalNo: any) {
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

    // Append new row
    data.push({
      ProposalNumber: proposalNo,
      PlanName: selectedPlanName.trim(),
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
