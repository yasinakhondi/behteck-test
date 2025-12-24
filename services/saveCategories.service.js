import * as categoryRepo from '../repositories/category.repository.js';
import { normalizeAndUnique } from '../utils/normalizeString.js';

export const saveCategories = async (validProducts) => {
  try {
    const categoryNames = validProducts
      .map((product) => product.category)
      .filter(Boolean);

    const uniqueCategories = normalizeAndUnique(categoryNames);

    const upsertResponse = await categoryRepo.upsertCategories(uniqueCategories);

    return { upsertResponse };
  } catch (error) {
    throw error;
  }
};
