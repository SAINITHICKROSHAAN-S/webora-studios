import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-pad" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--divider)', marginTop: 'var(--space-20)', borderRadius: '80px 80px 0 0' }}>
      <div className="container grid-4-col footer-parallel mb-24">
        
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center" style={{ gap: '16px', fontSize: '26px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.04em' }}>
            <img src="/logo.png" alt="Webora Studio Logo" style={{ height: '72px', width: 'auto', objectFit: 'contain' }} />
            <span>Webora Studio</span>
          </Link>
          <p className="text-secondary text-body max-w-sm" style={{ fontSize: '18px', lineHeight: '1.6', opacity: 0.7 }}>
            We build modern websites and AI tools that help your business grow.
          </p>
        </div>
        
        <div className="flex flex-col gap-6">
          <h4 className="summary-label" style={{ marginBottom: '12px' }}>Quick Links</h4>
          <Link to="/about" className="footer-link">About Us</Link>
          <Link to="/portfolio" className="footer-link">Portfolio</Link>
          <Link to="/contact" className="footer-link">Contact</Link>
          <Link to="/services" className="footer-link">Services</Link>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="summary-label" style={{ marginBottom: '12px' }}>Services</h4>
          <Link to="/services" className="footer-link">Modern Websites</Link>
          <Link to="/services" className="footer-link">AI Chatbots</Link>
          <Link to="/services" className="footer-link">Business Automation</Link>
          <Link to="/services" className="footer-link">UI/UX Design</Link>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="summary-label" style={{ marginBottom: '12px' }}>Contact</h4>
          <a href="mailto:weboras2dio@gmail.com" className="footer-link">weboras2dio@gmail.com</a>
          <a href="https://wa.me/918870687173" target="_blank" rel="noreferrer" className="footer-link">WhatsApp Support</a>
          <span className="text-secondary opacity-40 mt-4" style={{ fontSize: '13px', fontWeight: 600 }}>Tiruppur, India</span>
        </div>
      </div>
      
      <div className="container" style={{ borderTop: '1px solid var(--divider)', paddingTop: '48px', paddingBottom: '48px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 500, opacity: 0.5 }}>
        &copy; {new Date().getFullYear()} Webora Studio. Built for modern businesses.
      </div>
    </footer>
  );
};

export default Footer;
