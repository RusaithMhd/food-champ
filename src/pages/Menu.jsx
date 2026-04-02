import React, { useState } from 'react';
import './Menu.css';

import img1 from '../assets/Menu/Item (1).jpeg';
import img2 from '../assets/Menu/Item (2).jpeg';
import img3 from '../assets/Menu/Item (3).jpeg';
import img4 from '../assets/Menu/Item (4).jpeg';
import img5 from '../assets/Menu/Item (5).jpeg';
import img6 from '../assets/Menu/Item (6).jpeg';
import img7 from '../assets/Menu/Item (7).jpeg';
import img8 from '../assets/Menu/Item (8).jpeg';
import img9 from '../assets/Menu/Item (9).jpeg';

const MOCK_MENU = [
  { id: 1, name: 'Tandoori Chicken Tikka', category: 'Starters', price: 2200, special: true, desc: 'Fiery red tandoori clay oven roasted chicken pieces, served with mint chutney.', image: img1 },
  { id: 2, name: 'Saffron Seafood Bisque', category: 'Starters', price: 1800, special: false, desc: 'A rich and creamy hot soup infused with delicate saffron threads.', image: img2 },
  { id: 3, name: 'Fresh Mango Lassi', category: 'Drinks', price: 1200, special: true, desc: 'Thick, creamy yogurt drink blended with fresh seasonal mangoes.', image: img3 },
  { id: 4, name: 'Ceylon Spiced Mutton on Egg Flap', category: 'Mains', price: 3500, special: true, desc: 'Dark roasted spicy mutton curry resting within a perfect golden omelet.', image: img4 },
  { id: 5, name: 'Black Pepper Mutton Fry', category: 'Mains', price: 2800, special: false, desc: 'Tender mutton chunks wok-tossed with crushed black peppercorns and curry leaves.', image: img5 },
  { id: 6, name: 'Crispy Chilli Chicken 65', category: 'Starters', price: 2400, special: false, desc: 'Spicy deep-fried chicken morsels tempered with whole dry chilies and fresh mint.', image: img6 },
  { id: 7, name: 'Honey Sesame Crispy Chicken', category: 'Mains', price: 2600, special: false, desc: 'Crispy battered strips glazed in a sweet chili honey sauce, topped with roasted sesame.', image: img7 },
  { id: 8, name: 'Royal Cashew Chicken Biryani', category: 'Mains', price: 3800, special: true, desc: 'Fragrant basmati rice layered with rich chicken masala and roasted cashews.', image: img8 },
  { id: 9, name: 'Saffron Jewel Biryani', category: 'Mains', price: 2500, special: false, desc: 'Tri-colored long-grain basmati rice delicately perfumed with pure saffron.', image: img9 },
];

const CATEGORIES = ['All', 'Starters', 'Mains', 'Drinks'];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredMenu = MOCK_MENU.filter(item => 
    activeCategory === 'All' ? true : item.category === activeCategory
  );

  return (
    <div className="menu-page container">
      <div className="menu-header">
        <h1>Our <span className="gold-text">Collections</span></h1>
        <p>A visual tasting menu of our finest culinary masterpieces.</p>
      </div>

      <div className="category-filters">
        {CATEGORIES.map(cat => (
          <button 
            key={cat} 
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredMenu.map(item => (
          <div key={item.id} className="menu-card glass-panel">
            <div className="menu-card-image" style={{ backgroundImage: `url("${item.image}")` }}></div>
            <div className="menu-card-content">
              <div className="menu-card-top">
                <h3>{item.name} {item.special && <span className="badge">Special</span>}</h3>
                <span className="menu-price">Rs {item.price.toLocaleString()}</span>
              </div>
              <p className="menu-card-desc">{item.desc}</p>
              <button className="menu-btn">Order Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
