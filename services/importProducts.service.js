import { readFromExcel } from './readFromExcel.service.js';
import mapExcelRowToProduct from '../utils/excelMapper.js';
import { validateProducts } from '../validators/product.validator.js';
import { saveCategories } from './saveCategories.service.js';
import { saveSubcategories } from './saveSubcategories.service.js';
import { saveProducts } from './saveProducts.service.js';

export const importProducts = async (file) => {
  try {
    // read from excel
    const { rows } = readFromExcel(file);

    // map excel row to product
    const mappedProducts = rows
      .map((row) => mapExcelRowToProduct(row))
      .filter((product) => product !== null);

    // validate products
    const validProducts = validateProducts(mappedProducts).valid.map(
      (item) => item.product
    );

    // Save categories to database
    const saveCategoriesData = await saveCategories(validProducts);

    // Save subcategories to database
    const subcategoryResults = await saveSubcategories(validProducts);

    // Save products to database
    const productResults = await saveProducts(validProducts);

    return {
      categoryResults: saveCategoriesData,
      subcategoryResults: subcategoryResults,
      productResults: productResults,
    };
  } catch (error) {
    throw error;
  }
};
