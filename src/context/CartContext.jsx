import React, { createContext, useContext, useEffect, useState } from 'react';
import { calculateTax } from '../utils/helpers';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

const VALID_COUPONS = {
  FOOD50: { type: 'PERCENTAGE', value: 50, minAmount: 400 },
  FREEDELIVERY: { type: 'DELIVERY', value: 40, minAmount: 150 },
  WELCOME100: { type: 'FLAT', value: 100, minAmount: 500 },
  WELCOME20: { type: 'PERCENTAGE', value: 20, minAmount: 0 }
};

export const CartProvider = ({ children }) => {
  const { showToast } = useToast();
  const [cartItems, setCartItems] = useState(() => {
    const localData = localStorage.getItem('quickbite_cart');
    return localData ? JSON.parse(localData) : [];
  });
  const [activeCoupon, setActiveCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  useEffect(() => {
    localStorage.setItem('quickbite_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((i) => i.id === item.id);
      if (existing) {
        return prevItems.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId, delta) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCartItems([]);
    setActiveCoupon(null);
    setCouponError('');
  };

  const getSubtotal = () => cartItems.reduce((acc, item) => acc + item.discountPrice * item.quantity, 0);
  const getDeliveryCharge = () => (activeCoupon?.type === 'DELIVERY' || getSubtotal() === 0 ? 0 : 40);
  const getGST = () => calculateTax(getSubtotal(), 5);

  const getDiscount = () => {
    const subtotal = getSubtotal();
    if (!activeCoupon) return 0;
    if (activeCoupon.type === 'PERCENTAGE') return parseFloat(((subtotal * activeCoupon.value) / 100).toFixed(2));
    if (activeCoupon.type === 'FLAT') return activeCoupon.value;
    return 0;
  };

  const applyCoupon = (code) => {
    const coupon = VALID_COUPONS[code.toUpperCase()];
    if (!coupon) {
      setCouponError('Invalid Coupon Code');
      showToast('Invalid coupon code', 'error');
      return false;
    }
    if (getSubtotal() < coupon.minAmount) {
      setCouponError(`Minimum order amount for this coupon is ₹${coupon.minAmount}`);
      showToast(`Minimum order amount for this coupon is ₹${coupon.minAmount}`, 'error');
      return false;
    }
    setActiveCoupon({ code: code.toUpperCase(), ...coupon });
    setCouponError('');
    showToast(`Coupon applied: ${code.toUpperCase()}`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    setCouponError('');
  };

  const getTotal = () => {
    const computed = getSubtotal() + getDeliveryCharge() + getGST() - getDiscount();
    return Math.max(0, computed);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        activeCoupon,
        couponError,
        totals: {
          subtotal: getSubtotal(),
          delivery: getDeliveryCharge(),
          gst: getGST(),
          discount: getDiscount(),
          total: getTotal()
        }
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
