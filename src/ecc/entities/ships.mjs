/**
 * ENTITÀ – NAVI
 * Le parti nave sono componenti presi dal catalogo src/ecc/components/ship-parts.json
 * (copia tradotta del compendium "ship_aspects" del sistema, con compendiumSource).
 *
 * Nota sulle sedi "outrider chassis" (Crotalo/Sidewinder): il sistema somma i ratingMods di
 * tutti i fitting alle valutazioni della nave, ma quelli del telaio sono valori dell'OUTRIDER.
 * Per questo il build li rimuove (keepMods: false) e li riporta nei dettagli.
 */
import { p } from "../lib.mjs";

export const SHIPS = [
  {
    slug: "skeleton-key",
    name: "The Skeleton Key",
    type: "ship",
    img: "icons/environment/settlement/watchtower-cliff.webp",
    stakes: 15,
    parts: [
      "Small", "Sturdy",
      "Ceramic", "Sawprow", "Underscales", "Springwork",
      "Anchor System", "Firefly Lanterns", "Cargo Crane", "Signal Flares", "Workshop", "Galley", "Harpoon Turret",
      "Lemur Pack"
    ],
    notes: p(
      "Nave d'esempio pronta all'uso per l'equipaggio, se non c'è tempo di crearne una insieme.",
      "<strong>Ciurma:</strong> Lemur Pack – tiene la nave libera dagli insetti.",
      "<strong>Attacchi:</strong> Sawprow (Serrated CQ massiccio) · Underscales (Keen CQ massiccio) · Harpoon Turret (Spike LR massiccio)."
    ),
    cargo: []
  },
  {
    slug: "one-armed-scissor",
    name: "The One-Armed Scissor",
    type: "ship",
    img: "icons/sundries/books/book-stack.webp",
    stakes: 18,
    parts: [
      "Large", "Sleek",
      "Reef-Iron", "Broadwood", { name: "Sidewinder", keepMods: false }, "Flatbed", "Longjaw", "Grappling Array", "Chemical Compressor",
      "Anchor System", "Firefly Lanterns", "Cargo Crane", "Galley", "Cargo Bay Extension", "Wild-Bay Doors", "Lens Room", "Navigational Suite"
    ],
    notes: p(
      "La nave-biblioteca scomparsa. Chiamata dai più semplicemente “la Scissor”, è un monumento alla letteratura un tempo perduta.",
      "<strong>Valori dell'outrider (Sidewinder con Flatbed):</strong> Armour 2, Seals 3, Speed 1, Saws 2, Stealth 1, Tilt 3. L'alloggiamento degli outrider nella stiva è vuoto: gli outrider sono spariti.",
      "<strong>Attacchi:</strong> Longjaw (Serrated CQ massiccio) · Grappling Array (Spike LR massiccio).",
      "Il motore chimico ha bisogno di qualche riparazione, ma con un po' di cura può ancora far andare la nave: l'equipaggio potrebbe perfino reclamarla."
    ),
    cargo: ["Pile di libri antichi", "Carte di luoghi lontani", "(Forse) Indicazioni per la Hanging Manor"],
    conditions: ["Motore chimico da riparare", "Wild-Bay Doors lasciate aperte da settimane"]
  },
  {
    slug: "southern-march",
    name: "The Southern March",
    type: "raider",
    img: "icons/environment/settlement/ship.webp",
    parts: [
      "Small", "Light",
      "Reef-Iron", "Leviathan Bone", "Impellers", "Mulcher", "Magnetic Coils",
      "Anchor System", { name: "Raiding", label: "Raiding Motif" }, "Wrecker's Magnet", "Galley", "Shrapnel Cannon"
    ],
    // Nave predona: valutazioni dalla scheda nave del PDF (pag. 20)
    ratings: { armour: 3, seals: 2, speed: 4, saws: 3, stealth: 1, tilt: 2 },
    raider: { type: "Nave dei Jackalbone Marauders", size: "small", traits: "Tamburi da incursione e mulcher a prua" },
    notes: p(
      "La nave dei Jackalbone Marauders, per i combattimenti navali.",
      "<strong>Raiding Motif:</strong> fornisce porte stagne robuste, parapetti fortificati e un armadietto blindato con armi aggiuntive.",
      "<strong>Attacchi:</strong> Impellers (Blast CQ massiccio) · Mulcher (Serrated CQ massiccio) · Shrapnel Cannon (Serrated LR massiccio).",
      "<strong>Valutazioni:</strong> Armour 3, Seals 2, Speed 4, Saws 3, Stealth 1, Tilt 2 · <strong>Poste:</strong> 15."
    )
  }
];
