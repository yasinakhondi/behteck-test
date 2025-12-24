import { readFromExcel } from '../services/readFromExcel.service.js';
import mapExcelRowToProduct from '../utils/excelMapper.js';
import { validateProducts } from '../validators/product.validator.js';
import { saveCategories } from '../services/saveCategories.service.js';

export const importExcelController = async ({ file }) => {
  try {
    const { rows, sheetName } = readFromExcel(file);

    const normalizedProducts = rows
      .map((row) => mapExcelRowToProduct(row))
      .filter((product) => product !== null);

    if (normalizedProducts.length === 0) {
      return {
        status: 400,
        success: false,
        error: 'No valid products found in Excel file',
      };
    }

    const categoryNames = normalizedProducts
      .map((product) => product.category)
      .filter(Boolean);

    const categoryResults = await saveCategories(categoryNames);
    const validation = validateProducts(normalizedProducts);
    return {
      status: 200,
      success: true,
      message: 'Excel file processed successfully',
      sheetName,
      totalRows: rows.length,
      categories: {
        created: categoryResults.created,
        found: categoryResults.found,
        total: categoryResults.total,
      },
      validation: {
        valid: validation.valid.length,
        invalid: validation.invalid.length,
        totalErrors: validation.totalErrors,
      },
      data: validation.valid.map((item) => item.product),
      errors: validation.invalid.map((item) => ({
        row: item.index + 1,
        productName: item.product.name || 'Unknown',
        errors: item.errors,
      })),
    };
  } catch (error) {
    console.error('Error importing Excel file:', error);
    return {
      status: 500,
      success: false,
      error: error.message || 'Internal server error',
    };
  }
};
