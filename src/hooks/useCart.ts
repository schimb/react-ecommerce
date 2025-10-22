import { useReducer } from "react";
import { cartReducer } from "../reducers/cartReducer";
import type { Product } from "../types/product";

export function useCart() {
  const [cart, dispatch] = useReducer(cartReducer, {});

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
