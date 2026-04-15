const { v4: uuidv4 } = require('uuid')
const { tasks, projects } = require('./db')

function listTasks(req, res) {
  const projectId = req.params.id
  const project = projects.find(p => p.id === projectId)
  if (!project) {
    return res.status(404).json({ error: 'not found' })
  }

  let filtered = tasks.filter(t => t.project_id === projectId)

  const { status, assignee } = req.query
  if (status) {
    filtered = filtered.filter(t => t.status === status)
  }
  if (assignee) {
    filtered = filtered.filter(t => t.assignee_id === assignee)
  }

  res.json({ tasks: filtered })
}

function createTask(req, res) {
  const projectId = req.params.id
  const project = projects.find(p => p.id === projectId)
  if (!project) {
    return res.status(404).json({ error: 'not found' })
  }

  const { title, description, priority, assignee_id, due_date } = req.body
  if (!title) {
    return res.status(400).json({ error: 'validation failed', fields: { title: 'is required' } })
  }

  const task = {
    id: uuidv4(),
    title,
    description: description || null,
    status: 'todo',
    priority: priority || 'medium',
    project_id: projectId,
    assignee_id: assignee_id || null,
    due_date: due_date || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  tasks.push(task)
  res.status(201).json(task)
}

function updateTask(req, res) {
  const task = tasks.find(t => t.id === req.params.id)
  if (!task) {
    return res.status(404).json({ error: 'not found' })
  }

  const { title, description, status, priority, assignee_id, due_date } = req.body
  if (title !== undefined) task.title = title
  if (description !== undefined) task.description = description
  if (status !== undefined) task.status = status
  if (priority !== undefined) task.priority = priority
  if (assignee_id !== undefined) task.assignee_id = assignee_id
  if (due_date !== undefined) task.due_date = due_date
  task.updated_at = new Date().toISOString()

  res.json(task)
}

function deleteTask(req, res) {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id)
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'not found' })
  }

  const task = tasks[taskIndex]
  const project = projects.find(p => p.id === task.project_id)
  const isOwner = project && project.owner_id === req.user.user_id
  const isCreator = task.assignee_id === req.user.user_id

  if (!isOwner && !isCreator) {
    return res.status(403).json({ error: 'forbidden' })
  }

  tasks.splice(taskIndex, 1)
  res.status(204).send()
}

module.exports = { listTasks, createTask, updateTask, deleteTask }