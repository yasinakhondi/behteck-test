export const normalizeName = (value) => {
  if (!value || typeof value !== 'string') {
    return '';
  }
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
};

export const normalizeAndUnique = (inputArray) => {
  return [
    ...new Set(
      inputArray
        .filter(Boolean)
        .map((item) => normalizeName(item))
        .filter((item) => item.length > 0)
    ),
  ];
};
