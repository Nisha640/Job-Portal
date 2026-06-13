import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Job<span>Portal</span></h2>
          <p>Find your dream job or hire the best talent. We connect job seekers and employers across India.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/jobs">Find Jobs</Link>
          <Link to="/post-job">Post a Job</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-links">
          <h4>Job Categories</h4>
          <span>Technology</span>
          <span>Design</span>
          <span>Marketing</span>
          <span>Management</span>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>📧 support@jobportal.in</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Bangalore, India</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 JobPortal. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
