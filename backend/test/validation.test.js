const test = require('node:test')
const assert = require('node:assert/strict')
const { validateSignup, validateSkill, escapeRegex } = require('../utils/validation')

test('accepts a valid account registration', () => {
  assert.equal(validateSignup({ name: 'Riya', email: 'riya@example.com', password: 'safePass123' }), null)
})
test('requires a name during signup', () => assert.equal(validateSignup({ email: 'riya@example.com', password: 'safePass123' }), 'Please fill in all fields.'))
test('requires an email during signup', () => assert.equal(validateSignup({ name: 'Riya', password: 'safePass123' }), 'Please fill in all fields.'))
test('requires a password during signup', () => assert.equal(validateSignup({ name: 'Riya', email: 'riya@example.com' }), 'Please fill in all fields.'))
test('rejects malformed email formats', () => { for (const email of ['riya.example.com', 'riya@', 'riya@@example.com']) assert.match(validateSignup({ name: 'Riya', email, password: 'safePass123' }), /valid name and email/) })
test('rejects email addresses containing whitespace', () => assert.match(validateSignup({ name: 'Riya', email: 'ri ya@example.com', password: 'safePass123' }), /valid name and email/))
test('rejects passwords shorter than eight characters', () => assert.match(validateSignup({ name: 'Riya', email: 'riya@example.com', password: '1234567' }), /at least 8 characters/))
test('accepts an eight-character password', () => assert.equal(validateSignup({ name: 'Riya', email: 'riya@example.com', password: '12345678' }), null))
