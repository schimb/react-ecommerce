import { useCart } from "./hooks/useCart";
import { ProductList } from "./components/ProductList";
import { CartComp } from "./components/CartComp";
import { SearchBar } from "./components/SearchBar";
import { useState } from "react";
import "./App.css";
import { useProducts } from "./hooks/useProducts";
import { ErrorState } from "./components/ErrorState";
import { LoadingState } from "./components/LoadindState";

function App() {
  const { products, isLoading, error, retry } = useProducts();
  const handleCardClick = (id: string) => console.log("Clicked:", id);
  const {
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="land-page">
      <div className="products-page">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          disabled={isLoading}
        />
        {error ? (
          <ErrorState onRetry={retry} />
        ) : isLoading ? (
          <LoadingState />
        ) : (
          <ProductList
            products={filteredProducts}
            onProductClick={handleCardClick}
            onAddToCart={addToCart}
          />
        )}
      </div>
      <div className="cart-page">
        <span className="cart-page-title">Your Cart:</span>
        <CartComp
          cart={cart}
          onRemove={removeFromCart}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
        />
      </div>
    </div>
  );
}

export default App;
