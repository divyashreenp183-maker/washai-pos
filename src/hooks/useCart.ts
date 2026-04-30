import { useState, useEffect } from 'react';
import type { OrderItem } from '../types';
import { StorageService } from '../services/storage';

export const useCart = () => {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = StorageService.getCart();
    setCart(savedCart);
    setIsLoading(false);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      StorageService.saveCart(cart);
    }
  }, [cart, isLoading]);

  const addToCart = (service: any) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.serviceId === service.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.serviceId === service.id
            ? { ...item, quantity: item.quantity + 1, totalPrice: (item.quantity + 1) * service.basePrice }
            : item
        );
      }
      return [...prevCart, {
        id: Date.now().toString(),
        serviceId: service.id,
        serviceName: service.name,
        quantity: 1,
        unitPrice: service.basePrice,
        totalPrice: service.basePrice
      }];
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId
          ? { ...item, quantity, totalPrice: quantity * item.unitPrice }
          : item
      )
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
    StorageService.clearCart();
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    const gst = Math.round(subtotal * 0.18); // 18% GST for Indian market
    const total = subtotal + gst;
    return { subtotal, gst, total };
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  return {
    cart,
    isLoading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    calculateTotals,
    getTotalItems
  };
};
