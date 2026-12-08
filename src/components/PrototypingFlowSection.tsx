import { PROTOTYPING_FLOW_STEPS } from '../data/workflow';

export function PrototypingFlowSection() {
  return (
    <section
      id="flusso"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
              Flusso di prototipazione
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Dalla prima idea alla pagina pubblica su rete edge attraverso una
              filiera interamente web: Google AI Studio, GitHub e Cloudflare
              Workers &amp; Pages.
            </p>
          </div>

          <p className="font-mono text-xs text-zinc-500 whitespace-nowrap shrink-0">
            05 fasi · Zero setup locale
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-6">
          {PROTOTYPING_FLOW_STEPS.map((item, idx) => {
            const spanClass = idx < 3 ? 'md:col-span-2' : 'md:col-span-3';
            return (
              <article
                key={item.step}
                className={`flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#111114] p-6 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-medium tabular-nums text-blue-400">
                      {item.step}
                    </span>
                    <span className="text-zinc-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-zinc-400">
                      {item.stageTag}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-100">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.expandedDetail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
