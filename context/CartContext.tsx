import React, { createContext, useContext, useState, useEffect } from 'react';
import { Package } from '../src/types';

export interface CartItem {
  id: string;
  package: Package;
  selectedDate: string;
  participants: number;
  specialRequests?: string;
  addedAt: Date;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, 'id' | 'addedAt'>) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItem: (itemId: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  isInCart: (packageId: string, date: string) => boolean;
}

const CartContext = createContext<CartContextType | null>(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('glowlaras-cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        // Convert addedAt strings back to Date objects
        const cartWithDates = parsedCart.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt)
        }));
        setItems(cartWithDates);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        localStorage.removeItem('glowlaras-cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('glowlaras-cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (newItem: Omit<CartItem, 'id' | 'addedAt'>) => {
    const cartItem: CartItem = {
      ...newItem,
      id: `${newItem.package.id}-${newItem.selectedDate}-${Date.now()}`,
      addedAt: new Date()
    };

    setItems(prev => [...prev, cartItem]);
  };

  const removeFromCart = (itemId: string) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateCartItem = (itemId: string, updates: Partial<CartItem>) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, ...updates } : item
    ));
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('glowlaras-cart');
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      return total + (item.package.price * item.participants);
    }, 0);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.participants, 0);
  };

  const isInCart = (packageId: string, date: string) => {
    return items.some(item => 
      item.package.id === packageId && item.selectedDate === date
    );
  };

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
    getTotalPrice,
    getTotalItems,
    isInCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};