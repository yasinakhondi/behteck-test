export const validateProduct = (product) => {
  const errors = [];

  if (!product || typeof product !== 'object') {
    errors.push('Product data is invalid');
    return {
      isValid: false,
      errors,
    };
  }

  if (!product.productCode) {
    errors.push('Product code is required');
  }

  if (!product.name) {
    errors.push('Product name is required');
  }

  if (!product.category) {
    errors.push('Category is required');
  }

  if (
    product.price === null ||
    product.price === undefined ||
    product.price === ''
  ) {
    errors.push('Price is required');
  }

  if (!product.warrantyStartDate) {
    errors.push('Warranty start date is required');
  } else if (!(product.warrantyStartDate instanceof Date)) {
    errors.push('Warranty start date must be a valid date');
  }

  if (!product.warrantyEndDate) {
    errors.push('Warranty end date is required');
  } else if (!(product.warrantyEndDate instanceof Date)) {
    errors.push('Warranty end date must be a valid date');
  } else if (
    product.warrantyStartDate &&
    product.warrantyEndDate < product.warrantyStartDate
  ) {
    errors.push('Warranty end date must be after start date');
  }

  if (product.amp === null || product.amp === undefined || product.amp === '') {
    errors.push('Amp is required');
  }

  if (typeof product.status !== 'boolean') {
    errors.push('Status must be a boolean value');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateProducts = (products) => {
  const valid = [];
  const invalid = [];
  let totalErrors = 0;

  products.forEach((product, index) => {
    const result = validateProduct(product);
    if (result.isValid) {
      valid.push({ index, product });
    } else {
      invalid.push({ index, product, errors: result.errors });
      totalErrors += result.errors.length;
    }
  });

  return { valid, invalid, totalErrors };
};

export const normalizeString = (value) => {
  if (!value || typeof value !== 'string') {
    return '';
  }

  return value.trim().replace(/\s+/g, ' ').toLowerCase();
};
