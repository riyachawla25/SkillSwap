const crypto = require('node:crypto')

function createToken(userId, secret, ttlSeconds = 60 * 60 * 24 * 7, now = Date.now()) {
  if (!secret) throw new Error('A token secret is required.')
  const payload = Buffer.from(JSON.stringify({
    sub: String(userId),
    exp: Math.floor(now / 1000) + ttlSeconds
  })).toString('base64url')
  const signature = crypto.createHmac('sha256', secret).update(payload).digest('base64url')
  return `${payload}.${signature}`
}

function verifyToken(token, secret, now = Date.now()) {
  if (!secret || typeof token !== 'string') return null
  const [payload, signature, extra] = token.split('.')
  if (!payload || !signature || extra !== undefined) return null

  const expected = crypto.createHmac('sha256', secret).update(payload).digest()
  const received = Buffer.from(signature, 'base64url')
  if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) return null

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString())
    return typeof decoded.sub === 'string' && decoded.exp > Math.floor(now / 1000) ? decoded.sub : null
  } catch {
    return null
  }
}

module.exports = { createToken, verifyToken }
