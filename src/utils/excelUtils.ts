import * as XLSX from 'xlsx';
import path from "path";

const filepath = path.join(__dirname, '../test-data/qa/resetPasswordAccount.xlsx');

export class ExcelUtils {

    //Read credentials from Excel
    static getCredentials() {
        const workbook = XLSX.readFile(filepath);
        const sheet = workbook.Sheets['Sheet1'];

        const data = XLSX.utils.sheet_to_json(sheet);

        //Only one row exists so data[0]
        return data[0] as { Email: string; Password: string };

    }

    //Update password in excel
    static updatePassword(newPassword: string) {
        const workbook = XLSX.readFile(filepath);
        const sheet = workbook.Sheets['Sheet1'];

        const data = XLSX.utils.sheet_to_json(sheet);

        //Updating first row Password column value
        (data[0] as any).Password = newPassword;

        //Write back updated data
        const updatedSheet = XLSX.utils.json_to_sheet(data);
        workbook.Sheets['Sheet1'] = updatedSheet;

        XLSX.writeFile(workbook, filepath);


    }
}