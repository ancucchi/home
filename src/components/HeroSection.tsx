import { ArrowUpRight, Code2 } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { PROTOTYPING_FLOW_STEPS } from '../data/workflow';
import { GitHubIcon } from './GitHubIcon';

export function HeroSection() {
  return (
    <section
      id="vibe-coding"
      className="border-b border-zinc-800/80 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-blue-400">
              Google AI Studio · Vibe Coding Hub
            </p>

            <h1 className="mt-4 max-w-2xl text-balance text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Vibe Coding con Google AI Studio
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Il Vibe Coding trasforma le idee in software funzionante grazie
              al dialogo continuo con l&apos;intelligenza artificiale nel cloud,
              portando ogni intuizione da Google AI Studio a GitHub fino alla
              pubblicazione su Cloudflare senza passare da configurazioni
              locali.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={APP_CONFIG.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub Repositories</span>
                <ArrowUpRight className="h-4 w-4 opacity-85" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center whitespace-nowrap shrink-0 rounded-lg border border-zinc-800 bg-[#111114] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-zinc-700 hover:bg-zinc-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Esplora le Web App
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#111114] p-6">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-200">
                  <Code2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>Flusso di prototipazione</span>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  Browser-first
                </span>
              </div>

              <div className="my-5 space-y-4">
                {PROTOTYPING_FLOW_STEPS.map((item) => (
                  <div key={item.step} className="flex items-start gap-3.5">
                    <span className="pt-0.5 font-mono text-xs font-medium tabular-nums text-blue-400">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {item.compactDetail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-800/80 pt-4">
                <p className="font-mono text-xs text-zinc-500">
                  AI Studio → GitHub → Cloudflare Workers &amp; Pages
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
