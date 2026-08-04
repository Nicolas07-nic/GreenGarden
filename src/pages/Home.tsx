import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";
import Products from "../components/Products/Products";
import Reviews from "../components/Reviews/Reviews";
import Booking from "../components/Booking/Booking";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Categories />
      <Products />
      <Reviews />
      <Booking />
      <Footer />
    </>
  );
}

export default Home;
