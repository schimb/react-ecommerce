import type { Product } from "../types/product";
import "./ProductCard.css";
import { ProductImage } from "./ProductImage";

type ProductCardProps = {
  product: Product;
  onClick?: (id: string) => void;
  onAddToCart: (product: Product) => void;
};

export function ProductCard({
  product,
  onClick,
  onAddToCart,
}: ProductCardProps) {
  const { id, name, price, photos } = product;

  return (
    <div className="product-card" onClick={() => onClick?.(id)}>
      <ProductImage src={photos[0]} alt={name} />
      <span className="product-card-name">{name}</span>
      <span className="product-card-price">{`$ ${price.toFixed(2)}`}</span>
      <button
        className="add-button"
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
