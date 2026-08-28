import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const { featuredProducts, categories, categoryEmojis, getCategoryCount, setActiveCategory } = useProducts();
  const navigate = useNavigate();

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    navigate('/products');
  };

  return (
    <section className="page active">
      <div className="hero">
        <div className="container hero-content">
          <h1>Welcome to <span className="highlight">ShopEase</span></h1>
          <p>Discover amazing products at unbeatable prices</p>
          <Link to="/products" className="btn btn-hero">Shop Now ➔</Link>
        </div>
      </div>
      
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <div className="product-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="container" style={{ marginTop: '40px' }}>
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map(cat => (
            <div key={cat} className="category-card" onClick={() => handleCategoryClick(cat)}>
              <span className="emoji">{categoryEmojis[cat]}</span>
              <div className="name">{cat}</div>
              <div className="count">{getCategoryCount(cat)} product{getCategoryCount(cat) !== 1 ? 's' : ''}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
