# home

Hub personale dedicato al **Vibe Coding web-native con Google AI Studio**: sviluppo rapido guidato dall'intenzione direttamente nel browser, versionato su **GitHub** e distribuito automaticamente su **Cloudflare Workers & Pages**, senza dipendere da ambienti di sviluppo locali.

Repository principale: [https://github.com/ancucchi/home](https://github.com/ancucchi/home)  
Profilo GitHub: [https://github.com/ancucchi](https://github.com/ancucchi)

---

## Vibe Coding nel Cloud: Google AI Studio → GitHub → Cloudflare

Il **Vibe Coding** trasforma un'idea in software funzionante attraverso il dialogo continuo con l'intelligenza artificiale. Anziché configurare ambienti locali, dipendenze o toolchain sul proprio computer, l'intero ciclo di vita avviene sul web:

1. **Google AI Studio**: si formula l'intenzione in linguaggio naturale e si dialoga con il modello per progettare architettura, UI e logica, validando il prototipo in tempo reale nel browser.
2. **GitHub**: con un push diretto dal flusso web, il codice viene salvato, storicizzato e reso disponibile nel repository.
3. **Cloudflare Workers & Pages**: ogni aggiornamento su GitHub attiva automaticamente la build e la pubblicazione della pagina pubblica sulla rete edge globale di Cloudflare.

---

## Flusso di prototipazione (01–05)

1. **01 · Intenzione** — Si parte da un problema reale espresso in linguaggio naturale, definendo obiettivi e casi d'uso essenziali direttamente sul web.
2. **02 · Dialogo AI** — Google AI Studio traduce il contesto in architettura e codice, consentendo di rifinire dettagli e comportamento in tempo reale.
3. **03 · Rilascio immediato** — Utility e giochi web prendono forma e vengono provati subito nel browser prima del consolidamento.
4. **04 · Push su GitHub** — Il sorgente viene salvato e versionato nel repository GitHub collegato, tracciando ogni evoluzione del progetto.
5. **05 · Pubblicazione su Cloudflare Workers & Pages** — Il push attiva il deploy automatico della pagina pubblica sulla rete edge di Cloudflare, rendendo l'app accessibile ovunque senza installazione.

---

## Principi del Vibe Coding

- **Dal linguaggio naturale al codice, direttamente nel cloud**: progettare in Google AI Studio elimina il setup locale e concentra l'attenzione su esperienza d'uso e funzionalità reali.
- **Filiera continua Google AI Studio → GitHub → Cloudflare**: nessuna frizione tra prototipo e produzione grazie al passaggio diretto da AI Studio a GitHub fino a Cloudflare Workers & Pages.
- **Software essenziale, verificabile e senza installazione**: applicazioni focalizzate su un compito concreto e pronte all'uso da qualsiasi browser desktop o mobile.

---

## Applicazioni Web

### Web App Work

- **[S.Firmalo](https://sfirmalo.ancucchi.workers.dev/)** — Utility per la gestione, verifica ed estrazione di file firmati digitalmente.
- **[Fatturalo](https://fatturalo.ancucchi.workers.dev/)** — Strumento per visualizzare, convertire e analizzare fatture elettroniche XML in modo rapido.
- **[Convertilo](https://convertilo.ancucchi.workers.dev/)** — Convertitore multimediale e gestione video direttamente dal browser.

### Web App Game

- **[Sfascialo](https://sfascialo.ancucchi.workers.dev/)** — Gioco d'azione e demolizione antistress per sfogarsi direttamente nel browser.
- **[Sudoku](https://sudoku.ancucchi.workers.dev/)** — Il classico rompicapo logico in una versione web pulita e immediata.

---

## Deploy Cloud & Compatibilità Statica (Cloudflare / GitHub Pages / IIS)

L'applicazione è configurata in `vite.config.ts` con `base: './'` e utilizza esclusivamente percorsi relativi (`./`) per tutti gli asset (inclusa `./favicon.svg`). Questo garantisce compatibilità immediata con:

- **Cloudflare Workers & Pages** (pipeline consigliata dal flusso `Google AI Studio → GitHub → Cloudflare`): collega il repository GitHub a Cloudflare Pages/Workers impostando `npm run build` come comando di build e `dist` come directory di output; ogni push pubblica automaticamente l'applicazione.
- **GitHub Pages**: pubblica il contenuto della directory `dist/` (anche su percorso di sottocartella come `/home/`).
- **Microsoft IIS**: copia il contenuto di `dist/` nella cartella o sottocartella del sito senza necessità di riscritture lato server.

### Anteprima locale opzionale (solo per test o build manuale)

```bash
git clone https://github.com/ancucchi/home.git
cd home
npm install
npm run dev      # server di anteprima su http://localhost:3000
npm run build    # genera la build statica in dist/
```

Test unitari della logica applicativa:

```bash
npx --yes tsx --test src/config/appConfig.test.ts src/data/projects.test.ts src/data/workflow.test.ts
```

---

## Gestione del Versionamento e Changelog

Il numero di versione e la data di rilascio sono centralizzati in `src/config/appConfig.ts`.

**Regola di aggiornamento:** ogni futura modifica o rilascio incrementerà il numero di versione esattamente di **`0.1`** (es. `1.0` → `1.1` → `1.2`, ecc.).

### Changelog

- **Versione 1.1** (`08 dicembre 2026`):
  - Aggiornato il riquadro **Flusso di prototipazione** nell'hero con gli step **04 · Push su GitHub** e **05 · Pubblicazione su Cloudflare Workers & Pages**.
  - Aggiunta la nuova sezione dedicata **Flusso di prototipazione** tra *Web App Game* e *Principi del Vibe Coding* con la descrizione estesa di tutte e 5 le fasi.
  - Espansi i **Principi del Vibe Coding** privilegiando il flusso web-native `Google AI Studio → GitHub → Cloudflare` rispetto allo sviluppo locale.
  - Aggiornati il footer dinamico, i test unitari e il `README.md` alla versione `1.1`.

- **Versione 1.0** (`08 dicembre 2026`):
  - Rilascio iniziale dell'hub **home** dedicato al Vibe Coding con Google AI Studio.
  - Pubblicazione delle sezioni **Web App Work** (*S.Firmalo*, *Fatturalo*, *Convertilo*) e **Web App Game** (*Sfascialo*, *Sudoku*).
  - Configurazione build statica con percorsi relativi (`./`), favicon SVG dedicata (`public/favicon.svg`) e footer dinamico con versionamento centralizzato.
