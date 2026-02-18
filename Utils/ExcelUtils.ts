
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
        if (typeof row.LaDOB === 'number') {
          row.LaDOB = xlsx.SSF.format("dd-mm-yyyy", row.LaDOB);
        }

        if (typeof row.NomineeDOB === 'number') {
          row.NomineeDOB = xlsx.SSF.format("dd-mm-yyyy", row.NomineeDOB);
        }
      });

      //console.log(cleanedData); 
      return cleanedData;

    } catch (error) {
      console.log("File Not found", FilePath);
      console.log(error);
      return [];
    }
  }
}


// import xlsx from 'xlsx'
// export class ExcelUtils{
    
//     static GetExcelData(FilePath:string,SheetName:string){
//         try{
//           const workBook = xlsx.readFile(FilePath);
//           const sheet = workBook.Sheets[SheetName]
//           //Read RAW JSON
//           const JsonData = xlsx.utils.sheet_to_json(sheet)
          
// JsonData.forEach((row:any)=>{
//         if (typeof row.LaDOB==='number'){
//     row.LaDOB=xlsx.SSF.format("dd-mm-yyyy",row.LaDOB)        
//             }
//         if(typeof row.NomineeDOB==='number'){
//     row.NomineeDOB=xlsx.SSF.format("dd-mm-yyyy",row.NomineeDOB)        
//         }
//         }
        
//     );
//     //console.log(JsonData); 
//     return JsonData  
          
//         }catch(error){
//             console.log("File Not found", FilePath);
//             console.log(error);
//         }

//     }
// }

//ExcelUtils.GetExcelData("D:/FrameWorkPW/TestData/Data.xlsx","ScrutinyData");