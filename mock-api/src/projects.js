const { v4: uuidv4 } = require('uuid')
const { projects, tasks } = require('./db')

function getUserProjects(userId) {
  const owned = projects.filter(p => p.owner_id === userId)
  const hasTasks = projects.filter(p =>
    tasks.some(t => t.project_id === p.id && t.assignee_id === userId)
  )
  const combined = [...owned, ...hasTasks]

  return combined.filter((p, index, self) =>
    index === self.findIndex(t => t.id === p.id)
  )
}

function listProjects(req, res) {
  const userProjects = getUserProjects(req.user.user_id)
  res.json({ projects: userProjects })
}

// ✅ FIXED CREATE
function createProject(req, res) {
  const { name, description, techStack, liveUrl, repoUrl } = req.body

  if (!name) {
    return res.status(400).json({
      error: 'validation failed',
      fields: { name: 'is required' }
    })
  }

  const project = {
    id: uuidv4(),
    name,
    description: description || null,

    // ✅ ADD THESE
    techStack: Array.isArray(techStack) ? techStack : [],
    liveUrl: liveUrl || "",
    repoUrl: repoUrl || "",

    owner_id: req.user.user_id,
    created_at: new Date().toISOString(),
  }

  projects.push(project)

  res.status(201).json(project)
}

function getProject(req, res) {
  const project = projects.find(p => p.id === req.params.id)

  if (!project) {
    return res.status(404).json({ error: 'not found' })
  }

  const projectTasks = tasks.filter(t => t.project_id === project.id)

  res.json({
    ...project,
    tasks: projectTasks
  })
}

// ✅ FIXED UPDATE
function updateProject(req, res) {
  const project = projects.find(p => p.id === req.params.id)

  if (!project) {
    return res.status(404).json({ error: 'not found' })
  }

  if (project.owner_id !== req.user.user_id) {
    return res.status(403).json({ error: 'forbidden' })
  }

  const { name, description, techStack, liveUrl, repoUrl } = req.body

  if (name !== undefined) project.name = name
  if (description !== undefined) project.description = description

  // ✅ ADD THESE
  if (techStack !== undefined) {
    project.techStack = Array.isArray(techStack) ? techStack : []
  }

  if (liveUrl !== undefined) project.liveUrl = liveUrl
  if (repoUrl !== undefined) project.repoUrl = repoUrl

  res.json(project)
}

function deleteProject(req, res) {
  const projectIndex = projects.findIndex(p => p.id === req.params.id)

  if (projectIndex === -1) {
    return res.status(404).json({ error: 'not found' })
  }

  const project = projects[projectIndex]

  if (project.owner_id !== req.user.user_id) {
    return res.status(403).json({ error: 'forbidden' })
  }

  projects.splice(projectIndex, 1)

  // delete related tasks
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].project_id === req.params.id) {
      tasks.splice(i, 1)
    }
  }

  res.status(204).send()
}

module.exports = {
  listProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject,
  getUserProjects
}