import { useReducer } from "react";
import "./App.css";
import { ProductList } from "./components/ProductList";
import { mockProducts } from "./data/products";
import type { Product } from "./types/product";

type Cart = {
  [productId: string]: {
    product: Product;
    quantity: number;
  };
};

type CartActions = { type: "ADD_ITEM"; product: Product };

function cartReducer(cart: Cart, action: CartActions) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = cart[action.product.id];
      if (!existingItem) {
        console.log(`Adding ${action.product.name}. Current Quantity: ${1}`);
        return {
          ...cart,
          [action.product.id]: { product: action.product, quantity: 1 },
        };
      }
      console.log(
        `Adding ${action.product.name}. Current Quantity: ${
          cart[action.product.id].quantity + 1
        }`
      );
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
    console.log(`Added ${product.id}`);
  };

  return (
    <div>
      {`Added Items: ${Object.keys(cart).length}`}
      <ProductList
        products={mockProducts}
        onProductClick={handleCardClick}
        onAddToCart={addToCart}
      />
    </div>
  );
}

export default App;
