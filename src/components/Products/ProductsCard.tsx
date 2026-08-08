import "./ProductsCard.css";

type ProductsCardProps = {
  image: string;
  name: string;
  category: string;
  price: number;
  rating: number;
};

function ProductsCard({
  image,
  name,
  category,
  price,
  rating,
}: ProductsCardProps) {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />

      <div className="product-content">
        <span className="product-category">{category}</span>

        <h3>{name}</h3>

        <div className="product-footer">
          <strong>{price} DKK</strong>
          <span>⭐ {rating}</span>
        </div>

        <button className="add-button">Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductsCard;
