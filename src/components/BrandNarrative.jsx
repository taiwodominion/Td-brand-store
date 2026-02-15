import React from 'react';
import '../css/BrandNarrative.css';

const BrandNarrative = () => {
  return (
    <section className="narrative">
      <div className="container narrative-wrapper">
        <div className="narrative-visual">
          {/* A high-grain, moody lifestyle image */}
          <img src="/narrative-img.jpeg" alt="Lifestyle Archive" className="n-img" />
          <div className="n-floating-tag">EDITION 001</div>
        </div>

        <div className="narrative-content">
          <div className="n-header">
            <span className="n-label">Philosophy</span>
            <h2 className="n-title">More than <br/> a label.</h2>
          </div>
          
          <p className="n-body">
            Only The People Lifestyle is a study of the modern uniform. 
            We believe in clothing as a common language—pieces that 
            bridge the gap between utility and identity. 
          </p>

          <div className="n-link-wrapper">
            <a href="/manifesto" className="n-link">
              Read the Manifesto 
              <span className="n-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandNarrative;