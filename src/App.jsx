import React from 'react';
import './index.css';

const App = () => {
  const profilePic = "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1000"; // Placeholder professional profile
  const skills = [
    { name: 'Python', icon: '🐍' },
    { name: 'Kafka', icon: '📡' },
    { name: 'Postgres', icon: '🐘' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Kotlin', icon: '📱' },
    { name: 'JavaScript', icon: '📜' },
    { name: 'CDC', icon: '🔄' },
    { name: 'SQL', icon: '📊' }
  ];

  const projects = [
    {
      title: 'Banking End-to-End Pipeline',
      description: 'A robust CDC and streaming ingestion pipeline featuring Kafka and Postgres for real-time banking data processing.',
      tags: ['Python', 'Kafka', 'Postgres', 'CDC'],
      link: 'https://github.com/Bhawana783/Banking-end-to-end-pipelines'
    },
    {
      title: 'ArtVerse',
      description: 'A professional platform to showcase and fund art, built with modern JavaScript frameworks.',
      tags: ['JavaScript', 'Web3', 'Node.js'],
      link: 'https://github.com/Bhawana783/ArtVerse'
    },
    {
      title: 'DigiManager',
      description: 'A powerful utility application designed for efficient management and productivity.',
      tags: ['Kotlin', 'Android', 'Firebase'],
      link: 'https://github.com/Bhawana783/DigiManager'
    },
    {
      title: 'Muskan',
      description: 'A social impact Android app connecting food donors with those in need to reduce food waste.',
      tags: ['Java', 'Android', 'API'],
      link: 'https://github.com/Bhawana783/Muskan--The-joy-of-giving-by-nature'
    },
    {
      title: 'PlantaeLand',
      description: 'An interactive Android application focused on plant enthusiasts and botanical data.',
      tags: ['Kotlin', 'Android', 'UI/UX'],
      link: 'https://github.com/Bhawana783/PlantaeLand'
    }
  ];

  return (
    <div className="portfolio">
      <nav>
        <div className="container">
          <div className="logo">Bhawana.dev</div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <section id="about" className="container hero">
          <div className="hero-content">
            <h1 className="hero-title">High-Performance <br /><span style={{color: 'var(--accent-color)'}}>Data Engineering</span></h1>
            <p className="hero-subtitle">
              Passionate Data Engineer specializing in building scalable pipelines, 
              real-time data streaming, and robust backend architectures. 
              Turning complex data into actionable insights.
            </p>
            <a href="#projects" className="project-link" style={{fontSize: '1.2rem', padding: '12px 24px', background: 'var(--accent-color)', color: 'white', borderRadius: '8px', textDecoration: 'none'}}>View My Work</a>
          </div>
          <div className="hero-image">
            <img src={profilePic} alt="Bhawana Profile" />
          </div>
        </section>

        <section id="skills" className="container">
          <h2 className="section-title">Technical Expertise</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>{skill.icon}</div>
                <h3>{skill.name}</h3>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="container">
          <h2 className="section-title">Personal Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <div style={{margin: '10px 0'}}>
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="tag">{tag}</span>
                    ))}
                  </div>
                  <p>{project.description}</p>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">View Repository →</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="container">
          <h2>Let's Connect</h2>
          <p>Always open to exciting opportunities and collaborations in Data Engineering.</p>
          <div className="social-links">
            <a href="https://github.com/Bhawana783" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#" onClick={(e) => e.preventDefault()}>LinkedIn</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Twitter</a>
          </div>
          <p style={{marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-secondary)'}}>
            © 2026 Bhawana. Built with Passion & Data.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
