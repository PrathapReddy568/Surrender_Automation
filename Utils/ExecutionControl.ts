import { ExcelUtils } from "./ExcelUtils";
import { Config } from "../Config/Config";

export function shouldRunTest(testName: string): boolean {

    const data = ExcelUtils.GetExcelData(Config.EXCEL_PATH, "TestExecution");
    const row = data.find(
        x => x.TestName.trim().toUpperCase() === testName.trim().toUpperCase()
    );
    console.log("Searching:", testName);
    console.log("Matched Row:", row);

    if (!row){
        console.log("No row found");
        return false;
    }
    const result = String(row.Execute).trim().toUpperCase() === "YES";
    //return row.Execute.trim().toUpperCase() === "YES";
    console.log("Result =", result);

    return result;
}