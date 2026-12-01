// import React from 'react'



import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { removeFromWishlist } from '../redux/wishlistSlice';
import { addToCart } from '../redux/cartSlice';

import './Wishlist.css';

function Wishlist() {

    const dispatch = useDispatch();

    const { wishlistItems } = useSelector(
        state => state.wishlistReducer
    );

    const handleAddToCart = (item) => {
        dispatch(addToCart({
            ...item,
            quantity: 1
        }));

        dispatch(removeFromWishlist(item.id));

        alert('Product added to cart!');
    };

    return (
        <section className="wishlist-page container">

            <div className="wishlist-heading">
                <p>ERGONOMI / SAVED ITEMS</p>
                <h1>Your Wishlist</h1>
                <span>Keep the things you love close.</span>
            </div>

            {wishlistItems.length > 0 ? (
                <>
                    <div className="wishlist-count">
                        {wishlistItems.length} Saved Products
                    </div>

                    <div className="row">

                        {wishlistItems.map(item => (
                            <div
                                className="col-lg-3 col-md-6 col-6"
                                key={item.id}
                            >

                                <div className="wishlist-card">

                                    <Link to={`/products/${item.id}`}>
                                        <div className="wishlist-image">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                            />
                                        </div>
                                    </Link>

                                    <div className="wishlist-info">

                                        <p>{item.category}</p>
                                        <h5>{item.title}</h5>

                                        <div className="wishlist-bottom">

                                            <span>
                                                ₹{Number(item.price).toLocaleString('en-IN')}
                                            </span>

                                            <button
                                                onClick={() => dispatch(
                                                    removeFromWishlist(item.id)
                                                )}
                                            >
                                                Remove ♡
                                            </button>

                                        </div>

                                        <button
                                            className="wishlist-cart-btn"
                                            onClick={() => handleAddToCart(item)}
                                        >
                                            Add to Cart
                                        </button>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>
                </>
            ) : (

                <div className="wishlist-empty">
                    <h2>Your wishlist is empty.</h2>
                    <p>Save your favourite workspace essentials here.</p>
                    <Link to="/products">Explore Collection →</Link>
                </div>

            )}

        </section>
    );
}

export default Wishlist;
