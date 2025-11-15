import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Foodie Zone',
      description: 'Full stack food delivery application with comprehensive restaurant management, menu handling, and order processing system.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript'],
      features: ['Restaurant Management', 'Menu System', 'Order Processing', 'User Authentication'],
      github: 'https://github.com/jhaaadarsh7/foodie-zone'
    },
    {
      title: 'News Website',
      description: 'Dynamic news portal that provides daily news updates using REST API integration with categorized news feeds.',
      technologies: ['JavaScript', 'REST API', 'HTML', 'CSS'],
      features: ['Daily News Updates', 'REST API Integration', 'Category Filters', 'Responsive Design'],
      github: 'https://github.com/jhaaadarsh7/News-Website'
    },
    {
      title: 'iHospital',
      description: 'Hospital management system for efficient healthcare administration with patient records and appointment scheduling.',
      technologies: ['C#', '.NET', 'Database Management'],
      features: ['Patient Management', 'Appointment System', 'Medical Records', 'Admin Dashboard'],
      github: 'https://github.com/jhaaadarsh7/Ihospital-2'
    },
    {
      title: 'Library Management System',
      description: 'Comprehensive library management application for book cataloging, member management, and lending operations.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Local Storage'],
      features: ['Book Catalog', 'Member Management', 'Issue/Return System', 'Search Functionality'],
      github: 'https://github.com/jhaaadarsh7/library'
    },
    {
      title: 'AI Dashboard',
      description: 'Interactive dashboard for AI analytics and data visualization with modern UI components.',
      technologies: ['JavaScript', 'Chart.js', 'HTML', 'CSS'],
      features: ['Data Visualization', 'Real-time Analytics', 'Interactive Charts', 'Modern UI'],
      github: 'https://github.com/jhaaadarsh7/AI_dashboard'
    },
    {
      title: 'Quiz Application',
      description: 'Interactive quiz application with multiple choice questions, score tracking, and instant feedback.',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      features: ['Multiple Choice Questions', 'Score Tracking', 'Timer Functionality', 'Instant Feedback'],
      github: 'https://github.com/jhaaadarsh7/QuizApp'
    },
    {
      title: 'Notes App',
      description: 'Simple and efficient note-taking application with local storage for saving and managing notes.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Local Storage'],
      features: ['Create Notes', 'Edit & Delete', 'Local Storage', 'Clean Interface'],
      github: 'https://github.com/jhaaadarsh7/NotesApp'
    },
    {
      title: 'Password Generator',
      description: 'Secure random password generator with customizable length and character options for enhanced security.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      features: ['Random Generation', 'Custom Length', 'Character Options', 'Copy to Clipboard'],
      github: 'https://github.com/jhaaadarsh7/Password_Generator'
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-features">
                <h4>Key Features:</h4>
                <ul>
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <span>🔗</span>
                  <span>View on GitHub</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
