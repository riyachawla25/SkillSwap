const path = require('node:path')
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config({ path: path.join(__dirname, '.env') })

const User = require('./models/User')
const Skill = require('./models/Skill')
const { createToken, verifyToken } = require('./utils/tokens')
const { validateSignup, validateSkill, escapeRegex } = require('./utils/validation')

const app = express()
const PORT = Number(process.env.PORT) || 5000
const TOKEN_SECRET = process.env.TOKEN_SECRET || 'skillswap-local-development-secret'

app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }))
app.use(express.json({ limit: '20kb' }))

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      success: false,
      message: 'Database is unavailable. Check the MongoDB connection and try again.'
    })
  }
  next()
}

async function requireAuth(req, res, next) {
  const userId = verifyToken(req.get('authorization')?.replace(/^Bearer\s+/i, ''), TOKEN_SECRET)
  if (!userId) {
    return res.status(401).json({ success: false, message: 'Please log in to continue.' })
  }

  try {
    const user = await User.findById(userId).select('name email')
    if (!user) return res.status(401).json({ success: false, message: 'Account not found. Please log in again.' })
    req.user = user
    next()
  } catch (error) {
    next(error)
  }
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email }
}

app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1
  res.status(connected ? 200 : 503).json({
    success: connected,
    database: connected ? 'connected' : 'unavailable',
    message: connected
      ? 'SkillSwap API and database are healthy.'
      : 'API is running, but MongoDB is unavailable.'
  })
})

app.post('/api/auth/signup', requireDatabase, async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim()
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = String(req.body.password || '')
    const validationError = validateSignup({ name, email, password })
    if (validationError) return res.status(400).json({ success: false, message: validationError })

    const existing = await User.findOne({ email })
    if (existing) return res.status(409).json({ success: false, message: 'Email is already registered.' })

    const passwordHash = await require('bcryptjs').hash(password, 12)
    const user = await User.create({ name, email, password: passwordHash })
    res.status(201).json({ success: true, message: 'Account created. Welcome to SkillSwap!', user: publicUser(user), token: createToken(user._id, TOKEN_SECRET) })
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: 'Email is already registered.' })
    next(error)
  }
})

app.post('/api/auth/login', requireDatabase, async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = String(req.body.password || '')
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please enter your email and password.' })
    }

    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await require('bcryptjs').compare(password, user.password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' })
    }

    res.json({ success: true, message: 'Login successful!', user: publicUser(user), token: createToken(user._id, TOKEN_SECRET) })
  } catch (error) {
    next(error)
  }
})

app.get('/api/skills', requireDatabase, async (req, res, next) => {
  try {
    const filter = {}
    if (['offer', 'learn'].includes(req.query.type)) filter.type = req.query.type
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category
    if (req.query.q) {
      const safeQuery = escapeRegex(String(req.query.q).trim().slice(0, 80))
      filter.$or = [
        { title: { $regex: safeQuery, $options: 'i' } },
        { description: { $regex: safeQuery, $options: 'i' } },
        { category: { $regex: safeQuery, $options: 'i' } }
      ]
    }

    const skills = await Skill.find(filter)
      .sort({ createdAt: -1 })
      .limit(100)
      .populate('user', 'name email')
    res.json({ success: true, skills })
  } catch (error) {
    next(error)
  }
})

app.post('/api/skills', requireDatabase, requireAuth, async (req, res, next) => {
  try {
    const title = String(req.body.title || '').trim()
    const description = String(req.body.description || '').trim()
    const category = String(req.body.category || '').trim()
    const type = String(req.body.type || '')
    const level = String(req.body.level || 'Any level')
    const validationError = validateSkill({ title, description, category, type, level })
    if (validationError) return res.status(400).json({ success: false, message: validationError })

    const skill = await Skill.create({ title, description, category, type, level, user: req.user._id })
    await skill.populate('user', 'name email')
    res.status(201).json({ success: true, skill })
  } catch (error) {
    next(error)
  }
})

app.delete('/api/skills/:id', requireDatabase, requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid skill id.' })
    }
    const skill = await Skill.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    if (!skill) return res.status(404).json({ success: false, message: 'Skill not found or you do not own it.' })
    res.json({ success: true, message: 'Skill post deleted.' })
  } catch (error) {
    next(error)
  }
})

const distPath = path.resolve(__dirname, '../dist')
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(distPath))
  app.get('*path', (req, res) => res.sendFile(path.join(distPath, 'index.html')))
}

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' })
})

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.path}:`, error.message)
  if (res.headersSent) return next(error)
  res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' })
})

app.listen(PORT, () => {
  console.log(`SkillSwap server is running on port ${PORT}`)
})

if (!process.env.MONGODB_URI) {
  console.error('MongoDB connection failed: MONGODB_URI is not configured.')
} else {
  mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 })
    .then(() => console.log('MongoDB connected successfully!'))
    .catch((error) => console.error('MongoDB connection failed:', error.message))
}
