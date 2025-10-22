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

    case "REMOVE_ITEM": {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { [action.productId]: removed, ...rest } = cart;
      return { ...rest };
    }

    case "INCREASE_QTY": {
      return {
        ...cart,
        [action.productId]: {
          ...cart[action.productId],
          quantity: cart[action.productId].quantity + 1,
        },
      };
    }

    case "DECREASE_QTY": {
      return {
        ...cart,
        [action.productId]: {
          ...cart[action.productId],
          quantity: cart[action.productId].quantity - 1,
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

  const removeFromCart = (productId: string) => {
    dispatch({ type: "REMOVE_ITEM", productId });
  };

  const increaseQuantity = (productId: string) => {
    dispatch({ type: "INCREASE_QTY", productId });
  };

  const decreaseQuantity = (productId: string) => {
    dispatch({ type: "DECREASE_QTY", productId });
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
