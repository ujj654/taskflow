# TaskFlow - Frontend Engineer Assignment

## Overview

TaskFlow is a minimal task management system with authentication, projects, and tasks. This is the frontend implementation for the Frontend Engineer role, built against the mock API specification in Appendix A.

**Tech Stack:**
- React 18 with TypeScript
- Vite (build tool)
- React Router v6 for navigation
- Tailwind CSS for styling
- Zustand for auth state management
- React Query for server state & caching
- Axios for API calls

## Architecture Decisions

1. **Mock API Server**: Since this is a frontend-only role, I built a lightweight Express mock server that fully implements the Appendix A spec. It uses in-memory storage with JWT authentication and bcrypt password hashing.

2. **State Management**: 
   - Zustand for auth (persisted in localStorage)
   - React Query for server state (projects, tasks) - provides caching, background refetching, and optimistic updates

3. **Optimistic UI**: Task status changes update immediately in the UI and revert if the API call fails, creating a snappy user experience.

4. **Component Structure**: 
   - `components/ui/` - reusable primitive components
   - `components/layout/` - layout wrappers
   - `components/projects/` & `components/tasks/` - feature-specific components

5. **Trade-offs**:
   - No real database (mock API uses in-memory storage) - sufficient for frontend testing
   - No WebSocket real-time updates (would require backend changes)
   - Simple token storage (localStorage) - acceptable for demo

6. **What's intentionally left out**:
   - Pagination (would add if more time)
   - Dark mode toggle (bonus feature, time constraint)
   - Drag-and-drop (Kanban uses static columns without drag)

## Running Locally

Prerequisites: Docker and Docker Compose installed.

```bash
# Clone the repository
git clone https://github.com/ujj654/taskflow
cd taskflow-frontend

# Copy environment files
cp .env.example .env
cp frontend/.env.example frontend/.env
cp mock-api/.env.example mock-api/.env

# Build and run with Docker Compose
docker compose up --build

# Access the application
# Frontend: http://localhost:3000
# Mock API: http://localhost:4000