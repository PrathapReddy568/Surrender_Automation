
import xlsx from 'xlsx';

export class ExcelUtils {

  static GetExcelData(FilePath: string, SheetName: string) {
    try {
      const workBook = xlsx.readFile(FilePath);
      const sheet = workBook.Sheets[SheetName];

      // Step 1: Read raw JSON
      const rawData: any[] = xlsx.utils.sheet_to_json(sheet);

      // Step 2: Clean BOM / Unicode from headers
      const cleanedData = rawData.map((row: any) => {
        const cleanedRow: any = {};

        for (const key in row) {
          const cleanKey = key.replace(/^\uFEFF/, '').trim();
          cleanedRow[cleanKey] = row[key];
        }

        return cleanedRow;
      });

      // Step 3: Date formatting logic (UNCHANGED)
      cleanedData.forEach((row: any) => {
        if (typeof row.FromDt === 'number') {
          row.FromDt = xlsx.SSF.format("dd-mm-yyyy", row.FromDt);
        }

        if (typeof row.Todate === 'number') {
          row.Todate = xlsx.SSF.format("dd-mm-yyyy", row.Todate);
        }
        if(typeof row.SelectMonth === 'number'){
          row.SelectMonth = xlsx.SSF.format("mmm-yyyy", row.SelectMonth);
        }
  
      });

      //console.log(cleanedData);  // to verify data is reading
      return cleanedData;

    } catch (error) {
      console.log("File Not found", FilePath);
      console.log(error);
      return [];
    }
  }
}
