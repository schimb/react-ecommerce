import "./App.css";
import { ProductList } from "./components/ProductList";
import { mockProducts } from "./data/products";

function App() {
  const handleCardClick = (id: string) => console.log("Clicked:", id)

  return (
    <ProductList
      products={mockProducts}
      onProductClick={handleCardClick}
    />
  );
}

export default App;
