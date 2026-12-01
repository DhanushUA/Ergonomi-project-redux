// import React from 'react'


import { Link } from 'react-router-dom';
import './CategoryCard.css';

function CategoryCard({ title, description, image, category }) {
  return (
    <div className="category-card">

      {/* Category Image */}
      <Link
        to={`/products?category=${encodeURIComponent(category)}`}
        className="category-image"
      >
        <img src={image} alt={title} />
      </Link>

      {/* Category Information */}
      <div className="category-info">

        <div>
          <h4>{title}</h4>
          <p>{description}</p>
        </div>

        <Link
          to={`/products?category=${encodeURIComponent(category)}`}
          className="category-explore"
        >
          Explore <span>→</span>
        </Link>

      </div>

    </div>
  );
}

export default CategoryCard;
