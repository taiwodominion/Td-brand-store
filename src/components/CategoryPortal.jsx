import React from 'react';
import '../css/CategoryPortal.css';

const CategoryPortal = () => {
  const categories = [
    { id: 1, title: "Outerwear", label: "Archive 01", img: "/product-1.jpeg", size: "large" },
    { id: 2, title: "Essentials", label: "Core Series", img: "/product-1.jpeg", size: "small" },
    { id: 3, title: "Objects", label: "Lifestyle", img: "/product-1.jpeg", size: "small" },
  ];

  return (
    <section className="portal">
      <div className="container">
        <div className="portal-grid">
          {categories.map((cat) => (
            <div key={cat.id} className={`portal-card ${cat.size}`}>
              <div className="portal-img-wrapper">
                <img src={cat.img} alt={cat.title} loading="lazy" />
                <div className="portal-overlay"></div>
              </div>
              <div className="portal-content">
                <span className="portal-label">{cat.label}</span>
                <h3 className="portal-title">{cat.title}</h3>
                <a href={`/shop/${cat.title.toLowerCase()}`} className="portal-btn">
                  Explore
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryPortal;