import "./App.css";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Categories from "./components/Categories/Categories";
import Products from "./components/Products/Products";
import Reviews from "./components/Reviews/Reviews";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Categories />
      <Products />
      <Reviews />
    </>
  );
}

export default App;