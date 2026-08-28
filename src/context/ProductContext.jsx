import { createContext, useContext, useState, useMemo } from 'react';
import { products, categories, categoryEmojis } from '../data/products';

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    
    if (activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    if (searchQuery.trim() !== '') {
      const lowerQ = searchQuery.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(lowerQ) ||
        p.description.toLowerCase().includes(lowerQ) ||
        p.category.toLowerCase().includes(lowerQ)
      );
    }
    
    switch (sortBy) {
      case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'name-asc': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc': filtered.sort((a, b) => b.name.localeCompare(a.name)); break;
    }
    return filtered;
  }, [searchQuery, activeCategory, sortBy]);

  const featuredProducts = useMemo(() => {
    return [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);
  }, []);

  const getCategoryCount = (cat) => products.filter(p => p.category === cat).length;

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setSortBy('default');
  };

  return (
    <ProductContext.Provider value={{
      products, categories, categoryEmojis, 
      filteredProducts, featuredProducts,
      searchQuery, setSearchQuery, 
      activeCategory, setActiveCategory,
      sortBy, setSortBy, 
      getCategoryCount, resetFilters
    }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () => useContext(ProductContext);
