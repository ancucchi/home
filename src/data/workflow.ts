export interface PrototypingStep {
  step: string;
  title: string;
  compactDetail: string;
  expandedDetail: string;
  stageTag: string;
}

export const PROTOTYPING_FLOW_STEPS: readonly PrototypingStep[] = [
  {
    step: '01',
    title: 'Intenzione',
    stageTag: 'Idea e contesto',
    compactDetail:
      'Si parte da un problema reale espresso in linguaggio naturale.',
    expandedDetail:
      "Ogni progetto nasce direttamente sul web formulando un bisogno concreto in linguaggio naturale: si definiscono obiettivo, flussi d'uso e vincoli essenziali senza aprire editor locali o configurare ambienti di sviluppo.",
  },
  {
    step: '02',
    title: 'Dialogo AI',
    stageTag: 'Google AI Studio',
    compactDetail:
      'Google AI Studio traduce il contesto in architettura e codice.',
    expandedDetail:
      "All'interno di Google AI Studio il dialogo iterativo con il modello genera e affina interfaccia, logica e struttura dell'applicazione in tempo reale, permettendo di correggere rotta e dettagli visivi con feedback immediato.",
  },
  {
    step: '03',
    title: 'Rilascio immediato',
    stageTag: 'Anteprima live',
    compactDetail:
      'Utility e giochi web pronti all’uso direttamente nel browser.',
    expandedDetail:
      'Il prototipo prende subito forma come web app interattiva verificabile nel browser: ogni controllo, layout e interazione viene validato sul momento prima di consolidare il codice.',
  },
  {
    step: '04',
    title: 'Push su GitHub',
    stageTag: 'Versioning cloud',
    compactDetail:
      'Il codice viene salvato e storicizzato direttamente su GitHub.',
    expandedDetail:
      'Una volta validata la build, il codice sorgente viene inviato al repository GitHub collegato. Ogni aggiornamento resta tracciato, versionato e pronto per attivare la distribuzione continua senza passaggi manuali.',
  },
  {
    step: '05',
    title: 'Pubblicazione su Cloudflare Workers & Pages',
    stageTag: 'Deploy globale',
    compactDetail:
      'Deploy automatico della pagina pubblica sulla rete edge di Cloudflare.',
    expandedDetail:
      'Il push su GitHub avvia la pubblicazione automatica tramite Cloudflare Workers & Pages, rendendo ogni web app immediatamente accessibile online su URL pubblico veloce, sicuro e distribuito su rete edge.',
  },
] as const;

export interface VibePrinciple {
  index: string;
  title: string;
  description: string;
}

export const VIBE_CODING_PRINCIPLES: readonly VibePrinciple[] = [
  {
    index: '01.',
    title: 'Dal linguaggio naturale al codice, direttamente nel cloud',
    description:
      "Il Vibe Coding sposta l'intero ciclo creativo nel browser: su Google AI Studio si descrive l'obiettivo reale anziché configurare toolchain locali, trasformando l'intuizione in componenti, logica e interfacce curate in pochi minuti.",
  },
  {
    index: '02.',
    title: 'Filiera continua Google AI Studio → GitHub → Cloudflare',
    description:
      "Nessun attrito tra prototipo e produzione: l'app nasce in Google AI Studio, viene storicizzata su GitHub con un push e pubblicata automaticamente tramite Cloudflare Workers & Pages su un dominio pubblico pronto all'uso.",
  },
  {
    index: '03.',
    title: 'Software essenziale, verificabile e senza installazione',
    description:
      'Ogni applicazione nasce con uno scopo preciso — firmare e verificare file, leggere fatture XML, convertire media o giocare in pausa — ed è immediatamente accessibile da qualsiasi dispositivo direttamente dal browser.',
  },
] as const;
