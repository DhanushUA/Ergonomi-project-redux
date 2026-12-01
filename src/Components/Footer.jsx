// import React from 'react'


import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="main-footer">
      <div className="container">

        <div className="row footer-content">

          {/* Customer Care */}
          <div className="col-md-3">
            <h6>CUSTOMER CARE</h6>
            <Link to="/cart">Shopping Cart</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/checkout">Checkout</Link>
          </div>

          {/* Policies */}
          <div className="col-md-3">
            <h6>INFORMATION</h6>
            <Link to="/products">Shop</Link>
            <Link to="/ordersuccess">Orders</Link>
            <Link to="/">Home</Link>
          </div>

          {/* Brand */}
          <div className="col-md-3">
            <h6>ERGONOMI</h6>
            <p>Work Better. Feel Better.</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ERGONOMI. All rights reserved.</p>
          <p>Designed for better workspaces.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
