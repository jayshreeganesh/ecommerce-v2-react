import { createContext, useContext, useState, useEffect } from 'react';
import { useProducts } from './ProductContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { products } = useProducts();
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('shopease-react-cart')) || []);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('shopease-react-wishlist')) || []);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => { localStorage.setItem('shopease-react-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('shopease-react-wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const addToCart = (id, quantity = 1) => {
    const product = products.find(p => p.id === id);
    if (!product || product.stock === 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item);
      }
      return [...prev, { id, quantity: Math.min(quantity, product.stock) }];
    });
    // In a real app we'd use a toast library, simple alert for now
    // alert(`Added ${product.name} to cart!`);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  
  const updateQuantity = (id, delta) => {
    const product = products.find(p => p.id === id);
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return null;
        return { ...item, quantity: Math.min(newQty, product.stock) };
      }
      return item;
    }).filter(Boolean));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(wid => wid !== id) : [...prev, id]);
  };
  
  const isInWishlist = (id) => wishlist.includes(id);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  
  const cartSubtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  
  const cartTax = cartSubtotal * 0.08;
  const cartShipping = cartSubtotal > 50 ? 0 : 5.99;
  const cartTotal = cartSubtotal === 0 ? 0 : cartSubtotal + cartTax + cartShipping;

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      wishlist, toggleWishlist, isInWishlist,
      isCartOpen, setIsCartOpen,
      cartCount, cartSubtotal, cartTax, cartShipping, cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
