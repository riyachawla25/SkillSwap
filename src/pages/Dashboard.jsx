import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, clearAuth, readAuth } from '../lib/api'
import '../dashboard.css'

const categories = ['Technology', 'Creative Arts', 'Communication', 'Business', 'Lifestyle']
const levels = ['Any level', 'Beginner', 'Intermediate', 'Advanced']

function skillQuery(type, category, query) {
  const params = new URLSearchParams()
  if (type !== 'all') params.set('type', type)
  if (category !== 'All') params.set('category', category)
  if (query.trim()) params.set('q', query.trim())
  return params
}

function Dashboard() {
  const [auth] = useState(() => readAuth())
  const [skills, setSkills] = useState([])
  const [type, setType] = useState('all')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [form, setForm] = useState({ title: '', description: '', category: 'Technology', type: 'offer', level: 'Any level' })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (!auth?.token) {
      navigate('/login', { replace: true })
      return
    }

    let cancelled = false
    api(`/api/skills?${skillQuery(type, category, query)}`)
      .then((data) => {
        if (!cancelled) {
          setSkills(data.skills)
          setMessage('')
        }
      })
      .catch((error) => {
        if (!cancelled) setMessage(error.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [auth, category, navigate, query, type])

  const ownCount = useMemo(() => skills.filter((skill) => skill.user?._id === auth?.user?.id).length, [skills, auth])

  const handleCreate = async (event) => {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      await api('/api/skills', { method: 'POST', body: JSON.stringify(form) })
      setForm((current) => ({ ...current, title: '', description: '' }))
      setMessage('Your post is live. Thanks for sharing!')
      const data = await api(`/api/skills?${skillQuery(type, category, query)}`)
      setSkills(data.skills)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await api(`/api/skills/${id}`, { method: 'DELETE' })
      setSkills((current) => current.filter((skill) => skill._id !== id))
    } catch (error) {
      setMessage(error.message)
    }
  }

  const handleLogout = () => {
    clearAuth()
    navigate('/')
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-nav">
        <Link to="/" className="logo"><span className="logo-icon">S</span>Skill<span>Swap</span></Link>
        <div className="dashboard-user"><span>Hi, {auth?.user?.name?.split(' ')[0] || 'learner'}</span><button type="button" onClick={handleLogout}>Log out</button></div>
      </header>

      <section className="dashboard-hero">
        <div>
          <p className="section-label">YOUR COMMUNITY BOARD</p>
          <h1>Learn something.<br /><span>Teach something.</span></h1>
          <p className="dashboard-intro">Post a skill you can share or find someone who can teach you. Every exchange starts with a conversation.</p>
        </div>
        <div className="dashboard-stats"><strong>{skills.length}</strong><span>community posts</span><strong>{ownCount}</strong><span>your posts in this view</span></div>
      </section>

      <div className="dashboard-layout">
        <section className="post-panel">
          <div className="panel-heading"><span className="panel-icon">✦</span><div><h2>Post a skill</h2><p>What can you offer, or what do you want to learn?</p></div></div>
          <form onSubmit={handleCreate} className="skill-form">
            <label htmlFor="skill-title">Skill title</label>
            <input id="skill-title" maxLength="80" placeholder="e.g. Beginner guitar lessons" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
            <label htmlFor="skill-description">A little more detail</label>
            <textarea id="skill-description" maxLength="500" rows="4" placeholder="Share what you know or what you hope to learn..." value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
            <div className="form-row">
              <div><label htmlFor="skill-kind">I want to</label><select id="skill-kind" value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}><option value="offer">Teach a skill</option><option value="learn">Learn a skill</option></select></div>
              <div><label htmlFor="skill-category">Category</label><select id="skill-category" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
            </div>
            <label htmlFor="skill-level">Experience level</label>
            <select id="skill-level" value={form.level} onChange={(event) => setForm({ ...form, level: event.target.value })}>{levels.map((item) => <option key={item}>{item}</option>)}</select>
            {message && <p className="dashboard-message" role="status">{message}</p>}
            <button type="submit" className="primary-btn post-button" disabled={saving}>{saving ? 'Posting...' : 'Share with the community →'}</button>
          </form>
        </section>

        <section className="board-panel">
          <div className="board-heading"><div><p className="section-label">FIND YOUR NEXT EXCHANGE</p><h2>Community skills</h2></div><span className="live-dot">Live board</span></div>
          <div className="board-filters">
            <input aria-label="Search skills" type="search" placeholder="Search skills, topics..." value={query} onChange={(event) => setQuery(event.target.value)} />
            <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
          </div>
          <div className="board-tabs" role="tablist" aria-label="Skill post type">
            {[['all', 'Everything'], ['offer', 'People teaching'], ['learn', 'People learning']].map(([value, label]) => <button role="tab" aria-selected={type === value} className={type === value ? 'active' : ''} key={value} onClick={() => setType(value)}>{label}</button>)}
          </div>
          {loading ? <div className="empty-board">Loading the community board...</div> : skills.length === 0 ? <div className="empty-board"><span>🌱</span><h3>No posts match yet</h3><p>Try a different search or add the first post in this category.</p></div> : <div className="skill-list">{skills.map((skill) => {
            const own = skill.user?._id === auth?.user?.id
            return <article className="skill-card" key={skill._id}>
              <div className="skill-card-top"><span className={`skill-type ${skill.type}`}>{skill.type === 'offer' ? 'Can teach' : 'Wants to learn'}</span><span className="skill-category">{skill.category}</span></div>
              <h3>{skill.title}</h3><p className="skill-description">{skill.description}</p>
              <div className="skill-card-foot"><div><strong>{skill.user?.name || 'Community member'}</strong><span>{skill.level} · {new Date(skill.createdAt).toLocaleDateString()}</span></div>{own ? <button className="delete-skill" onClick={() => handleDelete(skill._id)}>Delete post</button> : <a className="contact-skill" href={`mailto:${skill.user?.email || ''}?subject=${encodeURIComponent(`SkillSwap: ${skill.title}`)}`}>Connect ↗</a>}</div>
            </article>
          })}</div>}
        </section>
      </div>
      <footer className="dashboard-footer"><Link to="/">SkillSwap</Link><span>Learn One, Teach One.</span></footer>
    </main>
  )
}

export default Dashboard
