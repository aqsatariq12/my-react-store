// src/context/CartContext.js
import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [user, setUser] = useState(null);

  // Load user on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('loggedInUser');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedCart = localStorage.getItem('cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Signup
  const signupUser = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const exists = users.find((u) => u.email === email);
    if (exists) return false;

    users.push({ email, password });
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  };

  // Login
  const loginUser = (email) => {
    localStorage.setItem('loggedInUser', JSON.stringify(email));
    setUser(email);
  };

  const logoutUser = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
  };

  const authenticate = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    return users.find((u) => u.email === email && u.password === password);
  };

  // Cart operations
  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      alert("This product is already in the cart.");
      return;
    }

    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  const placeOrder = () => {
    setOrderPlaced(true);
    setCart([]);
    localStorage.removeItem('cart');
  };

  const resetOrder = () => {
    setOrderPlaced(false);
  };

  // Cart totals
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.quantity * item.price, 0);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      placeOrder,
      resetOrder,
      orderPlaced,
      totalItems,
      totalPrice,
      user,
      loginUser,
      logoutUser,
      signupUser,
      authenticate
    }}>
      {children}
    </CartContext.Provider>
  );
};
