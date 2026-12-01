// import React from 'react'



import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { clearCart } from '../redux/cartSlice';

import './CheckOut.css';

function CheckOut() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { cartItems } = useSelector(
        state => state.cartReducer
    );

    const [customer, setCustomer] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
    });

    const handleChange = (e) => {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        });
    };

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const handleSubmit = (e) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            alert('Your cart is empty!');
            navigate('/products');
            return;
        }

        // Save order information for success page
        const order = {
            customer,
            items: cartItems,
            total: subtotal,
            orderDate: new Date().toLocaleDateString('en-IN')
        };

        localStorage.setItem('lastOrder', JSON.stringify(order));

        // Clear cart
        dispatch(clearCart());

        // Navigate to success page
        navigate('/order-success');
    };

    if (cartItems.length === 0) {
        return (
            <section className="checkout-page container">
                <div className="checkout-heading">
                    <h1>Your cart is empty</h1>
                    <p>Add products before proceeding to checkout.</p>
                    <Link to="/products">Explore Collection →</Link>
                </div>
            </section>
        );
    }

    return (
        <section className="checkout-page container">

            <div className="checkout-heading">
                <p>ERGONOMI / CHECKOUT</p>
                <h1>Complete Your Order</h1>
                <span>Just a few details before your workspace upgrade.</span>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="row">

                    {/* Customer Details */}
                    <div className="col-lg-7">
                        <div className="checkout-form">

                            <h3>Shipping Information</h3>

                            <div className="checkout-field">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={customer.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="checkout-field">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={customer.email}
                                            onChange={handleChange}
                                            placeholder="example@email.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="checkout-field">
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={customer.phone}
                                            onChange={handleChange}
                                            placeholder="Phone number"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="checkout-field">
                                <label>Street Address</label>
                                <textarea
                                    name="address"
                                    value={customer.address}
                                    onChange={handleChange}
                                    placeholder="Enter your full address"
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="row">
                                <div className="col-md-4">
                                    <div className="checkout-field">
                                        <label>City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={customer.city}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="checkout-field">
                                        <label>State</label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={customer.state}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="checkout-field">
                                        <label>PIN Code</label>
                                        <input
                                            type="text"
                                            name="pincode"
                                            value={customer.pincode}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="place-order-btn">
                                Place Order →
                            </button>

                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="col-lg-5">
                        <div className="checkout-summary">

                            <h3>Your Order</h3>

                            {cartItems.map(item => (
                                <div className="checkout-item" key={item.id}>
                                    <span>{item.title} × {item.quantity}</span>

                                    <span>
                                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                    </span>
                                </div>
                            ))}

                            <div className="checkout-total">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toLocaleString('en-IN')}</span>
                            </div>

                            <div className="checkout-total">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>

                            <div className="checkout-grand-total">
                                <span>Total</span>
                                <span>₹{subtotal.toLocaleString('en-IN')}</span>
                            </div>

                            <p>Secure checkout · Thoughtful shopping</p>

                            <Link to="/cart" className="back-to-cart">
                                ← Return to Cart
                            </Link>

                        </div>
                    </div>

                </div>
            </form>

        </section>
    );
}

export default CheckOut;
