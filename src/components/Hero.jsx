// import React from 'react';
// import '../css/Hero.css';

// const Hero = () => {
//   return (
//     <section className="hero">
//       <div className="hero-video-container">
//         <video 
//           autoPlay 
//           muted 
//           loop 
//           playsInline 
//           className="hero-video"
//         >
//           <source src="/brand-video.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
//         <div className="hero-overlay"></div>
//       </div>

//       <div className="hero-content">
//         <h1 className="hero-title">
//           ONLY THE <br />
//           <span className="outline">PEOPLE</span>
//         </h1>
//         <p className="hero-tagline">LIFESTYLE ARCHIVE 2026</p>
//         <div className="hero-cta">
//           <a href="/shop" className="btn-explore">Explore Collection</a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;


import React from 'react';
import '../css/Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-video-wrapper">
        <video autoPlay muted loop playsInline className="hero-main-video">
          <source src="/brand-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-vignette"></div>
      </div>

      <div className="hero-container">
        <div className="hero-header-meta">
          <span className="hero-serial">OTP—LIFESTYLE / ARCHIVE 001</span>
          <div className="status-indicator">
            <span className="dot"></span>
            <span className="status-text">SYSTEM ONLINE</span>
          </div>
        </div>
        
        <div className="hero-center">
          <h1 className="hero-title-main">
            ONLY THE <br />
            <span className="stroke-text">PEOPLE</span>
            <span className="lifestyle-badge">LIFESTYLE</span>
          </h1>
        </div>

        <div className="hero-bottom-grid">
          <div className="hero-manifesto">
            <p>A community-led collective. Modular uniforms for the modern citizen. Curating the "Only The People" lifestyle since 2026.</p>
          </div>
          <div className="hero-actions">
            <a href="/shop" className="hero-btn">Enter Store</a>
            <a href="/archive" className="hero-btn secondary">Archive</a>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;