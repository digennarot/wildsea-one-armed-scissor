/**
 * COMPONENTI – RISORSE
 * Catalogo unico di tutte le risorse dell'avventura. Ogni risorsa è definita una sola volta
 * e poi composta dove serve: nelle pagine dei luoghi (come collegamento), negli Actor dei
 * Pericoli (come Item incorporato) e nel compendium degli oggetti.
 *
 * type: salvage | specimen | whisper | chart | cargo
 * group: cartella del compendium (luogo in cui compare per la prima volta)
 * details: testo facoltativo; se assente si usa la descrizione generica del tipo.
 */
import { RAW_ENHANCED, RESOURCE_GROUPS_ENHANCED } from "./resources-enhanced.mjs";

export const RESOURCE_GROUPS = {
  "three-masks": "Three Masks",
  waves: "Le onde circostanti",
  scissor: "La One-Armed Scissor",
  manor: "La Hanging Manor",
  hazards: "Pericoli",
  ...RESOURCE_GROUPS_ENHANCED
};

/** [slug, nome, tipo, gruppo, luogo, dettagli?] */
const RAW = [
  // Three Masks – The Shattered Socket
  ["citrus-cheroot", "Citrus Cheroot", "specimen", "three-masks", "The Shattered Socket, Three Masks"],
  ["acid-pipe", "Acid-Pipe", "salvage", "three-masks", "The Shattered Socket, Three Masks"],
  ["rootquake-rumours", "Rootquake Rumours", "whisper", "three-masks", "The Shattered Socket, Three Masks", "Voci sul recente terremoto di radici, raccolte tra i contadini coperti di terra della fumeria."],
  ["words-in-bone", "Words in Bone", "whisper", "three-masks", "The Shattered Socket, Three Masks"],
  // Polaski's
  ["slow-brewed-mushroom-tea", "Slow-Brewed Mushroom Tea", "specimen", "three-masks", "Polaski's, Three Masks"],
  ["ink-black-ale", "Ink-Black Ale", "specimen", "three-masks", "Polaski's, Three Masks", "La birra di Polaski's: scura come l'inchiostro, amara, macchia i denti dopo qualche sorso."],
  ["chipped-amber-mugs", "Chipped Amber Mugs", "salvage", "three-masks", "Polaski's, Three Masks"],
  ["librarian-leavings", "Librarian Leavings", "whisper", "three-masks", "Polaski's, Three Masks"],
  ["map-of-three-masks", "Map of Three Masks", "chart", "three-masks", "Polaski's, Three Masks"],
  ["box-of-well-read-books", "Box of Well-Read Books", "cargo", "three-masks", "Polaski's, Three Masks"],
  // Overlook House
  ["parasite-wormapple", "Parasite Wormapple", "specimen", "three-masks", "Overlook House, Three Masks"],
  ["broken-spyglass", "Broken Spyglass", "salvage", "three-masks", "Overlook House, Three Masks"],
  ["printing-equipment", "Printing Equipment", "salvage", "three-masks", "Overlook House, Three Masks"],
  ["map-of-local-trade-routes", "Map of Local Trade Routes", "chart", "three-masks", "Overlook House, Three Masks"],
  ["weather-scarred-chart", "Weather-Scarred Chart", "chart", "three-masks", "Overlook House, Three Masks"],
  ["annotated-map", "Annotated Map", "chart", "three-masks", "Overlook House, Three Masks"],
  ["ancient-library-index-cards", "Ancient Library Index Cards", "chart", "three-masks", "Overlook House, Three Masks"],
  // Le onde circostanti
  ["fresh-splineapples", "Fresh Splineapples", "specimen", "waves", "le onde attorno a Three Masks"],
  ["muralfruit-bundles", "Muralfruit Bundles", "specimen", "waves", "le onde attorno a Three Masks"],
  ["ancient-literature", "Ancient Literature", "salvage", "waves", "le onde attorno a Three Masks"],
  ["leather-twists", "Leather Twists", "salvage", "waves", "le onde attorno a Three Masks"],
  ["binding-glue", "Binding Glue", "salvage", "waves", "le onde attorno a Three Masks; anche dalla librico ray"],
  ["the-open-waves", "The Open Waves", "whisper", "waves", "le onde attorno a Three Masks"],
  ["words-on-the-wind", "Words on the Wind", "whisper", "waves", "le onde attorno a Three Masks"],
  ["a-bark-carving", "A Bark Carving", "chart", "waves", "le onde attorno a Three Masks"],
  // One-Armed Scissor – ponte principale
  ["acid-flasks", "Acid Flasks", "salvage", "scissor", "il ponte principale della One-Armed Scissor"],
  ["alchemical-globules", "Alchemical Globules", "salvage", "scissor", "il ponte principale della One-Armed Scissor"],
  ["ancient-text", "Ancient Text", "salvage", "scissor", "il ponte principale della One-Armed Scissor"],
  ["branch-observations", "Branch Observations", "chart", "scissor", "il ponte principale della One-Armed Scissor"],
  // cabina del capitano
  ["stack-of-charts", "Stack of Charts", "salvage", "scissor", "la cabina del capitano della One-Armed Scissor"],
  ["portrait-of-makhis", "Portrait of Makhis", "salvage", "scissor", "la cabina del capitano della One-Armed Scissor", "Un ritratto incorniciato di Makhis Ahman ai tempi in cui era bibliotecario-recuperatore della Scissor, prima della ferita che lo costrinse a ritirarsi."],
  ["portrait-of-hove-haruman", "Portrait of Hove Haruman", "salvage", "scissor", "la cabina del capitano della One-Armed Scissor", "Il ritratto dell'attuale(?) capitano della Scissor, Hove Haruman."],
  ["far-reaching", "Far-Reaching", "whisper", "scissor", "la cabina del capitano della One-Armed Scissor"],
  ["we-do-this-for-the-words", "We Do This For The Words", "whisper", "scissor", "la cabina del capitano della One-Armed Scissor"],
  ["captains-annotated-log", "Captain's Annotated Log", "chart", "scissor", "la cabina del capitano della One-Armed Scissor", "Il diario di bordo annotato del capitano: rotte, piani futuri e successi passati della nave-biblioteca. Può rivelare la posizione della Hanging Manor."],
  // alloggi dell'equipaggio
  ["half-drunk-ale", "Half-Drunk Ale", "specimen", "scissor", "gli alloggi dell'equipaggio della One-Armed Scissor"],
  ["page-stuffed-pillow", "Page-Stuffed Pillow", "salvage", "scissor", "gli alloggi dell'equipaggio della One-Armed Scissor"],
  ["crewmates-diary", "Crewmate's Diary", "chart", "scissor", "gli alloggi dell'equipaggio della One-Armed Scissor"],
  // stiva
  ["librico-slime", "Librico Slime", "specimen", "scissor", "la stiva della One-Armed Scissor; il nido della librico ray", "Bava simile a inchiostro, sottoprodotto dei succhi digestivi a vocazione letteraria della librico ray. Brusisce di parole perdute."],
  ["crate-of-books", "Crate of Books", "cargo", "scissor", "la stiva della One-Armed Scissor"],
  ["stack-of-tomes", "Stack of Tomes", "cargo", "scissor", "la stiva della One-Armed Scissor"],
  ["rack-of-scrolls", "Rack of Scrolls", "cargo", "scissor", "la stiva della One-Armed Scissor"],
  // sala macchine e cambusa
  ["dried-fruit-rations", "Dried Fruit Rations", "specimen", "scissor", "la cambusa della One-Armed Scissor"],
  ["rusting-cookware", "Rusting Cookware", "salvage", "scissor", "la cambusa della One-Armed Scissor"],
  ["barrels-of-chemical-fuel", "Barrels of Chemical Fuel", "cargo", "scissor", "la sala macchine della One-Armed Scissor"],
  // Hanging Manor – corridoi echeggianti
  ["roof-roots", "Roof-Roots", "specimen", "manor", "i corridoi echeggianti della Hanging Manor"],
  ["wallpaper-fungus", "Wallpaper Fungus", "specimen", "manor", "i corridoi echeggianti della Hanging Manor"],
  ["to-and-fro", "To And Fro", "whisper", "manor", "i corridoi echeggianti della Hanging Manor"],
  ["right-back-at-you", "Right Back at You", "whisper", "manor", "i corridoi echeggianti della Hanging Manor"],
  // attraversamento delle catene
  ["rusting-iron-scrap", "Rusting Iron Scrap", "salvage", "manor", "l'attraversamento delle catene della Hanging Manor"],
  ["chain-sweet-chain", "Chain Sweet Chain", "whisper", "manor", "l'attraversamento delle catene della Hanging Manor"],
  // osservatorio
  ["broken-lens", "Broken Lens", "salvage", "manor", "la sala dell'osservatorio della Hanging Manor"],
  ["iron-telescope", "Iron Telescope", "salvage", "manor", "la sala dell'osservatorio della Hanging Manor"],
  ["astral-tale", "Astral Tale", "whisper", "manor", "la sala dell'osservatorio della Hanging Manor"],
  ["ancient-starchart", "Ancient Starchart", "chart", "manor", "la sala dell'osservatorio della Hanging Manor"],
  ["speculative-map-of-the-planets", "Speculative Map of the Planets", "chart", "manor", "la sala dell'osservatorio della Hanging Manor"],
  // nido della ray
  ["pulsing-egg", "Pulsing Egg", "specimen", "manor", "il nido della librico ray"],
  ["slime-stained-book", "Slime-Stained Book", "salvage", "manor", "il nido della librico ray"],
  ["leather-binding-scraps", "Leather Binding Scraps", "specimen", "manor", "il nido della librico ray"],
  ["spinning-a-sentence", "Spinning a Sentence", "whisper", "manor", "il nido della librico ray"],
  ["belly-of-the-beast", "Belly of the Beast", "whisper", "manor", "il nido della librico ray"],
  ["smudged-historical-scraps", "Smudged Historical Scraps", "chart", "manor", "il nido della librico ray"],
  // tana dei pinwolf
  ["pinwolf-fur", "Pinwolf Fur", "specimen", "manor", "la tana dei pinwolf nella Hanging Manor"],
  ["gnawed-bones", "Gnawed Bones", "specimen", "manor", "la tana dei pinwolf nella Hanging Manor"],
  ["this-is-where-they-sleep", "This Is Where They Sleep", "whisper", "manor", "la tana dei pinwolf nella Hanging Manor"],
  // covo dei Jackalbone
  ["coil-of-rope", "Coil of Rope", "salvage", "manor", "il covo dei Jackalbone nella Hanging Manor"],
  ["winch-equipment", "Winch Equipment", "salvage", "manor", "il covo dei Jackalbone nella Hanging Manor"],
  ["abandoned-drum", "Abandoned Drum", "salvage", "manor", "il covo dei Jackalbone nella Hanging Manor"],
  ["staging-area", "Staging Area", "whisper", "manor", "il covo dei Jackalbone nella Hanging Manor"],
  ["map-of-where-we-hit-them", "Map Of Where We Hit Them", "chart", "manor", "il covo dei Jackalbone nella Hanging Manor"],
  ["barrel-of-wine", "Barrel of Wine", "cargo", "manor", "il covo dei Jackalbone nella Hanging Manor"],
  // Pericoli – librico ray
  ["mouldering-pre-v-tomes", "Mouldering Pre-V Tomes", "salvage", "hazards", "la librico ray"],
  ["inkblot-stomach", "Inkblot Stomach", "specimen", "hazards", "la librico ray"],
  ["ray-fins", "Ray Fins", "specimen", "hazards", "la librico ray"],
  ["hunger-for-knowledge", "Hunger for Knowledge", "whisper", "hazards", "la librico ray"],
  ["eat-to-learn", "Eat to Learn", "whisper", "hazards", "la librico ray"],
  ["library-road-sketch", "Library Road Sketch", "chart", "hazards", "la librico ray"],
  ["a-slimy-chart", "A Slimy Chart", "chart", "hazards", "la librico ray"],
  // Pericoli – Jackalbone Marauders
  ["bone-jagserry", "Bone Jagserry", "salvage", "hazards", "i Jackalbone Marauders"],
  ["ochre-sporescarf", "Ochre Sporescarf", "salvage", "hazards", "i Jackalbone Marauders"],
  ["jackal-skin-drums", "Jackal-Skin Drums", "salvage", "hazards", "i Jackalbone Marauders"],
  ["blood-or-cargo", "Blood or Cargo", "whisper", "hazards", "i Jackalbone Marauders"],
  ["honour-among-thieves", "Honour Among Thieves", "whisper", "hazards", "i Jackalbone Marauders"],
  ["secretive-logbook", "Secretive Logbook", "chart", "hazards", "i Jackalbone Marauders"],
  ["smudged-trade-route-chart", "Smudged Trade-Route Chart", "chart", "hazards", "i Jackalbone Marauders", "Una carta delle rotte commerciali, aggiornata dopo il terremoto di radici."],
  ["stolen-crates", "Stolen Crates", "cargo", "hazards", "i Jackalbone Marauders"],
  ["pile-of-books", "Pile of Books", "cargo", "hazards", "i Jackalbone Marauders"],
  // Pericoli – pinwolf
  ["pin-limb", "Pin-Limb", "specimen", "hazards", "i pinwolf"],
  ["flexible-tongue", "Flexible Tongue", "specimen", "hazards", "i pinwolf"],
  ["beast-bones", "Beast Bones", "specimen", "hazards", "i pinwolf"],
  ["staccatomygdala", "Staccatomygdala", "specimen", "hazards", "i pinwolf"],
  ["pinwolf-hide", "Pinwolf Hide", "specimen", "hazards", "i pinwolf"],
  ["unsettling-movement", "Unsettling Movement", "whisper", "hazards", "i pinwolf"],
  ["approaching-pack", "Approaching Pack", "whisper", "hazards", "i pinwolf"]
];

export const RESOURCES = Object.fromEntries([...RAW, ...RAW_ENHANCED].map(([slug, name, type, group, source, details]) => [
  slug, { slug, name, type, group, source, details }
]));
