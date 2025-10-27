import { useEffect, useState } from "react";
import { mockProducts } from "../data/products";
import type { Product } from "../types/product";
import { delay } from "../utils/delay";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setError("Failed to load products"))
      .finally(() => setIsLoading(false));
  }, []);

  const retry = () => {
    setIsLoading(true);
    setError(null);
    fetchProducts()
      .then(setProducts)
      .catch(() => setError("Failed to load products"))
      .finally(() => setIsLoading(false));
  };

  return { products, isLoading, error, retry };
}

async function fetchProducts(): Promise<Product[]> {
  await delay(2000);

  if (Math.random() < 0.1) {
    throw new Error("Network Error. Please try again.");
  }

  return mockProducts;
}
