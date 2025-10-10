import "./App.css";
import { ProductCard } from "./components/productcard";
import { mockProducts } from "./data/products";

function App() {
  const { id, name, price, photos } = mockProducts[0];

  return (
    <ProductCard
      id={id}
      name={name}
      price={price}
      image={photos[0]}
      onClick={(id) => console.log("Clicked:", id)}
    />
  );
}

export default App;
