import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>CampusEase</h3>
          <p>Making campus life easier for students, faculty, and staff with our comprehensive campus management app.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/schedule">Schedule</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/events">Events</Link>
        </div>

        <div className="footer-section">
          <h4>Resources</h4>
          <Link to="/help">Help Center</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>

        <div className="footer-section">
          <h4>Connect With Us</h4>
          <div className="social-links">
            <a href="#twitter" aria-label="Twitter">🐦</a>
            <a href="#facebook" aria-label="Facebook">📘</a>
            <a href="#instagram" aria-label="Instagram">📷</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 CampusEase. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
