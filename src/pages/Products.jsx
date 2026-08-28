import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const { 
    filteredProducts, categories, 
    activeCategory, setActiveCategory, 
    sortBy, setSortBy, searchQuery, resetFilters 
  } = useProducts();

  return (
    <section className="page active" style={{ padding: '40px 0', minHeight: '60vh' }}>
      <div className="container">
        <div className="products-header">
          <h2 className="section-title">All Products</h2>
          <div className="products-controls">
            <div className="filter-chips">
              <button 
                className={`filter-chip ${activeCategory === 'All' ? 'active' : ''}`}
                onClick={() => setActiveCategory('All')}
              >
                All
              </button>
              {categories.map(cat => (
                <button 
                  key={cat}
                  className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="sort-control">
              <label htmlFor="sortSelect">Sort by:</label>
              <select 
                id="sortSelect" 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name-asc">Name: A &rarr; Z</option>
                <option value="name-desc">Name: Z &rarr; A</option>
              </select>
            </div>
          </div>
          <p className="results-count">
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            {activeCategory !== 'All' && ` in ${activeCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>😕 No products found matching your criteria.</p>
            <button className="btn btn-secondary" onClick={resetFilters}>Clear Filters</button>
          </div>
        )}
      </div>
    </section>
  );
}
