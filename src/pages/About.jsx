import React from 'react';
import './About.css';
import aboutImg from '../assets/about.jpeg';

const About = () => {
  return (
    <div className="about-page container">
      <div className="about-hero">
        <h1>The Story of <span className="gold-text">Food Champ</span></h1>
        <p className="subtitle">Savor the Passion; Taste the Trimph.</p>
        <p className="gold-text" style={{marginTop: '10px'}}>#FoodChampExperience</p>
      </div>

      <div className="about-content" style={{ backgroundImage: `url("${aboutImg}")`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
        <div className="about-content-overlay"></div>
        <div className="about-text">
          <h2>Our Philosophy</h2>
          <p>
            At Food Champ, we believe dining is an art form. Every dish is a meticulously 
            crafted masterpiece designed to elevate your senses. From 24-karat gold-flake 
            accents to deeply rooted culinary traditions, we merge modern aesthetics with 
            timeless flavors.
          </p>
          <p>
            Our dark luxury ambiance ensures that the food remains the absolute center 
            of your attention, bathed in subtle amber glows that inspire comfort and elegance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
