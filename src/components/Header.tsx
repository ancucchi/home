import { APP_CONFIG } from '../config/appConfig';
import { GitHubIcon } from './GitHubIcon';

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="./"
          className="whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-zinc-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
        >
          {APP_CONFIG.appName}
        </a>

        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400"
        >
          <a
            href="#vibe-coding"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            Vibe Coding
          </a>
          <a
            href="#work"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            Web App Work
          </a>
          <a
            href="#game"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            Web App Game
          </a>
          <a
            href="#flusso"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            Flusso
          </a>
          <a
            href="#metodo"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            Principi
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={APP_CONFIG.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-zinc-300" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
