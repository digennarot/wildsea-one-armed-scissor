/**
 * ENTITÀ – PERICOLI (Actor "hazard" del sistema Wildsea)
 * Ogni ricetta elenca i componenti che il build assembla:
 *   drives/aspects/quirks → Item "attribute"     presence → system.sight/sound/smell/taste
 *   resources → Item "resource" (dal catalogo)   encounters → flags.<modulo>.components.encounters
 */
import { L, p } from "../lib.mjs";

export const HAZARDS = [
  {
    slug: "librico-ray",
    name: "Librico Ray",
    img: "icons/creatures/fish/fish-marlin-swordfight-blue.webp",
    system: { type: "Bestia", size: "huge", traits: "Una fame di parola scritta" },
    description: p(
      "Creature rare con un appetito ancora più raro, le librico ray (che in realtà sono una specie di lumaca e non hanno nulla a che fare con i vecchi mari salati) sono impegnate in una caccia infinita e vorace alla parola stampata. Si rimpinzano di libri e pergamene, bevendo l'inchiostro e masticando la carta per farne polpa con cui costruire il nido: non è la materia che cercano, ma il nebuloso potenziale, simile a un sussurro, delle parole su una pagina.",
      "La ray della Hanging Manor vive da cinquant'anni nei polverosi saloni del vecchio edificio, ed è stata portata in superficie insieme alla sua casa dal recente terremoto. È confusa e disorientata, e cerca di proteggere la sua letteratura accumulata e il suo territorio familiare dalle incursioni di saccheggiatori in cerca di libri come l'equipaggio della One-Armed Scissor.",
      "Usate una librico ray quando volete che l'equipaggio affronti un avversario che potrebbe cercare lo stesso tipo di bottino, ma per una ragione molto diversa, o quando volete metterlo alla prova con qualcosa più interessato a divorare la sua scorta di carte nautiche che i suoi compagni o la sua ciurma."
    ),
    presence: {
      sight: ["Bava simile a inchiostro sulle foglie", "Una massa pulsante di carne viscida e coriacea", "Copertine di libri abbandonate"],
      sound: ["Lo spruzzo dell'inchiostro", "Lo schiocco umido di un fianco"],
      smell: ["Polveroso, umido, una biblioteca con il tetto che perde"],
      taste: ["Sangue amaro come inchiostro, ma pelle burrosa"]
    },
    drives: [
      { name: "Nascondersi e consumare", details: "Le ray sono quasi una specie in via d'estinzione sulle onde, soprattutto per la mancanza di nuovo materiale stampato. Si trovano molto più spesso a strisciare nei passaggi di antiche rovine, templi della conoscenza e cortili scolastici, spesso trascinate nel Sink o nel Drown dallo spostamento delle radici molto più in basso." }
    ],
    aspects: [
      { name: "Invertebrata", details: "Ma appiccicosa di inchiostro lavorato e colla da rilegatura. Può infilarsi in spazi ristretti nonostante le grandi dimensioni, e lascia scie viscide che la rendono difficile da seguire. Le librico ray sono vulnerabili ai danni Flame, Salt e Acid, ma resistenti a Toxin e Spike." },
      { name: "Fauci di ray", details: "Senza denti ma abbastanza larghe da mordere e inghiottire. Infligge danni Blunt CQ." },
      { name: "Fame di carte", details: "Anche mentre difende il suo territorio, l'istinto primordiale della ray è consumare informazioni scritte: preferisce prendere di mira membri dell'equipaggio che portano con sé carte nautiche o libri, cercando di inghiottirli interi o di avvolgerli nel suo corpo gelatinoso (infliggendo pesanti danni Salt CQ e rubando quelle risorse nel processo)." }
    ],
    quirks: [
      { slug: "pinne-pagine", name: "Pinne come pagine che si girano", details: "Le pinne della librico ray sono molto sviluppate e decorate con glifi simili a parole, che le permettono di muoversi a velocità incredibile." },
      { slug: "sapere-inchiostro", name: "Sapere d'inchiostro", details: "Scritte in Highvin percorrono la pelle di alcune librico ray, raccontando antichi segreti se si riesce a leggerle sotto lo spesso strato di bava mangia-carta." },
      { slug: "ray-navigatrice", name: "Ray navigatrice", details: "Mentre la maggior parte delle ray consuma carte nautiche solo quando capita, questa ne ha sviluppato il gusto. Gli attacchi con le Fauci di ray distruggono le risorse Charts prima di infliggere danni all'equipaggio." },
      { slug: "pericolo-liquido", name: "Pericolo liquido", details: "Quando è infuriata o messa all'angolo, una librico ray potrebbe iniziare a spruzzare bava simile a inchiostro nell'area circostante, rendendo il terreno pericolosamente scivoloso o fastidiosamente appiccicoso. Un getto di questa sostanza può infliggere danni Toxin o Acid LR, e potrebbe oscurare la vista." }
    ],
    resources: ["mouldering-pre-v-tomes", "binding-glue", "inkblot-stomach", "ray-fins", "hunger-for-knowledge", "eat-to-learn", "library-road-sketch", "a-slimy-chart"],
    encounters: [
      {
        id: "home-advantage", label: "Vantaggio in casa", difficulty: "hard",
        summary: "Nella Hanging Manor la ray cala da un soffitto a volta o sfonda una fila di librerie. Alla prima interruzione cambia luogo (torre fatiscente, esterno dei muri); alla seconda si ritira nei seminterrati tra i cumuli di libri.",
        quirks: [],
        tracks: [{ id: "ray-home", label: "Librico Ray – Vantaggio in casa", groups: "6,6,4", visibility: "open" }]
      },
      {
        id: "hungry-cargo", label: "Carico affamato", difficulty: "hard",
        summary: "Nella stiva della Scissor, lo spazio ristretto le permette di colpire più membri dell'equipaggio (Blunt CQ). All'interruzione sfonda il soffitto e porta lo scontro sul ponte, destabilizzando la nave (tracciato a tempo), oppure fugge verso il suo territorio.",
        quirks: [],
        tracks: [
          { id: "ray-cargo", label: "Librico Ray – Carico affamato", groups: "8,5", visibility: "open" },
          { id: "scissor-sinking", label: "La Scissor scivola tra le onde", groups: "5", visibility: "open", notes: "Tracciato a tempo aggiuntivo: da aggiungere solo se la ray porta lo scontro sul ponte. Lunghezza proposta dal modulo (il PDF non la indica)." }
        ]
      }
    ]
  },
  {
    slug: "jackalbone-marauders",
    name: "Jackalbone Marauders",
    img: "icons/environment/people/charge.webp",
    system: { type: "Banda di pirati", size: "variable", traits: "Di tamburi e disonore" },
    description: p(
      "Uniti da legami familiari e dalla disponibilità a piegare la morale tradizionale, i Jackalbone sono predoni di navi e contrabbandieri di carichi illeciti. Pur essendo disposti a uccidere se necessario, non entrano in combattimento con quello scopo (a meno che non siano stati offesi), e annunciano le loro incursioni con un caratteristico rullo di tamburi, per avvertire i bersagli e permettere loro di arrendersi senza ferite o di difendersi con onore.",
      `Usate i predoni se volete che l'equipaggio affronti un antagonista intelligente, disposto a combattere per le risorse piuttosto che per sete di sangue. Per un combattimento navale usate ${L.actor("southern-march")}. Fazione: ${L.journal("faction-jackalbone")}.`
    ),
    presence: {
      sight: ["Navi con il mulcher a prua che si lanciano verso di voi", "Pirati ardent e ironbound, vestiti con i colori della foresta, armati di jagserry e sciabole"],
      sound: ["Tamburi da incursione nel vento", "Grida di resa, perché nessun carico vale il sangue"]
    },
    drives: [
      { name: "Saccheggiare le navi mercantili", details: "Semplici e diretti, i Jackalbone non hanno scrupoli a spogliare una nave del suo carico e non si fanno problemi se per farlo bisogna vincere uno scontro." }
    ],
    aspects: [
      { name: "Strappare e lacerare", details: "I Jackalbone Marauders sono sempre in movimento, e attaccano tanto con le jagserry (danni Serrated CQ) quanto con le sciabole (danni Keen CQ). Alcuni portano balestre, che infliggono danni Keen o Blunt LR a seconda delle munizioni caricate." },
      { name: "Manovra a tenaglia", details: "I predoni ironbound tendono ad attaccare frontalmente, lasciando che la loro resistenza ai danni Blunt e Keen assorba i colpi degli avversari. Nel frattempo i predoni ardent, privi di difese naturali, si spostano sui fianchi o su posizioni sopraelevate per incalzare l'attacco." }
    ],
    quirks: [
      { slug: "svolazzo-tamburino", name: "Svolazzo del tamburino", details: "Se un gruppo di Jackalbone perde un membro, il loro tamburino potrebbe attaccare un ritmo da incursione per rafforzarne la determinazione. Finché questo ritmo continua, l'equipaggio ha cut quando si difende dagli attacchi dei predoni." }
    ],
    resources: ["bone-jagserry", "ochre-sporescarf", "jackal-skin-drums", "blood-or-cargo", "honour-among-thieves", "secretive-logbook", "smudged-trade-route-chart", "stolen-crates", "pile-of-books"],
    encounters: [
      {
        id: "boarding-party", label: "Squadra d'assalto", difficulty: "hard",
        summary: "Una piccola nave si affianca e i predoni saltano sul ponte. Il tracciato copre l'intero gruppo: all'interruzione la loro nave sperona la fiancata, mordendo lo scafo e destabilizzando il ponte.",
        quirks: ["svolazzo-tamburino"],
        tracks: [{ id: "jackalbone-boarding", label: "Jackalbone – Squadra d'assalto", groups: "8,3", visibility: "open" }]
      },
      {
        id: "captains-guard", label: "La guardia del capitano", difficulty: "easier",
        summary: "Una capitana dei Jackalbone con due ironbound che assorbono i colpi rivolti a lei. All'interruzione cadono uno o entrambi gli ironbound: la capitana offre la resa, ma si può continuare a combattere.",
        quirks: [],
        tracks: [{ id: "jackalbone-guard", label: "Jackalbone – La guardia del capitano", groups: "4,6", visibility: "open" }]
      }
    ]
  },
  {
    slug: "pinwolf",
    name: "Pinwolf",
    img: "icons/creatures/abilities/bear-roar-bite-brown.webp",
    system: { type: "Bestia", size: "medium", traits: "Predatori rapidi e scattanti" },
    description: p(
      "L'aspetto più pericoloso di un pinwolf? È una bella lotta tra gli arti appuntiti come stiletti, le lingue a cavatappi che perforano e gli affinati istinti predatori. Uno dei predatori più comuni e allo stesso tempo più temuti del wildsea, ogni marinaio avrà probabilmente incontrato dei pinwolf a un certo punto della sua carriera.",
      "I pinwolf che cacciano vicino alla lingua di terra di Three Masks non sono più pericolosi dei loro simili più diffusi, ma nemmeno meno pericolosi. Sono però attivi: il terremoto del mese scorso ha alterato le loro abitudini di caccia consolidate allontanando le prede, rendendo le loro azioni un po' meno prevedibili.",
      `Vedi anche la scheda del manuale base: ${L.uuid("Compendium.wildsea.hazards.Actor.npvNvqXVfXw5uev0", "Spinolupi")}.`
    ),
    presence: {
      sight: ["Scatti di movimento innaturale", "Lunghe lingue frementi", "Pelo ruvido e pelle liscia sotto"],
      sound: ["Gli impatti secchi dei loro arti appuntiti", "Sibili quando si preparano ad attaccare", "Raschiare e zampettare se si muovono sul metallo"],
      smell: ["Muschiato, un misto di sudore e sangue"],
      taste: ["Carne dura e amara, a meno che non sia carbonizzata o fritta (e allora è sorprendentemente burrosa)"]
    },
    drives: [
      { name: "Cacciare i marinai incauti", details: "Di tutte le bestie delle onde fruscianti, i pinwolf sono forse i più abili nel capire e sfruttare le abitudini dei wildsailor. I branchi si stabiliscono attorno alle rotte di navigazione e alle barriere, pronti a tendere imboscate alle navi di passaggio." }
    ],
    aspects: [
      { name: "Arti appuntiti", details: "I pinwolf possono arrampicarsi su qualsiasi superficie che i loro arti riescano a perforare, e i più forti riescono a bucare perfino il metallo. Questi arti infliggono danni Spike CQ da leggeri a medi, e le cariche possono infliggere danni Blunt medi." },
      { name: "Movimento scattante", details: "I pinwolf si muovono a scatti rapidi e imprevedibili, il che li rende difficili da evitare. Aggiungete cut alle azioni compiute per schivare o comunque sfuggire a un pinwolf mentre ha piena libertà di movimento." },
      { name: "Lingua a cavatappi", details: "Incredibilmente mobile e muscolosa, serve ad avvolgere prede più piccole e avvicinarle alle mascelle inferiori simili a mandibole. È rivestita di delicati recettori olfattivi, usati per assaggiare l'aria e seguire con precisione prede che non vedono." }
    ],
    quirks: [
      { slug: "pelle-corazzata", name: "Pelle corazzata", details: "Il pelo del pinwolf è infeltrito e irto di spine, il che gli dà resistenza ai danni Keen e Blunt." },
      { slug: "maculato", name: "Maculato", details: "Il manto del pinwolf cambia e tremola, offrendogli un mimetismo efficace contro le onde fruscianti e rendendolo difficile da seguire in un combattimento o in un inseguimento." },
      { slug: "massiccio", name: "Massiccio", details: "Un esemplare alfa. Infligge danni aumentati, e può mordere ferocemente per infliggere danni Serrated." },
      { slug: "famelico", name: "Famelico", details: "Spinto alla disperazione dalla fame e dal crezzerin insieme, il lupo ha lingua, bocca ed esofago assurdamente gonfi. Cercherà di inghiottire le prede intere." },
      { slug: "addestrato", name: "Addestrato", details: "Il pinwolf ha un collare e una bardatura, segni di civiltà e di proprietà, ma è tornato allo stato selvatico. Bestie simili potrebbero essere calmate o addomesticate con un po' di impegno e del cibo adatto come esemplare." }
    ],
    resources: ["pin-limb", "flexible-tongue", "beast-bones", "staccatomygdala", "pinwolf-hide", "unsettling-movement", "approaching-pack"],
    encounters: [
      {
        id: "scavenger-half-pack", label: "Mezzo branco di spazzini", difficulty: "easier",
        summary: "Tre pinwolf magri per la fame frugano tra i resti di un naufragio o di un insediamento. Ogni gruppo di caselle è un pinwolf: a ogni interruzione ne cade uno e gli altri potrebbero fuggire.",
        quirks: [],
        tracks: [{ id: "pinwolf-scavengers", label: "Pinwolf – Mezzo branco di spazzini", groups: "3,3,3", visibility: "open" }]
      },
      {
        id: "true-pack", label: "Un vero branco di pinwolf", difficulty: "hard",
        summary: "Un alfa (Massiccio) a capo di quattro o cinque lupi. Le prime sei caselle sono l'alfa: ogni due danni si raggiunge un'interruzione e l'alfa prende il focus per un morso Serrated, con cut crescente sulla sua difesa. Le sei caselle a destra sono il branco. Riempire del tutto una delle due parti pone fine all'incontro.",
        quirks: ["massiccio"],
        tracks: [{ id: "pinwolf-true-pack", label: "Pinwolf – Un vero branco (alfa | branco)", groups: "2,2,2,6", visibility: "open" }]
      },
      {
        id: "twin-wolves", label: "Lupi gemelli", difficulty: "hard",
        summary: "Due pinwolf in coppia: il primo (Pelle corazzata, Massiccio, Famelico) all'interruzione muta per il crezzerin e attacca più bersagli; il secondo, maculato, cerca di trascinare un wildsailor oltre il bordo. All'interruzione del maculato il mimetismo svanisce.",
        quirks: ["pelle-corazzata", "massiccio", "famelico", "maculato"],
        tracks: [
          { id: "pinwolf-twin-brute", label: "Pinwolf – Il bruto famelico", groups: "3,6", visibility: "open" },
          { id: "pinwolf-twin-mottled", label: "Pinwolf – Il maculato", groups: "3,3", visibility: "open" }
        ]
      }
    ]
  }
];
