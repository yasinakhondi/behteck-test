import Category from '../models/Category.model.js';

export const upsertCategories = async (categoryNames) => {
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

export const findCategories = async () => {
  return await Category.find({});
};

export const findCategoriesByNameRegex = async (searchRegex) => {
  return await Category.find({
    name: searchRegex,
  }).select('_id');
};
