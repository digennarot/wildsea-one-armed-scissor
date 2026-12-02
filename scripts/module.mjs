/**
 * The Wildsea – The One-Armed Scissor (IT)
 * Entry point ES Module per Foundry VTT v14.
 *
 * Architettura ECC:
 *   - Entity      → documenti Wildsea standard (Actor hazard/npc/ship/raider, Item, JournalEntry…)
 *   - Component   → DataModel in scripts/ecc/components.mjs, salvati in flags.<modulo>.components
 *   - Composition → scripts/ecc/systems.mjs assembla entità + componenti (incontri, tracciati, stanze)
 */
import { MODULE_ID, SYSTEM_ID, TEMPLATES } from "./config.mjs";
import * as Components from "./ecc/components.mjs";
import * as Registry from "./ecc/registry.mjs";
import { Hazards, Journeys, Manor, Tracks, findByKey } from "./ecc/systems.mjs";
import FireflyBoard from "./apps/firefly-board.mjs";
import {
  importAdventure, maybePromptImport, onImportAdventure, registerImporterSettings
} from "./apps/importer.mjs";

Hooks.once("init", () => {
  console.log(`${MODULE_ID} | Inizializzazione`);

  registerImporterSettings();

  // Voce di menu nelle impostazioni del modulo
  game.settings.registerMenu(MODULE_ID, "board", {
    name: "OAS.Board.title",
    label: "OAS.Board.open",
    hint: "OAS.Board.hint",
    icon: "fa-solid fa-book-skull",
    type: FireflyBoard,
    restricted: true
  });

  // Scorciatoia da tastiera (Maiusc+B) per la Plancia
  game.keybindings.register(MODULE_ID, "toggleBoard", {
    name: "OAS.Board.keybinding",
    editable: [{ key: "KeyB", modifiers: ["Shift"] }],
    restricted: true,
    onDown: () => {
      FireflyBoard.toggle();
      return true;
    }
  });

  foundry.applications.handlebars.loadTemplates(Object.values(TEMPLATES));
});

Hooks.once("ready", async () => {
  // API pubblica: usata dalle macro del compendium e disponibile per altri moduli
  const module = game.modules.get(MODULE_ID);
  module.api = {
    openBoard: () => FireflyBoard.toggle(),
    importAdventure,
    Tracks, Hazards, Journeys, Manor, findByKey,
    Components, Registry
  };

  if (game.system.id !== SYSTEM_ID) {
    ui.notifications.error("OAS.Warn.wrongSystem", { localize: true, permanent: true });
    return;
  }
  if (!game.wildsea?.trackDatabase) {
    console.warn(`${MODULE_ID} | Pannello tracciati di Wildsea non trovato: i tracciati non potranno essere creati.`);
  } else {
    // Tracks.spawnMany (ecc/systems.mjs) scrive i tracciati con questa forma: se il sistema la cambia, avvisa.
    const sample = Object.values(game.wildsea.trackDatabase.getTrackData() ?? {})[0];
    const keys = sample && Object.keys(sample).sort().join();
    if (keys && keys !== "burn,groups,id,label,max,value,visibility") {
      console.warn(`${MODULE_ID} | Formato dei tracciati di Wildsea cambiato (${keys}): i tracciati della Plancia potrebbero non funzionare.`);
    }
  }
  await maybePromptImport();
});

Hooks.on("importAdventure", onImportAdventure);

// Pulsante nei controlli di scena (Token) per la Plancia della Lucciola
Hooks.on("getSceneControlButtons", (controls) => {
  const tokens = controls.tokens;
  if (!tokens) return;
  tokens.tools.oasBoard = {
    name: "oasBoard",
    title: "OAS.Board.title",
    icon: "fa-solid fa-book-skull",
    order: Object.keys(tokens.tools).length,
    button: true,
    visible: game.user.isGM,
    onChange: () => FireflyBoard.toggle()
  };
});
