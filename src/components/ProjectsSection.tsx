import { useState } from 'react';
import {
  ALL_PROJECTS,
  filterProjects,
  type ProjectFilter,
} from '../data/projects';
import { ProjectCard } from './ProjectCard';

const FILTER_OPTIONS: readonly { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'Tutte (5)' },
  { value: 'work', label: 'Web App Work (3)' },
  { value: 'game', label: 'Web App Game (2)' },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  const workProjects = filterProjects(ALL_PROJECTS, 'work');
  const gameProjects = filterProjects(ALL_PROJECTS, 'game');

  const showWork = activeFilter === 'all' || activeFilter === 'work';
  const showGame = activeFilter === 'all' || activeFilter === 'game';

  return (
    <section className="py-16 md:py-20" aria-label="Catalogo applicazioni">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
              Applicazioni Web
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Strumenti operativi e giochi immediati sviluppati con approccio
              Vibe Coding.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtra applicazioni per categoria"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/90 p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.value)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 space-y-16">
          {showWork && (
            <div id="work" className="scroll-mt-24">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-100">
                  Web App Work
                </h3>
                <p className="text-xs font-medium text-zinc-500 tabular-nums">
                  03 utility · Produttività e conversione
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {workProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          )}

          {showGame && (
            <div id="game" className="scroll-mt-24">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-100">
                  Web App Game
                </h3>
                <p className="text-xs font-medium text-zinc-500 tabular-nums">
                  02 giochi · Pausa e logica nel browser
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {gameProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
