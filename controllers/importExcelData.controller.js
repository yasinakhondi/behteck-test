import { importProducts } from '../services/importProducts.service.js';

export const importExcelController = async ({ file }) => {
  try {
    const result = await importProducts(file);
    return {
      status: 200,
      success: true,
      message: 'Excel file imported successfully',
      data: result,
    };
  } catch (error) {
    throw error;
  }
};
