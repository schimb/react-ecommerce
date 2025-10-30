import { useEffect, useState } from "react";
import { mockProducts } from "../data/products";
import type { Product } from "../types/product";
import { delay } from "../utils/delay";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;
    fetchProducts()
      .then((data) => {
        if (!isCancelled) {
          setProducts(data);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setError("Failed to load products");
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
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

//-------------------------------------------
// ERROR SIMULATION CONFIGURATION
const SIMULATE_ERRORS = false;
const ERROR_RATE = 0.1;
//-------------------------------------------

async function fetchProducts(): Promise<Product[]> {
  await delay(100);

  if (SIMULATE_ERRORS && Math.random() < ERROR_RATE) {
    throw new Error("Network Error. Please try again.");
  }

  return mockProducts;
}
