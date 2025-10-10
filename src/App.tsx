import "./App.css";
import { ProductCard } from "./components/productcard";
import { mockProducts } from "./data/products";

function App() {
  const { id, name, price, photos } = mockProducts[0];
  const handleClick = () => console.log(id);

  return (
    <ProductCard
      name={name}
      price={price}
      photos={photos[0]}
      onClick={handleClick}
    />
  );
}

export default App;
