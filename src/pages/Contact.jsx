import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page container">
      <div className="contact-header">
        <h1>Connect with <span className="gold-text">Us</span></h1>
        <p>For private dining, events, or inquiries, please reach out.</p>
      </div>

      <div className="contact-content glass-panel">
        <form className="contact-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" placeholder="How can we assist you?"></textarea>
          </div>
          <button type="button" className="btn-primary">Send Message</button>
        </form>

          <div className="contact-info">
          <h3>Contact Details</h3>
          <p><Phone size={18} style={{marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--color-gold)'}}/> <strong>Phone:</strong> <a href="tel:+94755656815" style={{color: 'var(--color-white)', textDecoration: 'none'}}>+94 75 565 6815</a></p>
          <p><Mail size={18} style={{marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--color-gold)'}}/> <strong>Email:</strong> <a href="mailto:info@foodchamp.com" style={{color: 'var(--color-white)', textDecoration: 'none'}}>info@foodchamp.com</a></p>
          <p><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--color-gold)'}}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg> <strong>WhatsApp:</strong> <a href="https://wa.me/94755656815" target="_blank" rel="noreferrer" style={{color: 'var(--color-white)', textDecoration: 'none'}}>Connect with WhatsApp</a></p>
          <p><MapPin size={18} style={{marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--color-gold)'}}/> <strong>Address:</strong> Main Street, Oluvil, Sri Lanka 32360</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
