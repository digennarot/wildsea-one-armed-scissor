/**
 * ECC – COMPOSIZIONE
 * ------------------
 * Funzioni che assemblano Entità (documenti Wildsea) e Componenti (flag del modulo)
 * in elementi di gioco: tracciati sul pannello, incontri composti, viaggi, stanze della villa.
 * Nessuna di queste funzioni modifica i dati del sistema Wildsea: usano solo la sua API pubblica
 * (`game.wildsea.trackDatabase`) e documenti standard.
 */
import { ENCOUNTER_FOLDER, MODULE_ID, PACKS, SYSTEM_ID, TEMPLATES } from "../config.mjs";
import { TrackComponent } from "./components.mjs";
import { getComponent, getComponents } from "./registry.mjs";

const { renderTemplate } = foundry.applications.handlebars;

/** Vero per gli Item stranezza (quirk) di un Pericolo; vale sia per documenti sia per dati grezzi. */
const isQuirk = (item) => item.type === "attribute" && item.system.type === "quirk";

/* -------------------------------------------- */
/*  Ricerca documenti per chiave                */
/* -------------------------------------------- */

/**
 * Trova un documento del modulo tramite `flags.<modulo>.key`, cercando prima nel mondo
 * (avventura importata) e poi nel compendium. Così gli strumenti funzionano sia prima
 * sia dopo l'importazione.
 * @param {"RollTable"|"JournalEntry"|"Actor"|"Item"} documentName
 * @param {string} key
 */
export async function findByKey(documentName, key) {
  const collection = game.collections.get(documentName);
  const local = collection?.find((d) => d.getFlag(MODULE_ID, "key") === key);
  if (local) return local;

  const packId = { RollTable: PACKS.tables, JournalEntry: PACKS.journals, Actor: PACKS.actors, Item: PACKS.items }[documentName];
  const pack = game.packs.get(packId);
  if (!pack) return null;
  const index = await pack.getIndex({ fields: [`flags.${MODULE_ID}.key`] });
  const entry = index.find((e) => foundry.utils.getProperty(e, `flags.${MODULE_ID}.key`) === key);
  return entry ? pack.getDocument(entry._id) : null;
}

/** Crea un messaggio in chat con la modalità indicata ("public", "gm", …). */
async function postChat(content, { mode, rolls = [], speaker } = {}) {
  const data = {
    content,
    rolls,
    speaker: speaker ?? ChatMessage.implementation.getSpeaker({ alias: game.i18n.localize("OAS.Firefly") }),
    style: CONST.CHAT_MESSAGE_STYLES.OTHER
  };
  if (rolls.length) data.sound = CONFIG.sounds.dice;
  ChatMessage.implementation.applyMode(data, mode ?? game.settings.get("core", "messageMode"));
  return ChatMessage.implementation.create(data);
}

/* -------------------------------------------- */
/*  Tracciati                                   */
/* -------------------------------------------- */

export const Tracks = {
  /** Il pannello tracciati del sistema Wildsea è disponibile? */
  get available() {
    return !!game.wildsea?.trackDatabase;
  },

  /**
   * Aggiunge un tracciato al pannello tracciati di Wildsea.
   * @param {TrackComponent|object} track  Componente o dati grezzi {label, groups, visibility}
   */
  async spawn(track) {
    return (await this.spawnMany([track]))?.[0];
  },

  /**
   * Aggiunge più tracciati con una sola scrittura dell'impostazione di mondo, in coda alle precedenti.
   * Non usa `trackDatabase.addTrack()`: non attende il salvataggio, quindi due chiamate ravvicinate
   * leggono la stessa lista e l'ultima cancella le altre (con un server lento si perdono tracciati).
   * @param {(TrackComponent|object)[]} tracks
   */
  async spawnMany(tracks) {
    if (!game.user.isGM) return ui.notifications.warn("OAS.Warn.gmOnly", { localize: true });
    if (!this.available) return ui.notifications.error("OAS.Warn.noTrackPanel", { localize: true });

    const components = tracks.map((t) => (t instanceof TrackComponent
      ? t
      : new TrackComponent({ id: foundry.utils.randomID(), visibility: "open", ...t }, { strict: true })));
    const write = trackWrites.then(async () => {
      const all = { ...game.wildsea.trackDatabase.getTrackData() };
      for (const c of components) {
        const id = foundry.utils.randomID();
        // stessa forma dei tracciati creati da addTrack() del sistema Wildsea
        all[id] = { id, ...c.toTrackData(), value: 0, burn: 0, max: c.max };
      }
      await game.settings.set(SYSTEM_ID, "activeTracks", all);
    });
    trackWrites = write.catch(() => {});
    await write;
    for (const c of components) {
      ui.notifications.info(game.i18n.format("OAS.Info.trackAdded", { label: c.label, max: c.max }));
    }
    return components;
  }
};

