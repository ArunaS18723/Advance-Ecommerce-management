import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const closeMenu = () => setMenuOpen(false);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  return (
    <header className="main-header">
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="brand-logo">
            Shop<span>Kart</span>
          </Link>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
          </button>

          <div className={`nav-content ${menuOpen ? "show" : ""}`}>
            <div className="nav-links">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/products">Shop</NavLink>
              <NavLink to="/categories">Categories</NavLink>
              <NavLink to="/about">About</NavLink>
            </div>

            <div className="nav-actions">
              <Link to="/cart" className="icon-btn">
                <i className="bi bi-bag"></i>

                <span className="cart-count">{cartCount}</span>
              </Link>
              <Link to="/wishlist" className="icon-btn">
                <i className="bi bi-heart"></i>
                <span className="cart-count">{wishlistItems.length}</span>
              </Link>
              <Link to="/login" className="login-btn">
                Login
              </Link>
              <Link to="/my-orders" className="nav-link">
                My Orders
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
