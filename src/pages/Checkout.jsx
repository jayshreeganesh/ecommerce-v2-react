import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Checkout() {
  const { cart, cartSubtotal, cartTax, cartShipping, cartTotal, clearCart } = useCart();
  const { products } = useProducts();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '', email: '', address: '', city: '', zipCode: '', phone: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors[e.target.id]) {
      setErrors({ ...errors, [e.target.id]: null });
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = "Full Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }
    if (!formData.address.trim()) tempErrors.address = "Address is required";
    if (!formData.city.trim()) tempErrors.city = "City is required";
    if (!formData.zipCode.trim()) {
      tempErrors.zipCode = "ZIP is required";
    } else if (!/^[0-9]{5,6}$/.test(formData.zipCode.trim())) {
      tempErrors.zipCode = "Invalid ZIP code";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const orderId = "ORD-" + Math.random().toString(36).substring(2, 10).toUpperCase();
      const orderItems = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return { name: product.name, quantity: item.quantity, price: product.price, total: product.price * item.quantity };
      });
      
      const orderData = {
        orderId,
        items: orderItems,
        shipping: formData,
        totals: { subtotal: cartSubtotal, tax: cartTax, shipping: cartShipping, total: cartTotal },
        date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
      };
      
      clearCart();
      navigate('/confirmation', { state: { orderData } });
    }
  };

  if (cart.length === 0) {
    return (
      <section className="page active" style={{ padding: '60px 0', minHeight: '60vh' }}>
        <div className="container empty-state">
          <p className="empty-icon">🛒</p>
          <p className="empty-title">Your cart is empty</p>
          <p style={{ marginBottom: '20px' }}>Add some products before checking out.</p>
          <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page active" style={{ padding: '40px 0' }}>
      <div className="container checkout-layout">
        <div className="checkout-form-section">
          <h2 className="section-title">Checkout</h2>
          <form onSubmit={handleSubmit} noValidate>
            <h3 style={{ marginBottom: '16px' }}>Shipping Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input type="text" id="fullName" value={formData.fullName} onChange={handleChange} className={errors.fullName ? 'error' : ''} />
                <span className="error-msg">{errors.fullName}</span>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input type="email" id="email" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                <span className="error-msg">{errors.email}</span>
              </div>
              <div className="form-group full-width">
                <label htmlFor="address">Address *</label>
                <input type="text" id="address" value={formData.address} onChange={handleChange} className={errors.address ? 'error' : ''} />
                <span className="error-msg">{errors.address}</span>
              </div>
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input type="text" id="city" value={formData.city} onChange={handleChange} className={errors.city ? 'error' : ''} />
                <span className="error-msg">{errors.city}</span>
              </div>
              <div className="form-group">
                <label htmlFor="zipCode">ZIP Code *</label>
                <input type="text" id="zipCode" value={formData.zipCode} onChange={handleChange} className={errors.zipCode ? 'error' : ''} />
                <span className="error-msg">{errors.zipCode}</span>
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" value={formData.phone} onChange={handleChange} />
                <span className="error-msg"></span>
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '20px' }}>Place Order</button>
          </form>
        </div>
        
        <div className="order-summary-section">
          <h3 style={{ marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '10px' }}>Order Summary</h3>
          <div className="checkout-items" style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '16px' }}>
            {cart.map(item => {
              const product = products.find(p => p.id === item.id);
              if (!product) return null;
              return (
                <div key={item.id} className="checkout-item" style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div>
                    <span style={{ fontWeight: '500' }}>{product.name}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}> × {item.quantity}</span>
                  </div>
                  <span style={{ fontWeight: '600', color: 'var(--primary)' }}>${(product.price * item.quantity).toFixed(2)}</span>
                </div>
              );
            })}
          </div>
          <div className="price-summary">
            <div className="price-row"><span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span></div>
            <div className="price-row"><span>Tax (8%)</span><span>${cartTax.toFixed(2)}</span></div>
            <div className="price-row"><span>Shipping</span><span>{cartShipping === 0 ? 'Free' : `$${cartShipping.toFixed(2)}`}</span></div>
            <div className="price-row total" style={{ fontWeight: '700', fontSize: '1.1rem', borderTop: '2px solid var(--border)', paddingTop: '12px', marginTop: '8px' }}>
              <span>Total</span><span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
