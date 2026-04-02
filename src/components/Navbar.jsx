import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoUrl from '../assets/Food_Champ_Logo.jpg';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link to="/" className="nav-logo" onClick={() => setIsMobileMenuOpen(false)}>
          <img src={logoUrl} alt="Food Champ Logo" className="logo-img" />
          <span className="brand-text">FOOD <span className="gold-text">CHAMP</span></span>
        </Link>
        <div className={`nav-links ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)}>Menu</Link>
          <Link to="/order" onClick={() => setIsMobileMenuOpen(false)}>Order Online</Link>
          <Link to="/events" onClick={() => setIsMobileMenuOpen(false)}>Events</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)}>Gallery</Link>
          <Link to="/reservations" className="btn-primary" onClick={() => setIsMobileMenuOpen(false)} style={{color: 'var(--color-black)'}}>Reserve Table</Link>
        </div>
        <div className="mobile-menu-icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} color="var(--color-gold)" /> : <Menu size={28} color="var(--color-gold)" />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
