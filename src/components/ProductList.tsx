import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";
import "C:/Users/schin/react-ecommerce/src/components/ProductList.css";

type ProductListProps = {
  products: Product[];
  onProductClick: (id: string) => void;
  onAddToCart: (product: Product) => void;
};

export function ProductList({ products, onProductClick, onAddToCart }: ProductListProps) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onClick={onProductClick}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
