import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, Plus, ListTodo, BarChart2, Edit, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import TaskCard from "@/components/tasks/TaskCard";
import TaskForm from "@/components/tasks/TaskForm";
import TaskFilters from "@/components/tasks/TaskFilters";
import KanbanBoard from "@/components/tasks/KanbanBoard";
import ProjectForm from "@/components/projects/ProjectForm";
import { useProject, useProjectStats, useUpdateProject, useDeleteProject } from "@/hooks/useProjects";
import { useCreateTask, useUpdateTask, useDeleteTask, useUsers } from "@/hooks/useTasks";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";
import type { Task } from "@/types";

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { data: project, isLoading } = useProject(id!);
  const { data: stats } = useProjectStats(id!);
  const { data: users = [] } = useUsers();

  const createTask = useCreateTask(id!);
  const updateTask = useUpdateTask(id!);
  const deleteTask = useDeleteTask(id!);
  const updateProject = useUpdateProject(id!);
  const deleteProject = useDeleteProject();

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [editProjectOpen, setEditProjectOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [statusFilter, setStatusFilter] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");

  const filteredTasks = useMemo(() => {
    if (!project?.tasks) return [];
    return project.tasks.filter(t => {
      if (statusFilter && t.status !== statusFilter) return false;
      if (assigneeFilter && t.assignee_id !== assigneeFilter) return false;
      return true;
    });
  }, [project?.tasks, statusFilter, assigneeFilter]);

  if (isLoading) return <Spinner />;
  if (!project) return <div className="max-w-7xl mx-auto px-6 py-8 text-slate-500">Project not found</div>;

  const isOwner = project.owner_id === user?.id;
  const pct = stats && stats.total > 0 ? Math.round((stats.by_status.done / stats.total) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-6">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 mb-4 transition-colors">
          <ChevronLeft size={16} /> Back to Projects
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white truncate">{project.name}</h1>
            {project.description && <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">{project.description}</p>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {isOwner && <>
              <Button variant="outline" size="sm" onClick={() => setEditProjectOpen(true)}><Edit size={14} /> Edit</Button>
              <Button variant="danger" size="sm" onClick={() => setDeleteConfirm(true)}><Trash2 size={14} /></Button>
            </>}
            <Button size="sm" onClick={() => setTaskModalOpen(true)}><Plus size={14} /> Add Task</Button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      {stats && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <BarChart2 size={16} className="text-brand-500" /> Progress
            </div>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">{pct}%</span>
          </div>
          <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
            <div className="h-full bg-gradient-to-r from-brand-500 to-accent-500 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
          </div>
          <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800">
            {[
              { label: "To Do", value: stats.by_status.todo, color: "text-slate-500" },
              { label: "In Progress", value: stats.by_status.in_progress, color: "text-amber-500" },
              { label: "Done", value: stats.by_status.done, color: "text-emerald-500" },
            ].map(s => (
              <div key={s.label} className="text-center px-4">
                <p className={`text-2xl font-bold font-mono ${s.color}`}>{s.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="mb-4">
        <TaskFilters statusFilter={statusFilter} setStatusFilter={setStatusFilter} assigneeFilter={assigneeFilter} setAssigneeFilter={setAssigneeFilter} viewMode={viewMode} setViewMode={setViewMode} users={users} />
      </div>

      {/* Tasks */}
      {filteredTasks.length === 0 ? (
        <EmptyState icon={ListTodo} title="No tasks yet" description="Break your project into tasks and start tracking progress." action={<Button onClick={() => setTaskModalOpen(true)}><Plus size={15} /> Add First Task</Button>} />
      ) : viewMode === "list" ? (
        <div className="space-y-2.5">
          {filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} onEdit={setEditTask} onDelete={(tid) => deleteTask.mutate(tid)} onStatusChange={(tid, status) => updateTask.mutate({ id: tid, status })} />
          ))}
        </div>
      ) : (
        <KanbanBoard tasks={filteredTasks} onEdit={setEditTask} onDelete={(tid) => deleteTask.mutate(tid)} onStatusChange={(tid, status) => updateTask.mutate({ id: tid, status })} />
      )}

      {/* Modals */}
      <Modal open={taskModalOpen} onClose={() => setTaskModalOpen(false)} title="New Task" size="lg">
        <TaskForm users={users} onSubmit={async (d) => { await createTask.mutateAsync(d); setTaskModalOpen(false); }} onCancel={() => setTaskModalOpen(false)} />
      </Modal>

      <Modal open={!!editTask} onClose={() => setEditTask(null)} title="Edit Task" size="lg">
        {editTask && (
          <TaskForm initial={editTask} users={users} submitLabel="Save Changes"
            onSubmit={async (d) => { await updateTask.mutateAsync({ id: editTask.id, ...d }); setEditTask(null); }}
            onCancel={() => setEditTask(null)} />
        )}
      </Modal>

      <Modal open={editProjectOpen} onClose={() => setEditProjectOpen(false)} title="Edit Project">
        <ProjectForm initial={project} submitLabel="Save Changes"
          onSubmit={async (d) => { await updateProject.mutateAsync(d); setEditProjectOpen(false); }}
          onCancel={() => setEditProjectOpen(false)} />
      </Modal>

      <Modal open={deleteConfirm} onClose={() => setDeleteConfirm(false)} title="Delete Project" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">Are you sure you want to delete <strong className="text-slate-900 dark:text-white">"{project.name}"</strong>? All tasks will be permanently deleted.</p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setDeleteConfirm(false)} className="flex-1">Cancel</Button>
            <Button variant="danger" onClick={async () => { await deleteProject.mutateAsync(id!); navigate("/projects"); }} className="flex-1">Delete</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}