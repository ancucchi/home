import { VIBE_CODING_PRINCIPLES } from '../data/workflow';

export function WorkflowSection() {
  return (
    <section
      id="metodo"
      className="scroll-mt-20 border-t border-zinc-800/80 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Principi del Vibe Coding
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Un approccio guidato dall&apos;intenzione che privilegia il flusso
            cloud web-native — da Google AI Studio a GitHub fino a Cloudflare
            Workers &amp; Pages — rispetto allo sviluppo tradizionale in locale.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-zinc-800/70 pt-10 md:grid-cols-3">
          {VIBE_CODING_PRINCIPLES.map((item) => (
            <div key={item.index} className="space-y-3">
              <span className="font-mono text-xs font-medium tabular-nums text-blue-400">
                {item.index}
              </span>
              <h3 className="text-base font-semibold leading-snug text-zinc-100">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
