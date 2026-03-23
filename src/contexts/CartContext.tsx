import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: string;
  device: string;
  repair: string;
  price: string;
  warranty: string;
  time: string;
  flowType: 'mail-in' | 'visit-us';
  addedAt: Date;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id' | 'addedAt'>) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  updateItemFlow: (id: string, flowType: 'mail-in' | 'visit-us') => void;
  getTotalCount: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: Omit<CartItem, 'id' | 'addedAt'>) => {
    const newItem: CartItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      addedAt: new Date(),
    };
    setItems(prev => [...prev, newItem]);
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const updateItemFlow = (id: string, flowType: 'mail-in' | 'visit-us') => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, flowType } : item
    ));
  };

  const getTotalCount = () => items.length;

  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      const price = parseFloat(item.price.replace('£', ''));
      return total + price;
    }, 0);
  };

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      clearCart,
      updateItemFlow,
      getTotalCount,
      getTotalPrice,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
