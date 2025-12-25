import Product from '../models/Product.model.js';

export const upsertProducts = async (productDocs) => {
  const operations = productDocs.map((doc) => ({
    updateOne: {
      filter: { productCode: doc.productCode },
      update: { $set: doc },
      upsert: true,
    },
  }));

  const result = await Product.bulkWrite(operations, { ordered: false });
  return { result };
};

export const findProducts = async (filters, sort, skip, limit) => {
  return await Product.find(filters)
    .populate('category', 'name description')
    .populate('subcategory', 'name description')
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .lean();
};

export const countProducts = async (filters) => {
  return await Product.countDocuments(filters);
};
