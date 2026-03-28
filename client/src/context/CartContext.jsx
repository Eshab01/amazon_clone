import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  fetchCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearCart,
} from '../services/api.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refetchCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await fetchCart();
      setCartItems(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load cart');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetchCart();
  }, [refetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    await addCartItem(productId, quantity);
    await refetchCart();
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return removeFromCart(itemId);
    await updateCartItem(itemId, quantity);
    await refetchCart();
  };

  const removeFromCart = async (itemId) => {
    await removeCartItem(itemId);
    await refetchCart();
  };

  const emptyCart = async () => {
    await clearCart();
    await refetchCart();
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price_paise * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        loading,
        error,
        addToCart,
        updateQuantity,
        removeFromCart,
        emptyCart,
        refetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
