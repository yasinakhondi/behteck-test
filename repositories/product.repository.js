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
