import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="trendy-footer container">
      <div className="footer-bento-grid">

        <div className="bento-box brand-box glass-panel">
          <h2>FOOD <span className="gold-text">CHAMP</span></h2>
          <p className="bento-desc">Savor the Passion; Taste the Trimph.</p>
          <div className="bento-tag">#FoodChampExperience</div>
        </div>

        <div className="bento-box link-box glass-panel">
          <h3>Directory</h3>
          <div className="bento-links">
            <Link to="/menu">Menu</Link>
            <Link to="/events">Events</Link>
            <Link to="/order">Order Online</Link>
            <Link to="/reservations">Book a Table</Link>
          </div>
        </div>

        <div className="bento-box info-box glass-panel">
          <h3>Follow Up</h3>
          <div className="bento-links">
            <Link to="/about">Our Story</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact Support</Link>
          </div>
        </div>

        <div className="bento-box contact-box glass-panel">
          <h3>Oluvil</h3>
          <div className="contact-lines">
            <p><MapPin size={16} /> Main Street, Oluvil, Sri Lanka 32360</p>
            <p className="gold-text">
              <Phone size={16} /> <a href="tel:+94755656815" style={{color: 'inherit', textDecoration: 'none'}}>+94 75 565 6815</a>
            </p>
            <p className="gold-text">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '2px', verticalAlign: 'text-bottom'}}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg> <a href="https://wa.me/94755656815" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'none'}}>WhatsApp Us</a>
            </p>
            <p><Clock size={16} /> 12:00 PM - 11:30 PM</p>
          </div>
        </div>

      </div>

      <div className="footer-massive-text">
        <span>FOODCHAMP</span>
      </div>

      <div className="footer-copyright">
        <p>&copy; {new Date().getFullYear()} Food Champ. Crafted for luxury.</p>
      </div>
    </footer>
  );
};

export default Footer;
