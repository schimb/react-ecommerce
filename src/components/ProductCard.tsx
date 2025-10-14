import type { Product } from "../types/product";
import "C:/Users/schin/react-ecommerce/src/components/ProductCard.css";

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
      <img className="product-image" src={photos[0]} alt={name} />
      <h3>{name}</h3>
      <h2 style={{ fontWeight: "bold" }}>{`$ ${price.toFixed(2)}`}</h2>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}
      >
        Add
      </button>
    </div>
  );
}
