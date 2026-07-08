import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { foodCatalog, restaurants, coupons } from '../services/seedData';
import { generateOrderId } from '../utils/helpers';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const DataContext = createContext(null);

const readStorage = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
};

const persistStorage = (key, value) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(key, JSON.stringify(value));
  }
};

export const DataProvider = ({ children }) => {
  const { profile } = useAuth();
  const { showToast } = useToast();

  const [wishlist, setWishlist] = useState(() => readStorage('quickbite_wishlist', []));
  const [addresses, setAddresses] = useState(() => readStorage('quickbite_addresses', []));
  const [orders, setOrders] = useState(() => readStorage('quickbite_orders', []));
  const [foods, setFoods] = useState(() => readStorage('quickbite_foods', foodCatalog));
  console.log("Foods:", foods);
console.log("First food images:", foods[0]?.images);
  const [restaurantList, setRestaurantList] = useState(() => readStorage('quickbite_restaurants', restaurants));
  const [couponList, setCouponList] = useState(() => readStorage('quickbite_coupons', coupons));

  useEffect(() => {
    persistStorage('quickbite_wishlist', wishlist);
  }, [wishlist]);

  useEffect(() => {
    persistStorage('quickbite_addresses', addresses);
  }, [addresses]);

  useEffect(() => {
    persistStorage('quickbite_orders', orders);
  }, [orders]);

  useEffect(() => {
    persistStorage('quickbite_foods', foods);
  }, [foods]);

  useEffect(() => {
    persistStorage('quickbite_restaurants', restaurantList);
  }, [restaurantList]);

  useEffect(() => {
    persistStorage('quickbite_coupons', couponList);
  }, [couponList]);

  useEffect(() => {
    if (profile?.addresses && profile.addresses.length > 0 && addresses.length === 0) {
      setAddresses(profile.addresses);
    }
  }, [profile, addresses.length]);

  const toggleWishlist = (item) => {
    setWishlist((prev) => {
      const exists = prev.some((entry) => entry.id === item.id);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter((entry) => entry.id !== item.id);
      }
      showToast('Added to wishlist', 'success');
      return [
        {
          ...item,
          addedAt: new Date().toISOString()
        },
        ...prev
      ];
    });
  };

  const isWishlisted = (foodId) => wishlist.some((entry) => entry.id === foodId);

  const saveAddress = (addressData) => {
    const normalized = {
      id: addressData.id || `addr-${Date.now()}`,
      ...addressData
    };

    setAddresses((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.id === normalized.id);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = normalized;
        return next;
      }
      return [normalized, ...prev];
    });

    return normalized;
  };

  const deleteAddress = (addressId) => {
    setAddresses((prev) => prev.filter((address) => address.id !== addressId));
  };

  const placeOrder = (payload) => {
    const order = {
      id: generateOrderId(),
      ...payload,
      createdAt: new Date().toISOString(),
      status: 'Placed',
      timeline: [
        { title: 'Order Placed', completed: true, time: 'Just now' },
        { title: 'Accepted', completed: false, time: 'Pending' },
        { title: 'Preparing', completed: false, time: 'Pending' },
        { title: 'Picked Up', completed: false, time: 'Pending' },
        { title: 'Out for Delivery', completed: false, time: 'Pending' },
        { title: 'Delivered', completed: false, time: 'Pending' }
      ]
    };

    setOrders((prev) => [order, ...prev]);
    showToast(`Order placed successfully — ${order.id}`, 'success');
    return order;
  };

  const upsertFood = (foodData) => {
    setFoods((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.id === foodData.id);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = { ...next[existingIndex], ...foodData };
        return next;
      }
      return [{ ...foodData, id: foodData.id || `food-${Date.now()}` }, ...prev];
    });
  };

  const deleteFood = (foodId) => {
    setFoods((prev) => prev.filter((entry) => entry.id !== foodId));
  };

  const upsertRestaurant = (restaurantData) => {
    setRestaurantList((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.id === restaurantData.id);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = { ...next[existingIndex], ...restaurantData };
        return next;
      }
      return [{ ...restaurantData, id: restaurantData.id || `rest-${Date.now()}` }, ...prev];
    });
  };

  const deleteRestaurant = (restaurantId) => {
    setRestaurantList((prev) => prev.filter((entry) => entry.id !== restaurantId));
  };

  const upsertCoupon = (couponData) => {
    setCouponList((prev) => {
      const existingIndex = prev.findIndex((entry) => entry.code === couponData.code);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = { ...next[existingIndex], ...couponData };
        return next;
      }
      return [{ ...couponData }, ...prev];
    });
  };

  const deleteCoupon = (couponCode) => {
    setCouponList((prev) => prev.filter((entry) => entry.code !== couponCode));
  };

  const value = useMemo(() => ({
    wishlist,
    toggleWishlist,
    isWishlisted,
    addresses,
    saveAddress,
    deleteAddress,
    orders,
    placeOrder,
    foods,
    upsertFood,
    deleteFood,
    restaurantList,
    upsertRestaurant,
    deleteRestaurant,
    couponList,
    upsertCoupon,
    deleteCoupon
  }), [addresses, couponList, deleteAddress, deleteCoupon, deleteFood, deleteRestaurant, foods, orders, restaurantList, wishlist]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
