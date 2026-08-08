import "./Products.css";
import { useEffect, useState } from "react";
import ProductsCard from "./ProductsCard";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: string;
  image: string | null;
  categoryId: string;
  category: {
    name: string;
  };
};

type Category = {
  id: string;
  name: string;
};

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================= GET PRODUCTS =================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5050/api/products?search=${search}&categoryId=${selectedCategory}`,
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        console.error(error);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, selectedCategory]);

  // ================= GET CATEGORIES =================

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://localhost:5050/api/categories");

        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }

        const data = await response.json();

        setCategories(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, []);

  // ================= LOADING =================

  if (loading) {
    return (
      <section>
        <h2>Popular Products</h2>
        <p>Loading products...</p>
      </section>
    );
  }

  // ================= ERROR =================

  if (error) {
    return (
      <section>
        <h2>Popular Products</h2>
        <p>{error}</p>
      </section>
    );
  }

  // ================= RENDER =================

  return (
    <section>
      <h2>Popular Products</h2>

      <p>Discover our most loved indoor plants.</p>

      <div className="products-categories">
        <button
          className={selectedCategory === "" ? "active" : ""}
          onClick={() => setSelectedCategory("")}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            className={selectedCategory === category.id ? "active" : ""}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="products-search">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="products-grid">
        {products.length === 0 ? (
          <p>No products found in this category.</p>
        ) : (
          products.map((product) => (
            <ProductsCard
              key={product.id}
              image={product.image ? `/images/products/${product.image}` : ""}
              name={product.name}
              category={product.category.name}
              price={Number(product.price)}
              rating={5}
            />
          ))
        )}
      </div>
    </section>
  );
}
export default Products;
