// Footer.jsx
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        {/* Left Column: Logo */}
        <div ClassName="footer-left">
          <p ClassName="footer-logo">COURSEHUB</p>
          <p ClassName="footer-tagline">Explore | Learn | Grow</p>
        </div>

        {/* Center Column: Contact + Useful Links */}
        <div className="footer-center">
          <div className="center-section">
            <h4>Contact Details</h4>
            <p>Email: <a href="mailto:info@satya.com">info@satya.com</a></p>
          </div>

          <div className="center-section">
            <h4>Useful Links</h4>
            <ul>
              <li><a href="#">About CourseHub</a></li>
              <li><a href="#">Visa Information</a></li>
              <li><a href="#">Immigration FAQ</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* Right Column: Newsletter */}
        <div className="footer-right">
          <h4>Stay Informed</h4>
          <p>Subscribe to our newsletter to get the latest news and updates</p>
          <div className="subscribe">
            <input type="email" placeholder="Your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2024 CourseHub. All Rights Reserved</p>
        <p>
          <a href="#">Privacy Policy</a> | <a href="#">Terms and Conditions</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
