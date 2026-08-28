import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="product-card">
      <div className="product-image" style={{ background: `linear-gradient(135deg, ${product.color}, ${product.color}99)` }}>
        <span>{product.image}</span>
      </div>
      <div className="product-info">
        <h3 className="product-name" title={product.name}>{product.name}</h3>
        <div className="product-rating">
          <span className="stars">★★★★☆</span>
          <span className="review-count">({product.reviews})</span>
        </div>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <div className="product-actions">
          <button 
            className="btn btn-primary add-to-cart-btn" 
            onClick={() => addToCart(product.id)}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
          <button 
            className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
            onClick={() => toggleWishlist(product.id)}
          >
            {inWishlist ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
}
