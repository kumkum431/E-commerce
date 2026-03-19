import { Link } from "react-router-dom";
import { RiArrowDropDownLine } from "react-icons/ri";
import Logo from "../assets/logo.png";
import "./Header.css";
import { useContext, useState } from "react";
import cartContext from "../context/cart/cartContext";

export default function Header() {
  const { cartItems } = useContext(cartContext);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
    setDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <Link to="/">
            <img src={Logo} alt="Gran Reserva" className="logo-img" />
            <h3 className="logo-name">Gran Reserva</h3>
          </Link>
        </div>

        <ul className="nav-links">
          <li className="dropdown">
            <span>
              About Us <RiArrowDropDownLine />
            </span>
            <ul className="dropdown-menu">
              <li>
                <Link to="/aboutUs">About Us</Link>
              </li>
              <li>
                <Link to="/story">Our Story</Link>
              </li>
              <li>
                <Link to="/wineMakers">Our Winemakers</Link>
              </li>
              <li>
                <Link to="/awards">Our Awards</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
              <li>
                <Link to="/testimonials">Testimonials</Link>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/wineClub">Wine Club</Link>
          </li>
          <li>
            <Link to="/shop">Shop</Link>
          </li>
        </ul>

        <div className="nav-actions">
          <Link to="/cart" className="cart">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartCount}</span>
          </Link>

          <Link to="/contactUs" className="contact-btn">
            Contact Us
          </Link>
        </div>

        <button
          className={`menu-toggle ${sidebarOpen ? "active" : ""}`}
          onClick={toggleSidebar}
          aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div
        className={`sidebar-overlay ${sidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}></div>

      <div className={`sidebar ${sidebarOpen ? "active" : ""}`}>
        <ul className="nav-links">
          <li className={`dropdown ${dropdownOpen ? "active" : ""}`}>
            <span onClick={toggleDropdown}>
              About Us <RiArrowDropDownLine />
            </span>
            <ul className="dropdown-menu">
              <li>
                <Link to="/aboutUs" onClick={closeSidebar}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/story" onClick={closeSidebar}>
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/wineMakers" onClick={closeSidebar}>
                  Our Winemakers
                </Link>
              </li>
              <li>
                <Link to="/awards" onClick={closeSidebar}>
                  Our Awards
                </Link>
              </li>
              <li>
                <Link to="/faq" onClick={closeSidebar}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/testimonials" onClick={closeSidebar}>
                  Testimonials
                </Link>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/wineClub" onClick={closeSidebar}>
              Wine Club
            </Link>
          </li>
          <li>
            <Link to="/shop" onClick={closeSidebar}>
              Shop
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          <Link to="/cart" className="cart" onClick={closeSidebar}>
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cartCount}</span>
          </Link>

          <Link to="/contactUs" className="contact-btn" onClick={closeSidebar}>
            Contact Us
          </Link>
        </div>
      </div>
    </>
  );
}
