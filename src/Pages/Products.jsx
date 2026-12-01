// import React from 'react'



import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';

import ProductCard from '../Components/ProductCard';
import { getAllProducts } from '../redux/productSlice';
import './Products.css';

function Products() {

    const dispatch = useDispatch();

    // Get products and API status from Redux
    const { products, loading, error } = useSelector(
        state => state.productReducer
    );

    // Read category from URL
    const [searchParams, setSearchParams] = useSearchParams();

    const [category, setCategory] = useState(
        searchParams.get('category') || 'all'
    );

    // Fetch products when page loads
    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch]);

    // Category filter
    const filteredProducts = category === 'all'
        ? products
        : products.filter(
            item => item.category.toLowerCase() === category
        );

    // Handle category selection
    const handleCategory = (item) => {
        setCategory(item);

        if (item === 'all') {
            setSearchParams({});
        } else {
            setSearchParams({ category: item });
        }
    };

    return (
        <section className="products-page container">

            <div className="products-heading">
                <p>ERGONOMI / SHOP</p>
                <h1>The Collection</h1>
                <span>
                    Thoughtfully designed essentials for your workspace.
                </span>
            </div>

            <div className="product-filters">

                <div className="category-filters">
                    {['all', 'chairs', 'desks', 'accessories', 'lighting'].map(item => (
                        <button
                            key={item}
                            className={category === item ? 'active' : ''}
                            onClick={() => handleCategory(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <span>{filteredProducts.length} Products</span>

            </div>

            {/* Loading */}
            {loading && <p>Loading products...</p>}

            {/* Error */}
            {error && <p className="text-danger">{error}</p>}

            {/* Product list */}
            {!loading && !error && (
                <div className="row">

                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <div
                                className="col-lg-3 col-md-6 col-6"
                                key={product.id}
                            >
                                <ProductCard product={product} />
                            </div>
                        ))
                    ) : (
                        <p>No products found in this category.</p>
                    )}

                </div>
            )}

        </section>
    );
}

export default Products;
