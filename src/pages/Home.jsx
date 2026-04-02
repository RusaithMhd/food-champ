import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import { ArrowRight } from 'lucide-react';
import philosophyImg from '../assets/philoshophy.jpg';
import bgImg from '../assets/bg.jpeg';

import img4 from '../assets/Menu/Item (4).jpeg';
import img8 from '../assets/Menu/Item (8).jpeg';
import img6 from '../assets/Menu/Item (6).jpeg';

const SPECIALS = [
  { id: 4, name: 'Spiced Mutton on Egg Flap', price: 'Rs 3,500', desc: 'Dark roasted spicy mutton curry resting within a perfect golden omelet.', img: img4 },
  { id: 8, name: 'Royal Cashew Biryani', price: 'Rs 3,800', desc: 'Fragrant basmati rice layered with rich chicken masala and cashews.', img: img8 },
  { id: 6, name: 'Crispy Chilli Chicken 65', price: 'Rs 2,400', desc: 'Spicy deep-fried chicken morsels tempered with whole dry chilies.', img: img6 },
];

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-bg" style={{ backgroundImage: `url(${bgImg})` }}>
        <div className="home-bg-spotlight"></div>
      </div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Experience <span className="gold-text">Food Champ</span> Dining</h1>
          <p>
            Savor the Passion; Taste the Trimph. Elevating your dining experience with smooth animations and a premium feel.
            <br/><br/>
            <span className="gold-text" style={{fontWeight: 600}}>Call to Reserve: +94755656815</span>
          </p>
          <div className="hero-buttons">
            <Link to="/menu" className="btn-primary">View Menu <ArrowRight size={18} style={{marginLeft: '8px', verticalAlign: 'middle'}} /></Link>
            <Link to="/reservations" className="btn-outline">Book a Table</Link>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="featured-dishes container">
        <div className="section-header">
          <h2>Today's Specials</h2>
          <div className="accent-line"></div>
        </div>
        <div className="dish-grid">
          {SPECIALS.map((item) => (
            <div key={item.id} className="dish-card glass-panel">
              <div className="dish-image" style={{ backgroundImage: `url("${item.img}")` }}></div>
              <div className="dish-info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <div className="dish-footer">
                  <span className="price">{item.price}</span>
                  <Link to="/order" className="btn-outline">Order</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Infinite Marquee Section */}
      <section className="marquee-section">
        <div className="marquee-content">
          <span>MICHELIN STARRED</span> <span className="bullet">•</span>
          <span>EXQUISITE AMBIANCE</span> <span className="bullet">•</span>
          <span>CULINARY EXCELLENCE</span> <span className="bullet">•</span>
          <span>SRI LANKA'S FINEST</span> <span className="bullet">•</span>
          <span>MICHELIN STARRED</span> <span className="bullet">•</span>
          <span>EXQUISITE AMBIANCE</span> <span className="bullet">•</span>
          <span>CULINARY EXCELLENCE</span> <span className="bullet">•</span>
          <span>SRI LANKA'S FINEST</span> <span className="bullet">•</span>
        </div>
      </section>

      {/* Chef's Philosophy Section */}
      <section className="philosophy-section container">
        <div className="philosophy-grid">
          <div className="philosophy-image" style={{ backgroundImage: `url(${philosophyImg})` }}>
            <div className="philosophy-overlay"></div>
          </div>
          <div className="philosophy-text">
            <h2>Our <span className="gold-text">Philosophy</span></h2>
            <p>
              Dining is an orchestrated symphony of flavors designed to evoke emotion, bridge cultures, and ignite passion. Every plate is curated not just to satisfy hunger, but to deliver a profound aesthetic and sensory journey.
            </p>
            <div className="chef-signature">
              <h4 style={{fontFamily: 'Playfair Display', fontStyle: 'italic', fontWeight: 400, fontSize: '2.5rem', color: 'var(--color-white)', opacity: 0.9, marginBottom: '5px'}}>Oluvil Champ</h4>
              <p className="gold-text" style={{letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem'}}>Executive Chef</p>
            </div>
          </div>
        </div>
      </section>

      {/* VIP Club Section */}
      <section className="vip-club-section container">
        <div className="vip-glass glass-panel">
          <h2>Join the <span className="gold-text">Inner Circle</span></h2>
          <p>
            Gain exclusive access to private tasting menus, secret events, and priority reservations before the public.
          </p>
          <div className="vip-form">
            <input type="email" placeholder="Your pristine email address..." />
            <button className="btn-primary">Request Access</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
