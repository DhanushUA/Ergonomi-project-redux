// import React from 'react'


import { Link } from 'react-router-dom';
import './OrderSuccess.css';

function OrderSuccess() {
  return (
    <section className="success-page">

      <div className="success-container">

        <div className="success-icon">
          ✓
        </div>

        <p className="success-label">
          ERGONOMI / ORDER CONFIRMATION
        </p>

        <h1>Thank You!</h1>

        <h3>Your order has been placed successfully.</h3>

        <p className="success-description">
          Thank you for choosing ERGONOMI.
          We're excited to help create a better workspace for you.
        </p>

        <div className="success-details">
          <p>Order Status</p>
          <h5>Confirmed</h5>
        </div>

        <Link to="/products" className="success-btn">
          Continue Shopping →
        </Link>

        <Link to="/" className="success-home">
          Back to Home
        </Link>

      </div>

    </section>
  );
}

export default OrderSuccess;
