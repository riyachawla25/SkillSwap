import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, saveAuth } from '../lib/api'
import '../auth.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    try {
      const data = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim().toLowerCase(), password })
      })
      saveAuth({ user: data.user, token: data.token }, rememberMe)
      setMessage(data.message || 'Login successful!')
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
          <h1>Welcome back!</h1>
          <p>Continue your learning journey with SkillSwap.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email Address</label>
          <input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <div className="auth-options">
            <label className="remember"><input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} /> Remember me</label>
            <Link to="/signup">Need an account?</Link>
          </div>
          {message && <p className={`form-message ${messageType}`} role="status">{message}</p>}
          <button type="submit" className="auth-submit" disabled={loading}>{loading ? 'Logging in...' : 'Log in →'}</button>
        </form>
        <p className="auth-switch">Don&apos;t have an account? <Link to="/signup">Sign up</Link></p>
        <Link to="/" className="back-home">← Back to Home</Link>
      </div>
    </div>
  )
}

export default Login
