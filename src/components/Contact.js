import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2>Get In Touch</h2>
      <div className="contact-container">
        <p className="contact-intro">
          I'm currently open to new opportunities and collaborations. Whether you have a question 
          or just want to say hi, feel free to reach out!
        </p>
        <div className="contact-links">
          <a href="mailto:your.email@example.com" className="contact-btn">
            📧 Email Me
          </a>
          <a href="https://github.com/jhaaadarsh7" target="_blank" rel="noopener noreferrer" className="contact-btn">
            🔗 GitHub
          </a>
          <a href="https://www.linkedin.com/in/adarshjha7/" target="_blank" rel="noopener noreferrer" className="contact-btn">
            💼 LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
