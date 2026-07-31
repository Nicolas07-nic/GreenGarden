import "./Hero.css";
import plant from "../../assets/images/plant.png";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h2>Fresh Plants For Your Home</h2>

          <p>
            Beautiful indoor and outdoor plants with fast delivery across the
            country.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary">
              Shop Now
            </button>

            <button className="btn btn-secondary">
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img src={plant} alt="Green plant" />
        </div>
      </div>
    </section>
  );
}

export default Hero;