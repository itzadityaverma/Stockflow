
export const uid = () => Math.random().toString(36).slice(2, 10);

export const now = () => new Date().toISOString();

export const fmt = (n) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n ?? 0);

export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
