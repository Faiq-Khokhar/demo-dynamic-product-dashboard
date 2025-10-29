import { useState, useCallback, useMemo } from 'react';
import { DISCOUNT_THRESHOLD, DISCOUNT_RATE } from '../constants';

export const useCart = () => {
  const [cart, setCart] = useState([]);

  const addToCart = useCallback((product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      return existingItem
        ? prevCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...prevCart, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  }, []);

  const cartSummary = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const hasDiscount = subtotal > 0 && subtotal < DISCOUNT_THRESHOLD;
    const discount = hasDiscount ? subtotal * DISCOUNT_RATE : 0;
    const total = subtotal - discount;
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    return { subtotal, discount, total, hasDiscount, itemCount };
  }, [cart]);

  return { cart, addToCart, removeFromCart, cartSummary };
};