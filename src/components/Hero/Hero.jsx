import React, { useEffect, useRef } from 'react';
import './Hero.css';
import { siteContent } from '../../data/siteContent';
import FinancialDashboardMockup from '../Mockups/FinancialDashboardMockup';

const Hero = () => {
  const content = siteContent.hero;
  
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="eyebrow fade-up delay-100">{content.eyebrow}</span>
          <h1 className="fade-up delay-200">{content.title}</h1>
          <p className="fade-up delay-300">{content.description}</p>
          <div className="hero-actions fade-up delay-400">
            <button className="btn btn-primary">{content.ctaPrimary}</button>
            <button className="btn btn-secondary">{content.ctaSecondary}</button>
          </div>
        </div>
        <div className="hero-visual fade-in delay-300">
          <FinancialDashboardMockup />
        </div>
      </div>
    </section>
  );
};
export default Hero;
