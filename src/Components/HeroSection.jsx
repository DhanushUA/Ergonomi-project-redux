// import React from 'react'


import { Link } from 'react-router-dom';
import './HeroSection.css';

function HeroSection() {
  return (
    <section className="hero-section">

      <div className="container">

        <div className="hero-container">

          {/* Main Large Image */}
          <div className="hero-main-image">
            <img
              src="/public/images/hero-main.jpg"
              alt="Minimal Scandinavian workspace"
            />
          </div>

          {/* Small Overlapping Image */}
          <div className="hero-small-image">
            <img
              src="/public/images/hero-detail.jpg"
              alt="Modern workspace furniture"
            />
          </div>

          {/* Hero Content */}
          <div className="hero-content">

            <div className="hero-description">
              <h1>
                Work Better.
                <br />
                Feel Better.
              </h1>

              <p>
                Create a workspace that inspires
                comfort, creativity and productivity.
              </p>
            </div>

            <Link to="/products" className="hero-shop-btn">
              Explore Collection <span>→</span>
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;
