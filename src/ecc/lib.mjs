/**
 * Libreria di composizione usata in fase di build (Node).
 * Genera id deterministici (così i collegamenti @UUID restano stabili tra una build e l'altra)
 * e fabbrica i documenti Foundry a partire dai componenti.
 */
import { createHash } from "node:crypto";
import { MODULE_ID } from "../../scripts/config.mjs";
import { RESOURCES } from "./components/resources.mjs";

export { MODULE_ID };

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/** Id Foundry (16 caratteri alfanumerici) derivato in modo stabile da una chiave. */
export function id(key) {
  const bytes = createHash("sha256").update(`oas:${key}`).digest();
  let out = "";
  for (let i = 0; i < 16; i++) out += ALPHABET[bytes[i] % ALPHABET.length];
  return out;
}

/** Slug ASCII da un nome. */
export function slug(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Paragrafi HTML da righe di testo semplice. */
export const p = (...lines) => lines.map((l) => `<p>${l}</p>`).join("");

/* -------------------------------------------- */
/*  Segnaposto di collegamento                  */
/* -------------------------------------------- */
/*
 * Il contenuto usa segnaposto che il build risolve in due modi:
 *  - "compendium": @UUID[Compendium.<modulo>.<pack>.<Tipo>.<id>]
 *  - "world":      @UUID[<Tipo>.<id>]  (per il documento Adventure: gli id vengono mantenuti all'importazione)
 *
 *   [[res:slug]]            → risorsa (Item)
 *   [[actor:slug]]          → Actor (pericolo, PNG, nave)
 *   [[item:slug]]           → Item generico (aspetti ricompensa)
 *   [[table:key]]           → RollTable
 *   [[journal:key]]         → JournalEntry
 *   [[page:key/page]]       → JournalEntryPage
 *   [[uuid:UUID|Etichetta]] → UUID esterno (es. compendium del sistema Wildsea)
 *  Aggiungendo "|Etichetta" si sostituisce il nome visualizzato.
 */
export const L = {
  res: (s, label) => `[[res:${s}${label ? `|${label}` : ""}]]`,
  actor: (s, label) => `[[actor:${s}${label ? `|${label}` : ""}]]`,
  item: (s, label) => `[[item:${s}${label ? `|${label}` : ""}]]`,
  table: (s, label) => `[[table:${s}${label ? `|${label}` : ""}]]`,
  journal: (s, label) => `[[journal:${s}${label ? `|${label}` : ""}]]`,
  page: (s, label) => `[[page:${s}${label ? `|${label}` : ""}]]`,
  uuid: (u, label) => `[[uuid:${u}|${label}]]`,
  /** Tracciato cliccabile (enricher @Track del sistema Wildsea: un clic lo aggiunge al pannello). */
  track: (groups, label) => `@Track[${groups}]{${label}}`
};

/* -------------------------------------------- */
/*  Blocchi di testo condivisi dalle entità      */
/* -------------------------------------------- */

const TAG = { specimen: "Sp", salvage: "Sa", whisper: "Wh", chart: "Ch", cargo: "Ca" };

/** Elenco di risorse con sigla del tipo: "[Sp] Nome, [Sa] Nome…". */
export const resList = (slugs) => slugs.map((s) => `[${TAG[RESOURCES[s].type]}] ${L.res(s)}`).join(", ");

/** Riquadro "Essenziale / Risorse suggerite / Punti d'interesse". */
export const box = ({ essential, resources = [], poi }) => `<div class="oas-box">
<p><strong>Essenziale:</strong> ${essential}</p>
${resources.length ? `<p><strong>Risorse suggerite:</strong> ${resList(resources)}</p>` : ""}
${poi ? `<p><strong>Punti d'interesse:</strong> ${poi}</p>` : ""}
</div>`;

/** Riquadro "Chiave: valore" dei PNG. */
export const npcBox = (rows) => `<div class="oas-box">${rows.map(([k, v]) => `<p><strong>${k}:</strong> ${v}</p>`).join("")}</div>`;

/** Brano narrativo in citazione. */
export const fiction = (lines) => `<blockquote class="oas-fiction">${lines.map((l) => `<p>${l}</p>`).join("")}</blockquote>`;

/* -------------------------------------------- */
/*  Fabbriche di documenti                       */
/* -------------------------------------------- */

const RESOURCE_TEXT = {
  salvage: "Materiali di recupero: servono per riparare attrezzatura, creare attrezzatura temporanea o come arma improvvisata.",
  specimen: "Campione: si può cucinare, usare in alchimia e preparati, o scambiare con chi ne apprezza le proprietà.",
  whisper: "Sussurro: un frammento di conoscenza o di voce. Si consuma per ottenere un aiuto o un'ispirazione legata al suo tema.",
  chart: "Carta nautica: si consuma per scoprire un luogo, una rotta o un segreto delle onde circostanti.",
  cargo: "Carico: troppo grande per essere portato addosso, viaggia nella stiva della nave e si può commerciare."
};

const RESOURCE_IMG = {
  salvage: "icons/tools/hand/wrench-steel-grey.webp",
  specimen: "icons/consumables/plants/herb-tied-bundle-dried-yellow.webp",
  whisper: "icons/magic/perception/eye-slit-red-orange.webp",
  chart: "icons/sundries/documents/document-sealed-brown-red.webp",
  cargo: "icons/containers/boxes/crate-reinforced-brown.webp"
};

/** Item `resource` del sistema Wildsea (type: salvage/specimen/whisper/chart; il carico usa il tag "Carico"). */
export function resourceItem({ _id, name, type, source, details, img, folder = null, sort = 0, tags = "" }) {
  const isCargo = type === "cargo";
  return {
    _id, name, type: "resource",
    img: img ?? RESOURCE_IMG[type],
    folder, sort,
    system: {
      details: `<p>${details ?? RESOURCE_TEXT[type]}</p>${source ? `<p><em>Trovato: ${source}.</em></p>` : ""}`,
      collapsed: false,
      tags: isCargo ? ["Carico", tags].filter(Boolean).join(", ") : tags,
      type: isCargo ? "" : type
    },
    effects: [], flags: {}, ownership: { default: 0 }
  };
}

const ATTRIBUTE_IMG = { drive: "icons/svg/target.svg", aspect: "icons/svg/aura.svg", quirk: "icons/svg/eye.svg" };

/** Item `attribute` (drive / aspect / quirk) usato dai Pericoli e dai PNG. */
export function attributeItem({ _id, name, kind, details, sort = 0, flags = {} }) {
  return {
    _id, name, type: "attribute", img: ATTRIBUTE_IMG[kind], sort,
    system: { details, collapsed: false, type: kind },
    effects: [], flags, ownership: { default: 0 }
  };
}

/** Item `aspect` con tracciato (aspetti dei personaggi, es. le ricompense finali). */
export function aspectItem({ _id, name, kind, track, details, img, folder = null, sort = 0 }) {
  return {
    _id, name, type: "aspect", img, folder, sort,
    system: { details, collapsed: false, track: { value: 0, burn: 0, max: track }, type: kind },
    effects: [], flags: {}, ownership: { default: 0 }
  };
}

/** Lista "slim" del sistema ({id, text}) usata per presenza, carico, condizioni… */
export function slimList(owner, field, lines) {
  return lines.map((text, i) => ({ id: id(`${owner}:${field}:${i}`), text }));
}

/** Pagina di diario testuale. */
export function textPage({ _id, name, content, sort, level = 1, flags = {} }) {
  return {
    _id, name, type: "text", sort,
    title: { show: true, level },
    text: { format: 1, content },
    flags, ownership: { default: -1 }
  };
}

/** Cartella di compendium/avventura. */
export function folder({ _id, name, type, sort = 0, color = null, parent = null }) {
  return { _id, name, type, folder: parent, sorting: "m", sort, color, description: "", flags: {} };
}
