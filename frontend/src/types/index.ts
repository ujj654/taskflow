export interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface Project {
  id: string;
  name: string;
  description: string | null;


  techStack: string[] | null;   
  liveUrl: string | null;       
  repoUrl: string | null;       

  owner_id: string;
  created_at: string;
}

export type TaskStatus = "todo" | "in_progress" | "done";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description: string | null;

  status: TaskStatus;
  priority: TaskPriority;

  project_id: string;
  assignee_id: string | null;

  assignee?: {
    id: string;
    name: string;
    email: string;
  } | null;

  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectWithTasks extends Project {
  tasks: Task[];
}

export interface ProjectStats {
  total: number;

  by_status: {
    todo: number;
    in_progress: number;
    done: number;
  };

  by_assignee: {
    assignee_id: string;
    name: string;
    count: number;
  }[];
}