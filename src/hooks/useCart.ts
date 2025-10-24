import { useEffect, useReducer } from "react";
import { cartReducer } from "../reducers/cartReducer";
import type { Product } from "../types/product";
import { loadFromStorage, saveToStorage } from "../utils/storage";
import type { Cart } from "../types/cart";

export function useCart() {
  const [cart, dispatch] = useReducer(cartReducer, {}, () =>
    loadFromStorage<Cart>("cart", {})
  );

  useEffect(() => {
    saveToStorage("cart", cart);
  }, [cart]);

  const addToCart = (product: Product) => {
    dispatch({ type: "ADD_ITEM", product });
  };

  const removeFromCart = (productId: string) => {
    dispatch({ type: "REMOVE_ITEM", productId });
  };

  const increaseQuantity = (productId: string) => {
    dispatch({ type: "INCREASE_QTY", productId });
  };

  const decreaseQuantity = (productId: string) => {
    dispatch({ type: "DECREASE_QTY", productId });
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  };
}
