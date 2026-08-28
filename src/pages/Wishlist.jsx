import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { wishlist } = useCart();
  const { products } = useProducts();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <section className="page active" style={{ padding: '40px 0', minHeight: '60vh' }}>
      <div className="container">
        <h2 className="section-title">My Wishlist</h2>
        
        {wishlistedProducts.length > 0 ? (
          <div className="product-grid">
            {wishlistedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-icon">❤️</p>
            <p className="empty-title">Your wishlist is empty</p>
            <p style={{marginBottom: '20px'}}>Browse products and click the heart icon to save items you love.</p>
            <Link to="/products" className="btn btn-primary">Browse Products</Link>
          </div>
        )}
      </div>
    </section>
  );
}
