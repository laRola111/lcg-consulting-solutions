import React from 'react';
import './ValueProposition.css';
import { siteContent } from '../../data/siteContent';
import FinancialDashboardMockup from '../Mockups/FinancialDashboardMockup';

const ValueProposition = () => {
  const content = siteContent.valueProp;
  
  return (
    <section className="section value-prop">
      <div className="container value-prop-container">
        <div className="value-visual fade-right">
          <FinancialDashboardMockup />
        </div>
        <div className="value-content fade-up">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2>{content.title}</h2>
          <p className="value-desc">{content.description}</p>
          
          <div className="benefits-list">
            {content.benefits.map((benefit, i) => (
              <div key={i} className={`benefit-item fade-up delay-${(i+1)*100}`}>
                <div className="benefit-number">{benefit.number} &mdash;</div>
                <div className="benefit-text">
                  <h4>{benefit.title}</h4>
                  <p>{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default ValueProposition;
