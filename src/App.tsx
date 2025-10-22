import { useCart } from "./hooks/useCart";
import { ProductList } from "./components/ProductList";
import { CartComp } from "./components/CartComp";
import { mockProducts } from "./data/products";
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

  return (
    <div className="land-page">
      <div className="products-page">
        <ProductList
          products={mockProducts}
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
