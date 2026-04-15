import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import type { Project } from "@/types";

interface ProjectFormProps {
  initial?: Partial<Project>;
  onSubmit: (d: {
    name: string;
    description: string;
    techStack: string[];
    liveUrl: string;
    repoUrl: string;
  }) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
}

const TECH_OPTIONS = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "GraphQL",
  "TypeScript",
  "Tailwind CSS",
  "Docker",
  "AWS"
];

export default function ProjectForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel = "Create Project"
}: ProjectFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [techStack, setTechStack] = useState<string[]>(initial?.techStack ?? []);
  const [liveUrl, setLiveUrl] = useState(initial?.liveUrl ?? "");
  const [repoUrl, setRepoUrl] = useState(initial?.repoUrl ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const toggleTech = (tech: string) => {
    setTechStack(prev =>
      prev.includes(tech)
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Project name is required";

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        techStack,
        liveUrl: liveUrl.trim(),
        repoUrl: repoUrl.trim()
      });
    } catch (err: any) {
      const fields = err?.response?.data?.fields || {};
      setErrors(fields);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Name */}
      <Input
        label="Project Name *"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="e.g. Portfolio Website"
        error={errors.name}
        autoFocus
      />

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Description
        </label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Describe your project..."
          rows={3}
          className="w-full px-3 py-2.5 text-sm rounded-lg border 
          border-slate-300 dark:border-slate-600 
          bg-white dark:bg-slate-900 
          text-slate-900 dark:text-slate-100 
          placeholder:text-slate-400 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition"
        />
      </div>

      {/* Tech Stack */}
      <div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Tech Stack
        </label>

        <div className="flex flex-wrap gap-2 mt-2">
          {TECH_OPTIONS.map(tech => {
            const selected = techStack.includes(tech);

            return (
              <button
                type="button"
                key={tech}
                onClick={() => toggleTech(tech)}
                className={`px-3 py-1 text-xs rounded-full border transition-all
                  ${
                    selected
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live URL */}
      <Input
        label="Live Project URL"
        value={liveUrl}
        onChange={e => setLiveUrl(e.target.value)}
        placeholder="https://yourproject.com"
      />

      {/* Repo URL */}
      <Input
        label="GitHub Repository"
        value={repoUrl}
        onChange={e => setRepoUrl(e.target.value)}
        placeholder="https://github.com/..."
      />

      {/* Buttons */}
      <div className="flex gap-3 pt-3">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
        >
          Cancel
        </Button>

        <Button
          type="submit"
          loading={loading}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
        >
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}