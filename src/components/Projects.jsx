

const PROJECTS = [
  {
    id: 1,
    title: 'Skinth — AI Skincare Assistant',
    desc: 'An AI-powered skincare ecommerce platform that offers personalized product recommendations based on skin concerns and ingredients. It includes product browsing, cart and checkout, order tracking, an AI chatbot assistant, and a smart expiry tracker to help users manage skincare safely and effectively.',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    github: 'https://github.com/ganga-s-anil/skinth-app',
    accent: '#00ff88',
    icon: '⬡',
    featured: true,
  },
  
  
]

function ProjectCard({ project }) {
  return (
    <div className="project-card card" style={{ '--p-accent': project.accent }}>
      {/* Image Placeholder */}
      <div className="project-img">
        <div className="project-img__placeholder">
          <span className="project-img__icon" style={{ color: project.accent }}>
            {project.icon}
          </span>
          <span className="project-img__num mono">0{project.id}</span>
        </div>
        
        {project.featured && (
          <span className="project-featured">Featured</span>
        )}
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.desc}</p>

        <div className="project-tech">
          {project.tech.map(t => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </div>

        <div className="project-links">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: '0.82rem', padding: '8px 16px' }}>
            ⌥ GitHub
          </a>
  
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
 
  return (
    <div className="section projects">
      <div className="container">
        <div className="section-header">
          <span className="section-label">03 — Projects</span>
          <h2 className="section-title">Things I've <span>Built</span></h2>
          <p className="section-subtitle">
            My Projects
          </p>
          <div className="accent-line" />
        </div>

        
        <div className="projects__grid">
          {PROJECTS.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <style>{`
        
        .filter-btn {
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          padding: 8px 18px;
          border-radius: 20px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          cursor: pointer;
          transition: var(--transition);
        }
        .filter-btn:hover { color: var(--accent); border-color: var(--accent); }
        .filter-btn--active {
          background: var(--accent-glow);
          color: var(--accent);
          border-color: var(--accent);
        }
        .projects__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .project-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .project-card:hover { transform: translateY(-6px); }
        .project-img {
          height: 180px;
          background: linear-gradient(135deg, var(--bg-secondary), var(--bg-primary));
          position: relative;
          overflow: hidden;
        }
        .project-img__placeholder {
          width: 100%; height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .project-img__icon { font-size: 3rem; opacity: 0.7; }
        .project-img__num {
          font-size: 0.7rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
        }
        .project-img__overlay {
          position: absolute; inset: 0;
          background: var(--project-overlay-bg);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition);
        }
        .project-card:hover .project-img__overlay { opacity: 1; }
        .overlay-btn {
          background: var(--accent);
          color: var(--button-primary-text);
          padding: 10px 22px;
          border-radius: var(--radius-sm);
          text-decoration: none;
          font-weight: 700;
          font-size: 0.85rem;
          transform: translateY(8px);
          transition: var(--transition);
        }
        .project-card:hover .overlay-btn { transform: translateY(0); }
        .project-featured {
          position: absolute;
          top: 12px; right: 12px;
          background: var(--accent);
          color: var(--button-primary-text);
          font-size: 0.68rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 20px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .project-body {
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }
        .project-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
        }
        .project-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.65;
          flex: 1;
        }
        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .tech-pill {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          padding: 3px 10px;
          border-radius: 12px;
          background: var(--bg-secondary);
          color: var(--text-muted);
          border: 1px solid var(--border);
        }
        .project-links {
          display: flex;
          gap: 10px;
          margin-top: 4px;
        }

        @media (max-width: 1024px) {
          .projects__grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .projects__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}