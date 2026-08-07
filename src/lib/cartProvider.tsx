'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { OrderItem } from '../types/restaurant';

interface CartItem extends OrderItem {
  image?: string;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: { id: string; name: string; price: number; image: string }, quantity: number, sizeName?: string) => void;
  updateQuantity: (productId: string, sizeName: string | undefined, delta: number) => void;
  removeFromCart: (productId: string, sizeName: string | undefined) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('aelat_cart');
    if (stored) {
      try {
        setCartItems(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse cart items", e);
      }
    }
  }, []);

  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('aelat_cart', JSON.stringify(items));
  };

  const addToCart = (product: { id: string; name: string; price: number; image: string }, quantity: number, sizeName?: string) => {
    const existingIndex = cartItems.findIndex(
      item => item.productId === product.id && item.sizeName === sizeName
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += quantity;
      saveCart(updated);
    } else {
      const newItem: CartItem = {
        productId: product.id,
        productName: product.name,
        quantity,
        price: product.price,
        sizeName,
        image: product.image
      };
      saveCart([...cartItems, newItem]);
    }
    setIsCartOpen(true); // Automatically open cart panel on add
  };

  const updateQuantity = (productId: string, sizeName: string | undefined, delta: number) => {
    const updated = cartItems.map(item => {
      if (item.productId === productId && item.sizeName === sizeName) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[];
    
    saveCart(updated);
  };

  const removeFromCart = (productId: string, sizeName: string | undefined) => {
    const updated = cartItems.filter(
      item => !(item.productId === productId && item.sizeName === sizeName)
    );
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      cartCount,
      cartTotal,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
