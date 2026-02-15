import React from 'react';
import '../css/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <h2 className="footer-logo">ONLY THE PEOPLE <br/> <span>LIFESTYLE</span></h2>
        </div>
        
        <div className="footer-newsletter">
          <p>JOIN THE COLLECTIVE FOR EARLY ACCESS</p>
          <div className="input-group">
            <input type="email" placeholder="EMAIL ADDRESS" />
            <button>→</button>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">Terms</a>
          <a href="#">Shipping</a>
        </div>
        <p className="copyright">©2026 OTP LIFESTYLE ARCHIVE</p>
      </div>
    </footer>
  );
};

export default Footer;