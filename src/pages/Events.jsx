import React from 'react';
import { Link } from 'react-router-dom';
import './Events.css';

const MOCK_EVENTS = [
  { id: 1, title: 'Ramadan Special Nights', date: 'March 1 - March 30', desc: 'Experience our sunset Iftar buffets featuring a curated selection of golden dates and smoked meats.', theme: 'amber' },
  { id: 2, title: 'New Year Premium Gala', date: 'Dec 31', desc: 'Ring in the new year with our exclusive caviar and champagne tasting menu under the stars.', theme: 'silver' }
];

const Events = () => {
  return (
    <div className="events-page container">
      <div className="events-header">
        <h1>Upcoming <span className="gold-text">Events</span></h1>
        <p>Curated dining experiences for special moments.</p>
      </div>

      <div className="events-timeline">
        {MOCK_EVENTS.map(event => (
          <div key={event.id} className="event-card glass-panel">
            <div className={`event-marker ${event.theme}`}></div>
            <div className="event-content">
              <h2>{event.title}</h2>
              <span className="event-date">{event.date}</span>
              <p>{event.desc}</p>
              <Link to="/reservations" className="btn-primary">Book Now</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
