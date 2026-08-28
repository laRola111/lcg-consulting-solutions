import React from 'react';
import './About.css';
import { siteContent } from '../../data/siteContent';
import FinancialDashboardMockup from '../Mockups/FinancialDashboardMockup';

const About = () => {
  const content = siteContent.about;
  
  return (
    <section id="about" className="section about-section">
      <div className="container about-container">
        <div className="about-content fade-up">
          <h2>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <div className="about-visual fade-up delay-200">
          <div className="about-mockup-wrapper">
             {/* Abstract visual mockup for About section */}
             <div className="abstract-shape shape-1"></div>
             <div className="abstract-shape shape-2"></div>
             <div className="abstract-shape shape-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
