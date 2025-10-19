import React from 'react';
import './MemberPage.css';

const Member4: React.FC = () => {
  return (
    <div className="member-page">
      <div className="member-container">
        <header className="member-header">
          <h1>Member 4 Portfolio</h1>
          <p className="member-subtitle">Welcome to my portfolio section</p>
        </header>

        <section className="member-content">
          <div className="member-info">
            <h2>About Me</h2>
            <p>
              This is where Member 4 can add their personal information, skills, and background.
              Feel free to customize this section with your own content.
            </p>
          </div>

          <div className="projects-section">
            <h2>My Projects</h2>
            <div className="projects-grid">
              <div className="project-card">
                <h3>Project 1</h3>
                <p>Description of your first project goes here.</p>
                <div className="project-links">
                  <a href="#" className="project-link">View Project</a>
                  <a href="#" className="project-link">GitHub</a>
                </div>
              </div>
              
              <div className="project-card">
                <h3>Project 2</h3>
                <p>Description of your second project goes here.</p>
                <div className="project-links">
                  <a href="#" className="project-link">View Project</a>
                  <a href="#" className="project-link">GitHub</a>
                </div>
              </div>
            </div>
          </div>

          <div className="skills-section">
            <h2>Skills & Technologies</h2>
            <div className="skills-list">
              <span className="skill-tag">React</span>
              <span className="skill-tag">TypeScript</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">CSS</span>
              <span className="skill-tag">Node.js</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Member4;