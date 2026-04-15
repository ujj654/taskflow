import { useNavigate } from "react-router-dom";
import {
  MoreHorizontal,
  Edit,
  FolderOpen,
  ExternalLink,
  GitBranch
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Card from "@/components/ui/Card";
import type { Project } from "@/types";
import { formatDate } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  onEdit: (p: Project) => void;
  onDelete: (id: string) => void;
}

export default function ProjectCard({
  project,
  onEdit,
  onDelete
}: ProjectCardProps) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <Card hover className="relative group">

      {/* HEADER */}
      <div className="flex justify-between mb-3">
        <div
          className="flex gap-3 cursor-pointer"
          onClick={() => navigate(`/projects/${project.id}`)}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-accent-500 rounded-xl flex items-center justify-center">
            <FolderOpen size={18} className="text-white" />
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold truncate">{project.name}</h3>
            <p className="text-xs text-gray-500">
              {formatDate(project.created_at)}
            </p>
          </div>
        </div>

        {/* MENU */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((p) => !p);
            }}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600"
          >
            <MoreHorizontal size={16} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-8 w-36 bg-white dark:bg-slate-800 rounded-xl shadow border py-1 z-20">
              <button
                onClick={() => {
                  onEdit(project);
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-gray-100"
              >
                <Edit size={14} /> Edit
              </button>

              <button
                onClick={() => {
                  onDelete(project.id);
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-500 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* DESCRIPTION */}
      {project.description && (
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {project.description}
        </p>
      )}

      {/* TECH STACK */}
      {project.techStack?.length ? (
        <div className="flex flex-wrap gap-2 mb-3">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs rounded-full bg-slate-100 dark:bg-slate-800"
            >
              {tech}
            </span>
          ))}
        </div>
      ) : null}

      {/* LINKS */}
      <div className="flex gap-3 mt-2">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs flex items-center gap-1 text-blue-500"
          >
            <ExternalLink size={12} /> Live
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs flex items-center gap-1 text-gray-700"
          >
            <GitBranch size={12} /> Code
          </a>
        )}
      </div>
    </Card>
  );
}