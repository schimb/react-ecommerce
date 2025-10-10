export function ProductCard({
  name,
  price,
  photos,
  onClick,
}: {
  name: string;
  price: number;
  photos: string;
  onClick: () => void;
}) {
  return (
    <div className="product-card" onClick={onClick}>
      <div className="photo-container">
        <img src={photos} alt={name} />
      </div>
      <h3>{name}</h3>
      <h2 style={{ fontWeight: "bold" }}>{`$ ${price}`}</h2>
    </div>
  );
}
