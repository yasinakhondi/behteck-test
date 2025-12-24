import XLSX from 'xlsx';
import { validateExcelStructure } from '../validators/excelStructure.validator.js';

export const readFromExcel = (file) => {
  try {
    if (!file || !file.buffer) {
      throw new Error('File is required');
    }

    const workbook = XLSX.read(file.buffer, { type: 'buffer' });

    if (!workbook || !workbook.SheetNames || workbook.SheetNames.length === 0) {
      throw new Error('Excel file has no sheets');
    }

    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) {
      throw new Error('Excel sheet is empty or invalid');
    }

    const rows = XLSX.utils.sheet_to_json(worksheet, {
      raw: false,
      defval: null,
    });

    if (!rows || rows.length === 0) {
      throw new Error('Excel file is empty');
    }

    const structureValidation = validateExcelStructure(rows);
    if (!structureValidation.isValid) {
      throw new Error(
        `Excel structure validation failed: ${structureValidation.errors.join(', ')}`
      );
    }

    return { rows, sheetName };
  } catch (error) {
    throw new Error(`Failed to read Excel file: ${error.message}`);
  }
};
