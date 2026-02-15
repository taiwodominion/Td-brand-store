import React from 'react';
import '../css/Editorial.css';

const Editorial = () => {
  return (
    <section className="editorial container">
      <div className="editorial-header">
        <span className="n-label">Editorial 001</span>
        <h2 className="editorial-title">THE MODERN <br/> CITIZEN</h2>
      </div>
      
      <div className="editorial-grid">
        <div className="ed-item main">
          <img src="/product-1.jpeg" alt="Lookbook" />
        </div>
        <div className="ed-item side">
          <img src="/product-1.jpeg" alt="Lookbook Detail" />
          <div className="ed-text">
            <p>Crafting silhouettes for those who navigate the urban landscape. Every stitch serves a purpose.</p>
            <a href="/lookbook" className="ed-link">View Gallery</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Editorial;