import React from 'react'


export default function Resume() {
  return (
    <div className="section resume">
      <div className="container">
        <div className="section-header">
          <span className="section-label">04 — Resume</span>
          <h2 className="section-title">My <span>Resume</span></h2>
          <p className="section-subtitle">
            A snapshot of my skills and accomplishments — ready to download.
          </p>
          <div className="accent-line" />
        </div>

        <div className="resume__layout">
          {/* Preview Card */}
          <div className="resume__preview card">
            <div className="resume__mock">
              <div className="resume__mock-header">
                <div className="mock-avatar" />
                <div className="mock-lines">
                  <div className="mock-line mock-line--name" />
                  <div className="mock-line mock-line--role" />
                  <div className="mock-line mock-line--contact" />
                </div>
              </div>
              <div className="mock-divider" />
              <div className="mock-sections">
                {[80, 60, 90, 50, 70].map((w, i) => (
                  <div key={i} className="mock-text" style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="mock-sections" style={{ marginTop: 16 }}>
                {[65, 85, 55, 75].map((w, i) => (
                  <div key={i} className="mock-text" style={{ width: `${w}%` }} />
                ))}
              </div>

              {/* Stamp */}
              <div className="resume__stamp">
                <span>Ganga</span>
                <span>S. Anil</span>
                <div className="stamp-ring" />
              </div>
            </div>

            {/* Decorative corner */}
            <div className="resume__corner" />
          </div>

          {/* Info */}
          <div className="resume__info">
            <h3 className="resume__info-title">
              Ready to bring value to your team.
            </h3>
            <p className="resume__info-desc">
              My resume covers my technical skills and education. Updated as of February 2026.
            </p>

            

            <div className="resume__actions">
              <a
                href="/resume.jpeg"
                download="Ganga_S._Anil_Resume.pdf"
                className="btn btn-primary"
              >
                ↓ Download Resume (PDF)
              </a>
              <a
                href="/resume.jpeg"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                ↗ View Online
              </a>
            </div>

            <p className="resume__note mono">
              <span className="text-accent">// </span>
              Last updated: February 2026 · PDF, 1 page, 180 KB
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .resume__layout {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 56px;
          align-items: center;
        }

        /* Preview */
        .resume__preview {
          position: relative;
          padding: 0;
          overflow: hidden;
          aspect-ratio: 3/4;
          max-height: 480px;
        }
        .resume__mock {
          padding: 28px 24px;
          height: 100%;
          position: relative;
          background: linear-gradient(160deg, var(--bg-card), var(--bg-secondary));
        }
        .resume__mock-header {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        .mock-avatar {
          width: 52px; height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-dim), var(--accent-glow-strong));
          flex-shrink: 0;
        }
        .mock-lines { flex: 1; display: flex; flex-direction: column; gap: 8px; padding-top: 4px; }
        .mock-line {
          height: 10px;
          background: var(--bg-card-soft-strong);
          border-radius: 4px;
        }
        .mock-line--name { width: 60%; background: var(--accent-glow-strong); height: 12px; }
        .mock-line--role { width: 45%; }
        .mock-line--contact { width: 75%; }
        .mock-divider {
          height: 1px;
          background: var(--border);
          margin-bottom: 16px;
        }
        .mock-sections { display: flex; flex-direction: column; gap: 8px; }
        .mock-text {
          height: 8px;
          background: var(--bg-card-soft-light);
          border-radius: 3px;
        }
        .resume__stamp {
          position: absolute;
          bottom: 28px; right: 28px;
          width: 80px; height: 80px;
          border-radius: 50%;
          border: 2px solid var(--accent);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          animation: glowPulse 3s ease-in-out infinite;
        }
        .resume__stamp span {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--accent);
          line-height: 1;
        }
        .stamp-ring {
          position: absolute; inset: -6px;
          border-radius: 50%;
          border: 1px dashed var(--accent-glow-strong);
          animation: spin 10s linear infinite;
        }
        .resume__corner {
          position: absolute;
          top: 0; right: 0;
          width: 48px; height: 48px;
          background: linear-gradient(135deg, transparent 50%, var(--accent) 50%);
          opacity: 0.5;
        }

        /* Info */
        .resume__info-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
          margin-bottom: 16px;
        }
        .resume__info-desc {
          color: var(--text-secondary);
          line-height: 1.75;
          font-size: 0.97rem;
          margin-bottom: 32px;
        }
        .resume__highlights {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 32px;
        }
        .highlight-item {
          padding: 16px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          text-align: center;
        }
        .highlight-icon { font-size: 1.1rem; margin-bottom: 4px; }
        .highlight-value {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1;
        }
        .highlight-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .resume__actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }
        .resume__note {
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        @media (max-width: 900px) {
          .resume__layout { grid-template-columns: 1fr; }
          .resume__preview { max-height: 300px; }
          .resume__highlights { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .resume__highlights { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  )
}