import * as productRepo from '../repositories/product.repository.js';
import { getCategoryMap, getSubcategoryMap } from '../utils/categoryMapper.js';
import { normalizeName } from '../utils/normalizeString.js';

export const saveProducts = async (validProducts) => {
  try {
    if (!validProducts || validProducts.length === 0) {
      return { upsertResponse: { result: { matchedCount: 0, upsertedCount: 0, modifiedCount: 0 } } };
    }

    // Get category and subcategory maps
    const categoryNames = [
      ...new Set(validProducts.map((p) => normalizeName(p.category)).filter(Boolean)),
    ];
    const categoryMap = await getCategoryMap(categoryNames);
    const subcategoryMap = await getSubcategoryMap(categoryMap);

    // Extract unique products by productCode
    const uniqueProducts = new Map();

    for (const product of validProducts) {
      const productCode = String(product.productCode || '').trim();
      if (!productCode || uniqueProducts.has(productCode)) continue;

      const categoryKey = normalizeName(product.category);
      const categoryId = categoryMap.get(categoryKey);
      if (!categoryId) continue;

      const subcategoryKey = normalizeName(product.subcategory);
      const subcategoryMapKey = `${categoryId.toString()}::${subcategoryKey}`;
      const subcategoryId = subcategoryMap.get(subcategoryMapKey);
      if (!subcategoryId) continue;

      uniqueProducts.set(productCode, {
        productCode,
        name: String(product.name || '').trim(),
        status: Boolean(product.status),
        description: product.description || null,
        category: categoryId,
        subcategory: subcategoryId,
        price: Number(product.price),
        amp: Number(product.amp),
        warrantyStartDate: new Date(product.warrantyStartDate),
        warrantyEndDate: new Date(product.warrantyEndDate),
      });
    }

    const productDocs = Array.from(uniqueProducts.values());

    if (productDocs.length === 0) {
      return { upsertResponse: { result: { matchedCount: 0, upsertedCount: 0, modifiedCount: 0 } } };
    }

    // Execute upsert in repository
    const upsertResponse = await productRepo.upsertProducts(productDocs);

    return { upsertResponse };
  } catch (error) {
    throw error;
  }
};
