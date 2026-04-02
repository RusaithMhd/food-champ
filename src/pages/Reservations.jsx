import React, { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import bgImg from '../assets/dine-in.jpeg';
import './Reservations.css';

const Reservations = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="reservations-page" style={{ backgroundImage: `url(${bgImg})` }}>
      <div className="reservations-overlay"></div>
      <div className="container reservations-wrapper">
        <div className="reservations-header">
        <h1>Book your <span className="gold-text">Table</span></h1>
        <p>Reserve a culinary journey like no other.</p>
      </div>

      <div className="reservations-content glass-panel">
        {!success ? (
          <form className="reservations-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group flex-1">
                <label><Calendar size={14} style={{marginRight: '6px', verticalAlign: 'middle'}}/>Date</label>
                <input type="date" required />
              </div>
              <div className="form-group flex-1">
                <label><Clock size={14} style={{marginRight: '6px', verticalAlign: 'middle'}}/>Time</label>
                <input type="time" required />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group flex-1">
                <label><Users size={14} style={{marginRight: '6px', verticalAlign: 'middle'}}/>Guests</label>
                <select required>
                  <option value="">Select number of guests</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="5+">5+ People (Private Events)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Special Requests / Allergy Info</label>
              <textarea rows="3" placeholder="Let us know..."></textarea>
            </div>
            
            <button type="submit" className="btn-primary" style={{marginTop: '20px', width: '100%'}}>
              Confirm Booking
            </button>
          </form>
        ) : (
          <div className="success-message">
            <div className="success-icon">&#10003;</div>
            <h2>Reservation Confirmed</h2>
            <p>Your table has been reserved. We look forward to hosting you in sheer luxury.</p>
            <button className="btn-outline" onClick={() => setSuccess(false)}>Book Another</button>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default Reservations;
