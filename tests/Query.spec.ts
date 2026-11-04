import{test,expect,}    from '@playwright/test'
import { Query }        from '../Pages-Query/Query'
import { Config }       from '../Config/Config'
import { ExcelUtils }   from '../Utils/ExcelUtils'

const filepath = Config.EXCEL_PATH
const sheetname = 'Query'

let QueryData:any

try{
    // Read test data from the Excel sheet before creating any tests.
      QueryData = ExcelUtils.GetExcelData(filepath, sheetname);
}
catch(error){
console.log('File Not found', filepath);
console.log(error);
}

test('Query',async({page})=>{

const query = new Query(page);

await test.step('Query_login',async()=>{    
await query.SELogin(QueryData[0].Uname,QueryData[0].Password);
})
for(const Data of QueryData){
await test.step('Query_Process',async()=>{    
await query.QueryProcess(Data.PolicyNo,Data.Quote,Data.value);

})
}
})
