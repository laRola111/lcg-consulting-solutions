import React from 'react';
import './CTA.css';
import { siteContent } from '../../data/siteContent';

const CTA = () => {
  const content = siteContent.cta;
  
  return (
    <section className="section cta-section">
      <div className="container cta-container">
        <div className="cta-content fade-up">
          <h2>{content.title}</h2>
          <p>{content.description}</p>
          <button className="btn btn-primary cta-btn">{content.button}</button>
        </div>
      </div>
    </section>
  );
};
export default CTA;
