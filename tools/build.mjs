/**
 * BUILD – Composizione ECC → JSON sorgente dei compendium
 * --------------------------------------------------------
 *   node tools/build.mjs
 *
 * Legge componenti (src/ecc/components) ed entità (src/ecc/entities), li compone in documenti
 * Foundry v14 e scrive un file JSON per documento in src/packs/<pack>/ (formato della Foundry CLI,
 * con le chiavi `_key` anche sui documenti incorporati). Genera inoltre il documento Adventure,
 * i cui collegamenti puntano ai documenti del mondo (gli id vengono mantenuti all'importazione).
 * Ogni collegamento [[...]] viene verificato: un riferimento sconosciuto interrompe il build.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  MODULE_ID, id, slug, p, resourceItem, attributeItem, aspectItem, slimList, textPage, folder
} from "../src/ecc/lib.mjs";
import { RESOURCES, RESOURCE_GROUPS } from "../src/ecc/components/resources.mjs";
import { HAZARDS } from "../src/ecc/entities/hazards.mjs";
import { NPCS } from "../src/ecc/entities/npcs.mjs";
import { SHIPS } from "../src/ecc/entities/ships.mjs";
import { TABLES } from "../src/ecc/entities/tables.mjs";
import { REWARD_ASPECTS } from "../src/ecc/entities/items.mjs";
import { MACROS } from "../src/ecc/entities/macros.mjs";
import { JOURNALS as JOURNALS_STARTER } from "../src/ecc/entities/journals.mjs";
import {
  HAZARDS_ENHANCED, NPCS_ENHANCED, JOURNALS_ENHANCED, TABLES_ENHANCED,
  SPIELOGRAPHER_POST, SPIELOGRAPHER_ASPECTS, SPIELOGRAPHER_ATTRIBUTES, MIRAGE_INJURY
} from "../src/ecc/entities/enhanced.mjs";
import { SCENES } from "../src/ecc/entities/scenes.mjs";
import { DIFFICULTIES, GROUPS_PATTERN, TRACK_VISIBILITY } from "../scripts/config.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHIP_PARTS = JSON.parse(fs.readFileSync(path.join(ROOT, "src/ecc/components/ship-parts.json"), "utf8"));
const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, "module.json"), "utf8"));

const ASSETS = `modules/${MODULE_ID}/assets`;
const HAZARDS_ALL = [...HAZARDS, ...HAZARDS_ENHANCED];
const NPCS_ALL = [...NPCS, ...NPCS_ENHANCED];
const TABLES_ALL = [...TABLES, ...TABLES_ENHANCED];
const JOURNALS = [...JOURNALS_STARTER, ...JOURNALS_ENHANCED];

/** Illustrazioni estratte dai PDF (tools/extract_images.py): ritratto e token. */
const ACTOR_ART = {
  "librico-ray": ["art/librico-ray.webp", "tokens/librico-ray.webp"],
  pinwolf: ["art/pinwolf.webp", "tokens/pinwolf.webp"],
  "jackalbone-marauders": ["art/jackalbone-marauder.webp", "tokens/jackalbone-raider.webp"]
};

/** Pagine immagine aggiunte ai diari dell'avventura base. */
const JOURNAL_IMAGES = {
  "three-masks": [{ slug: "image", name: "Three Masks", src: `${ASSETS}/art/still-life-charts.webp`, caption: "Mappe, libri e bussole: il cuore letterario di Three Masks" }],
  scissor: [{ slug: "image", name: "La One-Armed Scissor", src: `${ASSETS}/art/still-life-lantern.webp`, caption: "Lanterne a lucciole e tomi abbandonati" }],
  manor: [{ slug: "image", name: "La Hanging Manor", src: `${ASSETS}/art/hanging-manor.webp`, caption: "La Hanging Manor, incatenata ai rami del tallshank" }],
  guide: [
    { slug: "art-ray", name: "Illustrazione: Librico Ray", src: `${ASSETS}/art/librico-ray.webp`, caption: "La librico ray" },
    { slug: "art-pinwolf", name: "Illustrazione: Pinwolf", src: `${ASSETS}/art/pinwolf.webp`, caption: "Un pinwolf" },
    { slug: "art-jackalbone", name: "Illustrazione: Jackalbone", src: `${ASSETS}/art/jackalbone-marauder.webp`, caption: "Un predone Jackalbone" }
  ]
};
const SCENE_OF_JOURNAL = Object.fromEntries(SCENES.map((sc) => [sc.journal, sc.key]));

