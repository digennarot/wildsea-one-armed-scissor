/**
 * PLANCIA DELLA LUCCIOLA
 * ----------------------
 * Applicazione ApplicationV2 + Handlebars per il GM (la Lucciola). Non contiene regole:
 * legge i componenti ECC dei documenti e delega ogni azione ai "sistemi" in ecc/systems.mjs.
 *
 * Schede:
 *   - Viaggio:  tracciati di viaggio predefiniti, tiro di fortuna, turni di guardia
 *   - Incontri: Pericoli del modulo, incontri d'esempio, stranezze da comporre
 *   - Villa:    generatore di stanze 3d6 e tracciati della Hanging Manor
 */
import { MODULE_ID, TEMPLATES } from "../config.mjs";
import { getComponents } from "../ecc/registry.mjs";
import { findByKey, Hazards, Journeys, Manor, Tracks } from "../ecc/systems.mjs";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

export default class FireflyBoard extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "oas-firefly-board",
    tag: "div",
    classes: [MODULE_ID, "oas-board"],
    window: {
      title: "OAS.Board.title",
      icon: "fa-solid fa-book-skull",
      resizable: true
    },
    position: { width: 560, height: 680 },
    actions: {
      startJourney: FireflyBoard.#onStartJourney,
      luckRoll: FireflyBoard.#onLuckRoll,
      watch: FireflyBoard.#onWatch,
      compose: FireflyBoard.#onCompose,
      spawnTrack: FireflyBoard.#onSpawnTrack,
      presence: FireflyBoard.#onPresence,
      loot: FireflyBoard.#onLoot,
      openDocument: FireflyBoard.#onOpenDocument,
      room: FireflyBoard.#onRoom,
      refresh: FireflyBoard.#onRefresh
    }
  };

  static PARTS = {
    header: { template: TEMPLATES.boardHeader },
    tabs: { template: "templates/generic/tab-navigation.hbs" },
    journey: { template: TEMPLATES.boardJourney, scrollable: [""] },
    encounters: { template: TEMPLATES.boardEncounters, scrollable: [""] },
    manor: { template: TEMPLATES.boardManor, scrollable: [""] }
  };

  static TABS = {
    primary: {
      tabs: [
        { id: "journey", icon: "fa-solid fa-compass" },
        { id: "encounters", icon: "fa-solid fa-paw" },
        { id: "manor", icon: "fa-solid fa-dungeon" }
      ],
      initial: "journey",
      labelPrefix: "OAS.Board.tabs"
    }
  };

  /** Dati caricati in modo pigro dai compendium e tenuti in cache fino a "Aggiorna". */
  #cache = null;

  /** Apre la plancia, o la chiude se è già aperta. */
  static toggle() {
    const existing = foundry.applications.instances.get("oas-firefly-board");
    if (existing) return existing.close();
    return new FireflyBoard().render({ force: true });
  }

  async #load() {
    if (this.#cache) return this.#cache;
    const [journeys, hazards, manorJournal] = await Promise.all([
      Journeys.presets(),
      Hazards.catalogue(),
      findByKey("JournalEntry", "manor")
    ]);
    this.#cache = { journeys, hazards, manorJournal };
    return this.#cache;
  }

  /** @override */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const { journeys, hazards, manorJournal } = await this.#load();

    context.isGM = game.user.isGM;
    context.trackPanel = Tracks.available;
    context.journeys = journeys.map((j) => ({
      id: j.id, label: j.label, summary: j.summary, groups: j.track.groups, max: j.track.max, luckTable: j.luckTable
    }));
    context.watches = ["peace", "order", "nature"].map((kind) => ({ kind, label: game.i18n.localize(`OAS.Watch.${kind}`) }));
    context.hazards = hazards.map((actor) => ({
      uuid: actor.uuid,
      name: actor.name,
      img: actor.img,
      traits: [actor.system.size && game.i18n.localize(`wildsea.${actor.system.size}`), actor.system.traits].filter(Boolean).join(" · "),
      quirks: Hazards.quirksOf(actor).map((q) => ({ id: q.id, name: q.name })),
      encounters: getComponents(actor, "encounters").map((e) => ({
        id: e.id,
        label: e.label,
        difficulty: e.difficultyLabel,
        hard: e.difficulty === "hard",
        summary: e.summary,
        quirks: e.quirks,
        tracks: e.tracks.map((t) => `${t.label} [${t.groups}]`).join(" · ")
      }))
    }));
    context.manorTracks = manorJournal
      ? getComponents(manorJournal, "tracks").map((t) => ({ id: t.id, label: t.label, groups: t.groups, visibility: t.visibility, notes: t.notes, source: manorJournal.uuid }))
      : [];
    context.manorUuid = manorJournal?.uuid;
    return context;
  }

  /** @override */
  async _preparePartContext(partId, context, options) {
    context = await super._preparePartContext(partId, context, options);
    if (partId in (context.tabs ?? {})) context.tab = context.tabs[partId];
    return context;
  }

  /* -------------------------------------------- */
  /*  Azioni                                      */
  /* -------------------------------------------- */

  static async #onStartJourney(_event, target) {
    return Journeys.start(target.dataset.id);
  }

  static async #onLuckRoll(_event, target) {
    return Journeys.luckRoll(target.dataset.table);
  }

  static async #onWatch(_event, target) {
    return Journeys.watch(target.dataset.kind);
  }

  /** Compone l'incontro leggendo le stranezze spuntate nella scheda del Pericolo. */
  static async #onCompose(_event, target) {
    const card = target.closest("[data-hazard]");
    const quirks = [...card.querySelectorAll("input[name='quirk']:checked")].map((i) => i.value);
    const encounterId = target.dataset.encounter || null;
    // Se si compone un incontro senza toccare le stranezze, valgono quelle dell'incontro.
    const touched = card.dataset.touched === "true";
    // Un doppio clic creerebbe due Actor (e due cartelle): il pulsante resta spento finché la composizione non finisce.
    target.disabled = true;
    try {
      return await Hazards.compose(card.dataset.hazard, {
        encounterId,
        quirks: encounterId && !touched ? null : quirks
      });
    } finally {
      target.disabled = false;
    }
  }

  static async #onSpawnTrack(_event, target) {
    const { label, groups, visibility } = target.dataset;
    return Tracks.spawn({ label, groups, visibility });
  }

  static async #onPresence(_event, target) {
    return Hazards.revealPresence(target.closest("[data-hazard]").dataset.hazard);
  }

  static async #onLoot(_event, target) {
    return Hazards.loot(target.closest("[data-hazard]").dataset.hazard);
  }

  static async #onOpenDocument(_event, target) {
    const doc = await fromUuid(target.dataset.uuid);
    return doc?.sheet.render({ force: true });
  }

  static async #onRoom(_event, target) {
    const overrides = {};
    for (const slot of ["area", "feature", "challenge"]) {
      const value = this.element.querySelector(`select[name='${slot}']`)?.value;
      if (value) overrides[slot] = value;
    }
    return Manor.generateRoom(overrides);
  }

  static async #onRefresh() {
    this.#cache = null;
    return this.render();
  }

  /** @override – segna le stranezze come "modificate a mano" per la composizione. */
  async _onRender(context, options) {
    await super._onRender(context, options);
    for (const input of this.element.querySelectorAll("[data-hazard] input[name='quirk']")) {
      input.addEventListener("change", (event) => {
        event.currentTarget.closest("[data-hazard]").dataset.touched = "true";
      });
    }
  }
}
