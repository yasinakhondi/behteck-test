const REQUIRED_FIELDS = [
  'شناسه کالا',
  'نام',
  'وضعیت',
  'آمپر',
  'دسته اصلی',
  'زیردسته',
  'قیمت ',
  'شروع گارانتی',
  'مدت گارانتی (ماه)',
];

export const validateExcelStructure = (rows) => {
  const errors = [];

  if (!Array.isArray(rows) || rows.length === 0) {
    return { isValid: false, errors: ['Excel file is empty'] };
  }

  const firstRow = rows[0];
  if (!firstRow || typeof firstRow !== 'object') {
    return { isValid: false, errors: ['Excel file has no readable rows'] };
  }

  const headers = Object.keys(firstRow);
  const missingFields = [];

  REQUIRED_FIELDS.forEach((field) => {
    const hasField = headers.includes(field);

    if (!hasField) {
      missingFields.push(field);
    }
  });

  if (missingFields.length > 0) {
    errors.push(`Missing required columns: ${missingFields.join(', ')}`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
