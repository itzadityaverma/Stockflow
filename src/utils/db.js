
export const DB = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn("DB.set failed for key:", key);
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  },
};
