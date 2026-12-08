import {
  ArrowUpRight,
  FileCheck2,
  FileCode2,
  Film,
  Grid3X3,
  Hammer,
} from 'lucide-react';
import type { ProjectIconKind, ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
}

function renderProjectIcon(icon: ProjectIconKind) {
  const iconClass = 'h-5 w-5 text-blue-400';
  switch (icon) {
    case 'signature':
      return <FileCheck2 className={iconClass} aria-hidden="true" />;
    case 'invoice':
      return <FileCode2 className={iconClass} aria-hidden="true" />;
    case 'media':
      return <Film className={iconClass} aria-hidden="true" />;
    case 'arcade':
      return <Hammer className={iconClass} aria-hidden="true" />;
    case 'puzzle':
      return <Grid3X3 className={iconClass} aria-hidden="true" />;
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#111114] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-[#16161A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/90 transition-colors group-hover:border-zinc-700">
              {renderProjectIcon(project.icon)}
            </div>
            <span className="text-xs font-medium text-zinc-400">
              {project.categoryLabel}
            </span>
          </div>

          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-800/70 pt-4">
        <span className="truncate font-mono text-xs text-zinc-500">
          {project.domainLabel}
        </span>
        <span className="whitespace-nowrap shrink-0 text-xs font-medium text-zinc-400 transition-colors group-hover:text-blue-400">
          Apri app
        </span>
      </div>
    </a>
  );
}
