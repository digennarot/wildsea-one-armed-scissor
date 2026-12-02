# Fase 1 – Analisi e mappatura ECC dell'avventura

Inventario di *The One-Armed Scissor* scomposto in Entità, Componenti e Composizioni.
La fonte di verità di ogni voce è indicata tra parentesi (file in `src/ecc/`).

## 1. Atti, luoghi e scene (JournalEntry → `entities/journals.mjs`)

| Diario (key) | Pagine | Componenti ECC |
|---|---|---|
| Guida della Lucciola (`guide`) | Panoramica · Struttura · Eventi importanti (4 verità) · Pericoli e incontri · Strumenti della Lucciola · Schede delle navi (composta dalle entità nave) | – |
| Three Masks (`three-masks`) | Arrivo · The Shattered Socket · Polaski's · Overlook House · Abitanti notevoli · Istantanee | – |
| Le onde circostanti (`waves`) | Descrizione · Gestire un viaggio · Risultati di guardia · Istantanee | `journeys`: Trovare la Scissor `5,1` · Dirigersi alla villa `4` · Restringere le possibilità `3,3,3` (+ tabella fortuna) |
| La One-Armed Scissor (`scissor`) | Arrivo · Dov'è la Scissor? · Ponte · Cabina del capitano · Alloggi · Stiva · Sala macchine e cambusa · Istantanee | `tracks`: La Scissor scivola tra le onde `5` |
| La Hanging Manor (`manor`) | La villa · Generare le stanze · Descrizione · Istantanee · Dare forma alla villa · 6 stanze d'esempio · Il gran finale | `tracks`: Il branco si sveglia `4` (segreto) · Attività spettrale `4` (nascosto) · La villa si stacca `6` |
| Jackalbone Marauders (`faction-jackalbone`) | Fazione (`flags.wildsea.faction`: trascinabile sulla nave per la reputazione) | – |

Scene: l'avventura non fornisce mappe, quindi il modulo non include Scene (si possono aggiungere in seguito all'Adventure).

## 2. PNG, fazioni e Pericoli (Actor → `entities/hazards.mjs`, `npcs.mjs`, `ships.mjs`)

| Entità | Tipo Wildsea | Componenti |
|---|---|---|
| Librico Ray | `hazard` (huge) | 1 drive · 3 aspetti · 4 stranezze · presenza (4 sensi) · 8 risorse · incontri: Vantaggio in casa `6,6,4` [Difficile], Carico affamato `8,5` (+ tracciato a tempo `5`, proposto) [Difficile] |
| Jackalbone Marauders | `hazard` (variable) | 1 drive · 2 aspetti · 1 stranezza · presenza · 9 risorse · incontri: Squadra d'assalto `8,3` [Difficile], La guardia del capitano `4,6` [Più facile] |
| Pinwolf | `hazard` (medium) | 1 drive · 3 aspetti · 5 stranezze · presenza · 7 risorse · incontri: Mezzo branco `3,3,3` [Più facile], Vero branco `2,2,2,6` [Difficile], Lupi gemelli `3,6` + `3,3` [Difficile] |
| Makhis Ahman, Tzerik Tochiaska, Old-Spar Lizbeth, Carshaw, Techevez, Hove Haruman | `npc` | profilo (stirpe, professione, fazione, aspetto, modi, voce, personalità) · 1 drive |
| The Skeleton Key, The One-Armed Scissor | `ship` | parti nave (design/fitting/undercrew) dal compendium del sistema, carico, condizioni |
| The Southern March | `raider` | parti nave · valutazioni come tracciati di danno · drive |

Le lunghezze dei tracciati degli incontri sono quelle disegnate nel PDF (pagg. 15–17). Unica eccezione: il tracciato a tempo di “Carico affamato”, che il PDF cita senza indicarne la lunghezza (`5` è una proposta del modulo). Le valutazioni e le poste delle tre navi coincidono con le schede del PDF (pagg. 18–20).

## 3. Risorse e oggetti (Item → `components/resources.mjs`, `entities/items.mjs`)

- **94 risorse** (Specimen, Salvage, Whisper, Chart, Cargo) definite una sola volta e riusate da luoghi, Pericoli e tabelle. Cartelle: Three Masks · Le onde · La Scissor · La Hanging Manor · Pericoli.
- **4 aspetti ricompensa**: Librico Guts (3, Tratto) · Ascendant Chain (2, Equipaggiamento) · Weighty Scissor-Satchel (4, Equipaggiamento) · Pinwolf Pup (3, Compagno).
- **Parti nave** (`components/ship-parts.json`): 35 voci copiate dal compendium `wildsea.ship_aspects` con la traduzione italiana di Babele e `compendiumSource`.

## 4. Tabelle e macro per la Lucciola (`entities/tables.mjs`, `entities/macros.mjs`)

| Tabella | Formula |
|---|---|
| Risultati di guardia – Pace / Ordine / Natura | 1d6 |
| Restringere le possibilità – Tiro di fortuna | 1d6 (1-3 / 4-5 / 6) |
| Hanging Manor – Area / Caratteristica / Sfida (+ opzioni A/B nei flag) | 1d6 ciascuna |
| Risorse trovate sulle onde (risultati-documento) | 1d8 |
| Domande di unsetting | 1d3 |

Macro: Plancia della Lucciola · Genera stanza · Turno di guardia · Avvia un viaggio · Tiro di fortuna · Presenza del Pericolo selezionato · Risorse del Pericolo selezionato · Importa l'avventura.

## Composizioni a runtime (`scripts/ecc/systems.mjs`)

| Composizione | Ingredienti | Risultato |
|---|---|---|
| `Hazards.compose(uuid, {encounterId, quirks})` | Pericolo base + stranezze scelte + `EncounterComponent` | Actor nel mondo (solo le stranezze scelte) + tracciati nel pannello + riepilogo GM in chat |
| `Journeys.start(id)` | `JourneyComponent` del diario `waves` | tracciato di viaggio nel pannello |
| `Journeys.luckRoll()` / `watch(kind)` | tabelle per chiave | tiro in chat |
| `Manor.generateRoom(overrides)` | 3d6 + tre tabelle (+ A/B) | descrizione della stanza in chat (GM) |
| `Hazards.revealPresence(uuid)` / `loot(uuid)` | presenza / risorse incorporate | messaggi in chat |

## Estensioni 1.1.0 – Immagini, scene, edizione Enhanced

| Entità | Fonte | Componenti |
|---|---|---|
| 5 Scene (`entities/scenes.mjs`) | fondali in `assets/scenes/` | livello con fondale, Note → pagine del diario, collegamento al diario |
| Diario "La villa risorge (seguiti)" | Enhanced pagg. 16–17 | 6 pagine (5 spunti di campagna) |
| Diario "Port Fyzeo" | Enhanced pagg. 18–19 | 8 pagine + immagine; risorse di The Argument, Such Great Heights, tassa chimica |
| Fyzean Pitchers | Enhanced pag. 23 | 1 drive · 4 aspetti · 4 stranezze · presenza · 14 risorse · incontro La generosità dei fiori `3,2` [Più facile] |
| Muralist's Mirage | Enhanced pag. 22 | malattia: 3 aspetti · 1 stranezza · presenza · 4 risorse · tabella `muralfruit-mite` · Item tracciato ferita |
| Zendai Deeps, Uageremit Small-Spine | Enhanced pag. 19 | PNG con drive |
| Post Spielographer | Enhanced pagg. 26–27 | attribute `post` + 10 aspetti + 2 drive + 2 mire + 12 risorse |
| Tabella "Le parole di un mondo verdant" | Enhanced pag. 19 | d66, 36 libri |
