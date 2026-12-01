// import React from 'react'



import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import {
    incrementQuantity,
    decrementQuantity,
    removeFromCart
} from '../redux/cartSlice';

import './Cart.css';

function Cart() {

    const dispatch = useDispatch();

    // Get cart items from Redux
    const { cartItems } = useSelector(
        state => state.cartReducer
    );

    // Calculate subtotal
    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const shipping = 0;
    const total = subtotal + shipping;

    return (
        <section className="cart-page container">

            <div className="cart-heading">
                <p>ERGONOMI / YOUR SELECTION</p>
                <h1>Your Shopping Cart</h1>
                <span>Review your workspace essentials.</span>
            </div>

            {cartItems.length > 0 ? (

                <div className="row">

                    {/* Cart Products */}
                    <div className="col-lg-8">

                        <div className="cart-items-heading">
                            <span>PRODUCT</span>
                            <span>QUANTITY</span>
                            <span>TOTAL</span>
                        </div>

                        {cartItems.map(item => (

                            <div className="cart-item" key={item.id}>

                                <div className="cart-product">

                                    <img src={item.image} alt={item.title} />

                                    <div>
                                        <h5>{item.title}</h5>
                                        <p>{item.category}</p>

                                        <span>
                                            ₹{Number(item.price).toLocaleString('en-IN')}
                                        </span>

                                        <button
                                            className="remove-item"
                                            onClick={() => dispatch(removeFromCart(item.id))}
                                        >
                                            Remove
                                        </button>
                                    </div>

                                </div>

                                <div className="cart-quantity">

                                    <button
                                        onClick={() => dispatch(decrementQuantity(item.id))}
                                    >
                                        −
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => dispatch(incrementQuantity(item.id))}
                                    >
                                        +
                                    </button>

                                </div>

                                <div className="cart-item-total">
                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                </div>

                            </div>

                        ))}

                        <Link to="/products" className="continue-shopping">
                            ← Continue Shopping
                        </Link>

                    </div>

                    {/* Order Summary */}
                    <div className="col-lg-4">

                        <div className="cart-summary">

                            <h3>Order Summary</h3>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toLocaleString('en-IN')}</span>
                            </div>

                            <div className="summary-row">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>

                            <div className="summary-total">
                                <span>Total</span>
                                <span>₹{total.toLocaleString('en-IN')}</span>
                            </div>

                            <Link to="/checkout" className="checkout-btn">
                                Proceed to Checkout →
                            </Link>

                            <p>Secure checkout · Thoughtful shopping</p>

                        </div>

                    </div>

                </div>

            ) : (

                <div className="empty-cart">
                    <h2>Your cart is waiting.</h2>
                    <p>Discover something that makes your workspace better.</p>
                    <Link to="/products">Explore Collection →</Link>
                </div>

            )}

        </section>
    );
}

export default Cart;