/** Coda delle scritture su `wildsea.activeTracks`: ogni scrittura legge il risultato della precedente. */
let trackWrites = Promise.resolve();

/* -------------------------------------------- */
/*  Pericoli (Hazards)                          */
/* -------------------------------------------- */

export const Hazards = {
  /** Carica tutti i Pericoli del compendium che portano componenti "encounters". */
  async catalogue() {
    const pack = game.packs.get(PACKS.actors);
    if (!pack) return [];
    const docs = await pack.getDocuments({ type__in: ["hazard", "raider"] });
    return docs.filter((d) => getComponents(d, "encounters").length || d.type === "hazard")
      .sort((a, b) => a.sort - b.sort);
  },

  /** Stranezze (quirk) disponibili su un Pericolo. */
  quirksOf(actor) {
    return actor.items.filter(isQuirk);
  },

  /**
   * COMPOSIZIONE: Pericolo base + stranezze scelte + tracciati dell'incontro.
   * Crea un Actor nel mondo (copia snella del Pericolo) e, se richiesto, i tracciati sul pannello.
   * @param {string} uuid                       UUID del Pericolo (compendium o mondo)
   * @param {object} [options]
   * @param {string|null} [options.encounterId] Incontro d'esempio da usare
   * @param {string[]|null} [options.quirks]    Id delle stranezze da mantenere (default: quelle dell'incontro)
   * @param {boolean} [options.createActor]     Crea l'Actor composto nel mondo
   * @param {boolean} [options.spawnTracks]     Aggiunge i tracciati al pannello
   */
  async compose(uuid, { encounterId = null, quirks = null, createActor = true, spawnTracks = true } = {}) {
    if (!game.user.isGM) return ui.notifications.warn("OAS.Warn.gmOnly", { localize: true });
    const source = await fromUuid(uuid);
    if (!source) return ui.notifications.error(game.i18n.format("OAS.Warn.notFound", { uuid }));

    const encounter = encounterId ? getComponent(source, "encounters", encounterId) : null;
    const chosen = new Set(quirks ?? encounter?.quirks ?? []);
    const quirkItems = this.quirksOf(source).filter((q) => chosen.has(q.id));

    let actor = null;
    if (createActor) {
      const data = source.toObject();
      delete data._id;
      // Le stranezze non scelte vengono rimosse: l'Actor composto mostra solo ciò che è in gioco.
      data.items = data.items.filter((i) => !isQuirk(i) || chosen.has(i._id));
      const suffix = encounter?.label ?? quirkItems.map((q) => q.name).join(", ");
      data.name = suffix ? `${source.name} – ${suffix}` : source.name;
      data.folder = (await encounterFolder()).id;
      data._stats = { compendiumSource: source.uuid };
      foundry.utils.setProperty(data, `flags.${MODULE_ID}.composition`, {
        source: source.uuid, encounter: encounterId, quirks: [...chosen]
      });
      actor = await Actor.implementation.create(data);
    }

    if (spawnTracks && encounter) await Tracks.spawnMany(encounter.tracks);

    const content = await renderTemplate(TEMPLATES.chatEncounter, {
      hazard: source, actorLink: actor ? `@UUID[${actor.uuid}]{${actor.name}}` : "", encounter, quirks: quirkItems,
      tracks: encounter?.tracks.map((t) => ({ label: t.label, groups: t.groups, max: t.max })) ?? []
    });
    await postChat(content, { mode: "gm" });
    actor?.sheet.render({ force: true });
    return actor;
  },

  /** Mostra ai giocatori i segni della presenza del Pericolo, senza rivelarne il nome. */
  async revealPresence(uuid, { mode = "public" } = {}) {
    const hazard = await fromUuid(uuid);
    if (!hazard) return;
    const senses = ["sight", "sound", "smell", "taste", "touch"]
      .map((sense) => ({ label: game.i18n.localize(`OAS.Sense.${sense}`), lines: (hazard.system[sense] ?? []).map((s) => s.text) }))
      .filter((s) => s.lines.length);
    const content = await renderTemplate(TEMPLATES.chatPresence, { senses });
    return postChat(content, { mode });
  },

  /** Elenca in chat le risorse raccoglibili dal Pericolo, con collegamenti trascinabili. */
  async loot(uuid, { mode = "public" } = {}) {
    const hazard = await fromUuid(uuid);
    if (!hazard) return;
    const groups = {};
    for (const item of hazard.items.filter((i) => i.type === "resource")) {
      const type = item.system.type || "cargo";
      (groups[type] ??= { label: game.i18n.localize(`OAS.Resource.${type}`), items: [] }).items.push(`@UUID[${item.uuid}]{${item.name}}`);
    }
    const content = await renderTemplate(TEMPLATES.chatLoot, { hazard, groups: Object.values(groups) });
    return postChat(content, { mode });
  }
};

