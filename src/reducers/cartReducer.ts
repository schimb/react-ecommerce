import type { Cart, CartActions } from "../types/cart";

export function cartReducer(cart: Cart, action: CartActions) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = cart[action.product.id];
      if (!existingItem) {
        return {
          ...cart,
          [action.product.id]: { product: action.product, quantity: 1 },
        };
      }
      return {
        ...cart,
        [action.product.id]: {
          ...existingItem,
          quantity: existingItem.quantity + 1,
        },
      };
    }

    case "REMOVE_ITEM": {
      const existingItem = cart[action.productId];

      if (!existingItem) {
        return cart;
      }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [action.productId]: removed, ...rest } = cart;
      return { ...rest };
    }

    case "INCREASE_QTY": {
      const existingItem = cart[action.productId];

      if (!existingItem) {
        return cart;
      }

      return {
        ...cart,
        [action.productId]: {
          ...existingItem,
          quantity: existingItem.quantity + 1,
        },
      };
    }

    case "DECREASE_QTY": {
      const existingItem = cart[action.productId];

      if (existingItem.quantity <= 1 || !existingItem) {
        return cart;
      }

      return {
        ...cart,
        [action.productId]: {
          ...existingItem,
          quantity: existingItem.quantity - 1,
        },
      };
    }
  }
}
