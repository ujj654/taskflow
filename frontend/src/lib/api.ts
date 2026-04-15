import axios from "axios";
import type { User, Project, ProjectWithTasks, Task, ProjectStats } from "@/types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000"
});

// 🔐 Attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("tf_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 🔐 Handle auth error
api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("tf_token");
      localStorage.removeItem("tf_user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export const authApi = {
  login: (d: { email: string; password: string }) =>
    api.post<{ token: string; user: User }>("/auth/login", d).then(r => r.data),

  register: (d: { name: string; email: string; password: string }) =>
    api.post<{ token: string; user: User }>("/auth/register", d).then(r => r.data),
};

// ✅ FIXED PROJECT API
export const projectsApi = {
  list: () =>
    api.get<{ projects: Project[] }>("/projects").then(r => r.data.projects),

  get: (id: string) =>
    api.get<ProjectWithTasks>(`/projects/${id}`).then(r => r.data),

  // ✅ FIXED CREATE
  create: (d: {
    name: string;
    description?: string;
    techStack?: string[];
    liveUrl?: string;
    repoUrl?: string;
  }) =>
    api.post<Project>("/projects", d).then(r => r.data),

  // ✅ FIXED UPDATE
  update: (id: string, d: {
    name?: string;
    description?: string;
    techStack?: string[];
    liveUrl?: string;
    repoUrl?: string;
  }) =>
    api.patch<Project>(`/projects/${id}`, d).then(r => r.data),

  delete: (id: string) =>
    api.delete(`/projects/${id}`),

  stats: (id: string) =>
    api.get<ProjectStats>(`/projects/${id}/stats`).then(r => r.data),
};

export const tasksApi = {
  list: (projectId: string, filters?: { status?: string; assignee?: string }) =>
    api.get<{ tasks: Task[] }>(`/projects/${projectId}/tasks`, { params: filters })
      .then(r => r.data.tasks),

  create: (projectId: string, d: Partial<Task> & { title: string }) =>
    api.post<Task>(`/projects/${projectId}/tasks`, d).then(r => r.data),

  update: (id: string, d: Partial<Task>) =>
    api.patch<Task>(`/tasks/${id}`, d).then(r => r.data),

  delete: (id: string) =>
    api.delete(`/tasks/${id}`),
};

export const usersApi = {
  list: () =>
    api.get<{ users: User[] }>("/users").then(r => r.data.users),
};