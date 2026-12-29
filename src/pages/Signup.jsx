import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, saveAuth } from '../lib/api'
import '../auth.css'

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (password !== confirmPassword) {
      setMessage('Passwords do not match. Please try again.')
      setMessageType('error')
      return
    }

    setLoading(true)
    setMessage('')
    try {
      const data = await api('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ name, email: email.trim().toLowerCase(), password })
      })
      saveAuth({ user: data.user, token: data.token })
      setMessage(data.message || 'Account created!')
      setMessageType('success')
      setTimeout(() => navigate('/dashboard'), 500)
    } catch (error) {
      setMessage(error.message || 'Unable to connect to server. Please try again.')
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo"><span className="logo-icon">S</span>Skill<span>Swap</span></Link>
        <div className="auth-heading">
          <h1>Create your account ✨</h1>
          <p>Join a community where everyone can learn and teach.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="signup-name">Full Name</label>
          <input id="signup-name" type="text" autoComplete="name" maxLength="80" placeholder="Enter your full name" value={name} onChange={(event) => setName(event.target.value)} required />
          <label htmlFor="signup-email">Email Address</label>
          <input id="signup-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="signup-password">Password</label>
          <input id="signup-password" type="password" autoComplete="new-password" minLength="8" placeholder="At least 8 characters" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <label htmlFor="signup-confirm">Confirm Password</label>
          <input id="signup-confirm" type="password" autoComplete="new-password" minLength="8" placeholder="Re-enter your password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
          <label className="terms"><input type="checkbox" required /> I agree to the Terms &amp; Conditions</label>
          {message && <p className={`form-message ${messageType}`} role="status">{message}</p>}
          <button type="submit" className="auth-submit" disabled={loading}>{loading ? 'Creating account...' : 'Create account →'}</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
        <Link to="/" className="back-home">← Back to Home</Link>
      </div>
    </div>
  )
}

export default Signup
