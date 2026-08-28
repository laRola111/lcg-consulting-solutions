const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const files = {
  'styles/variables.css': `:root {
  --color-primary: #5A2A82;
  --color-primary-dark: #371752;
  --color-primary-light: #8E54C9;
  --color-background: #FAFAFA;
  --color-background-dark: #1A1A1A;
  --color-surface: #FFFFFF;
  --color-text: #2A2A2A;
  --color-text-muted: #666666;
  --color-border: #EAEAEA;
  --color-border-dark: #333333;
  
  --font-heading: 'Inter', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 4rem;
  --spacing-xl: 8rem;
  
  --container-width: 1200px;
  
  --border-radius: 8px;
  --border-radius-lg: 16px;
  
  --shadow-sm: 0 4px 6px rgba(0,0,0,0.05);
  --shadow-md: 0 10px 30px rgba(0,0,0,0.08);
  --shadow-lg: 0 20px 40px rgba(0,0,0,0.12);
  
  --transition-timing: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}`,
  'styles/global.css': `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
@import './variables.css';
@import './animations.css';

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-body);
  color: var(--color-text);
  background-color: var(--color-background);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  line-height: 1.2;
  font-weight: 600;
  color: var(--color-text);
}

a {
  text-decoration: none;
  color: inherit;
  transition: color var(--transition-timing);
}

.container {
  max-width: var(--container-width);
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

.section {
  padding: var(--spacing-xl) 0;
}

.btn {
  display: inline-block;
  padding: 0.8rem 1.8rem;
  border-radius: var(--border-radius);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-timing);
  border: none;
  font-size: 1rem;
}

.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-surface);
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn-secondary {
  background-color: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.btn-secondary:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.eyebrow {
  display: inline-block;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

@media (max-width: 768px) {
  .section {
    padding: var(--spacing-lg) 0;
  }
}
`,
  'styles/animations.css': `
.fade-up {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

.fade-up.visible {
  opacity: 1;
  transform: translateY(0);
}

.fade-in {
  opacity: 0;
  transition: opacity 1s ease-out;
}

.fade-in.visible {
  opacity: 1;
}

.slide-right {
  opacity: 0;
  transform: translateX(-30px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

.slide-right.visible {
  opacity: 1;
  transform: translateX(0);
}

.delay-100 { transition-delay: 100ms; }
.delay-200 { transition-delay: 200ms; }
.delay-300 { transition-delay: 300ms; }
.delay-400 { transition-delay: 400ms; }

@media (prefers-reduced-motion: reduce) {
  .fade-up, .fade-in, .slide-right {
    transition: none;
    opacity: 1;
    transform: none;
  }
}
`,
  'components/Navbar/Navbar.jsx': `import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={\`navbar \${scrolled ? 'scrolled' : ''}\`}>
      <div className="container navbar-container">
        <div className="logo">
          <strong>LCG</strong>
          <span>CONSULTING SOLUTIONS LLC</span>
        </div>
        
        <div className={\`nav-links \${mobileMenuOpen ? 'active' : ''}\`}>
          <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#why-lcg" onClick={() => setMobileMenuOpen(false)}>Why LCG</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          <button className="btn btn-primary nav-cta">Schedule a Consultation</button>
        </div>

        <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};
export default Navbar;
`,
  'components/Navbar/Navbar.css': `
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  transition: all var(--transition-timing);
  padding: 1.5rem 0;
  background: transparent;
}

.navbar.scrolled {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  padding: 1rem 0;
  border-bottom: 1px solid rgba(0,0,0,0.05);
  box-shadow: var(--shadow-sm);
}

.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  color: var(--color-primary-dark);
}

.logo strong {
  font-size: 1.5rem;
  letter-spacing: -0.5px;
}

.logo span {
  font-size: 0.65rem;
  letter-spacing: 1px;
  font-weight: 500;
  color: var(--color-text-muted);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links a {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text);
}

.nav-links a:hover {
  color: var(--color-primary);
}

.nav-cta {
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text);
}

@media (max-width: 992px) {
  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 300px;
    height: 100vh;
    background: var(--color-surface);
    flex-direction: column;
    padding: 6rem 2rem;
    transition: right var(--transition-timing);
    box-shadow: -10px 0 30px rgba(0,0,0,0.1);
  }
  
  .nav-links.active {
    right: 0;
  }
  
  .mobile-toggle {
    display: block;
    z-index: 1001;
  }
}
`,
  'components/Mockups/FinancialDashboardMockup.jsx': `import React from 'react';
import './Mockups.css';
import { TrendingUp, DollarSign, BarChart2, PieChart } from 'lucide-react';

const FinancialDashboardMockup = () => {
  return (
    <div className="mockup-container">
      <div className="mockup-header">
        <div className="mockup-logo"></div>
        <div className="mockup-nav"></div>
      </div>
      <div className="mockup-body">
        <div className="mockup-sidebar">
          <div className="mockup-nav-item active"></div>
          <div className="mockup-nav-item"></div>
          <div className="mockup-nav-item"></div>
          <div className="mockup-nav-item"></div>
        </div>
        <div className="mockup-content">
          <div className="mockup-title-bar">
            <div className="mockup-title">Portfolio Overview</div>
            <div className="mockup-date">YTD 2026</div>
          </div>
          <div className="mockup-stats-row">
            <div className="mockup-stat-card">
              <div className="stat-icon"><DollarSign size={16} /></div>
              <div className="stat-value">$2.4M</div>
              <div className="stat-label">Total Assets</div>
            </div>
            <div className="mockup-stat-card">
              <div className="stat-icon"><TrendingUp size={16} /></div>
              <div className="stat-value">+14.2%</div>
              <div className="stat-label">Growth</div>
            </div>
          </div>
          <div className="mockup-charts-row">
            <div className="mockup-chart-main">
              <div className="chart-bars">
                <div className="bar" style={{height: '40%'}}></div>
                <div className="bar" style={{height: '60%'}}></div>
                <div className="bar" style={{height: '50%'}}></div>
                <div className="bar" style={{height: '80%'}}></div>
                <div className="bar" style={{height: '70%'}}></div>
                <div className="bar" style={{height: '95%'}}></div>
              </div>
            </div>
            <div className="mockup-chart-side">
               <div className="pie-placeholder">
                  <PieChart size={48} color="var(--color-primary-light)" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FinancialDashboardMockup;
`,
  'components/Mockups/Mockups.css': `
.mockup-container {
  background: var(--color-surface);
  border-radius: 12px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.15);
  overflow: hidden;
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  aspect-ratio: 16/10;
  width: 100%;
}

.mockup-header {
  height: 40px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  padding: 0 16px;
  background: #F9F9FB;
}

.mockup-logo {
  width: 24px;
  height: 24px;
  background: var(--color-primary);
  border-radius: 4px;
  margin-right: auto;
}

.mockup-nav {
  width: 120px;
  height: 8px;
  background: var(--color-border);
  border-radius: 4px;
}

.mockup-body {
  display: flex;
  flex: 1;
}

.mockup-sidebar {
  width: 60px;
  border-right: 1px solid var(--color-border);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #FCFCFD;
}

.mockup-nav-item {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 6px;
  background: var(--color-border);
}

.mockup-nav-item.active {
  background: var(--color-primary-light);
  opacity: 0.5;
}

.mockup-content {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mockup-title-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mockup-title {
  font-weight: 600;
  color: var(--color-text);
  font-size: 14px;
}

.mockup-date {
  font-size: 10px;
  color: var(--color-text-muted);
  background: var(--color-border);
  padding: 4px 8px;
  border-radius: 10px;
}

.mockup-stats-row {
  display: flex;
  gap: 12px;
}

.mockup-stat-card {
  flex: 1;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-icon {
  color: var(--color-primary);
  margin-bottom: 4px;
}

.stat-value {
  font-weight: 700;
  font-size: 18px;
  color: var(--color-text);
}

.stat-label {
  font-size: 10px;
  color: var(--color-text-muted);
}

.mockup-charts-row {
  display: flex;
  gap: 12px;
  flex: 1;
}

.mockup-chart-main {
  flex: 2;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  align-items: flex-end;
}

.chart-bars {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
}

.bar {
  flex: 1;
  background: var(--color-primary);
  opacity: 0.8;
  border-radius: 4px 4px 0 0;
}

.bar:last-child {
  background: var(--color-primary-dark);
}

.mockup-chart-side {
  flex: 1;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pie-placeholder {
  opacity: 0.5;
}
`,
  'components/Hero/Hero.jsx': `import React, { useEffect, useRef } from 'react';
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
`,
  'components/Hero/Hero.css': `
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 80px;
  background: linear-gradient(135deg, var(--color-background) 0%, #f0f0f5 100%);
  position: relative;
  overflow: hidden;
}

/* Subtle background shape */
.hero::before {
  content: '';
  position: absolute;
  top: -20%;
  right: -10%;
  width: 60%;
  height: 80%;
  background: radial-gradient(circle, rgba(90,42,130,0.05) 0%, rgba(250,250,250,0) 70%);
  border-radius: 50%;
  z-index: 0;
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-content h1 {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  letter-spacing: -1px;
  color: var(--color-background-dark);
}

.hero-content p {
  font-size: 1.1rem;
  color: var(--color-text-muted);
  margin-bottom: 2.5rem;
  max-width: 90%;
}

.hero-actions {
  display: flex;
  gap: 1rem;
}

.hero-visual {
  position: relative;
}

/* Animation triggers */
.hero .fade-up, .hero .fade-in {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 992px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 3rem;
  }
  
  .hero-content p {
    margin: 0 auto 2.5rem;
  }
  
  .hero-actions {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }
  .hero-actions {
    flex-direction: column;
  }
}
`,
  'utils/useIntersectionObserver.js': `import { useEffect } from 'react';

export const useIntersectionObserver = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    
    document.querySelectorAll('.fade-up, .fade-in, .slide-right').forEach(el => {
      observer.observe(el);
    });
    
    return () => observer.disconnect();
  }, []);
};
`,
  'components/TrustSection/TrustSection.jsx': `import React from 'react';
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
            <div key={i} className={\`trust-item fade-up delay-\${(i+2)*100}\`}>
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
`,
  'components/TrustSection/TrustSection.css': `
.trust-section {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.trust-content {
  max-width: 700px;
  margin: 0 auto 4rem;
  text-align: center;
}

.trust-content h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.trust-content p {
  font-size: 1.1rem;
  color: var(--color-text-muted);
}

.trust-indicators {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 2rem;
  background: var(--color-background);
  border-radius: var(--border-radius);
  flex: 1;
  min-width: 200px;
  transition: transform var(--transition-timing);
}

.trust-item:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-sm);
}

.trust-icon {
  color: var(--color-primary);
  display: flex;
}

.trust-label {
  font-weight: 600;
  font-size: 1rem;
}

@media (max-width: 768px) {
  .trust-content h2 {
    font-size: 2rem;
  }
}
`,
  'components/Services/Services.jsx': `import React from 'react';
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
              <div key={service.id} className={\`service-card fade-up delay-\${(i%3 + 1)*100}\`}>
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
`,
  'components/Services/Services.css': `
.services {
  background: var(--color-background);
}

.services-header {
  text-align: center;
  max-width: 600px;
  margin: 0 auto 4rem;
}

.services-header h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.services-header p {
  color: var(--color-text-muted);
  font-size: 1.1rem;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.service-card {
  background: var(--color-surface);
  padding: 2.5rem;
  border-radius: var(--border-radius-lg);
  border: 1px solid var(--color-border);
  transition: all var(--transition-timing);
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary-light);
}

.service-icon-wrapper {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: rgba(90,42,130,0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  transition: all var(--transition-timing);
}

.service-card:hover .service-icon-wrapper {
  background: var(--color-primary);
}

.service-icon {
  color: var(--color-primary);
  transition: color var(--transition-timing);
}

.service-card:hover .service-icon {
  color: var(--color-surface);
}

.service-card h3 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.service-card p {
  color: var(--color-text-muted);
  font-size: 0.95rem;
}
`,
  'components/ValueProposition/ValueProposition.jsx': `import React from 'react';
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
              <div key={i} className={\`benefit-item fade-up delay-\${(i+1)*100}\`}>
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
`,
  'components/ValueProposition/ValueProposition.css': `
.value-prop {
  background: var(--color-surface);
  overflow: hidden;
}

.value-prop-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}

.value-content h2 {
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
}

.value-desc {
  font-size: 1.1rem;
  color: var(--color-text-muted);
  margin-bottom: 3rem;
}

.benefits-list {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.benefit-item {
  display: flex;
  gap: 1.5rem;
}

.benefit-number {
  font-family: var(--font-heading);
  font-weight: 700;
  color: var(--color-primary-light);
  font-size: 1.25rem;
  white-space: nowrap;
}

.benefit-text h4 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.benefit-text p {
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

@media (max-width: 992px) {
  .value-prop-container {
    grid-template-columns: 1fr;
    gap: 4rem;
  }
  
  .value-visual {
    order: 2;
  }
  
  .value-content {
    order: 1;
  }
}
`,
  'components/Process/Process.jsx': `import React from 'react';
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
            <div key={i} className={\`process-step fade-up delay-\${(i+1)*100}\`}>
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
`,
  'components/Process/Process.css': `
.process-section {
  background: var(--color-background-dark);
  color: var(--color-surface);
}

.process-section h2 {
  color: var(--color-surface);
  text-align: center;
  margin-bottom: 5rem;
  font-size: 2.5rem;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  position: relative;
}

.process-grid::before {
  content: '';
  position: absolute;
  top: 30px;
  left: 50px;
  right: 50px;
  height: 1px;
  background: rgba(255,255,255,0.1);
  z-index: 0;
}

.process-step {
  position: relative;
  z-index: 1;
}

.process-number {
  width: 60px;
  height: 60px;
  background: var(--color-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 2rem;
  border: 4px solid var(--color-background-dark);
}

.process-step h3 {
  color: var(--color-surface);
  margin-bottom: 1rem;
  font-size: 1.25rem;
}

.process-step p {
  color: rgba(255,255,255,0.6);
  font-size: 0.95rem;
}

@media (max-width: 992px) {
  .process-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 4rem 2rem;
  }
  .process-grid::before {
    display: none;
  }
}

@media (max-width: 576px) {
  .process-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .process-grid::before {
    display: block;
    width: 1px;
    height: 100%;
    top: 0;
    left: 30px;
    right: auto;
  }
}
`,
  'components/WhyLCG/WhyLCG.jsx': `import React from 'react';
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
            <div key={i} className={\`why-item fade-up delay-\${(i+1)*100}\`}>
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
`,
  'components/WhyLCG/WhyLCG.css': `
.why-lcg {
  background: var(--color-surface);
}

.why-lcg h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 4rem;
}

.why-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3rem 4rem;
  max-width: 900px;
  margin: 0 auto;
}

.why-item {
  display: flex;
  gap: 1.5rem;
}

.why-icon {
  color: var(--color-primary);
  flex-shrink: 0;
  margin-top: 2px;
}

.why-item h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.why-item p {
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .why-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
`,
  'components/CTA/CTA.jsx': `import React from 'react';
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
`,
  'components/CTA/CTA.css': `
.cta-section {
  background: var(--color-background-dark);
  position: relative;
  overflow: hidden;
  padding: 6rem 0;
}

.cta-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(90,42,130,0.15) 0%, transparent 60%);
}

.cta-container {
  position: relative;
  z-index: 1;
  text-align: center;
}

.cta-content {
  max-width: 700px;
  margin: 0 auto;
}

.cta-content h2 {
  color: var(--color-surface);
  font-size: 3rem;
  margin-bottom: 1.5rem;
  letter-spacing: -0.5px;
}

.cta-content p {
  color: rgba(255,255,255,0.7);
  font-size: 1.2rem;
  margin-bottom: 2.5rem;
}

.cta-btn {
  font-size: 1.1rem;
  padding: 1rem 2.5rem;
}

@media (max-width: 768px) {
  .cta-content h2 {
    font-size: 2.25rem;
  }
}
`,
  'components/Contact/Contact.jsx': `import React from 'react';
import './Contact.css';
import { siteContent } from '../../data/siteContent';

const Contact = () => {
  const global = siteContent.global;
  
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-container">
        <div className="contact-form-wrapper fade-up">
          <h2>Let's Start a Conversation</h2>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" placeholder="John" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" placeholder="Doe" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" placeholder="+1 (555) 000-0000" />
              </div>
            </div>
            <div className="form-group">
              <label>Company</label>
              <input type="text" placeholder="Your Company" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="4" placeholder="How can we help you?"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>
        
        <div className="contact-info fade-up delay-200">
          <div className="info-card">
            <h3>Contact Information</h3>
            <p className="info-desc">Reach out to us to schedule a consultation or learn more about our services.</p>
            
            <div className="info-details">
              <div className="info-item">
                <strong>Address</strong>
                <p>{global.address}</p>
              </div>
              <div className="info-item">
                <strong>Phone</strong>
                <p>{global.phone}</p>
              </div>
              <div className="info-item">
                <strong>Email</strong>
                <p>{global.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;
`,
  'components/Contact/Contact.css': `
.contact-section {
  background: var(--color-surface);
}

.contact-container {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 4rem;
}

.contact-form-wrapper h2 {
  font-size: 2.5rem;
  margin-bottom: 2rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: flex;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text);
}

.form-group input,
.form-group textarea {
  padding: 0.8rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  font-family: var(--font-body);
  font-size: 1rem;
  background: var(--color-background);
  transition: border-color var(--transition-timing);
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-primary);
  background: var(--color-surface);
}

.w-100 {
  width: 100%;
}

.info-card {
  background: var(--color-background);
  padding: 3rem;
  border-radius: var(--border-radius-lg);
  border: 1px solid var(--color-border);
  height: 100%;
}

.info-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.info-desc {
  color: var(--color-text-muted);
  margin-bottom: 2rem;
}

.info-details {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.info-item strong {
  display: block;
  font-size: 0.9rem;
  color: var(--color-primary);
  margin-bottom: 0.25rem;
}

.info-item p {
  color: var(--color-text);
}

@media (max-width: 992px) {
  .contact-container {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    flex-direction: column;
  }
}
`,
  'components/Footer/Footer.jsx': `import React from 'react';
import './Footer.css';
import { siteContent } from '../../data/siteContent';

const Footer = () => {
  const global = siteContent.global;
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <strong>LCG</strong>
              <span>CONSULTING SOLUTIONS LLC</span>
            </div>
            <p className="footer-desc">
              Strategic financial consulting and business solutions designed to help you make confident decisions and build a stronger future.
            </p>
          </div>
          
          <div className="footer-links-group">
            <h4>Company</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          
          <div className="footer-links-group">
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>{global.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
`,
  'components/Footer/Footer.css': `
.footer {
  background: #111111;
  color: var(--color-surface);
  padding: 5rem 0 2rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 4rem;
  margin-bottom: 4rem;
}

.footer-logo {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  margin-bottom: 1.5rem;
}

.footer-logo strong {
  font-size: 1.5rem;
  letter-spacing: -0.5px;
  color: var(--color-surface);
}

.footer-logo span {
  font-size: 0.65rem;
  letter-spacing: 1px;
  font-weight: 500;
  color: rgba(255,255,255,0.6);
}

.footer-desc {
  color: rgba(255,255,255,0.6);
  font-size: 0.95rem;
  max-width: 400px;
}

.footer-links-group h4 {
  color: var(--color-surface);
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
}

.footer-links-group a {
  display: block;
  color: rgba(255,255,255,0.6);
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
}

.footer-links-group a:hover {
  color: var(--color-primary-light);
}

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-top: 2rem;
  text-align: center;
  color: rgba(255,255,255,0.4);
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}
`,
  'App.jsx': `import React from 'react';
import { useIntersectionObserver } from './utils/useIntersectionObserver';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import TrustSection from './components/TrustSection/TrustSection';
import Services from './components/Services/Services';
import ValueProposition from './components/ValueProposition/ValueProposition';
import Process from './components/Process/Process';
import WhyLCG from './components/WhyLCG/WhyLCG';
import CTA from './components/CTA/CTA';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  useIntersectionObserver();

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        <ValueProposition />
        <Process />
        <WhyLCG />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
`,
  'main.jsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
`
};

Object.keys(files).forEach(file => {
  const filePath = path.join(srcDir, file);
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, files[file]);
});
console.log('Files generated successfully.');
