import React, { useState, useEffect } from 'react'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'responses', label: 'Responses' },
  { id: 'settings', label: 'Settings' },
]

const SAMPLE_PROJECTS = [
  { id: 1, name: 'Skinth — AI Skincare Assistant', tech: 'React • Node.js', status: 'Live' },
]

const ACTIVITY = [
  { id: 1, text: 'New message from Priya about a landing page.', time: '2h ago' },
  { id: 2, text: 'Profile views increased by 3% this week.', time: '2d ago' },
  { id: 3, text: 'Message reply draft saved for Rahul.', time: '4d ago' },
]

const ANALYTICS_CARDS = [
  { title: 'Conversions', value: '14%', detail: 'Monthly growth' },
  { title: 'Engagement', value: '12%', detail: 'Across portfolio' },
  { title: 'New Visitors', value: '5', detail: 'Last 7 days' },
]

function formatTimestamp(timestamp) {
  if (!timestamp) return 'Unknown date'
  const date = new Date(timestamp)
  return date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
}

export default function AdminDashboard({ onLogout }) {
  const [activeSection, setActiveSection] = useState('overview')
  const [responses, setResponses] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('contactResponses') || '[]')
    const sorted = [...stored].sort((a, b) => new Date(b.timestamp || b.date) - new Date(a.timestamp || a.date))
    setResponses(sorted)
  }, [])

  const responseCount = responses.length

  const dynamicStats = [
    { title: 'Total Projects', value: 2, subtitle: 'Active and archived' },
    { title: 'Messages Received', value: responseCount, subtitle: 'Responses from visitors' },
    { title: 'Profile Views', value: 20, subtitle: 'Last 30 days' },
  ]

  return (
    <div className="admin-dashboard">
      <aside className="admin-dashboard__sidebar">
        <div className="sidebar__brand">
          <div className="brand__mark"></div>
          <div>
            <h2>Ganga Admin</h2>
            <p>Portfolio control panel</p>
          </div>
        </div>

        <nav className="sidebar__nav">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`sidebar__item${activeSection === item.id ? ' active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar__footer">
          <button className="btn btn-ghost sidebar__logout" onClick={onLogout}>
            Log out
          </button>
        </div>
      </aside>

      <main className="admin-dashboard__main">
        <header className="dashboard__topbar">
          <div>
            <p className="dashboard__eyebrow">Admin Dashboard</p>
            <h1>{NAV_ITEMS.find(item => item.id === activeSection)?.label || 'Overview'}</h1>
            <p className="dashboard__subtitle">
              A frontend-only mock dashboard for portfolio management, styled to match your site.
            </p>
          </div>
          <div className="dashboard__actions">
            <button className="btn btn-outline" onClick={() => setActiveSection('overview')}>
              Back to Overview
            </button>
          </div>
        </header>

        <section className="dashboard__body">
          {activeSection === 'overview' && (
            <>
              <div className="overview__stats">
                {dynamicStats.map(stat => (
                  <article key={stat.title} className="stat-card card">
                    <span className="stat-card__label">{stat.title}</span>
                    <h2>{stat.value.toLocaleString()}</h2>
                    <p>{stat.subtitle}</p>
                  </article>
                ))}
              </div>

              <div className="overview__grid">
                <div className="panel card">
                  <div className="panel__header">
                    <h3>Analytics snapshot</h3>
                    <span>Updated just now</span>
                  </div>
                  <div className="analytics__grid">
                    {ANALYTICS_CARDS.map(card => (
                      <div key={card.title} className="analytics-card">
                        <span>{card.title}</span>
                        <strong>{card.value}</strong>
                        <small>{card.detail}</small>
                      </div>
                    ))}
                  </div>
                  <div className="analytics__chart">
                    <div className="chart-bar" style={{ '--w': '62%' }}><span>Projects</span></div>
                    <div className="chart-bar" style={{ '--w': '78%' }}><span>Visitors</span></div>
                    <div className="chart-bar" style={{ '--w': '54%' }}><span>Leads</span></div>
                  </div>
                </div>

                <div className="panel card panel--activity">
                  <div className="panel__header">
                    <h3>Recent activity</h3>
                    <span>{ACTIVITY.length} items</span>
                  </div>
                  <div className="activity__list">
                    {ACTIVITY.map(item => (
                      <div key={item.id} className="activity-item">
                        <p>{item.text}</p>
                        <span>{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeSection === 'projects' && (
            <section className="section-panel">
              <div className="section-panel__header">
                <div>
                  <h2>Project library</h2>
                  <p>Manage your sample project cards and review status.</p>
                </div>
                <button className="btn btn-primary">Add Project</button>
              </div>
              <div className="project-list">
                {SAMPLE_PROJECTS.map(project => (
                  <div key={project.id} className="project-row card">
                    <div>
                      <h3>{project.name}</h3>
                      <p>{project.tech}</p>
                    </div>
                    <div className="project-row__meta">
                      <span className="status-chip status-chip--active">{project.status}</span>
                      <div className="project-row__actions">
                        <button className="btn btn-ghost">Edit</button>
                        <button className="btn btn-outline">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeSection === 'responses' && (
            <section className="section-panel">
              <div className="section-panel__header">
                <div>
                  <h2>Responses</h2>
                  <p>Contact form submissions from visitors, with timestamps and message details.</p>
                </div>
              </div>
              <div className="message-grid">
                {responses.map(response => (
                  <article key={response.id} className="message-card card">
                    <div className="message-card__top">
                      <div>
                        <h3>{response.name}</h3>
                        <p className="message-card__email">{response.email}</p>
                      </div>
                      <span>{formatTimestamp(response.timestamp)}</span>
                    </div>
                    <p className="message-card__subject">{response.subject}</p>
                    <p className="message-card__preview">{response.message}</p>
                  </article>
                ))}
              </div>
              {responses.length === 0 && (
                <div className="message-empty card">
                  <p>No responses received yet. Messages submitted through the contact form will show up here.</p>
                </div>
              )}
            </section>
          )}

          {activeSection === 'analytics' && (
            <section className="section-panel">
              <div className="section-panel__header">
                <div>
                  <h2>Analytics</h2>
                  <p>Review visitor trends and conversions at a glance.</p>
                </div>
              </div>
              <div className="analytics-panel card">
                <div className="analytics-panel__stats">
                  <div className="analytics-panel__item">
                    <span>Weekly traffic</span>
                    <strong>1,230</strong>
                  </div>
                  <div className="analytics-panel__item">
                    <span>Conversion rate</span>
                    <strong>8.2%</strong>
                  </div>
                  <div className="analytics-panel__item">
                    <span>Return visitors</span>
                    <strong>44%</strong>
                  </div>
                </div>
                <div className="analytics-chart card">
                  <div className="chart-legend">
                    <span className="legend-dot legend-dot--accent" /> Views
                    <span className="legend-dot legend-dot--soft" /> Interactions
                  </div>
                  <div className="line-chart">
                    <div className="data-point" style={{ left: '8%' }} />
                    <div className="data-point" style={{ left: '26%' }} />
                    <div className="data-point" style={{ left: '44%' }} />
                    <div className="data-point" style={{ left: '62%' }} />
                    <div className="data-point" style={{ left: '80%' }} />
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeSection === 'settings' && (
            <section className="section-panel">
              <div className="section-panel__header">
                <div>
                  <h2>Settings</h2>
                  <p>Static settings preview for a polished dashboard experience.</p>
                </div>
              </div>
              <div className="settings-grid">
                <div className="settings-card card">
                  <h3>Theme</h3>
                  <p>Theme settings are controlled in the main portfolio header.</p>
                </div>
                <div className="settings-card card">
                  <h3>Profile</h3>
                  <p>Update your profile info, links, and portfolio status.</p>
                </div>
                <div className="settings-card card">
                  <h3>Notifications</h3>
                  <p>Enable or disable mock notifications and alerts.</p>
                </div>
                <div className="settings-card card">
                  <h3>Security</h3>
                  <p>Mock login security and admin access controls.</p>
                </div>
              </div>
            </section>
          )}
        </section>
      </main>

      <style>{`
        .admin-dashboard {
          display: grid;
          grid-template-columns: 280px 1fr;
          min-height: 100vh;
          background: radial-gradient(circle at top, rgba(0,0,0,0.14), transparent 30%), var(--bg-primary);
          color: var(--text-primary);
        }

        .admin-dashboard__sidebar {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding: 28px 22px;
          border-right: 1px solid var(--border);
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
        }

        .sidebar__brand {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .brand__mark {
          width: 46px;
          height: 46px;
          border-radius: 16px;
          display: grid;
          place-items: center;
          background: var(--accent-glow);
          color: var(--accent);
          font-size: 1.3rem;
          border: 1px solid var(--accent);
        }

        .sidebar__brand h2 {
          margin: 0;
          font-size: 1.15rem;
          letter-spacing: 0.02em;
        }

        .sidebar__brand p {
          margin: 4px 0 0;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .sidebar__nav {
          display: grid;
          gap: 8px;
        }

        .sidebar__item {
          width: 100%;
          background: transparent;
          border: 1px solid transparent;
          color: var(--text-secondary);
          text-align: left;
          padding: 14px 18px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: var(--transition);
          font-family: var(--font-main);
          font-size: 0.95rem;
        }

        .sidebar__item:hover,
        .sidebar__item.active {
          background: var(--bg-card);
          color: var(--text-primary);
          border-color: var(--border);
        }

        .sidebar__footer {
          margin-top: auto;
        }

        .sidebar__logout {
          width: 100%;
        }

        .admin-dashboard__main {
          padding: 28px 32px 40px;
          display: flex;
          flex-direction: column;
          gap: 26px;
        }

        .dashboard__topbar {
          display: flex;
          justify-content: space-between;
          gap: 24px;
          align-items: flex-start;
          flex-wrap: wrap;
        }

        .dashboard__eyebrow {
          margin-bottom: 12px;
          color: var(--accent);
          text-transform: uppercase;
          letter-spacing: 0.22em;
          font-size: 0.78rem;
        }

        .dashboard__topbar h1 {
          margin: 0;
          font-size: clamp(2rem, 2.5vw, 2.4rem);
        }

        .dashboard__subtitle {
          margin-top: 12px;
          max-width: 620px;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .dashboard__actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .dashboard__body {
          display: grid;
          gap: 24px;
        }

        .overview__stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .stat-card {
          padding: 24px;
          border-radius: var(--radius-lg);
          background: rgba(15, 23, 42, 0.92);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
        }

        .stat-card__label {
          display: block;
          margin-bottom: 14px;
          color: var(--text-secondary);
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 0.14em;
        }

        .stat-card h2 {
          margin: 0;
          font-size: 2rem;
        }

        .stat-card p {
          margin: 10px 0 0;
          color: var(--text-secondary);
        }

        .overview__grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 20px;
        }

        .panel {
          padding: 24px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          background: rgba(15, 23, 42, 0.85);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .panel__header {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: center;
        }

        .panel__header h3,
        .section-panel__header h2 {
          margin: 0;
          font-size: 1.15rem;
        }

        .panel__header span,
        .section-panel__header p {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .analytics__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .analytics-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 18px;
        }

        .analytics-card span {
          display: block;
          color: var(--text-secondary);
          margin-bottom: 10px;
          font-size: 0.88rem;
        }

        .analytics-card strong {
          display: block;
          font-size: 1.5rem;
        }

        .analytics-card small {
          color: var(--text-muted);
        }

        .analytics__chart {
          display: grid;
          gap: 14px;
        }

        .chart-bar {
          position: relative;
          height: 14px;
          background: var(--bg-card);
          border-radius: 999px;
          overflow: hidden;
        }

        .chart-bar::before {
          content: '';
          position: absolute;
          inset: 0;
          width: var(--w);
          background: linear-gradient(90deg, var(--accent), transparent);
          border-radius: inherit;
        }

        .chart-bar span {
          position: relative;
          z-index: 1;
          color: var(--text-secondary);
          font-size: 0.82rem;
          padding-left: 12px;
        }

        .panel--activity .activity__list {
          display: grid;
          gap: 14px;
        }

        .activity-item {
          padding: 16px;
          border-radius: var(--radius-sm);
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
        }

        .activity-item p {
          margin: 0 0 8px;
          color: var(--text-primary);
        }

        .activity-item span {
          color: var(--text-secondary);
          font-size: 0.85rem;
        }

        .section-panel {
          display: grid;
          gap: 18px;
        }

        .section-panel__header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
        }

        .section-panel__header p {
          margin: 4px 0 0;
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.6;
        }

        .project-list {
          display: grid;
          gap: 14px;
        }

        .project-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 20px;
          border-radius: var(--radius-sm);
          background: rgba(18, 24, 38, 0.92);
          border: 1px solid var(--border);
        }

        .project-row h3 {
          margin: 0 0 6px;
          font-size: 1rem;
        }

        .project-row p {
          margin: 0;
          color: var(--text-secondary);
          font-size: 0.92rem;
        }

        .project-row__meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
        }

        .project-row__actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .status-chip {
          padding: 7px 12px;
          border-radius: 999px;
          background: rgba(0, 255, 136, 0.08);
          color: var(--accent);
          font-size: 0.8rem;
          font-weight: 600;
        }

        .status-chip--active {
          background: rgba(0, 255, 136, 0.12);
        }

        .message-grid {
          display: grid;
          gap: 14px;
        }

        .message-card {
          padding: 22px;
          border-radius: var(--radius-sm);
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid var(--border);
        }

        .message-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 14px;
        }

        .message-card h3 {
          margin: 0;
          font-size: 1rem;
        }

        .message-card__email {
          margin: 6px 0 0;
          color: var(--text-secondary);
        }

        .message-card__subject {
          margin: 0;
          color: var(--accent);
          font-weight: 600;
        }

        .message-card__preview {
          margin: 10px 0 0;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .analytics-panel {
          display: grid;
          gap: 18px;
        }

        .analytics-panel__stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .analytics-panel__item {
          padding: 18px;
          border-radius: var(--radius-sm);
          background: var(--bg-card);
          color: var(--text-primary);
          border: 1px solid var(--border);
        }

        .analytics-panel__item span {
          display: block;
          color: var(--text-secondary);
          margin-bottom: 10px;
          font-size: 0.9rem;
        }

        .analytics-panel__item strong {
          font-size: 1.6rem;
        }

        .analytics-chart {
          padding: 20px;
          display: grid;
          gap: 18px;
          border-radius: var(--radius-sm);
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid var(--border);
        }

        .chart-legend {
          display: flex;
          gap: 16px;
          align-items: center;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          display: inline-block;
          margin-right: 8px;
        }

        .legend-dot--accent { background: var(--accent); }
        .legend-dot--soft { background: var(--text-secondary); }

        .line-chart {
          position: relative;
          height: 220px;
          background: linear-gradient(180deg, rgba(255,255,255,0.04), transparent);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .data-point {
          position: absolute;
          bottom: 12px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 16px rgba(0,255,136,0.25);
        }

        .settings-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .settings-card {
          padding: 22px;
          border-radius: var(--radius-sm);
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid var(--border);
        }

        .settings-card h3 {
          margin: 0 0 10px;
        }

        .settings-card p {
          margin: 0;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        @media (max-width: 1100px) {
          .admin-dashboard { grid-template-columns: 1fr; }
          .admin-dashboard__sidebar { flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; border-right: none; border-bottom: 1px solid var(--border); }
          .sidebar__nav { grid-auto-flow: column; overflow-x: auto; width: 100%; padding-bottom: 8px; }
          .sidebar__item { white-space: nowrap; }
          .admin-dashboard__main { padding: 24px 20px 32px; }
          .overview__grid { grid-template-columns: 1fr; }
          .analytics__grid { grid-template-columns: 1fr; }
          .analytics-panel__stats { grid-template-columns: 1fr; }
          .settings-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 760px) {
          .dashboard__topbar { flex-direction: column; }
          .dashboard__actions { width: 100%; justify-content: flex-start; }
          .overview__stats { grid-template-columns: 1fr; }
          .sidebar__nav { grid-auto-flow: row; }
          .sidebar__item { width: 100%; }
        }
      `}</style>
    </div>
  )
}
