const ITALIAN_MONTHS = [
  'gennaio',
  'febbraio',
  'marzo',
  'aprile',
  'maggio',
  'giugno',
  'luglio',
  'agosto',
  'settembre',
  'ottobre',
  'novembre',
  'dicembre',
] as const;

export const APP_CONFIG = {
  appName: 'home',
  /**
   * Numero di versione centralizzato dell'applicazione.
   * Regola di aggiornamento: ogni modifica o rilascio futuro incrementa questo valore di 0.1 (es. 1.0 -> 1.1 -> 1.2).
   */
  version: '1.1',
  versionStep: 0.1,
  releaseDateIso: '2026-12-08',
  author: 'Ancucchi',
  githubProfileUrl: 'https://github.com/ancucchi',
  githubRepoUrl: 'https://github.com/ancucchi/home',
} as const;

/**
 * Incrementa una stringa di versione decimale (es. "1.0") di un multiplo di 0.1
 * evitando imprecisioni in virgola mobile IEEE-754.
 */
export function incrementVersion(currentVersion: string, steps = 1): string {
  const parsed = Number(currentVersion);
  if (!Number.isFinite(parsed) || !Number.isInteger(steps)) {
    throw new Error(`Versione non valida: "${currentVersion}"`);
  }
  const tenths = Math.round(parsed * 10) + steps;
  if (tenths < 0) {
    throw new Error('La versione non può essere negativa');
  }
  return (tenths / 10).toFixed(1);
}

/**
 * Formatta una data ISO (YYYY-MM-DD) nel formato italiano esteso "GG mese YYYY"
 * (es. "08 dicembre 2026").
 */
export function formatItalianReleaseDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) {
    throw new Error(`Formato data ISO non valido: "${isoDate}"`);
  }

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);

  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) {
    throw new Error(`Data non valida: "${isoDate}"`);
  }

  const probe = new Date(Date.UTC(year, monthIndex, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== monthIndex ||
    probe.getUTCDate() !== day
  ) {
    throw new Error(`Data inesistente nel calendario: "${isoDate}"`);
  }

  const paddedDay = String(day).padStart(2, '0');
  const monthName = ITALIAN_MONTHS[monthIndex];
  return `${paddedDay} ${monthName} ${year}`;
}

export function getFormattedReleaseDate(): string {
  return formatItalianReleaseDate(APP_CONFIG.releaseDateIso);
}
