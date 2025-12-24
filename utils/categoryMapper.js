import * as categoryRepo from '../repositories/category.repository.js';
import * as subcategoryRepo from '../repositories/subcategory.repository.js';
import { normalizeName } from './normalizeString.js';

export const getCategoryMap = async (categoryNames) => {
  const uniqueCategories = [
    ...new Set(
      categoryNames
        .filter(Boolean)
        .map((name) => normalizeName(name))
        .filter((name) => name.length > 0)
    ),
  ];

  if (uniqueCategories.length === 0) {
    return new Map();
  }

  // Get all categories and filter by normalized names
  const allCategories = await categoryRepo.findCategories();
  const normalizedInputNames = new Set(uniqueCategories);

  const existingCategories = allCategories.filter((cat) =>
    normalizedInputNames.has(normalizeName(cat.name))
  );

  return new Map(
    existingCategories.map((cat) => [normalizeName(cat.name), cat._id])
  );
};

export const getSubcategoryMap = async (categoryMap) => {
  const categoryIds = Array.from(categoryMap.values());

  if (categoryIds.length === 0) {
    return new Map();
  }

  const existingSubcategories = await subcategoryRepo.findSubcategoriesByCategory(categoryIds);
  const subcategoryMap = new Map();

  existingSubcategories.forEach((sub) => {
    const categoryIdStr = sub.category.toString();
    const key = `${categoryIdStr}::${normalizeName(sub.name)}`;
    subcategoryMap.set(key, sub._id);
  });

  return subcategoryMap;
};

