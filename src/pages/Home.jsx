import { Link } from 'react-router-dom';

export default function Home() {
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
        <p style={{paddingBottom: '40px'}}>Products will render here in Stage 3...</p>
      </div>
    </section>
  );
}
