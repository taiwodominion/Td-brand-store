import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // After you run npm install
import { useCart } from '../context/CartContext.jsx';
import '../css/Navbar.css';

const Navbar = () => {
  const { cart, setIsOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const count = cart.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`nav ${isScrolled || isMenuOpen ? 'nav-scrolled' : ''}`}>
        <div className="nav-container">
          <Link to="/" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
            ONLY THE PEOPLE <span className="logo-suffix">LIFESTYLE</span>
          </Link>

          <div className="nav-controls">
            {/* Elevated PC Links */}
            <div className="desktop-links">
              <Link to="/shop" className="nav-item">Shop</Link>
              <Link to="/archive" className="nav-item">Archive</Link>
              <Link to="/manifesto" className="nav-item">Manifesto</Link>
            </div>

            <button className="nav-item archive-btn" onClick={() => setIsOpen(true)}>
              CART <span className="archive-count">[{count}]</span>
            </button>
            
            <button 
              className={`ham-trigger ${isMenuOpen ? 'active' : ''}`} 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="ham-line"></div>
              <div className="ham-line"></div>
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}>
        <div className="menu-content">
          <div className="menu-links">
            <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop All</Link>
            <Link to="/collection" onClick={() => setIsMenuOpen(false)}>Collections</Link>
            <Link to="/manifesto" onClick={() => setIsMenuOpen(false)}>Manifesto</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;