import xlsx from 'xlsx';
export function readExcel(filePath)
{
    const wordbook=xlsx.readFile(filePath);
    const sheetName=workbook.SheetNames[0];
    const sheet=workbook.sheets[sheetName];

    const data=xlsx.utils.sheet_to_json(sheet);
    return data;
}