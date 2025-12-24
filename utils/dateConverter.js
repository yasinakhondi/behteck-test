import jalaali from 'jalaali-js';

export const parseJalaliYYYYMMDD = (value) => {
  if (!value) return null;

  const [jy, jm, jd] = String(value).split('/').map(Number);
  if (!jy || !jm || !jd) return null;

  const { gy, gm, gd } = jalaali.toGregorian(jy, jm, jd);

  return new Date(gy, gm - 1, gd);
};

export const addMonths = (date, months) => {
  if (!date || !Number.isFinite(months)) return null;

  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
};

