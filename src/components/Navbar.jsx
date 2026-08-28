import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="navbar" id="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">Shop<span>Ease</span></Link>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="search" placeholder="Search products..." />
        </div>
        <nav>
          <ul className={"nav-links " + (isMenuOpen ? "active" : "")}>
            <li><NavLink to="/" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Home</NavLink></li>
            <li><NavLink to="/products" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Products</NavLink></li>
            <li><NavLink to="/wishlist" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Wishlist</NavLink></li>
          </ul>
        </nav>
        <div className="nav-actions">
          <Link to="/wishlist" className="icon-btn">❤️ <span className="badge"></span></Link>
          <button className="icon-btn">🛒 <span className="badge"></span></button>
          <button className="icon-btn">🌙</button>
          <button className={"icon-btn hamburger " + (isMenuOpen ? "active" : "")} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
