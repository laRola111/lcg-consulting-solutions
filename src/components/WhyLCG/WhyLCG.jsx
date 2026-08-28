import React from 'react';
import './WhyLCG.css';
import { siteContent } from '../../data/siteContent';
import { CheckCircle2 } from 'lucide-react';

const WhyLCG = () => {
  const content = siteContent.whyLcg;
  
  return (
    <section id="why-lcg" className="section why-lcg">
      <div className="container">
        <h2 className="text-center fade-up mb-4">{content.title}</h2>
        <div className="why-grid">
          {content.items.map((item, i) => (
            <div key={i} className={`why-item fade-up delay-${(i+1)*100}`}>
              <CheckCircle2 className="why-icon" size={24} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default WhyLCG;
