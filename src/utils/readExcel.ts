import * as XLSX from "xlsx";
import * as path from "path";
export function readExcelFile(){
    const filePath = path.join(__dirname, "../data/jornadas.xlsx");
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = sheetName ? workbook.Sheets[sheetName] : undefined;

    if (!sheet) {
        throw new Error("Nenhuma planilha encontrada no arquivo Excel.");
    }

    const data = XLSX.utils.sheet_to_json(sheet);
    return data;
}