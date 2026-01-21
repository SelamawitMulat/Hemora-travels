import { Link } from "react-router-dom";
import "../styles/index.css";

export function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-about">
          <h3>Hemora Travels</h3>
          <p>
            Explore the beauty of Ethiopia with us. We offer unforgettable travel
            experiences and top-notch services.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/destinations">Destinations</Link>
            </li>
            <li>
              <Link to="/booking">Book Now</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
          </ul>
        </div>

        <div className="footer-social">
          <a className="icon facebook" data-name="Facebook" href="https://facebook.com/HemoraTravels" target="_blank" rel="noreferrer">
            <i className="fab fa-facebook" />
          </a>
          <a className="icon twitter" data-name="Twitter" href="https://twitter.com/HemoraTravels" target="_blank" rel="noreferrer">
            <i className="fab fa-twitter" />
          </a>
          <a className="icon instagram" data-name="Instagram" href="https://instagram.com/HemoraTravels" target="_blank" rel="noreferrer">
            <i className="fab fa-instagram" />
          </a>
          <a className="icon tiktok" data-name="TikTok" href="https://www.tiktok.com/@HemoraTravels" target="_blank" rel="noreferrer">
            <i className="fab fa-tiktok" />
          </a>
          <a className="icon youtube" data-name="YouTube" href="https://youtube.com/@HemoraTravels" target="_blank" rel="noreferrer">
            <i className="fab fa-youtube" />
          </a>
          <a className="icon email" data-name="Email" href="mailto:info@hemoratravels.com">
            <i className="fas fa-envelope" />
          </a>
        </div>
      </div>

      <div className="footer-bottom">&copy; 2025 Hemora Travels. All Rights Reserved.</div>
    </footer>
  );
}


