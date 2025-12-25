import { query, validationResult } from 'express-validator';

export const validateProductQuery = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('search')
    .optional()
    .isString()
    .trim()
    .withMessage('Search must be a string'),
  query('categoryIds')
    .optional()
    .custom((value) => {
      const ids = Array.isArray(value) ? value : [value];
      return ids.every((id) => /^[0-9a-fA-F]{24}$/.test(id));
    })
    .withMessage('Invalid category IDs format'),
  query('subcategoryIds')
    .optional()
    .custom((value) => {
      const ids = Array.isArray(value) ? value : [value];
      return ids.every((id) => /^[0-9a-fA-F]{24}$/.test(id));
    })
    .withMessage('Invalid subcategory IDs format'),
  query('status')
    .optional()
    .isIn(['true', 'false'])
    .withMessage('Status must be true or false'),
  query('minPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('minPrice must be a non-negative number'),
  query('maxPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('maxPrice must be a non-negative number'),
  query('minAmper')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('minAmper must be a non-negative number'),
  query('maxAmper')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('maxAmper must be a non-negative number'),
  query('warrantyActive')
    .optional()
    .isIn(['true', 'false'])
    .withMessage('warrantyActive must be true or false'),
  query('warrantyStartDate.from')
    .optional()
    .isISO8601()
    .withMessage('warrantyStartDate.from must be a valid date'),
  query('warrantyStartDate.to')
    .optional()
    .isISO8601()
    .withMessage('warrantyStartDate.to must be a valid date'),
  query('warrantyEndDate.from')
    .optional()
    .isISO8601()
    .withMessage('warrantyEndDate.from must be a valid date'),
  query('warrantyEndDate.to')
    .optional()
    .isISO8601()
    .withMessage('warrantyEndDate.to must be a valid date'),
  query('sortBy')
    .optional()
    .isIn(['amp', 'price', 'createdAt', 'warrantyStartDate', 'warrantyEndDate'])
    .withMessage(
      'sortBy must be one of: amp, price, createdAt, warrantyStartDate, warrantyEndDate'
    ),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('sortOrder must be asc or desc'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
      return;
    }
    next();
  },
];
