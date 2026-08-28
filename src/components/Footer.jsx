import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4 className="footer-logo">Shop<span>Ease</span></h4>
            <p>Your one-stop destination for quality products at great prices. Shop with confidence.</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/products">Electronics</Link></li>
              <li><Link to="/products">Clothing</Link></li>
              <li><Link to="/products">Accessories</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://github.com/jayshreeganesh" target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 ShopEase. Built with ❤️</p>
        </div>
      </div>
    </footer>
  );
}
