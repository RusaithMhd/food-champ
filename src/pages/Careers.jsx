import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin } from 'lucide-react';
import './Careers.css';

const Careers = () => {
  return (
    <div className="careers-page container">
      <div className="careers-header">
        <h1>Join the <span className="gold-text">Team</span></h1>
        <p>Elevate your culinary career in an environment of excellence.</p>
      </div>

      <div className="job-listings">
        <div className="job-card glass-panel">
          <div className="job-info">
            <h2>Executive Sous Chef</h2>
            <p className="job-meta"><Briefcase size={14} style={{marginRight: '6px', verticalAlign: 'baseline'}}/> Full Time &bull; <MapPin size={14} style={{marginLeft: '12px', marginRight: '6px', verticalAlign: 'baseline'}}/> Oluvil, Sri Lanka</p>
            <p className="job-desc">Seeking a master of modern aesthetics and traditional flavors to assist in leading our luxury kitchen.</p>
          </div>
          <Link to="/contact" className="btn-outline">Apply Now</Link>
        </div>

        <div className="job-card glass-panel">
          <div className="job-info">
            <h2>Sommelier</h2>
            <p className="job-meta"><Briefcase size={14} style={{marginRight: '6px', verticalAlign: 'baseline'}}/> Full Time &bull; <MapPin size={14} style={{marginLeft: '12px', marginRight: '6px', verticalAlign: 'baseline'}}/> Oluvil, Sri Lanka</p>
            <p className="job-desc">An expert required to curate and pair our exclusive vintage cellar with dynamic tasting menus.</p>
          </div>
          <button className="btn-outline">Apply Now</button>
        </div>
      </div>
    </div>
  );
};

export default Careers;
