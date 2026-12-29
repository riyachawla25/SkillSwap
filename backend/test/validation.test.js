const test = require('node:test')
const assert = require('node:assert/strict')
const { validateSignup, validateSkill, escapeRegex } = require('../utils/validation')

test('accepts a valid account registration', () => {
  assert.equal(validateSignup({ name: 'Riya', email: 'riya@example.com', password: 'safePass123' }), null)
})
