// import React from 'react'


import HeroSection from '../Components/HeroSection';
import CategoryCard from '../Components/CategoryCard';
import './Home.css';

function Home() {

  const categories = [
    {
      id: 1,
      title: 'Chairs',
      description: 'Comfortable seating for better work.',
      image: '/public/Images/chairs.png',
      category: 'chairs'
    },
    {
      id: 2,
      title: 'Desks',
      description: 'Designed for your everyday workflow.',
      image: '/public/images/desks.jpg',
      category: 'desks'
    },
    {
      id: 3,
      title: 'Accessories',
      description: 'Small details, better productivity.',
      image: '/public/images/accessories.jpg',
      category: 'accessories'
    },
    {
      id: 4,
      title: 'Lighting',
      description: 'Light up your workspace.',
      image: '/public/images/lamp.png',
      category: 'lighting'
    }
  ];

  return (
    <>
      <HeroSection />

      <section className="category-section container">

        <div className="category-heading">
          <p>EXPLORE OUR COLLECTION</p>
          <h2>Find your workspace essentials.</h2>
        </div>

        <div className="row">
          {categories.map((item) => (
            <div className="col-lg-6 col-md-6 col-12" key={item.id}>

              <CategoryCard
                title={item.title}
                description={item.description}
                image={item.image}
                category={item.category}
              />

            </div>
          ))}
        </div>

      </section>
    </>
  );
}

export default Home;
