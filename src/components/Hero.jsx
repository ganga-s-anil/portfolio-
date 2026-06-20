import React, { useEffect, useRef } from 'react'

const SOCIAL_LINKS = [
  { label: 'GitHub',   href: 'https://github.com/ganga-s-anil', icon: 'GH' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/gangasanil/',  icon: 'LI' },
  
]

function TypeWriter({ texts }) {
  const ref = useRef(null)
  useEffect(() => {
    let textIdx = 0, charIdx = 0, deleting = false
    const tick = () => {
      const current = texts[textIdx]
      if (ref.current) {
        ref.current.textContent = current.slice(0, charIdx)
      }
      if (!deleting && charIdx < current.length) {
        charIdx++; setTimeout(tick, 80)
      } else if (!deleting && charIdx === current.length) {
        deleting = true; setTimeout(tick, 2000)
      } else if (deleting && charIdx > 0) {
        charIdx--; setTimeout(tick, 40)
      } else {
        deleting = false
        textIdx = (textIdx + 1) % texts.length
        setTimeout(tick, 400)
      }
    }
    tick()
  }, [texts])
  return (
    <span className="typewriter-text" ref={ref} />
  )
}

export default function Hero({ onNavClick }) {
  return (
    <div className="hero">
      {/* Background grid */}
      <div className="hero__grid" />
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />

      <div className="container hero__inner">
        {/* Left: text */}
        <div className="hero__content">
          <span className="hero__eyebrow mono">
            <span className="text-accent">~/</span> hello, world
          </span>

          <h1 className="hero__name">
            Ganga<br />
            <span className="text-accent">S Anil</span>
          </h1>

          <p className="hero__role">
            <TypeWriter texts={[
              'Frontend Developer',
              'UI/UX Enthusiast',
            ]} />
            <span className="cursor-blink">|</span>
          </p>

          <p className="hero__bio">
            I build fast, accessible, and beautifully designed web experiences.
            Passionate about clean code, thoughtful architecture, and interfaces
            that people love using.
          </p>

          <div className="hero__cta">
            <button className="btn btn-primary" onClick={() => onNavClick('contact')}>
              Contact Me
            </button>
            <a
              href="/resume.jpeg"
              download="Ganga_S_Anil_Resume"
              className="btn btn-outline"
            >
              ↓ Download CV
            </a>
          </div>

          <div className="hero__socials">
            {SOCIAL_LINKS.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right: hexagon avatar */}
        <div className="hero__avatar-wrap">
          <div className="hex-ring hex-ring--outer" />
          <div className="hex-ring hex-ring--mid" />
          <div className="hex-avatar">
            <div className="hex-avatar__inner">
              <div className="hex-avatar__img">
                {/* Replace src with your actual profile image */}
                <svg viewBox="0 0 160 160" fill="none">
                  <circle
                    cx="80" cy="60" r="32"
                    style={{ fill: 'var(--accent-glow)', stroke: 'var(--accent-glow-strong)', strokeWidth: 1.5 }}
                  />
                  <circle
                    cx="80" cy="60" r="24"
                    style={{ fill: 'var(--accent-glow-xsoft)' }}
                  />
                  <ellipse
                    cx="80" cy="130" rx="50" ry="28"
                    style={{ fill: 'var(--accent-glow-xsoft)', stroke: 'var(--accent-glow-strong)', strokeWidth: 1.5 }}
                  />
                  <text
                    x="80" y="68"
                    textAnchor="middle"
                    style={{ fill: 'var(--accent)', fontSize: 28, fontFamily: 'monospace' }}
                  >G</text>
                </svg>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="float-badge float-badge--1">
            <span></span>
            <small></small>
          </div>
          <div className="float-badge float-badge--2">
            <span></span>
            <small></small>
          </div>
          <div className="float-badge float-badge--3">
            <span></span>
            <small></small>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a href="#about" className="hero__scroll" onClick={e => { e.preventDefault(); onNavClick('about') }}>
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll</span>
      </a>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: calc(var(--nav-height) + 40px) 0 80px;
        }
        .hero__grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(var(--accent-glow-soft) 1px, transparent 1px),
            linear-gradient(90deg, var(--accent-glow-soft) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }
        .hero__glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .hero__glow--1 {
          width: 500px; height: 500px;
          background: var(--accent-glow-xsoft);
          top: -100px; right: -100px;
          animation: float 8s ease-in-out infinite;
        }
        .hero__glow--2 {
          width: 400px; height: 400px;
          background: var(--accent-blue-soft);
          bottom: -80px; left: -80px;
          animation: float 10s ease-in-out infinite reverse;
        }
        .hero__inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 80px;
          position: relative;
          z-index: 1;
        }
        .hero__content {
          animation: slideInLeft 0.8s ease both;
        }
        .hero__eyebrow {
          display: inline-block;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 20px;
          letter-spacing: 0.08em;
        }
        .hero__name {
          font-size: clamp(3rem, 6vw, 5rem);
          font-weight: 700;
          line-height: 1.05;
          margin-bottom: 20px;
        }
        .hero__role {
          font-family: var(--font-mono);
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
          min-height: 1.6em;
        }
        .typewriter-text { color: var(--accent); }
        .cursor-blink {
          color: var(--accent);
          animation: blink 1s step-end infinite;
        }
        .hero__bio {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.75;
          max-width: 480px;
          margin-bottom: 36px;
        }
        .hero__cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }
        .hero__socials {
          display: flex;
          gap: 12px;
        }
        .social-link {
          width: 40px; height: 40px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: var(--bg-card);
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          transition: var(--transition);
        }
        .social-link:hover {
          color: var(--accent);
          border-color: var(--accent);
          background: var(--accent-glow);
          transform: translateY(-3px);
          box-shadow: var(--shadow-accent);
        }

        /* Hexagon Avatar */
        .hero__avatar-wrap {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: slideInRight 0.8s ease 0.2s both;
        }
        .hex-avatar {
          width: 260px; height: 300px;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          background: linear-gradient(145deg, var(--bg-card), var(--bg-secondary));
          border: 2px solid var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
          animation: glowPulse 4s ease-in-out infinite;
        }
        .hex-avatar__inner {
          width: 92%; height: 92%;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .hex-avatar__img {
          width: 80%; height: 80%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hex-avatar__img svg { width: 100%; height: 100%; }
        .hex-ring {
          position: absolute;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          z-index: 1;
          opacity: 0.3;
          animation: float 6s ease-in-out infinite;
        }
        .hex-ring--outer {
          width: 300px; height: 346px;
          background: transparent;
          border: 1px solid var(--accent);
          animation-delay: 0s;
        }
        .hex-ring--mid {
          width: 320px; height: 369px;
          background: transparent;
          border: 1px solid var(--accent);
          opacity: 0.1;
          animation-delay: -3s;
        }
        .float-badge {
          position: absolute;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 10px 16px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          z-index: 3;
          backdrop-filter: blur(8px);
        }
        .float-badge span {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--accent);
          line-height: 1;
        }
        .float-badge small {
          font-size: 0.7rem;
          color: var(--text-muted);
        }
        .float-badge--1 {
          top: 10px; right: -10px;
          animation: float 5s ease-in-out infinite;
        }
        .float-badge--2 {
          bottom: 40px; right: -20px;
          animation: float 6s ease-in-out infinite 1s;
        }
        .float-badge--3 {
          bottom: 40px; left: -10px;
          animation: float 7s ease-in-out infinite 2s;
        }

        /* Scroll hint */
        .hero__scroll {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: var(--text-muted);
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          animation: fadeIn 1s ease 1s both;
          transition: var(--transition);
        }
        .hero__scroll:hover { color: var(--accent); }
        .scroll-mouse {
          width: 22px; height: 36px;
          border: 2px solid currentColor;
          border-radius: 11px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }
        .scroll-wheel {
          width: 4px; height: 8px;
          background: currentColor;
          border-radius: 2px;
          animation: scrollDown 1.8s ease-in-out infinite;
        }
        @keyframes scrollDown {
          0%   { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(12px); }
        }

        @media (max-width: 900px) {
          .hero__inner {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 48px;
          }
          .hero__bio { margin: 0 auto 36px; }
          .hero__cta, .hero__socials { justify-content: center; }
          .float-badge--1 { top: -20px; right: 20px; }
          .float-badge--2 { bottom: -20px; right: 20px; }
          .float-badge--3 { bottom: -20px; left: 20px; }
          .hero__avatar-wrap { order: -1; }
        }
        @media (max-width: 480px) {
          .hero__name { font-size: 2.4rem; }
          .hex-avatar { width: 200px; height: 232px; }
          .hex-ring--outer { width: 230px; height: 266px; }
          .hex-ring--mid { width: 250px; height: 289px; }
        }
      `}</style>
    </div>
  )
}