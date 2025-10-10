import type { Product } from "../types/product";

type ProductCardProps = {
  product: Product;
  onClick?: (id: string) => void;
};

export function ProductCard({ product, onClick }: ProductCardProps) {
  const { id, name, price, photos } = product;

  return (
    <div className="product-card" onClick={() => onClick?.(id)}>
      <img className="product-image" src={photos[0]} alt={name} />
      <h3>{name}</h3>
      <h2 style={{ fontWeight: "bold" }}>{`$ ${price.toFixed(2)}`}</h2>
    </div>
  );
}
