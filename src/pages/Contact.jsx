import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import './Contact.css';

const Contact = () => {
  const { showNotification } = useNotification();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showNotification('Please fill in all fields before sending.', 'error', 4000);
      return;
    }
    setLoading(true);
    // Simulate async send
    setTimeout(() => {
      setLoading(false);
      setForm({ name: '', email: '', message: '' });
      showNotification(
        'Your message has been received. We will get back to you shortly.',
        'success',
        5000
      );
    }, 1200);
  };

  return (
    <div className="contact-page container">
      <div className="contact-header">
        <h1>Connect with <span className="gold-text">Us</span></h1>
        <p>For private dining, events, or inquiries, please reach out.</p>
      </div>

      <div className="contact-content glass-panel">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="How can we assist you?"
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Sending…' : 'Send Message'}
          </button>
        </form>

        <div className="contact-info">
          <h3>Contact Details</h3>
          <p>
            <Phone size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--color-gold)' }} />
            <strong>Phone:</strong>{' '}
            <a href="tel:+94755656815" style={{ color: 'var(--color-white)', textDecoration: 'none' }}>
              +94 75 565 6815
            </a>
          </p>
          <p>
            <Mail size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--color-gold)' }} />
            <strong>Email:</strong>{' '}
            <a href="mailto:info@foodchamp.com" style={{ color: 'var(--color-white)', textDecoration: 'none' }}>
              info@foodchamp.com
            </a>
          </p>
          <p>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--color-gold)' }}>
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <strong>WhatsApp:</strong>{' '}
            <a href="https://wa.me/94755656815" target="_blank" rel="noreferrer" style={{ color: 'var(--color-white)', textDecoration: 'none' }}>
              Connect with WhatsApp
            </a>
          </p>
          <p>
            <MapPin size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--color-gold)' }} />
            <strong>Address:</strong> Main Street, Oluvil, Sri Lanka 32360
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
