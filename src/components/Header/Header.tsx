import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <nav>
          <div className="logo">
            <Link to="/">
              <h1>🌿 GreenGarden</h1>
            </Link>
          </div>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <a href="#products">Products</a>
            </li>

            <li>
              <a href="#categories">Categories</a>
            </li>

            <li>
              <a href="#booking">Booking</a>
            </li>

            <li>
              <a href="#contact">Contact</a>
            </li>

            <li>
              <Link to="/login">Login</Link>
            </li>

            <li>
              <Link to="/register">Register</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
