import { useLocation, Link, Navigate } from 'react-router-dom';

export default function Confirmation() {
  const location = useLocation();
  const order = location.state?.orderData;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  const start = new Date();
  start.setDate(start.getDate() + 5);
  const end = new Date();
  end.setDate(end.getDate() + 7);
  const dateOptions = { month: 'short', day: 'numeric', year: 'numeric' };
  const deliveryRange = `${start.toLocaleDateString("en-US", dateOptions)} — ${end.toLocaleDateString("en-US", dateOptions)}`;

  return (
    <section className="page active" style={{ padding: '80px 20px', textAlign: 'center' }}>
      <div className="container">
        <div style={{ fontSize: '4rem', marginBottom: '16px' }}>✅</div>
        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Order Confirmed!</h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '40px' }}>Thank you for your purchase</p>
        
        <div style={{ maxWidth: '600px', margin: '0 auto 40px', textAlign: 'left', background: 'var(--surface)', padding: '28px', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontWeight: '600' }}>Order ID</span>
            <span style={{ color: 'var(--text-muted)' }}><strong>{order.orderId}</strong></span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontWeight: '600' }}>Date</span>
            <span style={{ color: 'var(--text-muted)' }}>{order.date}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontWeight: '600' }}>Ship To</span>
            <span style={{ color: 'var(--text-muted)' }}>{order.shipping.fullName}, {order.shipping.city}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontWeight: '600' }}>Est. Delivery</span>
            <span style={{ color: 'var(--text-muted)' }}>{deliveryRange}</span>
          </div>

          <h4 style={{ margin: '20px 0 10px', fontSize: '1rem' }}>Items Ordered</h4>
          <ul style={{ margin: '16px 0', listStyle: 'none', padding: 0 }}>
            {order.items.map((item, idx) => (
              <li key={idx} style={{ padding: '6px 0', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span>{item.name} × {item.quantity}</span>
                <span>${item.total.toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.95rem' }}><span>Subtotal</span><span>${order.totals.subtotal.toFixed(2)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.95rem' }}><span>Tax</span><span>${order.totals.tax.toFixed(2)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.95rem' }}><span>Shipping</span><span>{order.totals.shipping === 0 ? 'Free' : `$${order.totals.shipping.toFixed(2)}`}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', marginTop: '8px', borderTop: '2px solid var(--border)', fontWeight: '700', fontSize: '1.1rem' }}>
              <span>Total Paid</span><span>${order.totals.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    </section>
  );
}
