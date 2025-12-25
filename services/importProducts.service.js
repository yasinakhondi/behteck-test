import { readFromExcel } from './readFromExcel.service.js';
import mapExcelRowToProduct from '../utils/excelMapper.js';
import { validateProducts } from '../validators/product.validator.js';
import { saveCategories } from './saveCategories.service.js';
import { saveSubcategories } from './saveSubcategories.service.js';
import { saveProducts } from './saveProducts.service.js';
import logger from '../utils/logger.js';

export const importProducts = async (file, importId) => {
  try {
    // read from excel
    logger.info('Reading Excel file', { importId });
    const { rows } = readFromExcel(file);
    logger.info('Excel file read successfully', {
      importId,
      totalRows: rows.length,
    });

    // map excel row to product
    logger.info('Mapping Excel rows to products', { importId });
    const mappedProducts = rows
      .map((row) => mapExcelRowToProduct(row))
      .filter((product) => product !== null);
    logger.info('Mapping completed', {
      importId,
      mappedProductsCount: mappedProducts.length,
      skippedRows: rows.length - mappedProducts.length,
    });

    // validate products
    logger.info('Validating products', { importId });
    const validationResult = validateProducts(mappedProducts);
    const validProducts = validationResult.valid.map((item) => item.product);
    logger.info('Validation completed', {
      importId,
      validProductsCount: validProducts.length,
      invalidProductsCount: validationResult.invalid.length,
      totalErrors: validationResult.totalErrors,
    });

    // Save categories to database
    logger.info('Saving categories to database', { importId });
    const saveCategoriesData = await saveCategories(validProducts);
    logger.info('Categories saved successfully', {
      importId,
      categoryResults: saveCategoriesData,
    });

    // Save subcategories to database
    logger.info('Saving subcategories to database', { importId });
    const subcategoryResults = await saveSubcategories(validProducts);
    logger.info('Subcategories saved successfully', {
      importId,
      subcategoryResults,
    });

    // Save products to database
    logger.info('Saving products to database', { importId });
    const productResults = await saveProducts(validProducts);
    logger.info('Products saved successfully', {
      importId,
      productResults,
    });

    return {
      categoryResults: saveCategoriesData,
      subcategoryResults: subcategoryResults,
      productResults: productResults,
    };
  } catch (error) {
    logger.error('Error during import process', {
      importId,
      error: error.message,
      stack: error.stack,
    });
    throw error;
  }
};