const PACK = { scenes: "oas-scenes", adventure: "oas-adventure", journals: "oas-journals", actors: "oas-actors", items: "oas-items", tables: "oas-tables", macros: "oas-macros" };

/* -------------------------------------------- */
/*  Id deterministici                           */
/* -------------------------------------------- */

const ID = {
  res: (s) => id(`item:res:${s}`),
  item: (s) => id(`item:${s}`),
  actor: (s) => id(`actor:${s}`),
  embedded: (owner, kind, s) => id(`actor:${owner}:${kind}:${s}`),
  table: (k) => id(`table:${k}`),
  result: (k, i) => id(`table:${k}:result:${i}`),
  journal: (k) => id(`journal:${k}`),
  page: (k, s) => id(`page:${k}:${s}`),
  macro: (s) => id(`macro:${s}`),
  scene: (k) => id(`scene:${k}`),
  sceneEmbedded: (k, kind, s) => id(`scene:${k}:${kind}:${s}`),
  folder: (type, s) => id(`folder:${type}:${s}`),
  adventure: id("adventure:one-armed-scissor")
};

/* -------------------------------------------- */
/*  Risoluzione dei collegamenti                */
/* -------------------------------------------- */

const ACTOR_NAMES = Object.fromEntries([...HAZARDS_ALL, ...NPCS_ALL, ...SHIPS].map((a) => [a.slug, a.name]));
const ITEM_NAMES = Object.fromEntries([...REWARD_ASPECTS, ...SPIELOGRAPHER_ASPECTS, ...SPIELOGRAPHER_ATTRIBUTES, SPIELOGRAPHER_POST, MIRAGE_INJURY].map((a) => [a.slug, a.name]));
const TABLE_NAMES = Object.fromEntries(TABLES_ALL.map((t) => [t.key, t.name]));
const SCENE_NAMES = Object.fromEntries(SCENES.map((sc) => [sc.key, sc.name]));
const JOURNAL_NAMES = Object.fromEntries(JOURNALS.map((j) => [j.key, j.name]));
const PAGE_NAMES = Object.fromEntries(JOURNALS.flatMap((j) => j.pages.map((pg) => [`${j.key}/${pg.slug}`, pg.name])));

/** UUID di un documento per modalità ("compendium" o "world"). */
function uuidFor(kind, ref, mode) {
  const c = (pack, type, docId) => (mode === "world" ? `${type}.${docId}` : `Compendium.${MODULE_ID}.${pack}.${type}.${docId}`);
  switch (kind) {
    case "res": return c(PACK.items, "Item", ID.res(ref));
    case "item": return c(PACK.items, "Item", ID.item(ref));
    case "actor": return c(PACK.actors, "Actor", ID.actor(ref));
    case "table": return c(PACK.tables, "RollTable", ID.table(ref));
    case "journal": return c(PACK.journals, "JournalEntry", ID.journal(ref));
    case "scene": return c(PACK.scenes, "Scene", ID.scene(ref));
    case "page": {
      const [k, s] = ref.split("/");
      return `${c(PACK.journals, "JournalEntry", ID.journal(k))}.JournalEntryPage.${ID.page(k, s)}`;
    }
    default: throw new Error(`Tipo di collegamento sconosciuto: ${kind}`);
  }
}

const NAME_LOOKUP = {
  res: (r) => RESOURCES[r]?.name, item: (r) => ITEM_NAMES[r], actor: (r) => ACTOR_NAMES[r],
  table: (r) => TABLE_NAMES[r], journal: (r) => JOURNAL_NAMES[r], page: (r) => PAGE_NAMES[r], scene: (r) => SCENE_NAMES[r]
};

const stats = { links: 0, tracks: 0 };

