import { useReducer } from "react";
import "./App.css";
import { ProductList } from "./components/ProductList";
import { mockProducts } from "./data/products";
import type { Product } from "./types/product";
import type { Cart, CartActions } from "./types/cart";
import { CartComp } from "./components/CartComp";
import "./App.css";

function cartReducer(cart: Cart, action: CartActions) {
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
  }
}

function App() {
  const handleCardClick = (id: string) => console.log("Clicked:", id);
  const [cart, dispatch] = useReducer(cartReducer, {});

  const addToCart = (product: Product) => {
    dispatch({ type: "ADD_ITEM", product });
  };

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
        <CartComp cart={cart} />
      </div>
    </div>
  );
}

export default App;
