import { APP_CONFIG, getFormattedReleaseDate } from '../config/appConfig';
import { GitHubIcon } from './GitHubIcon';

export function Footer() {
  const releaseDate = getFormattedReleaseDate();

  return (
    <footer className="border-t border-zinc-800/80 py-8">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-left text-sm italic leading-relaxed text-zinc-400">
          <GitHubIcon className="mr-1.5 inline-block h-4 w-4 -translate-y-[1px] text-zinc-300" />
          <a
            href={APP_CONFIG.githubRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium italic text-zinc-200 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-white hover:decoration-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
          >
            Github
          </a>
          <span>
            {' '}
            - Versione nr. <span className="tabular-nums">{APP_CONFIG.version}</span> - Rilasciata il{' '}
            {releaseDate} - Made by {APP_CONFIG.author}
          </span>
        </p>
      </div>
    </footer>
  );
}
