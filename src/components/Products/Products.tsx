import "./Products.css";
import { useEffect, useState } from "react";
import ProductsCard from "./ProductsCard";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: string;
  image: string | null;
  category: {
    name: string;
  };
};

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:5050/api/products?search=${search}`,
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
  }, [search]);

  if (loading) {
    return (
      <section className="products">
        <h2>Popular Products</h2>
        <p>Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="products">
        <h2>Popular Products</h2>
        <p>{error}</p>
      </section>
    );
  }

  return (
    <section className="products">
      <h2>Popular Products</h2>

      <p>Discover our most loved indoor plants.</p>

      <div className="products-search">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductsCard
            key={product.id}
            image={product.image ? `/images/products/${product.image}` : ""}
            name={product.name}
            category={product.category.name}
            price={Number(product.price)}
            rating={5}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;
