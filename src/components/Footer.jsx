import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h3 className="footer-logo">
              Shop<span>Kart.</span>
            </h3>

            <p>
              Your one-stop destination for quality products and amazing
              shopping experiences.
            </p>

            <div className="social-links">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-twitter-x"></i>
              <i className="bi bi-linkedin"></i>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Quick Links</h5>
            <Link to="/">Home</Link>
            <Link to="/products">Shop</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/login">Login</Link>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5>Customer Service</h5>
            <a href="#contact">Contact Us</a>
            <a href="#shipping">Shipping Policy</a>
            <a href="#returns">Returns & Refunds</a>
            <a href="#faq">FAQs</a>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5>Contact</h5>
            <p>
              <i className="bi bi-envelope"></i> support@shopkart.com
            </p>
            <p>
              <i className="bi bi-telephone"></i> +91 98765 43210
            </p>
            <p>
              <i className="bi bi-geo-alt"></i> Chennai, India
            </p>
          </div>
        </div>

        <hr />

        <div className="footer-bottom">
          <p>© 2026 ShopKart. All Rights Reserved.</p>
          <p>Designed with ❤️ for better shopping.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
