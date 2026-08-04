import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h3>🌿 GreenGarden</h3>

            <p>
              Bringing nature closer to your home with beautiful indoor and
              outdoor plants.
            </p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>

            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#categories">Categories</a>
              </li>
              <li>
                <a href="#products">Products</a>
              </li>
              <li>
                <a href="#booking">Booking</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contact</h3>

            <p>
              <MdEmail /> info@greengarden.com
            </p>

            <p>
              <MdPhone /> +45 12 34 56 78
            </p>

            <p>
              <MdLocationOn /> Aalborg, Denmark
            </p>
          </div>

          <div className="footer-column">
            <h3>Follow Us</h3>

            <ul>
              <li>
                <a href="#">
                  <FaFacebook /> Facebook
                </a>
              </li>

              <li>
                <a href="#">
                  <FaInstagram /> Instagram
                </a>
              </li>

              <li>
                <a href="#">
                  <FaLinkedin /> LinkedIn
                </a>
              </li>

              <li>
                <a
                  href="https://github.com/Nicolas07-nic"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 GreenGarden. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
