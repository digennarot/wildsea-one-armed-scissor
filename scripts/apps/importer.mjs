/**
 * IMPORTAZIONE DELL'AVVENTURA
 * ---------------------------
 * Al primo avvio in un mondo Wildsea, propone al GM di importare il documento Adventure
 * del modulo (attori, oggetti, diari, tabelle e macro con le relative cartelle).
 */
import { MODULE_ID, PACKS, SYSTEM_ID } from "../config.mjs";

const { DialogV2 } = foundry.applications.api;

export function registerImporterSettings() {
  game.settings.register(MODULE_ID, "importPrompt", {
    name: "OAS.Settings.importPrompt.name",
    hint: "OAS.Settings.importPrompt.hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });
  game.settings.register(MODULE_ID, "importedVersion", {
    scope: "world",
    config: false,
    type: String,
    default: ""
  });
}

/** Restituisce il documento Adventure del modulo. */
export async function getAdventure() {
  const pack = game.packs.get(PACKS.adventure);
  if (!pack) return null;
  const [adventure] = await pack.getDocuments();
  return adventure ?? null;
}

/**
 * Importa l'avventura. Con `dialog: true` apre l'importatore core (AdventureImporterV2),
 * che permette di scegliere cosa importare.
 */
export async function importAdventure({ dialog = true } = {}) {
  const adventure = await getAdventure();
  if (!adventure) return ui.notifications.error("OAS.Warn.noAdventure", { localize: true });
  if (dialog) return adventure.sheet.render({ force: true });
  return adventure.import({ dialog: false });
}

/** Chiamato in "ready": propone l'importazione una sola volta per versione del modulo. */
export async function maybePromptImport() {
  if (!game.user.isGM || game.system.id !== SYSTEM_ID) return;
  if (!game.settings.get(MODULE_ID, "importPrompt")) return;
  const version = game.modules.get(MODULE_ID).version;
  if (game.settings.get(MODULE_ID, "importedVersion") === version) return;

  const choice = await DialogV2.wait({
    window: { title: "OAS.Import.title", icon: "fa-solid fa-book-open" },
    position: { width: 460 },
    content: `<p>${game.i18n.localize("OAS.Import.content")}</p>`,
    buttons: [
      { action: "import", label: "OAS.Import.import", icon: "fa-solid fa-file-import", default: true },
      { action: "later", label: "OAS.Import.later", icon: "fa-solid fa-clock" },
      { action: "never", label: "OAS.Import.never", icon: "fa-solid fa-ban" }
    ],
    rejectClose: false
  });

  if (choice === "import") await importAdventure({ dialog: true });
  else if (choice === "never") await game.settings.set(MODULE_ID, "importPrompt", false);
}

/** Dopo l'importazione: registra la versione e apre la guida della Lucciola. */
export function onImportAdventure(adventure, _options, created, updated) {
  if (adventure.pack !== PACKS.adventure) return;
  game.settings.set(MODULE_ID, "importedVersion", game.modules.get(MODULE_ID).version);
  // Reimportando una nuova versione i diari esistono già e finiscono in `updated`.
  const journals = [...(created?.JournalEntry ?? []), ...(updated?.JournalEntry ?? [])];
  const guide = journals.find((j) => j.getFlag(MODULE_ID, "key") === "guide");
  guide?.sheet.render({ force: true });
}
