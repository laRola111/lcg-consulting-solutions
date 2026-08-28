import React from 'react';
import './Services.css';
import { siteContent } from '../../data/siteContent';
import * as Icons from 'lucide-react';

const Services = () => {
  const content = siteContent.services;
  
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="services-header fade-up">
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <div className="services-grid">
          {content.items.map((service, i) => {
            const Icon = Icons[service.icon] || Icons.HelpCircle;
            return (
              <div key={service.id} className={`service-card fade-up delay-${(i%3 + 1)*100}`}>
                <div className="service-icon-wrapper">
                  <Icon size={24} className="service-icon" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Services;
