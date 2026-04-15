import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "@/lib/api";
import { useToastStore } from "@/store/toast";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: projectsApi.list
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: ["projects", id],
    queryFn: () => projectsApi.get(id),
    enabled: !!id
  });
}

export function useProjectStats(id: string) {
  return useQuery({
    queryKey: ["projects", id, "stats"],
    queryFn: () => projectsApi.stats(id),
    enabled: !!id
  });
}

export function useCreateProject() {
  const qc = useQueryClient();
  const addToast = useToastStore(s => s.add);

  return useMutation({
    // ✅ IMPORTANT: accept full payload
    mutationFn: (d: {
      name: string;
      description?: string;
      techStack?: string[];
      liveUrl?: string;
      repoUrl?: string;
    }) => projectsApi.create(d),

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects"] });
      addToast("Project created!", "success");
    },

    onError: () => addToast("Failed to create project", "error"),
  });
}

export function useUpdateProject(id: string) {
  const qc = useQueryClient();
  const addToast = useToastStore(s => s.add);

  return useMutation({
    // ✅ FIXED: include new fields
    mutationFn: (d: {
      name?: string;
      description?: string;
      techStack?: string[];
      liveUrl?: string;
      repoUrl?: string;
    }) => projectsApi.update(id, d),

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects"] });
      qc.invalidateQueries({ queryKey: ["projects", id] }); // 🔥 important
      addToast("Project updated!", "success");
    },

    onError: () => addToast("Failed to update project", "error"),
  });
}

export function useDeleteProject() {
  const qc = useQueryClient();
  const addToast = useToastStore(s => s.add);

  return useMutation({
    mutationFn: projectsApi.delete,

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects"] });
      addToast("Project deleted", "info");
    },

    onError: () => addToast("Failed to delete project", "error"),
  });
}