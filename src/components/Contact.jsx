import React, { useState } from 'react'

const INITIAL_FORM = {
  name: '', email: '', phone: '', subject: '', message: ''
}

const CONTACT_INFO = [
  { icon: '📧', label: 'Email',    value: 'gangaanil2007xyz@gmail.com' },
  { icon: '📍', label: 'Location', value: 'Kerala, India' },
  { icon: '💼', label: 'LinkedIn', value: 'https://www.linkedin.com/in/gangasanil/' },
  { icon: '🐙', label: 'GitHub',   value: 'https://github.com/ganga-s-anil' },
]

function validate(form) {
  const errors = {}
  if (!form.name.trim())    errors.name    = 'Name is required.'
  if (!form.email.trim())   errors.email   = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                            errors.email   = 'Enter a valid email address.'
  if (!form.phone.trim())   errors.phone   = 'Phone is required.'
  else if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone))
                            errors.phone   = 'Enter a valid phone number.'
  if (!form.subject.trim()) errors.subject = 'Subject is required.'
  if (!form.message.trim()) errors.message = 'Message is required.'
  else if (form.message.trim().length < 20)
                            errors.message = 'Message must be at least 20 characters.'
  return errors
}

function saveContact(data) {
  const existing = JSON.parse(localStorage.getItem('contactResponses') || '[]')
  const newEntry = {
    id: existing.length > 0 ? Math.max(...existing.map(e => e.id)) + 1 : 1,
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    subject: data.subject.trim(),
    message: data.message.trim(),
    timestamp: new Date().toISOString(),
  }
  existing.push(newEntry)
  localStorage.setItem('contactResponses', JSON.stringify(existing))
  return newEntry
}

export default function Contact({ showToast }) {
  const [form, setForm]       = useState(INITIAL_FORM)
  const [errors, setErrors]   = useState({})
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSending(true)
    setTimeout(() => {
      saveContact(form)
      setForm(INITIAL_FORM)
      setErrors({})
      setSending(false)
      showToast('Message sent! I\'ll get back to you soon.', 'success')
    }, 1000)
  }

  return (
    <div className="section contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">05 — Contact</span>
          <h2 className="section-title">Let's <span>Talk</span></h2>
          <p className="section-subtitle">
            Have a project in mind, or just want to say hello? I'd love to hear from you.
          </p>
          <div className="accent-line" />
        </div>

        <div className="contact__layout">
          {/* Info panel */}
          <div className="contact__info">
            <h3 className="contact__info-heading">
              Open to new opportunities
            </h3>
            <p className="contact__info-body">
              Whether it's a freelance contract, or a collaboration —
              drop me a message and let's explore what we can build together.
            </p>

            <div className="contact__cards">
              {CONTACT_INFO.map(item => (
                <div key={item.label} className="contact-card card">
                  <span className="contact-card__icon">{item.icon}</span>
                  <div>
                    <span className="contact-card__label">{item.label}</span>
                    <span className="contact-card__value">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact__status">
              <span className="status-dot" />
              <span>Available for internships and freelance opportunities</span>
            </div>
          </div>

          {/* Form */}
          <div className="contact__form-wrap card">
            <form onSubmit={handleSubmit} className="contact__form" noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Arun Kumar"
                    value={form.name}
                    onChange={handleChange}
                    className={errors.name ? 'error' : ''}
                    autoComplete="name"
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="arunkumar@gmail.com"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                    autoComplete="email"
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Your Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error' : ''}
                    autoComplete="tel"
                  />
                  {errors.phone && <span className="error-msg">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Project Inquiry"
                    value={form.subject}
                    onChange={handleChange}
                    className={errors.subject ? 'error' : ''}
                  />
                  {errors.subject && <span className="error-msg">{errors.subject}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or idea..."
                  value={form.message}
                  onChange={handleChange}
                  className={errors.message ? 'error' : ''}
                  rows={5}
                />
                {errors.message && <span className="error-msg">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className={`btn btn-primary contact-submit${sending ? ' sending' : ''}`}
                disabled={sending}
              >
                {sending ? (
                  <><span className="spinner" /> Sending...</>
                ) : (
                  '→ Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact__layout {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 48px;
          align-items: start;
        }
        .contact__info-heading {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 14px;
        }
        .contact__info-body {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.7;
          margin-bottom: 28px;
        }
        .contact__cards {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 28px;
        }
        .contact-card {
          padding: 14px 18px;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .contact-card__icon { font-size: 1.2rem; }
        .contact-card__label {
          display: block;
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-family: var(--font-mono);
        }
        .contact-card__value {
          display: block;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .contact__status {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .status-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 8px var(--accent);
          animation: glowPulse 2s ease-in-out infinite;
        }

        /* Form */
        .contact__form-wrap { padding: 32px 28px; }
        .contact__form { display: flex; flex-direction: column; gap: 20px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .contact-submit {
          align-self: flex-start;
          padding: 13px 32px;
          font-size: 0.92rem;
        }
        .contact-submit.sending { opacity: 0.75; cursor: wait; }
        .spinner {
          display: inline-block;
          width: 14px; height: 14px;
          border: 2px solid var(--spinner-border);
          border-top-color: var(--spinner-border-top);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @media (max-width: 900px) {
          .contact__layout { grid-template-columns: 1fr; }
          .contact__info { order: 2; }
          .contact__form-wrap { order: 1; }
        }
        @media (max-width: 540px) {
          .form-row { grid-template-columns: 1fr; }
          .contact__form-wrap { padding: 22px 16px; }
        }
      `}</style>
    </div>
  )
}