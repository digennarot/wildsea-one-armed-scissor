/**
 * ENTITÀ – MACRO DELLA LUCCIOLA
 * Ogni macro è un sottile adattatore verso l'API del modulo: la logica resta in scripts/ecc/systems.mjs.
 */
const api = `const api = game.modules.get("wildsea-one-armed-scissor")?.api;\nif (!api) return ui.notifications.error("Modulo The One-Armed Scissor non attivo.");\n`;

export const MACROS = [
  {
    slug: "open-board", name: "Plancia della Lucciola", img: "icons/sundries/books/book-worn-brown-grey.webp",
    command: `${api}api.openBoard();`
  },
  {
    slug: "manor-room", name: "Genera stanza della Hanging Manor", img: "icons/environment/settlement/house-manor.webp",
    command: `${api}// Tira 3d6 e compone area, caratteristica e sfida.\nawait api.Manor.generateRoom();`
  },
  {
    slug: "watch", name: "Turno di guardia", img: "icons/tools/navigation/spyglass-telescope-brass.webp",
    command: `${api}// Chiede quale tabella di guardia usare (Pace, Ordine, Natura).
const kind = await foundry.applications.api.DialogV2.wait({
  window: { title: "Turno di guardia" },
  content: "<p>Che tipo di risultato di guardia?</p>",
  buttons: [
    { action: "peace", label: "Pace", icon: "fa-solid fa-dove" },
    { action: "order", label: "Ordine", icon: "fa-solid fa-scale-balanced" },
    { action: "nature", label: "Natura", icon: "fa-solid fa-leaf" }
  ],
  rejectClose: false
});
if (kind) await api.Journeys.watch(kind);`
  },
  {
    slug: "start-journey", name: "Avvia un viaggio", img: "icons/tools/navigation/map-chart-tan.webp",
    command: `${api}// Sceglie uno dei tracciati di viaggio predefiniti e lo aggiunge al pannello tracciati.
const presets = await api.Journeys.presets();
const id = await foundry.applications.api.DialogV2.wait({
  window: { title: "Avvia un viaggio" },
  content: "<p>Quale viaggio intraprende l'equipaggio?</p>",
  buttons: presets.map((j) => ({ action: j.id, label: \`\${j.label} (\${j.track.max})\` })),
  rejectClose: false
});
if (id) await api.Journeys.start(id);`
  },
  {
    slug: "luck-roll", name: "Tiro di fortuna (Restringere le possibilità)", img: "icons/sundries/gaming/dice-runed-brown.webp",
    command: `${api}await api.Journeys.luckRoll();`
  },
  {
    slug: "hazard-presence", name: "Presenza del Pericolo selezionato", img: "icons/magic/perception/eye-ringed-green.webp",
    command: `${api}// Mostra la presenza dell'Actor del token selezionato (o dell'Actor aperto) senza nominarlo.
const actor = canvas.tokens?.controlled[0]?.actor;
if (!actor || !["hazard", "raider"].includes(actor.type)) return ui.notifications.warn("Seleziona il token di un Pericolo.");
await api.Hazards.revealPresence(actor.uuid);`
  },
  {
    slug: "hazard-loot", name: "Risorse del Pericolo selezionato", img: "icons/containers/bags/sack-simple-leather-brown.webp",
    command: `${api}const actor = canvas.tokens?.controlled[0]?.actor;
if (!actor) return ui.notifications.warn("Seleziona il token di un Pericolo.");
await api.Hazards.loot(actor.uuid);`
  },
  {
    slug: "import", name: "Importa l'avventura", img: "icons/sundries/documents/document-symbol-eye.webp",
    command: `${api}await api.importAdventure({ dialog: true });`
  }
];
