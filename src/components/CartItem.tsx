import type { CartItem } from "../types/cart";
import "./CartItem.css";

export type CartItemProps = {
  item: CartItem;
};

export function CartItem({ item }: CartItemProps) {
  return (
    <div className="cart-item">
      <img
        className="cart-item-image"
        src={item.product.photos[0]}
        alt={item.product.name}
      />
      <p>{item.product.name}</p>
      <p>{`Qty: ${item.quantity}`}</p>
      <p>{`$${item.product.price.toFixed(2)}`}</p>
      <p className="product-cart-subtotal">{`$${(
        item.quantity * item.product.price
      ).toFixed(2)}`}</p>
    </div>
  );
}
