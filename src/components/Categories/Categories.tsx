import "./Categories.css";
import { categories } from "../../data/categories";
import { categoryContent } from "../../data/categoryContent";
import CategoryCard from "./CategoryCard";

function Categories() {
  return (
    <section className="categories">
      <div className="container">
        <h2>{categoryContent.title}</h2>

        <p>{categoryContent.subtitle}</p>

        <div className="categories-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              icon={category.icon}
              title={category.title}
              products={category.products}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;