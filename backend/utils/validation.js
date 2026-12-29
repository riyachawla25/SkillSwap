const categories = ['Technology', 'Creative Arts', 'Communication', 'Business', 'Lifestyle']
const levels = ['Any level', 'Beginner', 'Intermediate', 'Advanced']

function validateSignup(input = {}) {
  const name = String(input.name || '').trim()
  const email = String(input.email || '').trim().toLowerCase()
  const password = String(input.password || '')

  if (!name || !email || !password) return 'Please fill in all fields.'
  if (name.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Enter a valid name and email address.'
  }
  if (password.length < 8) return 'Password must be at least 8 characters.'
  return null
}

function validateSkill(input = {}) {
  const title = String(input.title || '').trim()
  const description = String(input.description || '').trim()
  const category = String(input.category || '').trim()
  const type = String(input.type || '')
  const level = String(input.level || 'Any level')

  if (!title || !description || !category) return 'Add a title, category, and short description.'
  if (title.length > 80 || description.length > 500) return 'Title or description is too long.'
  if (!categories.includes(category)) return 'Choose a valid skill category.'
  if (!['offer', 'learn'].includes(type)) return 'Choose whether you can teach or want to learn this skill.'
  if (!levels.includes(level)) return 'Choose a valid experience level.'
  return null
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

module.exports = { categories, levels, validateSignup, validateSkill, escapeRegex }
