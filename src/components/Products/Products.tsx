import "./Products.css";
import { products } from "../../data/products";
import ProductsCard from "./ProductsCard";

function Products() {
return (
    <section className="products">
    <div className="container">

        <h2>Popular Products</h2>

        <p>
        Discover our most loved indoor plants.
        </p>

        <div className="products-grid">
        {products.map((product) => (
            <ProductsCard
            key={product.id}
            image={product.image}
            name={product.name}
            category={product.category}
            price={product.price}
            rating={product.rating}
            />
        ))}
        </div>

    </div>
    </section>
);
}

export default Products;