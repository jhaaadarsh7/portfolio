import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <h2>About Me</h2>
          <p className="about-intro">
            Hi! I'm <strong>Aadarsh Jha</strong>, a passionate MERN Stack Developer currently working at <strong>Aakash Labs</strong>.
          </p>
          <p>
            I specialize in building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. 
            With over 41 repositories on GitHub and hands-on experience in various technologies including C#/.NET, 
            I create scalable and efficient solutions that deliver exceptional user experiences.
          </p>
          <p>
            From food delivery platforms to hospital management systems, I've developed diverse applications 
            that solve real-world problems. I'm constantly learning and exploring new technologies to stay at 
            the forefront of web development.
          </p>
          <a href="/Aadarshjha_CV.pdf" download="Aadarshjha_CV.pdf" className="download-btn">
            📄 Download Resume
          </a>
        </div>
        <div className="about-image">
          <img 
            src="https://avatars.githubusercontent.com/u/156152961?s=400&u=c005ccef5866940d48e082ac6f583cb9a7907981&v=4" 
            alt="Aadarsh Jha" 
          />
        </div>
      </div>
    </section>
  );
};

export default About;
