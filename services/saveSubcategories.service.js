import * as subcategoryRepo from '../repositories/subcategory.repository.js';
import * as categoryRepo from '../repositories/category.repository.js';
import { normalizeName } from '../utils/normalizeString.js';

export const saveSubcategories = async (validProducts) => {
  try {
    if (!validProducts || validProducts.length === 0) {
      return { upsertResponse: { result: { matchedCount: 0, upsertedCount: 0, modifiedCount: 0 } } };
    }

    // Get all categories and create map with normalized names for matching
    const categories = await categoryRepo.findCategories();
    const categoryIdByName = new Map(
      categories.map((c) => [normalizeName(c.name), c._id])
    );

    // Extract unique (category, subcategory) pairs
    const uniquePairs = new Map();

    for (const product of validProducts) {
      const categoryKey = normalizeName(product.category);
      if (!categoryKey) continue;

      const categoryId = categoryIdByName.get(categoryKey);
      if (!categoryId) continue;

      const subcategoryName = normalizeName(product.subcategory);
      if (!subcategoryName) continue;

      const key = `${categoryId.toString()}|${subcategoryName}`;
      if (!uniquePairs.has(key)) {
        uniquePairs.set(key, {
          name: subcategoryName,
          category: categoryId,
        });
      }
    }

    const subDocs = Array.from(uniquePairs.values());

    if (subDocs.length === 0) {
      return { upsertResponse: { result: { matchedCount: 0, upsertedCount: 0, modifiedCount: 0 } } };
    }

    const upsertResponse = await subcategoryRepo.upsertSubcategories(subDocs);

    return { upsertResponse };
  } catch (error) {
    throw error;
  }
};
