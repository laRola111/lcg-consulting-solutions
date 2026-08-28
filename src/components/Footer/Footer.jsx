import React from 'react';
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
