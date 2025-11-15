import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <h2>Experience</h2>
      <div className="experience-container">
        <div className="experience-item">
          <div className="experience-header">
            <div>
              <h3>MERN Stack Developer</h3>
              <h4>Aakash Labs</h4>
            </div>
            <span className="experience-date">Present</span>
          </div>
          <ul className="experience-description">
            <li>Developing and maintaining full-stack web applications using MERN stack</li>
            <li>Building responsive and interactive user interfaces with React.js</li>
            <li>Designing and implementing RESTful APIs using Node.js and Express.js</li>
            <li>Working with MongoDB for database design and optimization</li>
            <li>Collaborating with cross-functional teams to deliver high-quality solutions</li>
            <li>Implementing best practices for code quality, testing, and deployment</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
