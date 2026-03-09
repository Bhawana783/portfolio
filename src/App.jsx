import React from 'react';
import profilePic from './assets/profile.png';  
import './index.css';

const App = () => {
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
      description: 'A robust CDC and streaming ingestion pipeline featuring Kafka and Postgres for real-time banking data processing. Demonstrates end-to-end data flow and architectural principles.',
      tags: ['Python', 'Kafka', 'Postgres', 'CDC'],
      link: 'https://github.com/Bhawana783/Banking-end-to-end-pipelines'
    }
  ];

  React.useEffect(() => {
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      <nav>
        <div className="container" style={{display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%'}}>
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
            <h1 className="hero-title">Aspiring <br /><span style={{color: 'var(--accent-color)'}}>Data Engineer</span></h1>
            <p className="hero-subtitle">
              Hi, I'm <strong>Bhawana Kumari</strong>. I'm a <strong>second-year student</strong> with a deep passion for Data Engineering. 
              I focus on building scalable pipelines, real-time data streaming, and exploring robust backend architectures. 
              Eager to learn and contribute to the evolution of data-driven systems.
            </p>
            <a href="#projects" className="project-link" style={{fontSize: '1.2rem', padding: '12px 24px', background: 'var(--accent-color)', color: 'white', borderRadius: '8px', textDecoration: 'none'}}>My Key Project</a>
          </div>
          <div className="hero-image">
            <img src={profilePic} alt="Bhawana Kumari Profile" />
          </div>
        </section>

        <section id="skills" className="container reveal">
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

        <section id="projects" className="container reveal">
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
            © 2026 Bhawana Kumari. Built with Passion & Data.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
