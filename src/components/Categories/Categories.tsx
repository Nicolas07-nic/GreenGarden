import "./Categories.css";
import { categories } from '../../data/categories';



function Categories() {
  const title = "Shop by Category";
  const subtitle = "Find the perfect plants for every room.";

  return (
    <section className="categories">
      <div className="container">
        <h2>{title}</h2>
        <p>{subtitle}</p>

        <div className="categories-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              <div className="category-icon">
              {category.icon}
             </div>

              <h3>{category.title}</h3>
              <p>{category.products} products</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;