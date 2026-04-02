import React from 'react';
import './Gallery.css';

// Import local images directly
import img1 from '../assets/gallery/image 1 (1).jpeg';
import img2 from '../assets/gallery/image 1 (2).jpeg';
import img3 from '../assets/gallery/image 1 (3).jpeg';
import img4 from '../assets/gallery/image 1 (4).jpeg';
import img5 from '../assets/gallery/image 1 (5).jpeg';
import img6 from '../assets/gallery/image 1 (6).jpeg';
import img7 from '../assets/gallery/image 1 (7).jpeg';
import img8 from '../assets/gallery/image 1 (8).jpeg';

const GALLERY_IMAGES = [
  { id: 1, src: img1, styleClass: 'tall' },
  { id: 2, src: img2, styleClass: 'tall' },
  { id: 3, src: img3, styleClass: 'tall' },
  { id: 4, src: img4, styleClass: 'tall' },
  { id: 5, src: img5, styleClass: 'wide' },
  { id: 6, src: img6, styleClass: 'wide' },
  { id: 7, src: img7, styleClass: '' },
  { id: 8, src: img8, styleClass: '' },
];

const Gallery = () => {
  return (
    <div className="gallery-page">
      <div className="gallery-ambient-spotlights">
        <div className="spotlight spot-1"></div>
        <div className="spotlight spot-2"></div>
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="gallery-header">
          <h1>Visual <span className="gold-text">Experience</span></h1>
          <p>A glimpse into our crafted ambiance and culinary masterpieces.</p>
        </div>

        <div className="gallery-grid">
          {GALLERY_IMAGES.map((img) => (
            <div key={img.id} className={`gallery-item ${img.styleClass}`}>
              <div 
                className="gallery-image-bg" 
                style={{ backgroundImage: `url("${img.src}")` }}
              ></div>
              <div className="gallery-item-overlay"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