/** Cartella del mondo che raccoglie gli Actor composti (creata al primo uso). */
async function encounterFolder() {
  return game.folders.find((f) => f.type === "Actor" && f.name === ENCOUNTER_FOLDER)
    ?? Folder.implementation.create({ name: ENCOUNTER_FOLDER, type: "Actor", color: "#3b5323" });
}

/* -------------------------------------------- */
/*  Viaggi e turni di guardia                   */
/* -------------------------------------------- */

export const Journeys = {
  /** I viaggi predefiniti sono componenti del diario "Le onde circostanti". */
  async presets() {
    const journal = await findByKey("JournalEntry", "waves");
    return journal ? getComponents(journal, "journeys") : [];
  },

  async start(id) {
    const preset = (await this.presets()).find((j) => j.id === id);
    if (!preset) return ui.notifications.error(game.i18n.format("OAS.Warn.notFound", { uuid: id }));
    return Tracks.spawn(preset.track);
  },

  /**
   * Tiro di fortuna d6 a ogni interruzione di un viaggio.
   * @param {string} [key]  Chiave della tabella (il `luckTable` del viaggio); di default "Restringere le possibilità".
   */
  async luckRoll(key = "narrowing-luck") {
    const table = await findByKey("RollTable", key);
    if (!table) return;
    const roll = await new Roll("1d6").evaluate();
    const [result] = table.getResultsForRoll(roll.total);
    const content = await renderTemplate(TEMPLATES.chatLuck, {
      title: table.name, total: roll.total, text: result?.description || result?.name || ""
    });
    return postChat(content, { rolls: [roll] });
  },

  /** Tira su una delle tabelle dei risultati di guardia (pace, ordine, natura). */
  async watch(kind) {
    const table = await findByKey("RollTable", `watch-${kind}`);
    return table?.draw();
  }
};

/* -------------------------------------------- */
/*  La Hanging Manor                            */
/* -------------------------------------------- */

export const Manor = {
  /**
   * Generatore di stanze: 3d6 letti in ordine (area, caratteristica, sfida).
   * @param {object} [overrides]  Sostituisce un dado con "A" o "B" (opzioni generiche), es. {feature: "A"}
   */
  async generateRoom(overrides = {}) {
    const keys = { area: "manor-area", feature: "manor-feature", challenge: "manor-challenge" };
    const roll = await new Roll("3d6").evaluate();
    const faces = roll.dice[0].results.map((r) => r.result);

    const parts = [];
    for (const [i, [slot, key]] of Object.entries(Object.entries(keys))) {
      const table = await findByKey("RollTable", key);
      const face = overrides[slot] ?? faces[i];
      const text = typeof face === "string"
        ? (table?.getFlag(MODULE_ID, "alternatives")?.[face] ?? "")
        : (() => { const r = table?.getResultsForRoll(face)[0]; return r?.description || r?.name || ""; })();
      parts.push({ slot: game.i18n.localize(`OAS.Manor.${slot}`), face, text: text.replace(/<\/?p>/g, "") });
    }
    const content = await renderTemplate(TEMPLATES.chatRoom, { parts });
    return postChat(content, { rolls: [roll], mode: "gm" });
  }
};
