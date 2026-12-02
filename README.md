# The Wildsea – The One-Armed Scissor (IT)

Modulo avventura per **Foundry VTT v14** (verificato sulla build 14.370) e il sistema
[The Wildsea](https://github.com/digennarot/wildsea-foundry) (≥ 0.2.23).

Contiene l'avventura introduttiva *The One-Armed Scissor* in italiano: diario della Lucciola,
Pericoli (librico ray, Jackalbone Marauders, pinwolf), PNG, navi (Skeleton Key, One-Armed Scissor,
Southern March), 94 risorse, aspetti ricompensa, tabelle casuali, macro e la **Plancia della Lucciola**.

Dalla versione 1.1.0 include anche:

- **Immagini** estratte dai PDF: illustrazioni e token di librico ray, pinwolf e Jackalbone, la
  Hanging Manor, lo Spielographer, pagine immagine nei diari e la copertina dell'avventura.
- **5 scene "a teatro della mente"** (compendium *Scene*): Three Masks, Le onde circostanti,
  La One-Armed Scissor, La Hanging Manor (illustrazione originale) e Port Fyzeo. Ogni scena è
  collegata al suo diario e ha una Nota per ogni pagina del luogo.
- **Contenuti dell'edizione Enhanced Digital 1.0**, tradotti: i seguiti *La villa risorge*
  (Il fantasma di una fiamma, New Spar New Horizons, Snip-Snap Maw, Segnati per la vendetta,
  Parole che non si possono ignorare), **Port Fyzeo** (tassa chimica, The Argument, Such Great
  Heights, Zendai Deeps, Uageremit Small-Spine, tabella d66 *Le parole di un mondo verdant*),
  i Pericoli **Fyzean Pitchers** e **Muralist's Mirage** (con tabella dell'acaro e tracciato ferita),
  il post **Spielographer** con 10 aspetti, drive, mire e kit di avvio, e 40 nuove risorse.

## Immagini e diritti

Le illustrazioni sono © Felix Isaacs / Mythworks e vengono estratte dai PDF che possedete con
`python tools/extract_images.py <starter.pdf> <enhanced.pdf>` (servono PyMuPDF e Pillow).
Il modulo è pensato per l'uso personale nel vostro Foundry: **non ridistribuite** la cartella
`assets/` né i testi tradotti senza il permesso dell'editore.

## Installazione

1. Copiate `module.json` e `module.zip` della release in `Data/oas-release/` sul server Foundry,
   poi in *Installa modulo* incollate il manifest `http://127.0.0.1:30000/oas-release/module.json`
   (lo scarica il server da sé stesso, senza login). Per aggiornare basta sostituire i due file:
   Foundry vede la nuova versione da *Controlla aggiornamenti*.
   In alternativa scompattate `module.zip` in `Data/modules/wildsea-one-armed-scissor`.
2. Attivate il modulo in un mondo che usa il sistema The Wildsea.
3. Al primo avvio il GM riceve la proposta di importare l'avventura (oppure: compendium
   *One-Armed Scissor – Avventura* → Importa, o la macro *Importa l'avventura*).

## Uso al tavolo

- **Plancia della Lucciola**: pulsante <kbd>📖</kbd> nei controlli Token, <kbd>Maiusc+B</kbd>, impostazioni del modulo o macro.
  - *Viaggio*: avvia i tracciati di viaggio, tiro di fortuna, turni di guardia.
  - *Incontri*: per ogni Pericolo spuntate le stranezze e premete **Componi**: viene creato l'Actor
    (cartella *Incontri composti*) e i tracciati dell'incontro compaiono nel pannello tracciati di Wildsea.
    I pulsanti 👁 e 👜 mostrano in chat presenza e risorse.
  - *Hanging Manor*: generatore di stanze 3d6 (con sostituzioni A/B) e tracciati della villa.
