import Subcategory from '../models/Subcategory.model.js';

export const findSubcategoriesByCategory = async (categoryIds) => {
  return await Subcategory.find({ category: { $in: categoryIds } });
};

export const upsertSubcategories = async (subcategories) => {
  const operations = subcategories.map((sub) => ({
    updateOne: {
      filter: { name: sub.name, category: sub.category },
      update: { $set: { name: sub.name, category: sub.category } },
      upsert: true,
    },
  }));

  const result = await Subcategory.bulkWrite(operations, { ordered: false });
  return { result };
};

export const findSubcategoriesByNameRegex = async (searchRegex) => {
  return await Subcategory.find({
    name: searchRegex,
  }).select('_id');
};
