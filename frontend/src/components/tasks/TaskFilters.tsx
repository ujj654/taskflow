import Select from "@/components/ui/Select";
import type { User } from "@/types";
import { Filter } from "lucide-react";

interface TaskFiltersProps {
  statusFilter: string; setStatusFilter: (v: string) => void;
  assigneeFilter: string; setAssigneeFilter: (v: string) => void;
  viewMode: "list" | "kanban"; setViewMode: (v: "list" | "kanban") => void;
  users: User[];
}

export default function TaskFilters({ statusFilter, setStatusFilter, assigneeFilter, setAssigneeFilter, viewMode, setViewMode, users }: TaskFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
        <Filter size={14} /> Filters:
      </div>
      <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="!py-1.5 !text-xs w-36">
        <option value="">All statuses</option>
        <option value="todo">To Do</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </Select>
      <Select value={assigneeFilter} onChange={e => setAssigneeFilter(e.target.value)} className="!py-1.5 !text-xs w-40">
        <option value="">All assignees</option>
        {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
      </Select>
      <div className="ml-auto flex rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
        {(["list", "kanban"] as const).map(m => (
          <button key={m} onClick={() => setViewMode(m)} className={`px-3 py-1.5 text-xs font-medium transition-colors capitalize ${viewMode === m ? "bg-brand-500 text-white" : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}