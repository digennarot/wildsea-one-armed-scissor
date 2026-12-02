/**
 * ECC – COMPONENTI
 * ----------------
 * Blocchi di dati atomici e riutilizzabili, validati con DataModel di Foundry v14.
 * Vivono nei flag del modulo (mai nello schema `system` del sistema Wildsea), quindi
 * le entità (Actor, JournalEntry…) restano documenti Wildsea standard e "snelli".
 *
 *   flags["wildsea-one-armed-scissor"].components = {
 *     tracks:     [TrackComponent…],      // tracciati di scena (pannello tracciati Wildsea)
 *     encounters: [EncounterComponent…],  // incontri d'esempio di un Pericolo
 *     journeys:   [JourneyComponent…]     // tracciati di viaggio predefiniti
 *   }
 */
import { DIFFICULTIES, GROUPS_PATTERN, TRACK_VISIBILITY } from "../config.mjs";

const { fields } = foundry.data;

/**
 * Un tracciato: lunghezza espressa in gruppi separati da interruzioni.
 * È lo stesso formato accettato da `game.wildsea.trackDatabase.addTrack()` e dall'enricher `@Track[...]`.
 */
export class TrackComponent extends foundry.abstract.DataModel {
  static defineSchema() {
    return {
      id: new fields.StringField({ required: true, blank: false }),
      label: new fields.StringField({ required: true, blank: false }),
      groups: new fields.StringField({
        required: true,
        blank: false,
        // false → errore di validazione standard di Foundry
        validate: (value) => GROUPS_PATTERN.test(value)
      }),
      visibility: new fields.StringField({ required: true, choices: TRACK_VISIBILITY, initial: "open" }),
      notes: new fields.StringField({ required: false, blank: true, initial: "" })
    };
  }

  /** Numero totale di caselle. */
  get max() {
    return this.groups.split(/[,|]/).reduce((total, n) => total + (parseInt(n) || 0), 0);
  }

  /** Dati nel formato del pannello tracciati del sistema. */
  toTrackData() {
    return { label: this.label, groups: this.groups.replace(/\s+/g, "").replaceAll("|", ","), visibility: this.visibility };
  }
}

/**
 * Un incontro d'esempio: uno o più tracciati, le stranezze da applicare al Pericolo
 * e un riassunto per la Lucciola. Comporre un incontro = Pericolo base + stranezze + tracciati.
 */
export class EncounterComponent extends foundry.abstract.DataModel {
  static defineSchema() {
    return {
      id: new fields.StringField({ required: true, blank: false }),
      label: new fields.StringField({ required: true, blank: false }),
      difficulty: new fields.StringField({ required: true, choices: Object.keys(DIFFICULTIES), initial: "hard" }),
      summary: new fields.StringField({ blank: true, initial: "" }),
      quirks: new fields.ArrayField(new fields.StringField({ blank: false })),
      tracks: new fields.ArrayField(new fields.EmbeddedDataField(TrackComponent))
    };
  }

  get difficultyLabel() {
    return game.i18n.localize(DIFFICULTIES[this.difficulty]);
  }
}

/** Un viaggio predefinito (Gestire un viaggio): un tracciato più un'eventuale tabella di fortuna alle interruzioni. */
export class JourneyComponent extends foundry.abstract.DataModel {
  static defineSchema() {
    return {
      id: new fields.StringField({ required: true, blank: false }),
      label: new fields.StringField({ required: true, blank: false }),
      summary: new fields.StringField({ blank: true, initial: "" }),
      track: new fields.EmbeddedDataField(TrackComponent),
      luckTable: new fields.StringField({ blank: true, initial: "" })
    };
  }
}

/** Mappa tipo di componente → classe. */
export const COMPONENT_MODELS = Object.freeze({
  tracks: TrackComponent,
  encounters: EncounterComponent,
  journeys: JourneyComponent
});
