import { Calendar, Trash2, Edit, User2, AlertCircle } from "lucide-react";
import { cn, formatDate, getInitials, isPastDue } from "@/lib/utils";
import type { Task } from "@/types";

const STATUS_CONFIG = {
  todo: { label: "To Do", className: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400" },
  in_progress: { label: "In Progress", className: "bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400" },
  done: { label: "Done", className: "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400" },
};

const PRIORITY_CONFIG = {
  low: { dot: "bg-slate-400", label: "Low" },
  medium: { dot: "bg-amber-400", label: "Medium" },
  high: { dot: "bg-red-500", label: "High" },
};

interface TaskCardProps {
  task: Task;
  onEdit: (t: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task["status"]) => void;
  compact?: boolean;
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange, compact }: TaskCardProps) {
  const status = STATUS_CONFIG[task.status];
  const priority = PRIORITY_CONFIG[task.priority];
  const pastDue = isPastDue(task.due_date) && task.status !== "done";

  return (
    <div className={cn(
      "group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800",
      "hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-sm transition-all duration-150",
      compact ? "p-3" : "p-4"
    )}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => {
            const next: Task["status"] = task.status === "todo" ? "in_progress" : task.status === "in_progress" ? "done" : "todo";
            onStatusChange(task.id, next);
          }}
          className={cn("mt-0.5 w-4 h-4 rounded border-2 shrink-0 transition-colors",
            task.status === "done" ? "bg-emerald-500 border-emerald-500" : "border-slate-300 dark:border-slate-600 hover:border-brand-400"
          )}
          title="Cycle status"
        >
          {task.status === "done" && <svg viewBox="0 0 16 16" fill="white" className="w-full h-full"><path d="M3 8l3 3 7-7" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>}
        </button>

        <div className="flex-1 min-w-0">
          <p className={cn("text-sm font-medium text-slate-900 dark:text-white leading-snug", task.status === "done" && "line-through text-slate-400 dark:text-slate-500")}>
            {task.title}
          </p>
          {!compact && task.description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{task.description}</p>
          )}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", status.className)}>{status.label}</span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <span className={cn("w-1.5 h-1.5 rounded-full", priority.dot)} />{priority.label}
            </span>
            {task.due_date && (
              <span className={cn("flex items-center gap-1 text-xs", pastDue ? "text-red-500" : "text-slate-400")}>
                {pastDue && <AlertCircle size={10} />}<Calendar size={10} />{formatDate(task.due_date)}
              </span>
            )}
            {task.assignee && (
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center text-white text-[9px] font-bold">
                  {getInitials(task.assignee.name)}
                </div>
                {task.assignee.name}
              </span>
            )}
            {!task.assignee && <span className="flex items-center gap-1 text-xs text-slate-400"><User2 size={10} /> Unassigned</span>}
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button onClick={() => onEdit(task)} className="p-1.5 rounded-lg text-slate-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-950/20 transition-colors"><Edit size={13} /></button>
          <button onClick={() => onDelete(task.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"><Trash2 size={13} /></button>
        </div>
      </div>
    </div>
  );
}