import * as productRepo from '../repositories/product.repository.js';
import * as categoryRepo from '../repositories/category.repository.js';
import * as subcategoryRepo from '../repositories/subcategory.repository.js';
import logger from '../utils/logger.js';

export const getProducts = async (req, res) => {
  try {
    // Parse pagination parameters
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || '10', 10);
    const skip = (page - 1) * limit;

    // Validate pagination
    if (page < 1 || limit < 1 || limit > 100) {
      return {
        status: 400,
        success: false,
        message:
          'Invalid pagination parameters. Page must be >= 1, limit must be between 1 and 100.',
      };
    }

    // Build filter object
    const filters = {};

    // Category filter (multiple)
    if (req.query.categoryIds) {
      const categoryIds = Array.isArray(req.query.categoryIds)
        ? req.query.categoryIds
        : [req.query.categoryIds];
      filters.category = { $in: categoryIds };
    }

    // Subcategory filter (multiple)
    if (req.query.subcategoryIds) {
      const subcategoryIds = Array.isArray(req.query.subcategoryIds)
        ? req.query.subcategoryIds
        : [req.query.subcategoryIds];
      filters.subcategory = { $in: subcategoryIds };
    }

    // Status filter
    if (req.query.status !== undefined) {
      filters.status = req.query.status === 'true';
    }

    // Price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      filters.price = {};
      if (req.query.minPrice) {
        const minPrice = parseFloat(req.query.minPrice);
        if (!isNaN(minPrice) && minPrice >= 0) {
          filters.price.$gte = minPrice;
        }
      }
      if (req.query.maxPrice) {
        const maxPrice = parseFloat(req.query.maxPrice);
        if (!isNaN(maxPrice) && maxPrice >= 0) {
          filters.price.$lte = maxPrice;
        }
      }
    }

    // Amper range filter
    if (req.query.minAmper || req.query.maxAmper) {
      filters.amp = {};
      if (req.query.minAmper) {
        const minAmper = parseFloat(req.query.minAmper);
        if (!isNaN(minAmper) && minAmper >= 0) {
          filters.amp.$gte = minAmper;
        }
      }
      if (req.query.maxAmper) {
        const maxAmper = parseFloat(req.query.maxAmper);
        if (!isNaN(maxAmper) && maxAmper >= 0) {
          filters.amp.$lte = maxAmper;
        }
      }
    }

    // Warranty active filter (currently active warranty)
    if (req.query.warrantyActive === 'true') {
      const now = new Date();
      filters.warrantyStartDate = { $lte: now };
      filters.warrantyEndDate = { $gte: now };
    }

    // Warranty start date range filter
    if (
      req.query['warrantyStartDate.from'] ||
      req.query['warrantyStartDate.to']
    ) {
      if (!filters.warrantyStartDate) {
        filters.warrantyStartDate = {};
      }
      if (req.query['warrantyStartDate.from']) {
        const fromDate = new Date(req.query['warrantyStartDate.from']);
        if (!isNaN(fromDate.getTime())) {
          filters.warrantyStartDate.$gte = fromDate;
        }
      }
      if (req.query['warrantyStartDate.to']) {
        const toDate = new Date(req.query['warrantyStartDate.to']);
        if (!isNaN(toDate.getTime())) {
          filters.warrantyStartDate.$lte = toDate;
        }
      }
    }

    // Warranty end date range filter
    if (req.query['warrantyEndDate.from'] || req.query['warrantyEndDate.to']) {
      if (!filters.warrantyEndDate) {
        filters.warrantyEndDate = {};
      }
      if (req.query['warrantyEndDate.from']) {
        const fromDate = new Date(req.query['warrantyEndDate.from']);
        if (!isNaN(fromDate.getTime())) {
          filters.warrantyEndDate.$gte = fromDate;
        }
      }
      if (req.query['warrantyEndDate.to']) {
        const toDate = new Date(req.query['warrantyEndDate.to']);
        if (!isNaN(toDate.getTime())) {
          filters.warrantyEndDate.$lte = toDate;
        }
      }
    }

    // Multi-field search (name, productCode, category name, subcategory name)
    if (req.query.search && req.query.search.trim()) {
      const searchTerm = req.query.search.trim();
      const searchRegex = { $regex: searchTerm, $options: 'i' };

      // Find matching categories
      const matchingCategories = await categoryRepo.findCategoriesByNameRegex(
        searchRegex
      );

      // Find matching subcategories
      const matchingSubcategories =
        await subcategoryRepo.findSubcategoriesByNameRegex(searchRegex);

      // Build search filter with OR conditions
      const searchConditions = [
        { name: searchRegex },
        { productCode: searchRegex },
      ];

      if (matchingCategories.length > 0) {
        searchConditions.push({
          category: { $in: matchingCategories.map((c) => c._id) },
        });
      }

      if (matchingSubcategories.length > 0) {
        searchConditions.push({
          subcategory: { $in: matchingSubcategories.map((s) => s._id) },
        });
      }

      // Combine search with existing filters using $and
      const finalQuery = {
        $and: [filters, { $or: searchConditions }],
      };

      // Get total count
      const count = await productRepo.countProducts(finalQuery);

      // Build sort object
      const sort = {};
      const sortBy = req.query.sortBy || 'createdAt';
      const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

      // Validate sortBy
      const validSortFields = [
        'amp',
        'price',
        'createdAt',
        'warrantyStartDate',
        'warrantyEndDate',
      ];
      if (validSortFields.includes(sortBy)) {
        sort[sortBy] = sortOrder;
      } else {
        sort.createdAt = -1;
      }

      // Fetch products with population
      const products = await productRepo.findProducts(
        finalQuery,
        sort,
        skip,
        limit
      );

      return {
        status: 200,
        success: true,
        data: products,
        count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
      };
    }

    // If no search, use simple filters
    const count = await productRepo.countProducts(filters);

    // Build sort object
    const sort = {};
    const sortBy = req.query.sortBy || 'createdAt';
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

    // Validate sortBy
    const validSortFields = [
      'amp',
      'price',
      'createdAt',
      'warrantyStartDate',
      'warrantyEndDate',
    ];
    if (validSortFields.includes(sortBy)) {
      sort[sortBy] = sortOrder;
    } else {
      sort.createdAt = -1;
    }

    // Fetch products with population
    const products = await productRepo.findProducts(filters, sort, skip, limit);

    return {
      status: 200,
      success: true,
      data: products,
      count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
    };
  } catch (error) {
    logger.error('Error fetching products', {
      error: error.message,
      stack: error.stack,
      query: req.query,
    });
    return {
      status: 500,
      success: false,
      message: 'Internal server error while fetching products',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};
