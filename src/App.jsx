import React from 'react';
import profilePic from './assets/profile.png';  
import './index.css';

const AI_KEYWORDS = [
  'ai',
  'ml',
  'machine learning',
  'deep learning',
  'llm',
  'nlp',
  'neural',
  'computer vision',
  'genai',
  'generative',
  'openai',
  'chatbot',
  'rag',
  'tensorflow',
  'pytorch',
  'langchain'
];

const App = () => {
  const githubUsername = import.meta.env.VITE_GITHUB_USERNAME || 'Bhawana783';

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

  const [aiProjects, setAiProjects] = React.useState([]);
  const [isLoadingAiProjects, setIsLoadingAiProjects] = React.useState(true);
  const [aiProjectsError, setAiProjectsError] = React.useState('');

  const extractTags = React.useCallback((repo) => {
    const topics = Array.isArray(repo.topics) ? repo.topics : [];
    const languages = [repo.language].filter(Boolean);
    return [...new Set([...topics, ...languages])].slice(0, 6);
  }, []);

  const isAiRepository = React.useCallback((repo) => {
    const searchableText = [
      repo.name,
      repo.description,
      repo.language,
      ...(Array.isArray(repo.topics) ? repo.topics : [])
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return AI_KEYWORDS.some((keyword) => searchableText.includes(keyword));
  }, []);

  React.useEffect(() => {
    const abortController = new AbortController();

    const fetchAiProjects = async () => {
      try {
        setIsLoadingAiProjects(true);
        setAiProjectsError('');

        const response = await fetch(
          `https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`,
          {
            signal: abortController.signal,
            headers: {
              Accept: 'application/vnd.github+json'
            }
          }
        );

        if (!response.ok) {
          throw new Error('Unable to load repositories from GitHub.');
        }

        const repositories = await response.json();
        const filteredAiProjects = repositories
          .filter((repo) => !repo.fork)
          .filter(isAiRepository)
          .map((repo) => ({
            title: repo.name,
            description: repo.description || 'AI-focused repository from GitHub.',
            tags: extractTags(repo),
            link: repo.html_url,
            stars: repo.stargazers_count,
            updatedAt: repo.updated_at
          }));

        setAiProjects(filteredAiProjects);
      } catch (error) {
        if (error.name !== 'AbortError') {
          setAiProjectsError(error.message || 'Failed to fetch AI projects.');
        }
      } finally {
        setIsLoadingAiProjects(false);
      }
    };

    fetchAiProjects();

    return () => abortController.abort();
  }, [extractTags, githubUsername, isAiRepository]);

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

          <h2 className="section-title" style={{ marginTop: '4rem' }}>AI Projects from GitHub</h2>

          {isLoadingAiProjects && <p>Loading AI projects...</p>}

          {!isLoadingAiProjects && aiProjectsError && <p>{aiProjectsError}</p>}

          {!isLoadingAiProjects && !aiProjectsError && aiProjects.length === 0 && (
            <p>No AI-based repositories found for @{githubUsername}.</p>
          )}

          {!isLoadingAiProjects && !aiProjectsError && aiProjects.length > 0 && (
            <div className="projects-grid" style={{ marginTop: '1rem' }}>
              {aiProjects.map((project) => (
                <div key={project.link} className="project-card">
                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <div style={{ margin: '10px 0' }}>
                      {project.tags.map((tag) => (
                        <span key={`${project.link}-${tag}`} className="tag">{tag}</span>
                      ))}
                    </div>
                    <p>{project.description}</p>
                    <p className="project-meta">⭐ {project.stars} · Updated {new Date(project.updatedAt).toLocaleDateString()}</p>
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">View Repository →</a>
                  </div>
                </div>
              ))}
            </div>
          )}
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
