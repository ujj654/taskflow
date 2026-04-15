const { v4: uuidv4 } = require('uuid')
const bcrypt = require('bcryptjs')

// In-memory database
const users = []
const projects = []
const tasks = []

// Seed data
const seed = async () => {
  const hashedPassword = await bcrypt.hash('password123', 10)

  const testUser = {
    id: uuidv4(),
    name: 'Test User',
    email: 'test@example.com',
    password: hashedPassword,
    created_at: new Date().toISOString(),
  }

  users.push(testUser)

  // ✅ UPDATED PROJECT
  const testProject = {
    id: uuidv4(),
    name: 'Portfolio Website',
    description: 'Personal portfolio to showcase projects and skills',

    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://myportfolio.com',
    repoUrl: 'https://github.com/test/portfolio',

    owner_id: testUser.id,
    created_at: new Date().toISOString(),
  }

  projects.push(testProject)

  const sampleTasks = [
    {
      id: uuidv4(),
      title: 'Design homepage',
      description: 'Create wireframes and mockups for the homepage',
      status: 'in_progress',
      priority: 'high',
      project_id: testProject.id,
      assignee_id: testUser.id,
      due_date: '2026-04-20',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: uuidv4(),
      title: 'Implement authentication',
      description: 'Add login/register functionality',
      status: 'todo',
      priority: 'high',
      project_id: testProject.id,
      assignee_id: testUser.id,
      due_date: '2026-04-15',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: uuidv4(),
      title: 'Write documentation',
      description: 'Create README and API docs',
      status: 'todo',
      priority: 'medium',
      project_id: testProject.id,
      assignee_id: null,
      due_date: '2026-04-25',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ]

  tasks.push(...sampleTasks)
}

module.exports = { users, projects, tasks, seed }