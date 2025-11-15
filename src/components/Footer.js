import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Aadarsh Jha. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
