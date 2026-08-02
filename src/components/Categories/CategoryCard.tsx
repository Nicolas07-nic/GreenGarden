import "./CategoryCard.css";

type CategoryCardProps = {
  icon: string;
  title: string;
  products: number;
};

function CategoryCard({
  icon,
  title,
  products,
}: CategoryCardProps) {
  return (
    <div className="category-card">
      <div className="category-icon">{icon}</div>

      <h3>{title}</h3>

      <p>{products} products</p>
    </div>
  );
}

export default CategoryCard;