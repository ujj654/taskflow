const bcrypt = require('bcryptjs')
const { v4: uuidv4 } = require('uuid')
const { users } = require('./db')
const { generateToken } = require('./middleware')

async function register(req, res) {
  const { name, email, password } = req.body

  const errors = {}
  if (!name) errors.name = 'is required'
  if (!email) errors.email = 'is required'
  if (!password) errors.password = 'is required'
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'validation failed', fields: errors })
  }

  const existingUser = users.find(u => u.email === email)
  if (existingUser) {
    return res.status(400).json({ error: 'validation failed', fields: { email: 'already exists' } })
  }

  const hashedPassword = await bcrypt.hash(password, 12)
  const user = {
    id: uuidv4(),
    name,
    email,
    password: hashedPassword,
    created_at: new Date().toISOString(),
  }
  users.push(user)

  const token = generateToken(user)
  res.status(201).json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  })
}

async function login(req, res) {
  const { email, password } = req.body

  const errors = {}
  if (!email) errors.email = 'is required'
  if (!password) errors.password = 'is required'
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'validation failed', fields: errors })
  }

  const user = users.find(u => u.email === email)
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  const token = generateToken(user)
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  })
}

module.exports = { register, login }