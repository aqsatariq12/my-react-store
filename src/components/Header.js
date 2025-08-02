// src/components/Header.js
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Header = () => {
  const { totalItems, user, logoutUser } = useContext(CartContext);

  return (
    <header className="header">
      <h1>My Store</h1>
      <nav>
        <Link to="/">Products</Link>

        <Link to="/cart">
          Cart {user && totalItems > 0 && <span className="badge">{totalItems}</span>}
        </Link>

        {user ? (
          <>
            <span style={{ color: 'white' }}>Hi, {user}</span>
            <button onClick={logoutUser} className="logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
