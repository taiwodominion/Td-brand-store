// import React from 'react';
// import { useCart } from '../context/CartContext';
// import '../css/CollectionTeaser.css';

// const CollectionTeaser = () => {
//   const { addToCart } = useCart();

//   const featuredItems = [
//     { id: 101, name: "ARCHIVE HOODIE 01", price: 145, image: "/product-1.jpeg", tag: "NEW DROP" },
//     { id: 102, name: "CARGO UNIFORM PANT", price: 180, image: "/product-1.jpeg", tag: "ESSENTIAL" },
//     { id: 103, name: "LIFESTYLE TRUCKER", price: 55, image: "/product-1.jpeg", tag: "LIMITED" },
//   ];

//   return (
//     <section className="teaser">
//       <div className="teaser-header container">
//         <h2 className="teaser-title">CURATED <br/> <span className="outline">UNIFORMS</span></h2>
//         <p className="teaser-count">01 — 03</p>
//       </div>

//       <div className="teaser-scroll-container">
//         {featuredItems.map((item) => (
//           <div key={item.id} className="teaser-item">
//             <div className="teaser-image-box">
//               <img src={item.image} alt={item.name} />
//               <div className="teaser-badge">{item.tag}</div>
//               <button 
//                 className="teaser-add-btn"
//                 onClick={() => addToCart(item)}
//               >
//                 ADD TO ARCHIVE +
//               </button>
//             </div>
//             <div className="teaser-info">
//               <span className="teaser-name">{item.name}</span>
//               <span className="teaser-price">${item.price}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default CollectionTeaser;

import React from 'react';
import { useCart } from '../context/CartContext';
import '../css/CollectionTeaser.css';

const CollectionTeaser = () => {
  const { addToCart } = useCart();

  const featuredItems = [
    { id: 101, name: "ARCHIVE HOODIE 01", price: 145, image: "/product-1.jpeg", tag: "NEW DROP" },
    { id: 102, name: "CARGO UNIFORM PANT", price: 180, image: "/product-1.jpeg", tag: "ESSENTIAL" },
    { id: 103, name: "LIFESTYLE TRUCKER", price: 55, image: "/product-1.jpeg", tag: "LIMITED" },
  ];

  return (
    <section className="teaser">
      <div className="teaser-header container">
        <div className="teaser-title-group">
          <span className="n-label">Season 01</span>
          <h2 className="teaser-title">CURATED <span className="outline">UNIFORMS</span></h2>
        </div>
        <div className="teaser-meta-mobile">
          <span className="teaser-count">01 — 03</span>
        </div>
      </div>

      <div className="teaser-scroll-wrapper">
        <div className="teaser-scroll-container">
          {featuredItems.map((item) => (
            <div key={item.id} className="teaser-item">
              <div className="teaser-image-box">
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="teaser-badge">{item.tag}</div>
                <button 
                  className="teaser-add-btn"
                  onClick={() => addToCart(item)}
                >
                  ADD TO ARCHIVE +
                </button>
              </div>
              <div className="teaser-info">
                <h3 className="teaser-name">{item.name}</h3>
                <span className="teaser-price">${item.price}</span>
              </div>
            </div>
          ))}
          {/* Spacer for horizontal scroll padding on mobile */}
          <div className="teaser-spacer"></div>
        </div>
      </div>
      
      <div className="mobile-scroll-hint container">
        <div className="hint-line"></div>
        <span>DRAG TO EXPLORE</span>
      </div>
    </section>
  );
};

export default CollectionTeaser;