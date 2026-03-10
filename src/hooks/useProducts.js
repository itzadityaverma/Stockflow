
import { useState, useEffect, useCallback } from "react";
import { DB } from "../utils/db";
import { SEED_PRODUCTS } from "../utils/seed";

export function useProducts(orgId) {
  const [products, setProducts] = useState([]);
  const [tick, setTick] = useState(0);

  const refresh = useCallback(() => setTick((n) => n + 1), []);

  useEffect(() => {
    if (!orgId) return;
    const key = "sf_products_" + orgId;
    const stored = DB.get(key, null);
    if (stored === null && orgId === "org_demo") {
      // Seed demo products on first load
      DB.set(key, SEED_PRODUCTS);
      setProducts(SEED_PRODUCTS);
    } else {
      setProducts(stored || []);
    }
  }, [orgId, tick]);

  return { products, refresh };
}
