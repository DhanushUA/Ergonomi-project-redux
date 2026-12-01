// import React from 'react'


import { Link } from 'react-router-dom';
import './PageNotFound.css';

function PageNotFound() {
  return (
    <section className="notfound-page">

      <div className="notfound-container">

        <p className="notfound-label">
          ERGONOMI / ERROR
        </p>

        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>
          Looks like this page has moved or doesn't exist.
          Let's get you back to your workspace.
        </p>

        <Link to="/" className="notfound-btn">
          Back to Home →
        </Link>

      </div>

    </section>
  );
}

export default PageNotFound;