- **Tracciati nei diari**: ogni `@Track[...]` è cliccabile e aggiunge il tracciato al pannello.
- **Fazione**: trascinate *Jackalbone Marauders* sulla scheda della nave per un tracciato reputazione.
- **API**: `game.modules.get("wildsea-one-armed-scissor").api` → `openBoard`, `importAdventure`,
  `Tracks`, `Hazards`, `Journeys`, `Manor`, `findByKey`, `Components`, `Registry`.

## Architettura ECC

| Livello | Dove | Cosa |
|---|---|---|
| **Entity** | documenti standard del sistema Wildsea | Actor `hazard`/`npc`/`ship`/`raider`, Item `resource`/`aspect`/`attribute`, JournalEntry, RollTable, Macro — nessuna logica, nessun campo inventato nello schema `system` |
| **Component** | `scripts/ecc/components.mjs` (DataModel) salvati in `flags.wildsea-one-armed-scissor.components` | `TrackComponent`, `EncounterComponent`, `JourneyComponent` |
| **Composition** | `scripts/ecc/systems.mjs` (runtime) e `tools/build.mjs` (build) | incontri = Pericolo + stranezze + tracciati; diari = testo + collegamenti a risorse/PNG/tabelle; navi = parti dal compendium del sistema |

Anche i dati sorgente seguono lo stesso schema: `src/ecc/components/` (risorse, parti nave) e
`src/ecc/entities/` (ricette di Pericoli, PNG, navi, diari, tabelle, macro). La mappatura completa
dell'avventura è in [docs/ecc-mapping.md](docs/ecc-mapping.md).

## Struttura

```
wildsea-one-armed-scissor/
├── module.json
├── package.json
├── scripts/
│   ├── module.mjs              entry point (hook init/ready, API, controlli di scena)
│   ├── config.mjs              costanti
│   ├── ecc/
│   │   ├── components.mjs      DataModel dei componenti
│   │   ├── registry.mjs        lettura/scrittura componenti dai flag
│   │   └── systems.mjs         composizioni: Tracks, Hazards, Journeys, Manor
│   └── apps/
│       ├── firefly-board.mjs   Plancia della Lucciola (ApplicationV2 + Handlebars)
│       └── importer.mjs        importazione dell'Adventure (DialogV2)
├── templates/board/*.hbs, templates/chat/*.hbs
├── styles/one-armed-scissor.css
├── lang/it.json, lang/en.json
├── src/
│   ├── ecc/                    fonte di verità dei contenuti (componenti + entità)
│   └── packs/                  JSON sorgente generati (formato Foundry CLI)
├── packs/                      compendium LevelDB compilati
├── tools/build.mjs | pack.mjs | unpack.mjs
└── docs/ecc-mapping.md
```

## Sviluppo

```bash
npm install
npm run build     # src/ecc → src/packs (verifica collegamenti, tracciati e tabelle)
npm run pack      # src/packs → packs (LevelDB); equivale a fvtt package pack
npm run release   # build + pack
```

Chiudete Foundry (o disattivate il modulo) prima di `npm run pack`. Le modifiche ai contenuti vanno
fatte in `src/ecc/`, non nei compendium: il build rigenera tutto con id deterministici, quindi i
collegamenti `@UUID` restano stabili.

## Note

- Le parti nave sono copiate dal compendium del sistema con la traduzione italiana di
  `wildsea-compendi-it`/Babele; il `compendiumSource` punta all'originale.
- Il telaio outrider della Scissor (Crotalo/Sidewinder) è incluso senza modificatori, perché il sistema
  sommerebbe i valori dell'outrider a quelli della nave; i valori sono riportati nei dettagli.
- Tracciati degli incontri, valutazioni e poste delle navi sono verificati sul PDF della Starter Adventure (pagg. 15–20). Solo il tracciato a tempo di “Carico affamato” (`5`) è una proposta del modulo.
- The Wildsea è un marchio di Felix Isaacs / Mythworks. Questo modulo è un adattamento non ufficiale per uso personale.
