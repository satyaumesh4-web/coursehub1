import React from "react";
import "./ContactUs.css";

const ContactUs = () => {
  return (
    <div className="contact-section" id="contact">
      <div className="contact-left">
        <h2>Have Questions? <br /> Get in Touch</h2>
        <p>Email to: <strong>info@satya.com</strong></p>
      </div>
      <div className="contact-right">
        <h2>Contact Us</h2>
        <form>
          <input type="text" placeholder="Enter Your Name*" required />
          <input type="email" placeholder="Enter Your Email*" required />
          <input type="text" placeholder="Your Question About.." />
          <textarea placeholder="Your Message..." rows="5"></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
