/**
 * ENTITÀ – PNG (Actor "npc" del sistema Wildsea)
 * Campi di sistema: bloodline, profession, faction, kind, appearance, manner, voice, personality, description.
 * I drive sono Item "attribute" di tipo drive, ricavati dal testo dell'avventura.
 */
import { L, p, npcBox as box } from "../lib.mjs";

export const NPCS = [
  {
    slug: "makhis-ahman",
    name: "Makhis Ahman",
    img: "icons/environment/people/commoner.webp",
    system: {
      bloodline: "Ardent", profession: "Sovrintendente del molo", faction: "Three Masks",
      appearance: "Barba ispida, occhi gentili, mani segnate da cicatrici",
      manner: "Burbero, navigato e colto", voice: "Parla Chthonic", personality: "Preoccupato"
    },
    description: box([
      ["Essenziale", "Lui, anziano ardent, probabilmente lo si trova a bere da Polaski's o a lavorare al molo quando l'equipaggio arriva"],
      ["Specialità", "Sa molto di libri, di rotte commerciali locali e del passato della One-Armed Scissor, parla Chthonic"]
    ]) + p(
      "Prima di farsi strada fino al ruolo di sovrintendente del molo locale, Makhis era lui stesso un bibliotecario-recuperatore itinerante, costretto a ritirarsi dall'equipaggio della One-Armed Scissor molti anni fa dopo una ferita di cui si rifiuta di parlare nel dettaglio. Chi è esperto potrebbe riconoscere i segni sulle sue mani come ustioni guarite: quale disastro legato al fuoco ha causato il suo allontanamento dalla nave perduta?",
      `Il suo ritratto è appeso nella cabina del capitano della Scissor: ${L.res("portrait-of-makhis")}.`
    ),
    drives: [{ name: "Riportare a casa la Scissor", details: "La nave-biblioteca è stata la sua vita: vuole sapere che fine ha fatto, e magari che qualcuno la vada a cercare." }]
  },
  {
    slug: "tzerik-tochiaska",
    name: "Tzerik Tochiaska",
    img: "icons/environment/people/cleric-grey.webp",
    system: {
      bloodline: "Tzelicrae", profession: "Contrabbandiere e fornitore di pettegolezzi", faction: "Three Masks (amico dei Jackalbone)",
      appearance: "Pelle di seta e molti arti, giacca voluminosa a più strati, pipa dal lungo cannello",
      manner: "Arrogante, distaccato finché non si fa amicizia", voice: "Preferisce parlare Knock", personality: "Adora diffondere voci a chi si dimostra un buon pubblico"
    },
    description: box([
      ["Essenziale", "Loro, tzelicrae, probabilmente lo si trova avvolto in una nube di tabacco da acid-pipe nella fumeria"],
      ["Specialità", "Conosce le zone pericolose dei dintorni, preferisce parlare Knock"]
    ]) + p(
      "Tzerik non è tipo da sostenere le imprese dei benefattori, ma ama un buon pettegolezzo, soprattutto se in cambio ottiene qualche informazione senza che vengano interrotte le storie che racconta. Gli abitanti di Three Masks conoscono le abitudini da contrabbandiere di Tzerik e chiudono un occhio finché porta merci utili... Ma potrebbero non farlo se sapessero che intrattiene rapporti amichevoli con i Jackalbone, che in passato lo hanno aiutato a contrabbandare merci.",
      "Dopo il recente terremoto di radici, Tzerik ha visto aumentare le vecchie opere in muratura e i mobili pre-Verdant: qualcosa dalle profondità deve essere stato spinto in superficie."
    ),
    drives: [{ name: "Scambiare voci", details: "Vuole storie e informazioni nuove, possibilmente in cambio delle sue." }]
  },
  {
    slug: "old-spar-lizbeth",
    name: "Old-Spar Lizbeth",
    img: "icons/environment/people/spearfighter.webp",
    system: {
      bloodline: "Ironbound", profession: "Cartografa", faction: "Three Masks",
      appearance: "Muscoli di cime da carrucola e una pelle di assi di scafo inchiodate insieme, una scintilla d'anima tremolante",
      manner: "Allegra ma pesantemente lenta", voice: "", personality: "Offre consigli gratuitamente"
    },
    description: box([
      ["Essenziale", "Lei, ironbound massiccia, non lascia quasi mai la cartoika (riuscirebbe anche solo a passare dalla porta?)"],
      ["Specialità", "Conosce la storia della regione, dispensa mappe e carte utili in cambio di esemplari interessanti, offre consigli gratuitamente"]
    ]) + p(
      "La cartoika non è un edificio molto grande, e la mole di Old-Spar fa sì che non possa fare a meno di incombere, in modo permanente e benintenzionato. Non si cura molto degli abitanti, che hanno poco bisogno di mappe, ma è felice di scambiare conoscenze e merci con i forestieri.",
      "Lizbeth potrebbe sapere più di quanto pensi, se stimolata con informazioni sul recente terremoto e sulle merci contrabbandate da Tzerik. Potrebbe non aver nemmeno sentito della scomparsa della Scissor... Ma se le si espone tutto, può aiutare l'equipaggio a ricostruire la posizione della Hanging Manor (tracciato di viaggio “Dirigersi alla villa”)."
    ),
    drives: [{ name: "Scambiare conoscenza", details: "Mappe e consigli in cambio di esemplari interessanti e notizie dalle onde." }]
  },
  {
    slug: "carshaw",
    name: "Carshaw",
    img: "icons/environment/people/archer.webp",
    system: {
      bloodline: "Tzelicrae", profession: "Guardia della fattoria di funghi", faction: "Three Masks",
      appearance: "Pelle fatta di tela e iuta, una zona della testa bulbosa che di tanto in tanto si contorce e si muove",
      manner: "Disperato e preoccupato", voice: "", personality: "Disposto a fare di tutto se l'equipaggio è disposto ad aiutare"
    },
    description: box([
      ["Essenziale", "Lui, tzelicrae, presidia una piattaforma lanciadardi nella fattoria di funghi sotto Three Masks"],
      ["Specialità", "Ha un familiare a bordo della One-Armed Scissor e ha già visitato la nave, sa un sacco di cose sui funghi, se la cava con un'arma di coperta"]
    ]) + p(
      "Le guardie della fattoria di funghi siedono ciascuna su una piattaforma appesa alla lingua di terra, appena sopra la fattoria. Carshaw chiamerà l'equipaggio al suo arrivo, per capire se si tratta di amici o nemici, ma lascerà la sua piattaforma per parlare con loro se intuisce che potrebbero aiutarlo a ritrovare la nave.",
      `La sorella di Carshaw, ${L.actor("techevez")}, un'altra mente-alveare tzelicrae con cui un tempo condivideva una pelle, è un'ingegnera della One-Armed Scissor: farebbe praticamente qualsiasi cosa per assicurarsi che sia al sicuro. Se l'equipaggio cerca di partire senza aiutare, Carshaw si sarà imbarcato di nascosto sulla loro nave.`
    ),
    drives: [{ name: "Salvare la sorella", details: "Techevez è a bordo della Scissor: Carshaw farebbe praticamente qualsiasi cosa per assicurarsi che sia al sicuro." }]
  },
  {
    slug: "techevez",
    name: "Techevez",
    img: "icons/environment/people/cleric-orange.webp",
    system: {
      bloodline: "Tzelicrae", profession: "Ingegnera della One-Armed Scissor", faction: "Equipaggio della One-Armed Scissor",
      appearance: "Simile a Carshaw, ha la pelle di tela e iuta e almeno tre braccia",
      manner: "Ferita e spaventata", voice: "", personality: "Sollevata nel vedere il fratello (se Carshaw viaggia con l'equipaggio)"
    },
    description: box([
      ["Essenziale", "Lei, tzelicrae, trovata nascosta nella sala macchine o nella stiva (a seconda di cosa si adatta meglio alla narrazione)"],
      ["Specialità", "È sulla Scissor da un po' e conosce la nave, forse ha visitato la Hanging Manor"]
    ]) + p(
      "<em>Possibile sopravvissuta.</em> Techevez è forse l'ultima sopravvissuta dell'attuale equipaggio della Scissor: è affamata, ferita e nervosa, ma ha anche una buona idea di cosa sia successo alla nave e all'equipaggio. Potrebbe essersi nascosta dai predoni, da un attacco di pinwolf, o perfino da un attacco a caccia di libri da parte della librico ray della villa.",
      "Nel finale potrebbe trovarsi nel nido della ray: prigioniera, nascosta, o perfino diventata sua amica."
    ),
    drives: [{ name: "Sopravvivere e tornare a casa", details: "Affamata, ferita e nervosa: vuole uscire viva dalle onde e riabbracciare il fratello." }]
  },
  {
    slug: "hove-haruman",
    name: "Hove Haruman",
    img: "icons/environment/people/commoner.webp",
    system: {
      bloodline: "", profession: "Capitano della One-Armed Scissor", faction: "Equipaggio della One-Armed Scissor",
      appearance: "Noto solo dal ritratto nella cabina del capitano", manner: "", voice: "", personality: ""
    },
    description: p(
      `L'attuale(?) capitano della Scissor. La sua cabina ospita i comandi della nave e il suo spazio personale: è il posto migliore per raccogliere informazioni sugli spostamenti della Scissor, sui suoi piani futuri e sui successi passati (${L.res("captains-annotated-log")}).`,
      "La sua sorte, come quella del resto dell'equipaggio, è una scelta della Lucciola: morto nella villa, barricato in una vecchia biblioteca, o miracolosamente vivo."
    ),
    drives: []
  }
];
