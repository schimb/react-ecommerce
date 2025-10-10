type ProductCardProps = {
  id: string;
  name: string;
  price: number;
  image: string;
  onClick?: (id: string) => void;
};

export function ProductCard({
  id,
  name,
  price,
  image,
  onClick,
}: ProductCardProps) {
  return (
    <div className="product-card" onClick={() => onClick?.(id)}>
      <img className="product-image" src={image} alt={name} />
      <h3>{name}</h3>
      <h2 style={{ fontWeight: "bold" }}>{`$ ${price.toFixed(2)}`}</h2>
    </div>
  );
}
