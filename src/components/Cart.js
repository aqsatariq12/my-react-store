// src/components/Cart.js
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom'; // ✅ import this

const Cart = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
    placeOrder,
    orderPlaced,
    resetOrder,
  } = useContext(CartContext);

  const navigate = useNavigate(); // ✅ create navigate instance

  const handleStartNewOrder = () => {
    resetOrder();         // reset state
    navigate('/');        // ✅ redirect to products page
  };

  if (orderPlaced) {
    return (
      <div className="cart">
        <h2>Order Placed Successfully ✅</h2>
        <button onClick={handleStartNewOrder}>Start New Order</button>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
  <div key={item.id} className="cart-item">
    <img src={item.image} alt={item.title} />
    <div>
      <h4>{item.title.slice(0, 25)}</h4>
      <p>Price: ${item.price.toFixed(2)}</p>
      <div className="qty">
        <button onClick={() => decreaseQty(item.id)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => increaseQty(item.id)}>+</button>
      </div>
      <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>

      {/* ✅ Remove button */}
      <button
        onClick={() => removeFromCart(item.id)}
        style={{ color: 'red', marginTop: '5px' }}
      >
        Remove from Cart
      </button>
    </div>
  </div>
))}

          <h3>Grand Total: ${totalPrice.toFixed(2)}</h3>
          <button className="order-btn" onClick={placeOrder}>Place Order</button>
        </>
      )}
    </div>
  );
};

export default Cart;
