import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

export default function CartSidebar() {
  const { 
    cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, clearCart,
    cartSubtotal, cartTax, cartShipping, cartTotal
  } = useCart();
  const { products } = useProducts();
  const navigate = useNavigate();

  return (
    <>
      <div className={`overlay ${isCartOpen ? 'active' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <aside className={`cart-sidebar ${isCartOpen ? 'active' : ''}`}>
        <div className="cart-header">
          <h3>🛒 Shopping Cart</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>&times;</button>
        </div>
        
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-state" style={{marginTop: '40px'}}>
              <p className="empty-icon">🛒</p>
              <p className="empty-title">Your cart is empty</p>
              <button className="btn btn-primary" onClick={() => { setIsCartOpen(false); navigate('/products'); }}>Shop Now</button>
            </div>
          ) : (
            cart.map(item => {
              const product = products.find(p => p.id === item.id);
              if (!product) return null;
              return (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image" style={{ background: `linear-gradient(135deg, ${product.color}, ${product.color}88)`}}>
                    <span>{product.image}</span>
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{product.name}</div>
                    <div className="cart-item-price">${(product.price * item.quantity).toFixed(2)}</div>
                  </div>
                  <div className="cart-item-qty">
                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                    <input type="text" value={item.quantity} readOnly />
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>✕</button>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="price-summary">
              <div className="price-row"><span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span></div>
              <div className="price-row"><span>Tax (8%)</span><span>${cartTax.toFixed(2)}</span></div>
              <div className="price-row"><span>Shipping</span><span>{cartShipping === 0 ? 'Free' : `$${cartShipping.toFixed(2)}`}</span></div>
              <div className="price-row total"><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
            </div>
            <button className="btn btn-primary btn-lg full-width" onClick={() => { setIsCartOpen(false); navigate('/checkout'); }}>Proceed to Checkout</button>
            <button className="btn btn-secondary full-width" onClick={clearCart}>Clear Cart</button>
          </div>
        )}
      </aside>
    </>
  );
}
