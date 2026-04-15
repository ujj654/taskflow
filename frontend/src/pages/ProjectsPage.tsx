import { useState } from "react";
import { Plus, FolderOpen } from "lucide-react";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectForm from "@/components/projects/ProjectForm";
import { useProjects, useCreateProject, useUpdateProject, useDeleteProject } from "@/hooks/useProjects";
import { useAuthStore } from "@/store/authStore";
import type { Project } from "@/types";

export default function ProjectsPage() {
  const { user } = useAuthStore();
  const { data: projects, isLoading, error } = useProjects();
  const createProject = useCreateProject();
  const deleteProject = useDeleteProject();

  const [createOpen, setCreateOpen] = useState(false);
  const [editProject, setEditProject] = useState<Project | null>(null);
  const updateProject = useUpdateProject(editProject?.id ?? "");

  if (isLoading) return <Spinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Good {getGreeting()}, <span className="text-brand-500">{user?.name?.split(" ")[0]}</span> 
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            {projects?.length ? `You have ${projects.length} project${projects.length !== 1 ? "s" : ""}` : "Create your first project to get started"}
          </p>
        </div>
        <Button
  onClick={() => setCreateOpen(true)}
  className="gap-2 shrink-0 text-slate-900 dark:text-white"
>
  <Plus size={16} /> New Project
</Button>
      </div>

      {error && <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm mb-6 border border-red-200 dark:border-red-800">Failed to load projects</div>}

      {projects?.length === 0 ? (
        <EmptyState icon={FolderOpen} title="No projects yet" description="Create a project to start organizing tasks and collaborating with your team." action={<Button onClick={() => setCreateOpen(true)}><Plus size={15} /> Create Project</Button>} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects?.map(p => (
            <ProjectCard key={p.id} project={p} onEdit={setEditProject} onDelete={(id) => deleteProject.mutate(id)} />
          ))}
        </div>
      )}

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Project">
        <ProjectForm onSubmit={async (d) => { await createProject.mutateAsync(d); setCreateOpen(false); }} onCancel={() => setCreateOpen(false)} />
      </Modal>

      <Modal open={!!editProject} onClose={() => setEditProject(null)} title="Edit Project">
        {editProject && (
          <ProjectForm
            initial={editProject}
            submitLabel="Save Changes"
            onSubmit={async (d) => { await updateProject.mutateAsync(d); setEditProject(null); }}
            onCancel={() => setEditProject(null)}
          />
        )}
      </Modal>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}