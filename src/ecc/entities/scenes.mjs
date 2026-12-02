/**
 * ENTITÀ – SCENE (teatro della mente)
 * Ogni scena ha un livello con il fondale, è collegata al diario del luogo e porta una Nota
 * (segnaposto sulla mappa) per ogni pagina del diario elencata in `notes`.
 * Coordinate delle note in frazioni della scena (0–1).
 */
const ART = "modules/wildsea-one-armed-scissor/assets/scenes";

export const SCENES = [
  {
    key: "three-masks", name: "Three Masks", journal: "three-masks", page: "arrival",
    src: `${ART}/three-masks.webp`, thumb: `${ART}/three-masks-thumb.webp`, width: 2400, height: 1600,
    notes: [
      ["arrival", 0.12, 0.12], ["polaskis", 0.30, 0.10], ["shattered-socket", 0.70, 0.10],
      ["overlook-house", 0.88, 0.12], ["residents", 0.12, 0.55], ["threads", 0.88, 0.55]
    ]
  },
  {
    key: "waves", name: "Le onde circostanti", journal: "waves", page: "describe",
    src: `${ART}/waves.webp`, thumb: `${ART}/waves-thumb.webp`, width: 2400, height: 1600,
    notes: [["describe", 0.12, 0.12], ["journey", 0.88, 0.12], ["watch", 0.12, 0.55], ["threads", 0.88, 0.55]]
  },
  {
    key: "scissor", name: "La One-Armed Scissor", journal: "scissor", page: "arrival",
    src: `${ART}/scissor.webp`, thumb: `${ART}/scissor-thumb.webp`, width: 2400, height: 1600,
    notes: [
      ["arrival", 0.10, 0.10], ["main-deck", 0.28, 0.08], ["captains-cabin", 0.72, 0.08], ["where", 0.90, 0.10],
      ["crew-quarters", 0.10, 0.45], ["hold", 0.90, 0.45], ["engine-galley", 0.10, 0.65], ["threads", 0.90, 0.65]
    ]
  },
  {
    key: "manor", name: "La Hanging Manor", journal: "manor", page: "overview",
    src: `${ART}/manor.webp`, thumb: `${ART}/manor-thumb.webp`, width: 2400, height: 2040,
    notes: [
      ["overview", 0.50, 0.08], ["rooms", 0.15, 0.20], ["describe", 0.85, 0.20],
      ["echoing-halls", 0.30, 0.38], ["chain-crossing", 0.70, 0.30], ["observatory", 0.55, 0.22],
      ["ray-nest", 0.40, 0.58], ["pinwolf-den", 0.25, 0.14], ["jackalbone-port", 0.55, 0.85],
      ["threads", 0.85, 0.60], ["finale", 0.15, 0.70]
    ]
  },
  {
    key: "fyzeo", name: "Port Fyzeo", journal: "fyzeo", page: "port",
    src: `${ART}/fyzeo.webp`, thumb: `${ART}/fyzeo-thumb.webp`, width: 2400, height: 1600,
    notes: [
      ["port", 0.12, 0.12], ["chemical-tax", 0.30, 0.10], ["the-argument", 0.70, 0.10], ["such-great-heights", 0.88, 0.12],
      ["locals", 0.12, 0.55], ["verdant-words", 0.88, 0.55], ["dangers", 0.12, 0.72]
    ]
  }
];
