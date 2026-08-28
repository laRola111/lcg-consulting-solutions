import React from 'react';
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
