const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-jwt-key-change-me'

function generateToken(user) {
  return jwt.sign(
    { user_id: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '24h' }
  )
}

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'unauthorized' })
  }

  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ error: 'unauthorized' })
  }
}

module.exports = { generateToken, verifyToken }