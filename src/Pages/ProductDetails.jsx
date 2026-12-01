// import React from 'react'



import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { addToWishlist } from '../redux/wishlistSlice';

import { getAllProducts } from '../redux/productSlice';
import './ProductDetails.css';

function ProductDetails() {

    const { id } = useParams();
    const dispatch = useDispatch();

    // Get products and API status from Redux
    const { products, loading, error } = useSelector(
        state => state.productReducer
    );

    const [quantity, setQuantity] = useState(1);

    // Fetch products if the Redux store is empty
    useEffect(() => {
        if (products.length === 0) {
            dispatch(getAllProducts());
        }
    }, [dispatch, products.length]);

    // Find the selected product
    const product = products.find(
        item => String(item.id) === id
    );

    // Loading state
    if (loading && products.length === 0) {
        return (
            <div className="container product-not-found">
                <h2>Loading product...</h2>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="container product-not-found">
                <h2>Unable to load product</h2>
                <p>{error}</p>
                <Link to="/products">Back to Collection</Link>
            </div>
        );
    }

    // Product not found
    if (!product) {
        return (
            <div className="container product-not-found">
                <h2>Product not found</h2>
                <Link to="/products">Back to Collection</Link>
            </div>
        );
    }

    return (
        <section className="product-details container">

            <div className="product-breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <Link to="/products">Collection</Link>
                <span>/</span>
                <span>{product.title}</span>
            </div>

            <div className="row align-items-center">

                {/* Product Image */}
                <div className="col-lg-6">
                    <div className="details-image">
                        <img src={product.image} alt={product.title} />
                    </div>
                </div>

                {/* Product Information */}
                <div className="col-lg-6">
                    <div className="details-content">

                        <p className="details-category">
                            {product.category}
                        </p>

                        <h1>{product.title}</h1>

                        <h3 className="details-price">
                            ₹{Number(product.price).toLocaleString('en-IN')}
                        </h3>

                        <p className="details-description">
                            {product.description}
                        </p>

                        <div className="quantity-section">
                            <label>Quantity</label>

                            <div className="quantity-selector">
                                <button
                                    onClick={() => setQuantity(
                                        quantity > 1 ? quantity - 1 : 1
                                    )}
                                >

                                </button>

                                <span>{quantity}</span>

                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div className="details-actions">
                            <button
                     className="add-cart-btn"
                      onClick={() => {
                          dispatch(addToCart({
                                  ...product,
                              quantity: quantity
                             }));
                            alert('Product added to cart!');
                                 }}
                                    >
                                  Add to Cart
                                   </button>

                              <button
                               className="add-wishlist-btn"
                               onClick={() => {
                               dispatch(addToWishlist(product));
                               alert('Added to wishlist!');
                                }}
                                   >
                                     ♡
                             </button>
                        </div>

                        <div className="product-extra-info">
                            <p>Thoughtfully designed for everyday comfort.</p>
                            <p>Designed to make your workspace better.</p>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}

export default ProductDetails;
