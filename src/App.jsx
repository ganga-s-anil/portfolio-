import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Contact from './components/Contact'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import Footer from './components/Footer'



function App() {
  const [activePage, setActivePage] = useState('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [toast, setToast] = useState(null)
  const [theme, setTheme] = useState('dark')


  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true'
    setIsLoggedIn(loggedIn)

    const storedTheme = localStorage.getItem('theme')
    setTheme(storedTheme === 'light' ? 'light' : 'dark')
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'))
  }

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const handleLogin = (username, password) => {
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isLoggedIn', 'true')
      setIsLoggedIn(true)
      setActivePage('admin')
      showToast('Welcome back, Admin!', 'success')
      return true
    }
    return false
  }

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    setIsLoggedIn(false)
    setActivePage('home')
    showToast('Logged out successfully.', 'success')
  }

  const handleNavClick = (page) => {
    setActivePage(page)
    if (page !== 'admin') {
      setTimeout(() => {
        const el = document.getElementById(page)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    }
  }

  return (
    <div className="app">
      <Navbar
        activePage={activePage}
        onNavClick={handleNavClick}
        isLoggedIn={isLoggedIn}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {activePage === 'admin' ? (
        isLoggedIn ? (
          <AdminDashboard onLogout={handleLogout} showToast={showToast} />
        ) : (
          <AdminLogin onLogin={handleLogin} />
        )
      ) : (
        <main>
          <section id="home"><Hero onNavClick={handleNavClick} /></section>
          <section id="about"><About /></section>
          <section id="skills"><Skills /></section>
          <section id="projects"><Projects /></section>
          <section id="resume"><Resume /></section>
          <section id="contact"><Contact showToast={showToast} /></section>
        </main>
      )}

      {activePage !== 'admin' && <Footer onNavClick={handleNavClick} />}

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.type === 'success' ? '✓' : '✕'}</span>
          {toast.message}
        </div>
      )}
    </div>
  )
}

export default App