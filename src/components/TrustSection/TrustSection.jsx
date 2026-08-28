import React from 'react';
import './TrustSection.css';
import { siteContent } from '../../data/siteContent';
import { Shield, Target, Lightbulb, Users } from 'lucide-react';

const icons = {
  Strategic: <Target size={24} />,
  Reliable: <Shield size={24} />,
  "Forward Thinking": <Lightbulb size={24} />,
  "Client Focused": <Users size={24} />
};

const TrustSection = () => {
  const content = siteContent.trust;
  
  return (
    <section className="section trust-section">
      <div className="container">
        <div className="trust-content text-center">
          <h2 className="fade-up">{content.title}</h2>
          <p className="fade-up delay-100">{content.description}</p>
        </div>
        <div className="trust-indicators">
          {content.indicators.map((ind, i) => (
            <div key={i} className={`trust-item fade-up delay-${(i+2)*100}`}>
              <div className="trust-icon">{icons[ind]}</div>
              <span className="trust-label">{ind}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default TrustSection;
