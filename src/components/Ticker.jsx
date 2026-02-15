import React from 'react';
import '../css/Ticker.css';

const Ticker = () => {
  return (
    <div className="ticker-wrap">
      <div className="ticker">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="ticker-item">
            <span>ONLY THE PEOPLE LIFESTYLE</span>
            <span className="ticker-dot">•</span>
            <span className="outline">EST. 2026</span>
            <span className="ticker-dot">•</span>
            <span>UNIFORM ARCHIVE</span>
            <span className="ticker-dot">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;