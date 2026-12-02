/**
 * Costanti condivise del modulo.
 * Nessuna logica qui: solo identificatori, così entità e sistemi restano disaccoppiati.
 */
export const MODULE_ID = "wildsea-one-armed-scissor";
export const SYSTEM_ID = "wildsea";

/** Nomi dei compendium dichiarati in module.json. */
export const PACKS = Object.freeze({
  adventure: `${MODULE_ID}.oas-adventure`,
  journals: `${MODULE_ID}.oas-journals`,
  actors: `${MODULE_ID}.oas-actors`,
  items: `${MODULE_ID}.oas-items`,
  tables: `${MODULE_ID}.oas-tables`,
  macros: `${MODULE_ID}.oas-macros`
});

/** Percorsi dei template Handlebars (precaricati in init). */
export const TEMPLATES = Object.freeze({
  boardHeader: `modules/${MODULE_ID}/templates/board/header.hbs`,
  boardJourney: `modules/${MODULE_ID}/templates/board/journey.hbs`,
  boardEncounters: `modules/${MODULE_ID}/templates/board/encounters.hbs`,
  boardManor: `modules/${MODULE_ID}/templates/board/manor.hbs`,
  chatEncounter: `modules/${MODULE_ID}/templates/chat/encounter.hbs`,
  chatPresence: `modules/${MODULE_ID}/templates/chat/presence.hbs`,
  chatLoot: `modules/${MODULE_ID}/templates/chat/loot.hbs`,
  chatRoom: `modules/${MODULE_ID}/templates/chat/room.hbs`,
  chatLuck: `modules/${MODULE_ID}/templates/chat/luck.hbs`
});

/** Formato dei gruppi di caselle usato dal pannello tracciati di Wildsea: "5,1", "2|2|2"… (condiviso con tools/build.mjs) */
export const GROUPS_PATTERN = /^\s*[1-9]\d*(\s*[,|]\s*[1-9]\d*)*\s*$/;

/** Difficoltà degli incontri d'esempio, come indicate nell'avventura. */
export const DIFFICULTIES = Object.freeze({
  easier: "OAS.Difficulty.easier",
  hard: "OAS.Difficulty.hard"
});

/** Visibilità dei tracciati, identiche a quelle del pannello tracciati del sistema Wildsea. */
export const TRACK_VISIBILITY = Object.freeze(["open", "hidden", "secret"]);

/** Nome della cartella in cui vengono creati gli Actor composti dalla Plancia. */
export const ENCOUNTER_FOLDER = "One-Armed Scissor – Incontri composti";
