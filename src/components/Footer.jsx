import { Link } from "react-router-dom";
import "./Footer.css";
export default function Footer() {
  return (
    <footer>
      {/* -------- Main Footer Columns -------- */}
      <section className="footer-main">
        <div className="footer-column">
          <h3>Wine Range</h3>
          <ul>
            <li>
              <Link to="/shop?category=reds">Red Wines</Link>
            </li>
            <li>
              <Link to="/shop?category=whites">White Wines</Link>
            </li>
            <li>
              <Link to="/shop?category=rose">Rosé Wines</Link>
            </li>
            <li>
              <Link to="/shop?category=sparkling">Sparkling Wines</Link>
            </li>
            <li>
              <Link to="/shop">Other Varieties</Link>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Menu</h3>
          <ul>
            <li>
              <Link to="/">Homepage</Link>
            </li>
            <li>
              <Link to="/about-us">About Us</Link>
            </li>
            <li>
              <Link to="/our-story">Our Story</Link>
            </li>
            <li>
              <Link to="/our-winemakers">Our Winemakers</Link>
            </li>
            <li>
              <Link to="/wine-club">Wine Club</Link>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Connect</h3>
          <p>example@mail.com</p>
          <p>+1 212 425 8617</p>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <form>
            <input type="text" placeholder="First Name*" required />
            <input type="text" placeholder="Last Name*" required />
            <input type="email" placeholder="Email*" required />
            <input type="text" placeholder="Subject*" required />
            <textarea placeholder="Message*" required></textarea>
            <button type="submit">Submit</button>
          </form>
        </div>
      </section>
      <section className="footer-bottom">
        <div className="overlay">
          <h2 className="foot-logo">Gran Reserva</h2>
          <p>© Gran Reserva. All Rights Reserved.</p>
        </div>
      </section>
    </footer>
  );
}
