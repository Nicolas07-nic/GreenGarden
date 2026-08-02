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
      <img
        className="product-image"
        src={image}
        alt={name}
      />

      <div className="product-content">
        <span className="product-category">
          {category}
        </span>

        <h3>{name}</h3>

        <div className="product-footer">
          <strong>${price}</strong>

          <span>⭐ {rating}</span>

          <button className="add-button">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductsCard;