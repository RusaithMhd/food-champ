import React, { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import bgImg from '../assets/dine-in.jpeg';
import './Reservations.css';

const Reservations = () => {
  const { showNotification } = useNotification();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    date: '',
    time: '',
    guests: '',
    requests: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.date || !form.time || !form.guests) {
      showNotification('Please complete all required fields.', 'error', 4000);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setForm({ date: '', time: '', guests: '', requests: '' });
      showNotification(
        `Your table for ${form.guests} on ${new Date(form.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} at ${form.time} is confirmed.`,
        'success',
        6000
      );
    }, 1400);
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
          <form className="reservations-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group flex-1">
                <label>
                  <Calendar size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="form-group flex-1">
                <label>
                  <Clock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group flex-1">
                <label>
                  <Users size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  Guests
                </label>
                <select name="guests" value={form.guests} onChange={handleChange}>
                  <option value="">Select number of guests</option>
                  <option value="1 Person">1 Person</option>
                  <option value="2 People">2 People</option>
                  <option value="3 People">3 People</option>
                  <option value="4 People">4 People</option>
                  <option value="5+ People">5+ People (Private Events)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Special Requests / Allergy Info</label>
              <textarea
                name="requests"
                rows="3"
                value={form.requests}
                onChange={handleChange}
                placeholder="Let us know…"
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ marginTop: '20px', width: '100%' }}
              disabled={loading}
            >
              {loading ? 'Confirming…' : 'Confirm Booking'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
