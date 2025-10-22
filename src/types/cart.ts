import type { Product } from "./product";

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Cart = {
  [productId: string]: CartItem;
};

export type CartActions =
  | { type: "ADD_ITEM"; product: Product }
  | { type: "REMOVE_ITEM"; productId: string }
  | { type: "INCREASE_QTY"; productId: string }
  | { type: "DECREASE_QTY"; productId: string };
