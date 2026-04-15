import TaskCard from "./TaskCard";
import type { Task } from "@/types";
import { cn } from "@/lib/utils";

const COLUMNS: { key: Task["status"]; label: string; color: string; accent: string }[] = [
  { key: "todo", label: "To Do", color: "border-slate-300 dark:border-slate-700", accent: "bg-slate-100 dark:bg-slate-800" },
  { key: "in_progress", label: "In Progress", color: "border-amber-300 dark:border-amber-800", accent: "bg-amber-50 dark:bg-amber-950/30" },
  { key: "done", label: "Done", color: "border-emerald-300 dark:border-emerald-800", accent: "bg-emerald-50 dark:bg-emerald-950/30" },
];

interface KanbanBoardProps {
  tasks: Task[];
  onEdit: (t: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
}

export default function KanbanBoard({ tasks, onEdit, onDelete, onStatusChange }: KanbanBoardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {COLUMNS.map(col => {
        const colTasks = tasks.filter(t => t.status === col.key);
        return (
          <div key={col.key} className={cn("rounded-2xl border-2 p-4 min-h-64", col.color, col.accent)}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">{col.label}</h3>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                {colTasks.length}
              </span>
            </div>
            <div className="space-y-2.5">
              {colTasks.map(task => (
                <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} onStatusChange={onStatusChange} compact />
              ))}
              {colTasks.length === 0 && (
                <div className="text-center py-8 text-xs text-slate-400 dark:text-slate-600">No tasks</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}