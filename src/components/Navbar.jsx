import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { searchQuery, setSearchQuery } = useProducts();
  const { cartCount, wishlist, setIsCartOpen } = useCart();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => setSearchQuery(localSearch), 300);
    return () => clearTimeout(timer);
  }, [localSearch, setSearchQuery]);

  const handleSearch = (e) => {
    setLocalSearch(e.target.value);
    if (location.pathname !== '/products') navigate('/products');
  };

  return (
    <header className="navbar" id="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo">Shop<span>Ease</span></Link>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="search" placeholder="Search products..." value={localSearch} onChange={handleSearch} />
          {localSearch && <button className="clear-search" onClick={() => setLocalSearch('')}>&times;</button>}
        </div>
        <nav>
          <ul className={"nav-links " + (isMenuOpen ? "active" : "")} onClick={() => setIsMenuOpen(false)}>
            <li><NavLink to="/" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Home</NavLink></li>
            <li><NavLink to="/products" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Products</NavLink></li>
            <li><NavLink to="/wishlist" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Wishlist</NavLink></li>
          </ul>
        </nav>
        <div className="nav-actions">
          <Link to="/wishlist" className="icon-btn">❤️ {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}</Link>
          <button className="icon-btn" onClick={() => setIsCartOpen(true)}>🛒 {cartCount > 0 && <span className="badge">{cartCount}</span>}</button>
          <button className="icon-btn">🌙</button>
          <button className={"icon-btn hamburger " + (isMenuOpen ? "active" : "")} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
