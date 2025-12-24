import { parseJalaliYYYYMMDD, addMonths } from './dateConverter.js';

const mapExcelRowToProduct = (row) => {
  if (!row || typeof row !== 'object') {
    return null;
  }

  const warrantyStartDate = parseJalaliYYYYMMDD(row['شروع گارانتی']);
  const warrantyMonths = Number(row['مدت گارانتی (ماه)']);
  const warrantyEndDate =
    warrantyStartDate && Number.isFinite(warrantyMonths)
      ? addMonths(warrantyStartDate, warrantyMonths)
      : null;

  const trim = (val) => (val ? String(val).trim() : null) || null;
  const toNumber = (val) => {
    const trimmed = trim(val);
    return trimmed && Number.isFinite(Number(trimmed)) ? Number(trimmed) : trimmed;
  };

  return {
    productCode: trim(row['شناسه کالا']),
    name: trim(row['نام']),
    status: trim(row['وضعیت']) === 'فعال',
    description: null,
    category: trim(row['دسته اصلی']),
    subcategory: trim(row['زیردسته']),
    price: toNumber(row['قیمت '] || row['قیمت']),
    amp: toNumber(row['آمپر']),
    warrantyStartDate,
    warrantyEndDate,
  };
};

export default mapExcelRowToProduct;
