import Category from '../models/Category.model.js';
import { normalizeString } from '../validators/product.validator.js';

export const findCategoriesByName = async (names) => {
  const allCategories = await Category.find({});
  const normalizedInputNames = new Set(names.map((n) => normalizeString(n)));

  return allCategories.filter((cat) =>
    normalizedInputNames.has(normalizeString(cat.name))
  );
};

export const upsertCategories = async (categoryNames) => {
  if (categoryNames.length === 0) return null;

  const operations = categoryNames.map((name) => ({
    updateOne: {
      filter: { name },
      update: { $set: { name } },
      upsert: true,
    },
  }));

  const result = await Category.bulkWrite(operations, { ordered: false });
  return { result };
};

export const createCategories = async (categoryNames) => {
  const categories = categoryNames.map((name) => ({ name }));
  return await Category.insertMany(categories, { ordered: false });
};
