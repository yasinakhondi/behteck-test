import { importProducts } from '../services/importProducts.service.js';
import logger from '../utils/logger.js';

export const importExcelController = async ({ file }) => {
  const importId = `import-${Date.now()}`;

  try {
    logger.info('Import started', {
      importId,
      fileName: file?.originalname,
      fileSize: file?.size,
    });

    const result = await importProducts(file, importId);

    logger.info('Import completed successfully', {
      importId,
      fileName: file?.originalname,
      result: {
        categories: result.categoryResults,
        subcategories: result.subcategoryResults,
        products: result.productResults,
      },
    });

    return {
      status: 200,
      success: true,
      message: 'Excel file imported successfully',
      data: result,
    };
  } catch (error) {
    logger.error('Import failed', {
      importId,
      fileName: file?.originalname,
      error: error.message,
      stack: error.stack,
    });
    throw error;
  }
};
