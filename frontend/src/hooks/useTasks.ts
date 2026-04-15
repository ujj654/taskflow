import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksApi, usersApi } from "@/lib/api";
import { useToastStore } from "@/store/toast";
import type { Task } from "@/types";

export function useTasks(projectId: string, filters?: { status?: string; assignee?: string }) {
  return useQuery({
    queryKey: ["tasks", projectId, filters],
    queryFn: () => tasksApi.list(projectId, filters),
    enabled: !!projectId,
  });
}

export function useUsers() {
  return useQuery({ queryKey: ["users"], queryFn: usersApi.list });
}

export function useCreateTask(projectId: string) {
  const qc = useQueryClient();
  const addToast = useToastStore(s => s.add);
  return useMutation({
    mutationFn: (d: Partial<Task> & { title: string }) => tasksApi.create(projectId, d),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects", projectId] });
      qc.invalidateQueries({ queryKey: ["tasks", projectId] });
      addToast("Task created!", "success");
    },
    onError: () => addToast("Failed to create task", "error"),
  });
}

export function useUpdateTask(projectId: string) {
  const qc = useQueryClient();
  const addToast = useToastStore(s => s.add);
  return useMutation({
    mutationFn: ({ id, ...data }: Partial<Task> & { id: string }) => tasksApi.update(id, data),
    onMutate: async ({ id, ...data }) => {
      await qc.cancelQueries({ queryKey: ["projects", projectId] });
      const prev = qc.getQueryData(["projects", projectId]);
      qc.setQueryData(["projects", projectId], (old: any) => {
        if (!old) return old;
        return { ...old, tasks: old.tasks.map((t: Task) => t.id === id ? { ...t, ...data } : t) };
      });
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(["projects", projectId], ctx.prev);
      addToast("Failed to update task", "error");
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["projects", projectId] });
      qc.invalidateQueries({ queryKey: ["projects", projectId, "stats"] });
    },
  });
}

export function useDeleteTask(projectId: string) {
  const qc = useQueryClient();
  const addToast = useToastStore(s => s.add);
  return useMutation({
    mutationFn: tasksApi.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects", projectId] });
      qc.invalidateQueries({ queryKey: ["projects", projectId, "stats"] });
      addToast("Task deleted", "info");
    },
    onError: () => addToast("Failed to delete task", "error"),
  });
}