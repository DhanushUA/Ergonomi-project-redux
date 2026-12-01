// import React from 'react'


import { Link } from 'react-router-dom';
import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link
        to={`/products/${product.id}`}
        className="product-image"
      >
        <img src={product.image} alt={product.title} />
      </Link>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h5>{product.title}</h5>

        <div className="product-bottom">
          <span>₹{product.price.toLocaleString('en-IN')}</span>

          <Link to={`/products/${product.id}`}>
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
