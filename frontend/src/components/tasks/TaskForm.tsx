import { useState } from "react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import type { Task, User } from "@/types";

interface TaskFormProps {
  initial?: Partial<Task>;
  users: User[];
  onSubmit: (d: Partial<Task> & { title: string }) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
}

export default function TaskForm({ initial, users, onSubmit, onCancel, submitLabel = "Create Task" }: TaskFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [status, setStatus] = useState<Task["status"]>(initial?.status ?? "todo");
  const [priority, setPriority] = useState<Task["priority"]>(initial?.priority ?? "medium");
  const [assigneeId, setAssigneeId] = useState(initial?.assignee_id ?? "");
  const [dueDate, setDueDate] = useState(initial?.due_date ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = "Title is required";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
        status, priority,
        assignee_id: assigneeId || null,
        due_date: dueDate || null,
      });
    } catch (err: any) {
      setErrors(err?.response?.data?.fields || {});
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Title *" value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" error={errors.title} autoFocus />

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} rows={2}
          placeholder="Add more details... (optional)"
          className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none transition-colors"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Select label="Status" value={status} onChange={e => setStatus(e.target.value as Task["status"])}>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </Select>
        <Select label="Priority" value={priority} onChange={e => setPriority(e.target.value as Task["priority"])}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Select label="Assignee" value={assigneeId} onChange={e => setAssigneeId(e.target.value)}>
          <option value="">Unassigned</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </Select>
        <Input label="Due Date" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">Cancel</Button>
        <Button type="submit" loading={loading} className="flex-1">{submitLabel}</Button>
      </div>
    </form>
  );
}