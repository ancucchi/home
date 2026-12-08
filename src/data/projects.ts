export type ProjectCategory = 'work' | 'game';

export type ProjectFilter = 'all' | ProjectCategory;

export type ProjectIconKind = 'signature' | 'invoice' | 'media' | 'arcade' | 'puzzle';

export interface ProjectItem {
  id: string;
  title: string;
  url: string;
  domainLabel: string;
  description: string;
  category: ProjectCategory;
  categoryLabel: string;
  icon: ProjectIconKind;
}

export const WORK_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'sfirmalo',
    title: 'S.Firmalo',
    url: 'https://sfirmalo.ancucchi.workers.dev/',
    domainLabel: 'sfirmalo.ancucchi.workers.dev',
    description:
      'Utility per la gestione, verifica ed estrazione di file firmati digitalmente.',
    category: 'work',
    categoryLabel: 'Firma Digitale',
    icon: 'signature',
  },
  {
    id: 'fatturalo',
    title: 'Fatturalo',
    url: 'https://fatturalo.ancucchi.workers.dev/',
    domainLabel: 'fatturalo.ancucchi.workers.dev',
    description:
      'Strumento per visualizzare, convertire e analizzare fatture elettroniche XML in modo rapido.',
    category: 'work',
    categoryLabel: 'Fatturazione XML',
    icon: 'invoice',
  },
  {
    id: 'convertilo',
    title: 'Convertilo',
    url: 'https://convertilo.ancucchi.workers.dev/',
    domainLabel: 'convertilo.ancucchi.workers.dev',
    description:
      'Convertitore multimediale e gestione video direttamente dal browser.',
    category: 'work',
    categoryLabel: 'Media & Video',
    icon: 'media',
  },
];

export const GAME_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'sfascialo',
    title: 'Sfascialo',
    url: 'https://sfascialo.ancucchi.workers.dev/',
    domainLabel: 'sfascialo.ancucchi.workers.dev',
    description:
      "Gioco d'azione e demolizione antistress per sfogarsi direttamente nel browser.",
    category: 'game',
    categoryLabel: 'Azione Arcade',
    icon: 'arcade',
  },
  {
    id: 'sudoku',
    title: 'Sudoku',
    url: 'https://sudoku.ancucchi.workers.dev/',
    domainLabel: 'sudoku.ancucchi.workers.dev',
    description:
      'Il classico rompicapo logico in una versione web pulita e immediata.',
    category: 'game',
    categoryLabel: 'Rompicapo Logico',
    icon: 'puzzle',
  },
];

export const ALL_PROJECTS: readonly ProjectItem[] = [
  ...WORK_PROJECTS,
  ...GAME_PROJECTS,
];

export function filterProjects(
  projects: readonly ProjectItem[],
  filter: ProjectFilter,
): ProjectItem[] {
  if (filter === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === filter);
}
