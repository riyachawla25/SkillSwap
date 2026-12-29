
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'
import { readAuth } from './lib/api'

function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...')
  const [user] = useState(() => readAuth()?.user || null)

  useEffect(() => {
    fetch('/api/health')
      .then((response) => response.json())
      .then((data) => {
        setBackendStatus(data.message || 'Backend is not connected')
      })
      .catch(() => {
        setBackendStatus('Backend is not connected')
      })
  }, [])

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-icon">S</span>
          Skill<span>Swap</span>
        </Link>

        <div className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#explore">Explore skills</a>
          <a href="#about">About us</a>
        </div>

        <div className="nav-buttons">
          {user ? <Link to="/dashboard" className="login-btn">Dashboard</Link> : <Link to="/login" className="login-btn">Log in</Link>}

          <Link to={user ? '/dashboard' : '/signup'} className="signup-btn">
            Join SkillSwap ↗
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="announcement">
            ✨ A new way to learn together
          </div>

          {/* Backend Connection Status */}
          <div
            style={{
              marginTop: '12px',
              fontSize: '13px',
              color: backendStatus.includes('healthy') ? 'green' : '#777'
            }}
          >
            Backend Status: {backendStatus}
          </div>

          <h1>
            Your skills are
            <br />
            someone else's
            <br />
            <span>superpower.</span>
          </h1>

          <p className="hero-description">
            Share what you know. Learn what you love.
            Connect with people who help you grow —
            one skill exchange at a time.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="primary-btn">
              Start swapping skills ↗
            </Link>

            <a href="#explore" className="secondary-btn">
              Explore skills →
            </a>
          </div>

          <div className="hero-trust">
            <div className="avatar-stack">
              <span>👩🏻</span>
              <span>👨🏽</span>
              <span>👩🏾</span>
              <span>👨🏻</span>
            </div>

            <p>
              <strong>Learn together.</strong>
              <br />
              Grow together.
            </p>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="floating-card card-top">
            <span className="card-emoji">🎨</span>
            <div>
              <strong>Graphic Design</strong>
              <p>Can teach</p>
            </div>
            <span className="match-tag">+ Match</span>
          </div>

          <div className="main-visual-card">
            <div className="visual-icon">🤝</div>
            <h3>Skills connect us.</h3>
            <p>Knowledge grows when shared.</p>

            <div className="skill-pills">
              <span>Design</span>
              <span>Coding</span>
              <span>Communication</span>
            </div>
          </div>

          <div className="floating-card card-bottom">
            <span className="card-emoji">💻</span>
            <div>
              <strong>C++ Programming</strong>
              <p>Wants to learn</p>
            </div>
            <span className="match-tag">Matched!</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div>
          <h2>01</h2>
          <p>Share your skills</p>
        </div>

        <div>
          <h2>02</h2>
          <p>Find your match</p>
        </div>

        <div>
          <h2>03</h2>
          <p>Learn & grow</p>
        </div>

        <div className="stats-note">
          <span>✦</span>
          <p>Learning is better together.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-label">
            SIMPLE. SOCIAL. SMART.
          </span>

          <h2>
            Learning has never
            <br />
            been this <span>easy.</span>
          </h2>

          <p>
            Three simple steps to start your skill exchange journey.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-icon purple">✍️</div>
            <h3>Create your profile</h3>
            <p>
              Tell us what you're good at and what
              you'd love to learn next.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-icon pink">🔍</div>
            <h3>Find your skill match</h3>
            <p>
              Discover learners who have the skills
              you're looking for.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-icon yellow">🚀</div>
            <h3>Start exchanging</h3>
            <p>
              Connect, teach, learn, and grow
              together with your new match.
            </p>
          </div>
        </div>
      </section>

      {/* Explore Skills */}
      <section className="explore-section" id="explore">
        <div className="explore-heading">
          <div>
            <span className="section-label">
              DISCOVER SOMETHING NEW
            </span>

            <h2>
              Skills worth <span>sharing.</span>
            </h2>
          </div>

          <a href="#explore" className="secondary-btn">
            Explore all skills →
          </a>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <span>💻</span>
            <h3>Technology</h3>
            <p>Coding, Web Development, AI</p>
          </div>

          <div className="category-card">
            <span>🎨</span>
            <h3>Creative Arts</h3>
            <p>Design, Photography, Editing</p>
          </div>

          <div className="category-card">
            <span>🗣️</span>
            <h3>Communication</h3>
            <p>Public Speaking, Writing</p>
          </div>

          <div className="category-card">
            <span>📈</span>
            <h3>Business</h3>
            <p>Marketing, Finance, Leadership</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="about">
        <div>
          <span className="section-label">
            YOUR NEXT SKILL STARTS HERE
          </span>

          <h2>
            Know something?
            <br />
            <span>Share it.</span>
          </h2>

          <p>
            Join a community where everyone has something
            to teach and something to learn.
          </p>
        </div>

        <Link to="/signup" className="cta-button">
          Join the community ↗
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <Link to="/" className="logo">
          <span className="logo-icon">S</span>
          Skill<span>Swap</span>
        </Link>

        <p>Learn One, Teach One. © 2026 SkillSwap.</p>

        <p>Made for curious minds ✦</p>
      </footer>
    </div>
  )
}

export default App
