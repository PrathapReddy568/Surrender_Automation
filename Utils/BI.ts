import { Page,Locator } from "@playwright/test";
export class BI_Download{
    
  
    static async Bi_download(Page:Page,BI:string,planname:string,Sno:number,BI_Yes:Locator,BI_No:Locator,BI_downloaded:Locator){

    const now = new Date(); // created date object
    //concating the date & time
    const timeStamp = (now.getFullYear().toString()+String(now.getMonth()+1).padStart(2,'0')+
                    String(now.getDate()).padStart(2,'0')+'_'+String(now.getHours()).padStart(2,'0')
                    +String(now.getMinutes()).padStart(2,'0')+String(now.getSeconds()).padStart(2,'0'));

    // BI Logic written here below
    //console.log(BI,"TypeOf:", typeof BI);
    if(BI?.trim().toUpperCase()==="YES"){
    //console.log("Yes-entered");
    const DownloadPromise= Page.waitForEvent('download');
    await BI_Yes.click();
    const download = await DownloadPromise;
    await download.saveAs(`download/BI_${planname}_${Sno}_${timeStamp}.pdf`);
    await BI_downloaded.click();
    }else{
        //console.log("No-entered");
        await BI_No.click();
    }
    }

}