/** Sostituisce i segnaposto [[tipo:rif|etichetta]] con @UUID e verifica gli @Track. */
function resolve(html, mode, where) {
  if (!html) return html;
  const out = html.replace(/\[\[(\w+):([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, kind, ref, label) => {
    stats.links++;
    if (kind === "uuid") return `@UUID[${ref}]{${label}}`;
    const name = NAME_LOOKUP[kind]?.(ref);
    if (!name) throw new Error(`Collegamento non risolto in "${where}": [[${kind}:${ref}]]`);
    return `@UUID[${uuidFor(kind, ref, mode)}]{${label ?? name}}`;
  });
  for (const [, groups] of out.matchAll(/@Track\[(.+?)\]/g)) {
    stats.tracks++;
    if (!GROUPS_PATTERN.test(groups)) throw new Error(`@Track non valido in "${where}": ${groups}`);
  }
  if (/\[\[\w+:/.test(out)) throw new Error(`Segnaposto malformato in "${where}"`);
  return out;
}

/* -------------------------------------------- */
/*  Componenti → validazione minima in build    */
/* -------------------------------------------- */

function track(t, where) {
  const groups = t.groups.replace(/\s+/g, "");
  if (!GROUPS_PATTERN.test(groups)) throw new Error(`Tracciato non valido in ${where}: ${t.groups}`);
  if (!TRACK_VISIBILITY.includes(t.visibility ?? "open")) throw new Error(`Visibilità non valida in ${where}`);
  return { id: t.id, label: t.label, groups, visibility: t.visibility ?? "open", notes: t.notes ?? "" };
}

/* -------------------------------------------- */
/*  Fabbriche per pack                          */
/* -------------------------------------------- */

function buildFolders(type, entries, color) {
  return entries.map(([key, name], i) => folder({ _id: ID.folder(type, key), name, type, sort: (i + 1) * 100000, color }));
}

function buildItems(mode = "compendium") {
  const folders = [
    ...buildFolders("Item", Object.entries(RESOURCE_GROUPS).map(([k, n]) => [k, `Risorse – ${n}`]), "#5b4a2f"),
    ...buildFolders("Item", [["rewards", "Aspetti ricompensa"], ["spielographer-post", "Post Spielographer (Enhanced)"], ["illness", "Malattie (Enhanced)"]], "#3b5323")
  ];
  let sort = 0;
  const resources = Object.values(RESOURCES).map((r) => {
    const item = resourceItem({
      _id: ID.res(r.slug), name: r.name, type: r.type, source: r.source, details: r.details,
      folder: ID.folder("Item", r.group), sort: (sort += 1000)
    });
    item.flags[MODULE_ID] = { key: `res:${r.slug}` };
    return item;
  });

  const rewards = REWARD_ASPECTS.map((a, i) => {
    const item = aspectItem({
      _id: ID.item(a.slug), name: a.name, kind: a.kind, track: a.track, details: a.details, img: a.img,
      folder: ID.folder("Item", "rewards"), sort: (i + 1) * 100000
    });
    item.flags[MODULE_ID] = { key: a.slug };
    return item;
  });
  const spFolder = ID.folder("Item", "spielographer-post");
  const post = {
    _id: ID.item(SPIELOGRAPHER_POST.slug), name: SPIELOGRAPHER_POST.name, type: "attribute", img: SPIELOGRAPHER_POST.img,
    folder: spFolder, sort: 0,
    system: { details: resolve(SPIELOGRAPHER_POST.details(), mode, "spielographer"), collapsed: false, type: "post" },
    effects: [], flags: { [MODULE_ID]: { key: SPIELOGRAPHER_POST.slug } }, ownership: { default: 0 }
  };
  const spAspects = SPIELOGRAPHER_ASPECTS.map((a, i) => {
    const item = aspectItem({ _id: ID.item(a.slug), name: a.name, kind: a.kind, track: a.track, details: `<p>${a.details}</p>`, img: a.img, folder: spFolder, sort: (i + 1) * 10000 });
    item.flags[MODULE_ID] = { key: a.slug };
    return item;
  });
  const spAttrs = SPIELOGRAPHER_ATTRIBUTES.map((a, i) => ({
    ...attributeItem({
      _id: ID.item(a.slug), name: a.name, kind: a.kind, sort: 200000 + i * 10000,
      details: `<p>${a.kind === "drive" ? "Drive" : "Mire"} suggerito per lo Spielographer. Trascinalo sulla scheda del personaggio.</p>`,
      flags: { [MODULE_ID]: { key: a.slug } }
    }),
    img: a.kind === "drive" ? "icons/svg/target.svg" : "icons/svg/hazard.svg",
    folder: spFolder
  }));
  const injury = {
    _id: ID.item(MIRAGE_INJURY.slug), name: MIRAGE_INJURY.name, type: "temporaryTrack", img: MIRAGE_INJURY.img,
    folder: ID.folder("Item", "illness"), sort: 0,
    system: { details: MIRAGE_INJURY.details, collapsed: false, track: { value: 0, burn: 0, max: MIRAGE_INJURY.track }, type: MIRAGE_INJURY.kind },
    effects: [], flags: { [MODULE_ID]: { key: MIRAGE_INJURY.slug } }, ownership: { default: 0 }
  };
  return { folders, docs: [...resources, ...rewards, post, ...spAspects, ...spAttrs, injury] };
}

/** Un Pericolo = Actor "hazard" + componenti (drive/aspetti/stranezze/presenza/risorse/incontri). */
function buildHazard(h, mode, sortIndex) {
  let sort = 0;
  const next = () => (sort += 100000);
  const quirkId = (q) => ID.embedded(h.slug, "quirk", q);
  const items = [
    ...h.drives.map((d) => attributeItem({ _id: ID.embedded(h.slug, "drive", slug(d.name)), name: d.name, kind: "drive", details: `<p>${d.details}</p>`, sort: next() })),
    ...h.aspects.map((a) => attributeItem({ _id: ID.embedded(h.slug, "aspect", slug(a.name)), name: a.name, kind: "aspect", details: `<p>${a.details}</p>`, sort: next() })),
    ...h.quirks.map((q) => attributeItem({ _id: quirkId(q.slug), name: q.name, kind: "quirk", details: `<p>${q.details}</p>`, sort: next() })),
    ...h.resources.map((s) => {
      const r = RESOURCES[s];
      if (!r) throw new Error(`Risorsa sconosciuta "${s}" in ${h.slug}`);
      const item = resourceItem({ _id: ID.embedded(h.slug, "res", s), name: r.name, type: r.type, source: r.source, details: r.details, sort: next() });
      delete item.folder;
      item._stats = { compendiumSource: uuidFor("res", s, "compendium") };
      return item;
    })
  ];

  const quirkSlugs = new Set(h.quirks.map((q) => q.slug));
  const encounters = h.encounters.map((e) => {
    for (const q of e.quirks) if (!quirkSlugs.has(q)) throw new Error(`Stranezza "${q}" sconosciuta in ${h.slug}/${e.id}`);
    if (!(e.difficulty in DIFFICULTIES)) throw new Error(`Difficoltà non valida in ${h.slug}/${e.id}`);
    return { ...e, quirks: e.quirks.map(quirkId), tracks: e.tracks.map((t) => track(t, `${h.slug}/${e.id}`)) };
  });

  const presence = Object.fromEntries(["sight", "sound", "smell", "taste", "touch"].map((sense) => [sense, slimList(h.slug, sense, h.presence[sense] ?? [])]));
  const trackList = encounters.map((e) => `<li><strong>${e.label}</strong> (${e.difficulty === "hard" ? "Difficile" : "Più facile"}): ${e.summary} ${e.tracks.map((t) => `@Track[${t.groups}]{${t.label}}`).join(" ")}</li>`).join("");

  const [portrait, tokenImg] = (ACTOR_ART[h.slug] ?? []).map((a) => `${ASSETS}/${a}`);
  const img = portrait ?? h.img;
  return {
    _id: ID.actor(h.slug), name: h.name, type: "hazard", img,
    folder: ID.folder("Actor", "hazards"), sort: sortIndex,
    system: {
      ...h.system,
      description: resolve(h.description + `<h3>Incontri d'esempio</h3><ul>${trackList}</ul>`, mode, h.slug),
      ...presence
    },
    items, effects: [],
    flags: { [MODULE_ID]: { key: h.slug, components: { encounters } } },
    ownership: { default: 0 },
    prototypeToken: { name: h.name, actorLink: false, disposition: -1, texture: { src: tokenImg ?? img } }
  };
}

function buildNpc(n, mode, sortIndex) {
  const items = n.drives.map((d, i) => attributeItem({
    _id: ID.embedded(n.slug, "drive", slug(d.name)), name: d.name, kind: "drive", details: `<p>${d.details}</p>`, sort: (i + 1) * 100000
  }));
  return {
    _id: ID.actor(n.slug), name: n.name, type: "npc", img: n.img,
    folder: ID.folder("Actor", "npcs"), sort: sortIndex,
    system: { kind: "", ...n.system, description: resolve(n.description, mode, n.slug) },
    items, effects: [],
    flags: { [MODULE_ID]: { key: n.slug } },
    ownership: { default: 0 },
    prototypeToken: { name: n.name, actorLink: true, disposition: 0, texture: { src: n.img } }
  };
}

/** Parti nave composte dal catalogo vendorizzato del sistema. */
function shipPart(owner, entry, i) {
  const spec = typeof entry === "string" ? { name: entry } : entry;
  const part = SHIP_PARTS[spec.name];
  if (!part) throw new Error(`Parte nave sconosciuta "${spec.name}" in ${owner}`);
  const system = structuredClone(part.system);
  system.ratingMods = (system.ratingMods ?? []).map((m, j) => ({ ...m, id: id(`${owner}:${spec.name}:mod:${j}`) }));
  if (spec.keepMods === false && system.ratingMods.length) {
    const list = system.ratingMods.map((m) => `${m.rating} ${m.value}`).join(", ");
    system.details += `<p><em>Valori dell'outrider (non sommati alla nave): ${list}.</em></p>`;
    system.ratingMods = [];
  }
  return {
    _id: ID.embedded(owner, "part", slug(spec.name)), name: part.name, type: part.type, img: part.img,
    sort: (i + 1) * 100000, system, effects: [], flags: {}, ownership: { default: 0 },
    _stats: { compendiumSource: part.source }
  };
}

function buildShip(s, mode, sortIndex) {
  const items = s.parts.map((entry, i) => shipPart(s.slug, entry, i));
  const base = {
    _id: ID.actor(s.slug), name: s.name, type: s.type, img: s.img,
    folder: ID.folder("Actor", "ships"), sort: sortIndex,
    items, effects: [],
    flags: { [MODULE_ID]: { key: s.slug, notes: resolve(s.notes, mode, s.slug) } },
    ownership: { default: 0 }
  };
  if (s.type === "ship") {
    const ratings = Object.fromEntries(["armour", "saws", "seals", "speed", "stealth", "tilt", "depth"].map((r) => [r, { value: 0, burn: 0, max: 1 }]));
    const stakesUsed = items.reduce((n, it) => n + (parseInt(it.system.stakes) || 0), 0);
    return {
      ...base,
      system: {
        armaments: [], outriders: [], reputations: [], rooms: [],
        cargoPassengers: slimList(s.slug, "cargo", s.cargo ?? []),
        conditions: slimList(s.slug, "conditions", s.conditions ?? []),
        ratings,
        stakes: { value: stakesUsed, max: s.stakes ?? stakesUsed }
      },
      prototypeToken: { name: s.name, actorLink: true, disposition: 1, texture: { src: s.img } }
    };
  }
  // raider: nave-pericolo con valutazioni come tracciati di danno
  const ratings = Object.fromEntries(["armour", "saws", "seals", "speed", "stealth", "tilt", "depth"].map((r) => [r, { value: 0, burn: 0, max: s.ratings[r] ?? 3 }]));
  const drive = attributeItem({
    _id: ID.embedded(s.slug, "drive", "saccheggiare"), name: "Saccheggiare le navi mercantili", kind: "drive",
    details: "<p>Semplici e diretti, i Jackalbone non hanno scrupoli a spogliare una nave del suo carico.</p>", sort: 0
  });
  return {
    ...base,
    items: [drive, ...items],
    system: { ...s.raider, description: resolve(s.notes, mode, s.slug), damageMode: "equal", ratings },
    prototypeToken: { name: s.name, actorLink: false, disposition: -1, texture: { src: s.img } }
  };
}

function buildActors(mode) {
  const folders = buildFolders("Actor", [["hazards", "Pericoli"], ["npcs", "PNG"], ["ships", "Navi"]], "#3b5323");
  let sort = 0;
  const next = () => (sort += 100000);
  const docs = [
    ...HAZARDS_ALL.map((h) => buildHazard(h, mode, next())),
    ...NPCS_ALL.map((n) => buildNpc(n, mode, next())),
    ...SHIPS.map((s) => buildShip(s, mode, next()))
  ];
  return { folders, docs };
}

function buildTables(mode) {
  const folders = buildFolders("RollTable", [["waves", "Viaggio e guardia"], ["manor", "Hanging Manor"], ["session", "Sessione"], ["enhanced", "Port Fyzeo (Enhanced)"]], "#3b5323");
  const enhancedKeys = new Set(TABLES_ENHANCED.map((t) => t.key));
  const folderOf = (key) => (enhancedKeys.has(key) ? "enhanced" : key.startsWith("manor") ? "manor" : key === "unsetting" ? "session" : "waves");
  const docs = TABLES_ALL.map((t, ti) => {
    const results = t.results.map((r, i) => {
      const base = { _id: ID.result(t.key, i), weight: 1, drawn: false, flags: {} };
      if (typeof r === "string") return { ...base, type: "text", name: r, description: "", img: t.img, range: [i + 1, i + 1] };
      if (r.res) {
        const res = RESOURCES[r.res];
        if (!res) throw new Error(`Risorsa sconosciuta "${r.res}" nella tabella ${t.key}`);
        return { ...base, type: "document", name: res.name, description: "", documentUuid: uuidFor("res", r.res, mode), img: "icons/svg/item-bag.svg", range: [i + 1, i + 1] };
      }
      return { ...base, type: "text", name: r.text, description: "", img: t.img, range: r.range };
    });
    // controllo di copertura: ogni faccia del dado deve avere esattamente un risultato
    const simple = /^1d(\d+)$/.exec(t.formula);
    const values = simple ? Array.from({ length: +simple[1] }, (_, k) => k + 1) : results.map((r) => r.range[0]);
    for (const f of values) {
      const hits = results.filter((r) => r.range[0] <= f && f <= r.range[1]).length;
      if (hits !== 1) throw new Error(`Tabella ${t.key}: la faccia ${f} ha ${hits} risultati`);
    }
    return {
      _id: ID.table(t.key), name: t.name, img: t.img, description: `<p>${t.description}</p>`,
      formula: t.formula, replacement: true, displayRoll: true, results,
      folder: ID.folder("RollTable", folderOf(t.key)), sort: (ti + 1) * 100000,
      flags: { [MODULE_ID]: { key: t.key, ...(t.alternatives ? { alternatives: t.alternatives } : {}) } },
      ownership: { default: 0 }
    };
  });
  return { folders, docs };
}

/** Pagina "Schede delle navi" composta dalle note delle entità nave. */
function shipsPage() {
  return {
    slug: "ships", name: "Schede delle navi",
    content: SHIPS.map((s) => `<h2>[[actor:${s.slug}]]</h2>${s.notes}`).join("")
  };
}

function buildJournals(mode) {
  const folders = buildFolders("JournalEntry", [["adventure", "Avventura"], ["factions", "Fazioni"], ["enhanced", "Seguiti e Port Fyzeo (Enhanced)"]], "#3b5323");
  const docs = JOURNALS.map((j, ji) => {
    const images = [...(JOURNAL_IMAGES[j.key] ?? []), ...(j.images ?? [])].map((im) => ({ ...im, image: true }));
    const textPages = j.key === "guide" ? [...j.pages, shipsPage()] : [...j.pages];
    const sceneKey = SCENE_OF_JOURNAL[j.key];
    if (sceneKey) textPages[0] = { ...textPages[0], content: `<p><i class="fa-solid fa-map"></i> <strong>Scena:</strong> [[scene:${sceneKey}]]</p>` + textPages[0].content };
    const pages = j.key === "guide" ? [...textPages, ...images] : [...images, ...textPages];
    const components = {};
    if (j.components?.journeys) components.journeys = j.components.journeys.map((jr) => ({ ...jr, track: track(jr.track, `${j.key}/${jr.id}`), luckTable: jr.luckTable ?? "" }));
    if (j.components?.tracks) components.tracks = j.components.tracks.map((t) => track(t, `${j.key}/${t.id}`));
    return {
      _id: ID.journal(j.key), name: j.name,
      folder: ID.folder("JournalEntry", j.flags?.wildsea?.faction ? "factions" : JOURNALS_ENHANCED.includes(j) ? "enhanced" : "adventure"),
      sort: (ji + 1) * 100000,
      pages: pages.map((pg, i) => (pg.image
        ? {
          _id: ID.page(j.key, pg.slug), name: pg.name, type: "image", sort: (i + 1) * 100000,
          title: { show: false, level: 1 }, src: pg.src, image: { caption: pg.caption ?? "" },
          flags: { [MODULE_ID]: { key: pg.slug } }, ownership: { default: -1 }
        }
        : textPage({
          _id: ID.page(j.key, pg.slug), name: pg.name, sort: (i + 1) * 100000, level: pg.level ?? 1,
          content: resolve(pg.content, mode, `${j.key}/${pg.slug}`),
          flags: { [MODULE_ID]: { key: pg.slug } }
        }))),
      categories: [],
      flags: { ...(j.flags ?? {}), [MODULE_ID]: { key: j.key, ...(Object.keys(components).length ? { components } : {}) } },
      ownership: { default: 0 }
    };
  });
  return { folders, docs };
}

/** Scene "a teatro della mente": un livello con il fondale e una Nota per pagina del diario. */
function buildScenes() {
  const folders = buildFolders("Scene", [["locations", "Luoghi"]], "#3b5323");
  const docs = SCENES.map((sc, i) => {
    const levelId = ID.sceneEmbedded(sc.key, "level", "base");
    const journal = JOURNALS.find((j) => j.key === sc.journal);
    if (!journal) throw new Error(`Diario sconosciuto per la scena ${sc.key}`);
    const notes = sc.notes.map(([pageSlug, fx, fy], n) => {
      const page = journal.pages.find((pg) => pg.slug === pageSlug);
      if (!page) throw new Error(`Pagina ${pageSlug} sconosciuta per la scena ${sc.key}`);
      return {
        _id: ID.sceneEmbedded(sc.key, "note", pageSlug),
        entryId: ID.journal(sc.journal), pageId: ID.page(sc.journal, pageSlug),
        x: Math.round(sc.width * fx), y: Math.round(sc.height * fy), elevation: 0, sort: n,
        texture: { src: "icons/svg/book.svg", tint: "#f4ecd6" }, iconSize: 64,
        text: page.name.replace(/ \(.*\)$/, ""), fontSize: 28, textAnchor: 1, textColor: "#f4ecd6",
        global: true, locked: false, flags: {}
      };
    });
    return {
      _id: ID.scene(sc.key), name: sc.name, navName: sc.name, navigation: true, navOrder: i,
      thumb: sc.thumb, width: sc.width, height: sc.height, padding: 0,
      grid: { type: 0, size: 100 }, tokenVision: false,
      // v14 migra il fondale di primo livello nel livello: va impostato in entrambi i posti
      background: { src: sc.src, fit: "fill" }, backgroundColor: "#1a201c",
      levels: [{
        _id: levelId, name: sc.name, sort: 0, elevation: { bottom: 0 },
        background: { src: sc.src, color: "#1a201c" }, textures: { fit: "fill" }, flags: {}
      }],
      initialLevel: levelId,
      notes,
      journal: ID.journal(sc.journal), journalEntryPage: ID.page(sc.journal, sc.page),
      folder: ID.folder("Scene", "locations"), sort: (i + 1) * 100000,
      flags: { [MODULE_ID]: { key: sc.key } }, ownership: { default: 0 }
    };
  });
  return { folders, docs };
}

function buildMacros() {
  const folders = buildFolders("Macro", [["firefly", "Lucciola"]], "#3b5323");
  const docs = MACROS.map((m, i) => ({
    _id: ID.macro(m.slug), name: m.name, type: "script", scope: "global", img: m.img, command: m.command,
    folder: ID.folder("Macro", "firefly"), sort: (i + 1) * 100000,
    flags: { [MODULE_ID]: { key: m.slug } }, ownership: { default: 0 }
  }));
  return { folders, docs };
}

/* -------------------------------------------- */
/*  Scrittura                                   */
/* -------------------------------------------- */

const KEY = {
  Actor: { coll: "actors", embedded: { items: "items", effects: "effects" } },
  Item: { coll: "items", embedded: { effects: "effects" } },
  JournalEntry: { coll: "journal", embedded: { pages: "pages", categories: "categories" } },
  RollTable: { coll: "tables", embedded: { results: "results" } },
  Macro: { coll: "macros", embedded: {} },
  Folder: { coll: "folders", embedded: {} },
  Scene: { coll: "scenes", embedded: { levels: "levels", notes: "notes" } }
};

/** Aggiunge le chiavi `_key` della CLI al documento e ai suoi incorporati. */
function withKeys(doc, documentName) {
  const spec = KEY[documentName];
  const out = { ...doc, _key: `!${spec.coll}!${doc._id}` };
  for (const field of Object.keys(spec.embedded)) {
    out[field] = (doc[field] ?? []).map((e) => {
      const emb = { ...e, _key: `!${spec.coll}.${field}!${doc._id}.${e._id}` };
      if (documentName === "Actor" && field === "items") emb.effects = [];
      return emb;
    });
  }
  return out;
}

const safe = (name) => name.replace(/[^a-zA-Z0-9]/g, "_");

function writePack(packName, documentName, { folders, docs }) {
  const dir = path.join(ROOT, "src/packs", packName);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const seen = new Set();
  for (const f of folders) {
    fs.writeFileSync(path.join(dir, `_folder_${safe(f.name)}_${f._id}.json`), JSON.stringify(withKeys(f, "Folder"), null, 2));
  }
  for (const d of docs) {
    if (seen.has(d._id)) throw new Error(`Id duplicato ${d._id} in ${packName}`);
    seen.add(d._id);
    fs.writeFileSync(path.join(dir, `${safe(d.name)}_${d._id}.json`), JSON.stringify(withKeys(d, documentName), null, 2));
  }
  console.log(`  ${packName.padEnd(14)} ${String(docs.length).padStart(3)} documenti, ${folders.length} cartelle`);
}

/** Documento Adventure: copie "world" di tutto, sotto una cartella radice per tipo. */
function buildAdventure() {
  const parts = {
    Actor: buildActors("world"), Item: buildItems("world"), JournalEntry: buildJournals("world"),
    RollTable: buildTables("world"), Macro: buildMacros(), Scene: buildScenes()
  };
  const folders = [];
  for (const [type, { folders: sub, docs }] of Object.entries(parts)) {
    const root = folder({ _id: ID.folder(type, "adventure-root"), name: "The One-Armed Scissor", type, color: "#3b5323" });
    folders.push(root, ...sub.map((f) => ({ ...f, folder: root._id })));
    for (const d of docs) d.folder ??= root._id;
  }
  // nell'Adventure i documenti mantengono i propri id; le risorse tabellari puntano a Item.<id>
  return {
    _id: ID.adventure,
    name: "The One-Armed Scissor",
    img: `${ASSETS}/art/hanging-manor.webp`,
    caption: "Avventura introduttiva per The Wildsea (con i contenuti dell'edizione Enhanced)",
    description: p(
      "Una nave-biblioteca, la One-Armed Scissor, è in ritardo di un mese per l'attracco alla lingua di terra di Three Masks. Forse c'è motivo di preoccuparsi. E, forse, un'occasione per un equipaggio intraprendente...",
      "Contiene: 5 scene illustrate (Three Masks, le onde, la Scissor, la Hanging Manor, Port Fyzeo), la Guida della Lucciola e i diari dei luoghi, i seguiti e Port Fyzeo dall'edizione Enhanced, i Pericoli (librico ray, Jackalbone Marauders, pinwolf), i PNG, le navi (Skeleton Key, One-Armed Scissor, Southern March), tutte le risorse, gli aspetti ricompensa, le tabelle casuali e le macro della Lucciola."
    ),
    actors: parts.Actor.docs,
    items: parts.Item.docs,
    journal: parts.JournalEntry.docs,
    tables: parts.RollTable.docs,
    macros: parts.Macro.docs,
    scenes: parts.Scene.docs, playlists: [], cards: [], combats: [],
    folders,
    sort: 0,
    flags: { [MODULE_ID]: { version: MANIFEST.version } },
    _key: `!adventures!${ID.adventure}`
  };
}

/* -------------------------------------------- */

console.log(`Build ${MODULE_ID} v${MANIFEST.version}`);
writePack(PACK.items, "Item", buildItems("compendium"));
writePack(PACK.actors, "Actor", buildActors("compendium"));
writePack(PACK.journals, "JournalEntry", buildJournals("compendium"));
writePack(PACK.tables, "RollTable", buildTables("compendium"));
writePack(PACK.macros, "Macro", buildMacros());
writePack(PACK.scenes, "Scene", buildScenes());

const adventure = buildAdventure();
const advDir = path.join(ROOT, "src/packs", PACK.adventure);
fs.rmSync(advDir, { recursive: true, force: true });
fs.mkdirSync(advDir, { recursive: true });
fs.writeFileSync(path.join(advDir, `The_One_Armed_Scissor_${adventure._id}.json`), JSON.stringify(adventure, null, 2));
console.log(`  ${PACK.adventure.padEnd(14)}   1 avventura (${adventure.actors.length} attori, ${adventure.items.length} oggetti, ${adventure.journal.length} diari, ${adventure.tables.length} tabelle, ${adventure.macros.length} macro, ${adventure.scenes.length} scene)`);
console.log(`Collegamenti risolti: ${stats.links} · tracciati @Track verificati: ${stats.tracks}`);
