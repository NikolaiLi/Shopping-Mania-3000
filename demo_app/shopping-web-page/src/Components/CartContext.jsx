import { createContext, useState, useContext } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    // Prevent duplicates
    if (!cartItems.find(i => i.id === item.id)) {
      setCartItems([...cartItems, item]);
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(i => i.id !== id));
  };

  const isInCart = (id) => {
    return cartItems.some(i => i.id === id);
  };

  const getTotal = () => {
    return cartItems.reduce((acc, item) => acc + Number(item.price), 0);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, isInCart, getTotal }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to use the cart
export function useCart() {
  return useContext(CartContext);
}
