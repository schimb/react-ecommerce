import { useCart } from "./hooks/useCart";
import { ProductList } from "./components/ProductList";
import { CartComp } from "./components/CartComp";
import { mockProducts } from "./data/products";
import { SearchBar } from "./components/SearchBar";
import { useState } from "react";
import "./App.css";

function App() {
  const handleCardClick = (id: string) => console.log("Clicked:", id);
  const {
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const filteredProducts = mockProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="land-page">
      <div className="products-page">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <ProductList
          products={filteredProducts}
          onProductClick={handleCardClick}
          onAddToCart={addToCart}
        />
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
