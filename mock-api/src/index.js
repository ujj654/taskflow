require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { seed } = require('./db')
const { register, login } = require('./auth')
const { listProjects, createProject, getProject, updateProject, deleteProject } = require('./projects')
const { listTasks, createTask, updateTask, deleteTask } = require('./tasks')
const { verifyToken } = require('./middleware')

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// Public routes
app.post('/auth/register', register)
app.post('/auth/login', login)

// Protected routes
app.use(verifyToken)

// Projects
app.get('/projects', listProjects)
app.post('/projects', createProject)
app.get('/projects/:id', getProject)
app.patch('/projects/:id', updateProject)
app.delete('/projects/:id', deleteProject)

// Tasks
app.get('/projects/:id/tasks', listTasks)
app.post('/projects/:id/tasks', createTask)
app.patch('/tasks/:id', updateTask)
app.delete('/tasks/:id', deleteTask)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'not found' })
})

// Error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'internal server error' })
})

async function start() {
  await seed()
  app.listen(PORT, () => {
    console.log(`Mock API running on http://localhost:${PORT}`)
  })
}

start()