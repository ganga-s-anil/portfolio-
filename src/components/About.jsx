import React from 'react'

const INFO_ITEMS = [
  { label: 'Name',       value: 'Ganga S Anil' },
  { label: 'Email',      value: 'gangaanil2007xyz@gmail.com' },
]

const EDUCATION = [
  {
    degree: 'B.Tech Information Technology',
    school: 'LBS Institute of Technology for Women, Thiruvananthapuram',
    year: '2025 – 2029',
    desc: 'Pursuing a Bachelor of Technology in Information Technology, with a focus on software development. Expected graduation in 2029.',
  },
  
]






export default function About() {
  return (
    <div className="section about">
      <div className="container">
        <div className="section-header">
          <span className="section-label">01 — About</span>
          <h2 className="section-title">Who I <span>Am</span></h2>
          <p className="section-subtitle">
            A curious developer who loves turning ideas into functional, well-designed applications and growing through every project.
          </p>
          <div className="accent-line" />
        </div>

        <div className="about__grid">
          {/* Summary + Info */}
          <div className="about__left">
            <div className="about__summary card">
              <p>
                I'm a <strong className="text-accent"> Frontend Developer</strong> and Engineering Student passionate about building modern, responsive, and user-friendly web applications. I enjoy turning ideas into interactive experiences using technologies like React, JavaScript, HTML, and CSS.

Currently, I'm expanding my skills through hands-on projects and continuously learning new technologies to become a better developer every day.
              </p>
              
            </div>

            <div className="about__info-grid">
              {INFO_ITEMS.map(item => (
                <div key={item.label} className="info-item">
                  <span className="info-label">{item.label}</span>
                  <span className="info-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Experience */}
          <div className="about__right">
            <div className="timeline-block">
              <h3 className="timeline-title">
                <span className="text-accent">◆</span> Education
              </h3>
              {EDUCATION.map((item, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-dot" />
                  <div className="timeline-content card">
                    <div className="timeline-header">
                      <strong>{item.degree}</strong>
                      <span className="timeline-year mono">{item.year}</span>
                    </div>
                    <span className="timeline-school text-accent">{item.school}</span>
                    <p className="timeline-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

           
          </div>
        </div>
      </div>

      <style>{`
        .about__grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 48px;
          align-items: start;
        }
        .about__summary {
          padding: 28px;
          margin-bottom: 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .about__summary p {
          color: var(--text-secondary);
          line-height: 1.75;
          font-size: 0.97rem;
        }
        .about__summary strong { color: var(--accent); font-weight: 600; }
        .about__info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .info-item {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: var(--transition);
        }
        .info-item:hover {
          border-color: var(--border-hover);
          transform: translateY(-2px);
        }
        .info-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-family: var(--font-mono);
        }
        .info-value {
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        /* Timeline */
        .timeline-block { margin-bottom: 36px; }
        .timeline-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          letter-spacing: 0.02em;
        }
        .timeline-item {
          position: relative;
          padding-left: 20px;
          margin-bottom: 16px;
        }
        .timeline-item::before {
          content: '';
          position: absolute;
          left: 7px; top: 28px;
          bottom: -16px;
          width: 1px;
          background: var(--border);
        }
        .timeline-item:last-child::before { display: none; }
        .timeline-dot {
          position: absolute;
          left: 0; top: 18px;
          width: 14px; height: 14px;
          border-radius: 50%;
          background: var(--accent);
          border: 3px solid var(--bg-primary);
          box-shadow: 0 0 10px var(--accent-highlight);
        }
        .timeline-content {
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 8px;
          flex-wrap: wrap;
        }
        .timeline-header strong {
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--text-primary);
        }
        .timeline-year {
          font-size: 0.75rem;
          color: var(--text-muted);
          white-space: nowrap;
        }
        .timeline-school {
          font-size: 0.82rem;
          font-weight: 600;
        }
        .timeline-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-top: 4px;
        }

        @media (max-width: 900px) {
          .about__grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .about__info-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}