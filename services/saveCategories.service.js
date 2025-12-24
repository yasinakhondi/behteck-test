import * as categoryRepo from '../repositories/category.repository.js';
import { normalizeString } from '../validators/product.validator.js';

export const saveCategories = async (categoryNames) => {
  try {
    if (!categoryNames || categoryNames.length === 0) {
      return { created: 0, found: 0, total: 0 };
    }

    const uniqueCategories = [
      ...new Set(
        categoryNames
          .filter(Boolean)
          .map((name) => normalizeString(name))
          .filter((name) => name.length > 0)
      ),
    ];

    if (uniqueCategories.length === 0) {
      return { created: 0, found: 0, total: 0 };
    }

    const upsertResponse =
      await categoryRepo.upsertCategories(uniqueCategories);

    if (!upsertResponse?.result) {
      throw new Error('Failed to save categories to database');
    }

    const bulkResult = upsertResponse.result;

    return {
      created: bulkResult.upsertedCount || 0,
      found: bulkResult.matchedCount || 0,
      total: uniqueCategories.length,
    };
  } catch (error) {
    throw new Error(`Failed to save categories: ${error.message}`);
  }
};
