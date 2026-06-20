import React from 'react'

const SKILL_GROUPS = [
  {
    category: 'Frontend',
    icon: '⬡',
    skills: [
      { name: 'HTML5',      level: 95, color: '#e34c26' },
      { name: 'CSS3',       level: 90, color: '#264de4' },
      { name: 'JavaScript', level: 92, color: '#f7df1e' },
      { name: 'React',      level: 88, color: '#61dafb' },
    ],
  },
  
  {
    category: 'Tools & Design',
    icon: '⬡',
    skills: [
      { name: 'Git & GitHub',       level: 90, color: '#f05032' },
      { name: 'Figma',              level: 80, color: '#f24e1e' },
      { name: 'Responsive Design',  level: 93, color: '#00ff88' },
      { name: 'UI/UX Design',       level: 78, color: '#ff7262' },
    ],
  },
]

function SkillBar({ name, level, color }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__pct">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{ '--fill': `${level}%`, '--color': color }}
        />
      </div>
    </div>
  )
}

const TECH_TAGS = [
  'React', 'JavaScript', 'Git',
  'Figma','Linux', 'HTML5', 'CSS3', ,
]

export default function Skills() {
  return (
    <div className="section skills">
      <div className="container">
        <div className="section-header">
          <span className="section-label">02 — Skills</span>
          <h2 className="section-title">What I <span>Work With</span></h2>
          <p className="section-subtitle">
           
          </p>
          <div className="accent-line" />
        </div>

        <div className="skills__groups">
          {SKILL_GROUPS.map(group => (
            <div key={group.category} className="skill-group card">
              <div className="skill-group__header">
                <span className="skill-group__icon text-accent">{group.icon}</span>
                <h3 className="skill-group__title">{group.category}</h3>
              </div>
              <div className="skill-bars">
                {group.skills.map(skill => (
                  <SkillBar key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tag cloud */}
        <div className="skills__tags">
          <h3 className="skills__tags-title mono text-muted">// also familiar with</h3>
          <div className="tech-tags">
            {TECH_TAGS.map(tag => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .skills__groups {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 56px;
        }
        .skill-group {
          padding: 28px 24px;
        }
        .skill-group__header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }
        .skill-group__icon { font-size: 1.4rem; }
        .skill-group__title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .skill-bars {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .skill-bar__header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
        }
        .skill-bar__name {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .skill-bar__pct {
          font-size: 0.78rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }
        .skill-bar__track {
          height: 5px;
          background: var(--bg-card-soft);
          border-radius: 3px;
          overflow: hidden;
        }
        .skill-bar__fill {
          height: 100%;
          width: var(--fill);
          background: linear-gradient(90deg, var(--accent), var(--color));
          border-radius: 3px;
          animation: growBar 1.2s cubic-bezier(0.4, 0, 0.2, 1) both;
          transform-origin: left;
        }
        @keyframes growBar {
          from { width: 0; }
          to   { width: var(--fill); }
        }

        /* Tags */
        .skills__tags { text-align: center; }
        .skills__tags-title {
          font-size: 0.82rem;
          margin-bottom: 20px;
          letter-spacing: 0.05em;
        }
        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }
        .tech-tag {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          padding: 6px 14px;
          border-radius: 20px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          transition: var(--transition);
          cursor: default;
        }
        .tech-tag:hover {
          color: var(--accent);
          border-color: var(--accent);
          background: var(--accent-glow2);
          transform: translateY(-2px);
        }

        @media (max-width: 1024px) {
          .skills__groups { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .skills__groups { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}