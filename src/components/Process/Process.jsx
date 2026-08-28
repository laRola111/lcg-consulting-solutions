import React from 'react';
import './Process.css';
import { siteContent } from '../../data/siteContent';

const Process = () => {
  const content = siteContent.process;
  
  return (
    <section className="section process-section">
      <div className="container">
        <h2 className="text-center fade-up mb-4">{content.title}</h2>
        <div className="process-grid">
          {content.steps.map((step, i) => (
            <div key={i} className={`process-step fade-up delay-${(i+1)*100}`}>
              <div className="process-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Process;
