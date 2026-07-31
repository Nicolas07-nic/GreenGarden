import  './Header.css';

function Header() {
  return (

    <header>
      <div className="container">
        <nav>
      <div className="logo">
        <a href="#home">
          <h1>🌿 GreenGarden</h1>
        </a>
      </div>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#booking">Booking</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      </div>
    </header>
  );
}

export default Header;