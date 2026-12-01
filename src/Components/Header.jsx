// import React from 'react'


import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="main-header">
      <nav className="container header-container">

        {/* Brand */}
        <Link to="/" className="brand-name">
          ERGONOMI<span>.</span>
        </Link>

        {/* Navigation */}
        <div className="header-navigation">
          <Link to="/products">SHOP</Link>
          <Link to="/">HOME</Link>
          <Link to="/wishlist">WISHLIST</Link>
          <Link to="/cart" className="cart-button">
            CART
          </Link>
        </div>

      </nav>
    </header>
  );
}

export default Header;
