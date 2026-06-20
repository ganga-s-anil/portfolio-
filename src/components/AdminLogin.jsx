import React, { useState } from 'react'

export default function AdminLogin({ onLogin }) {
  const [form, setForm]     = useState({ username: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const [showPwd, setShowPwd] = useState(false)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.username || !form.password) {
      setError('Please enter both username and password.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const ok = onLogin(form.username, form.password)
      if (!ok) {
        setError('Invalid credentials. Try admin / admin123.')
        setLoading(false)
      }
    }, 800)
  }

  return (
    <div className="admin-login">
      <div className="admin-login__bg" />

      <div className="admin-login__box card">
        {/* Logo */}
        <div className="admin-login__logo">
          <div className="login-hex">
            <span>⚙</span>
          </div>
          <h1 className="admin-login__title">Admin Portal</h1>
          <p className="admin-login__subtitle mono">
            <span className="text-accent">~/</span> secure access only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login__form" noValidate>
          {error && (
            <div className="login-error">
              <span>⚠</span> {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="admin"
              value={form.username}
              onChange={handleChange}
              autoComplete="username"
              className={error ? 'error' : ''}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="pwd-wrap">
              <input
                id="password"
                name="password"
                type={showPwd ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                className={error ? 'error' : ''}
              />
              <button
                type="button"
                className="pwd-toggle"
                onClick={() => setShowPwd(v => !v)}
                aria-label={showPwd ? 'Hide password' : 'Show password'}
              >
                {showPwd ? '🙈' : '👁'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`btn btn-primary login-submit${loading ? ' loading' : ''}`}
            disabled={loading}
          >
            {loading ? (
              <><span className="spinner" /> Authenticating...</>
            ) : (
              '→ Sign In'
            )}
          </button>
        </form>

        <div className="login-hint card">
          <span className="mono text-muted" style={{ fontSize: '0.75rem' }}>
            Demo: <span className="text-accent">admin</span> / <span className="text-accent">admin123</span>
          </span>
        </div>
      </div>

      <style>{`
        .admin-login {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 24px;
          position: relative;
        }
        .admin-login__bg {
          position: fixed; inset: 0;
          background:
            radial-gradient(ellipse at 20% 50%, var(--accent-glow-soft) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, var(--accent-blue-soft) 0%, transparent 60%);
          pointer-events: none;
        }
        .admin-login__box {
          width: 100%;
          max-width: 420px;
          padding: 40px 36px;
          position: relative;
          z-index: 1;
          animation: scaleIn 0.4s ease;
        }
        .admin-login__logo {
          text-align: center;
          margin-bottom: 32px;
        }
        .login-hex {
          width: 64px; height: 64px;
          margin: 0 auto 16px;
          background: var(--accent-glow);
          border: 1.5px solid var(--accent);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          animation: glowPulse 3s ease-in-out infinite;
        }
        .admin-login__title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 6px;
        }
        .admin-login__subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .admin-login__form {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-bottom: 20px;
        }
        .login-error {
          background: var(--danger-bg);
          border: 1px solid var(--danger-border);
          border-radius: var(--radius-sm);
          padding: 11px 14px;
          font-size: 0.85rem;
          color: var(--danger-text);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .pwd-wrap {
          position: relative;
        }
        .pwd-wrap input { padding-right: 44px; }
        .pwd-toggle {
          position: absolute;
          right: 12px; top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          opacity: 0.6;
          transition: opacity 0.2s;
        }
        .pwd-toggle:hover { opacity: 1; }
        .login-submit {
          width: 100%;
          justify-content: center;
          padding: 13px;
          font-size: 0.95rem;
        }
        .login-submit.loading { opacity: 0.75; cursor: wait; }
        .spinner {
          display: inline-block;
          width: 14px; height: 14px;
          border: 2px solid var(--spinner-border);
          border-top-color: var(--spinner-border-top);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        .login-hint {
          padding: 12px 16px;
          text-align: center;
          background: var(--bg-secondary);
        }
      `}</style>
    </div>
  )
}