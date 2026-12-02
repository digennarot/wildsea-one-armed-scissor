/**
 * ENTITÀ – CONTENUTI DELL'EDIZIONE ENHANCED DIGITAL 1.0
 * Port Fyzeo, i seguiti ("La villa risorge"), Fyzean Pitchers, Muralist's Mirage,
 * due PNG di Fyzeo, il post Spielographer con i suoi aspetti, e due tabelle.
 * Testi tradotti dall'inglese; i nomi propri e delle risorse restano in originale,
 * come nel resto dell'avventura.
 */
import { L, p, box, npcBox, fiction, resList } from "../lib.mjs";

const ART = "modules/wildsea-one-armed-scissor/assets";
const discover = (items) => `<p><em>L'equipaggio potrebbe scoprire...</em></p><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

/* ============================================================ */
/*  PERICOLI                                                     */
/* ============================================================ */

export const HAZARDS_ENHANCED = [
  {
    slug: "fyzean-pitchers",
    name: "Fyzean Pitchers",
    img: "icons/magic/nature/plant-glowing-white-purple.webp",
    system: { type: "Pianta", size: "huge", traits: "La gola paziente" },
    description: p(
      "Chiamate come il porto attorno a cui sembrano ammassarsi, queste piante carnivore a otre hanno adattato le loro strategie di caccia per pescare i bocconi più gustosi: mercanti in viaggio e wildsailor incauti carichi di provviste. Perché catturare prede più piccole quando puoi attirare una cornucopia?",
      `Usate le fyzean pitchers se volete che l'equipaggio affronti una minaccia in agguato, che lo attiri con la promessa di ricco materiale di recupero prima di scattare in un inaspettato movimento predatorio. Prosperano nei dintorni di ${L.journal("fyzeo", "Port Fyzeo")}.`
    ),
    presence: {
      sight: ["Un nido incustodito di cianfrusaglie", "Una pianta dal corpo molle coperta da una coltre di foglie mimetiche", "Un fiore pallido dai petali cadenti"],
      sound: ["Un'esplosione di fruscii se un marinaio abbocca e si avvicina abbastanza", "Il morbido gorgoglio degli acidi gastrici"],
      smell: ["Un insolito sentore acido nell'aria"],
      taste: ["Il cuoio di pitcher non è una prelibatezza, ma in caso di bisogno riempie lo stomaco"]
    },
    drives: [
      { name: "Restare in agguato", details: "Le fyzean pitchers sono capaci di muoversi, dondolandosi verso le prede che sfuggono alla trappola iniziale, ma preferiscono risparmiare energie. Il loro primo istinto è raccogliere un mucchio di relitti interessanti (spesso presi dai resti di pasti passati) e aspettare che qualche marinaio di passaggio se ne interessi." }
    ],
    aspects: [
      { name: "Esca spalancata", details: "La pitcher giace semisepolta nel thrash, con il fiore pallido che fa da coperchio al suo sacco digerente spalancato e colmo di materiali di recupero. Solo quando i marinai si avvicinano abbastanza al bottino per esaminarlo la pianta si mette in movimento." },
      { name: "Movimento riflesso", details: "Chiunque sia vicino al fiore della pitcher rischia di essere inghiottito quando si richiude (con cut sui tiri per evitarlo se il membro dell'equipaggio è sul fiore stesso). Può infliggere lievi danni Blunt CQ, ma la vera minaccia è finire nei succhi sottostanti: danni Acid CQ costanti finché il marinaio resta intrappolato." },
      { name: "L'affondo", details: "Se la pitcher non riesce a intrappolare nessuno con il suo attacco, può scattare in avanti aprendo e chiudendo la sua 'bocca', diventando una minaccia mobile e probabilmente infliggendo mire all'equipaggio colto di sorpresa." },
      { name: "Manto mimetico", details: "Le azioni per individuare la pitcher che si basano molto su un esame visivo dell'area trattano i conflitti come disastri, grazie a un manto di foglie mimetiche che copre il sacco digerente." }
    ],
    quirks: [
      { slug: "pitcher-spill", name: "Traboccare d'acido", details: "Lo scatto barcollante della pitcher è accompagnato da un trabocco di acidi interni, che infligge danni Acid CQ da lievi a medi a tutti i marinai vicini." },
      { slug: "true-treasure", name: "Un vero tesoro delle onde", details: "Questa pitcher non sa cosa possiede, ma di certo si nutre più spesso delle altre. Aggiungete al suo bottino un singolo pezzo di recupero estremamente desiderabile, scelto in base a ciò che ha interessato l'equipaggio durante lo scenario: da un'arma scintillante dal disegno intricato a un curioso pezzo d'ambra levigata." },
      { slug: "tendrils", name: "Escrescenze a viticcio", details: "Un ceppo di fyzean pitcher ha un secondo modo di catturare il cibo: frustare e afferrare con sottili viticci attaccati sotto il coperchio fiorito. Sono facili da spezzare uno per uno, ma in massa possono infliggere danni Blunt LR medi ai bersagli sfortunati che non si liberano in tempo." },
      { slug: "broken-jar", name: "Il vaso rotto", details: "Alcune pitcher vengono squarciate da uno scontro o da un incidente: ancora spinte ad attirare le prede ma incapaci di digerirle, appassiscono lentamente nell'inattività." }
    ],
    resources: ["sailors-memento", "rusting-jagserry", "gleaming-pre-v-coins", "engine-parts", "bolt-of-cloth", "oddly-shaped-stone", "fyzean-stomach-acid", "unlucky-bones", "cloak-of-pitcher-leaves", "fyzean-lid-flower", "quietly-does-it", "the-patience-of-the-waves", "a-singed-map", "a-tarnished-brass-chart"],
    encounters: [
      {
        id: "bounty-in-blooms", label: "La generosità dei fiori", difficulty: "easier",
        summary: "Una singola pitcher attende con il suo bottino in mostra. Si anima quando qualcuno mette piede sul fiore pallido o tocca il mucchio, cercando di intrappolarlo nel sacco digerente. All'interruzione tenta di ritirarsi più in basso nel tangle, portando con sé le prede inghiottite.",
        quirks: [],
        tracks: [{ id: "pitcher-bounty", label: "Fyzean Pitcher – La generosità dei fiori", groups: "3,2", visibility: "open" }]
      }
    ]
  },
  {
    slug: "muralists-mirage",
    name: "Muralist's Mirage",
    img: "icons/magic/unholy/orb-glowing-purple.webp",
    system: { type: "Malattia", size: "variable", traits: "Controlla sempre la copertina interna" },
    description: p(
      "I wildsailor sono gente robusta, ma la minaccia della malattia è sempre presente (soprattutto per gli incauti). Il muralist's mirage è una delle affezioni più rare, con un solo vettore di contagio: la muralfruit, le deliziose bacche che crescono selvatiche sulle onde attorno a Three Masks. Diffuso da un acaro che si nutre esclusivamente di quel frutto, non è mortale e nemmeno doloroso, ma nella situazione sbagliata può essere fonte di seria preoccupazione: un bisogno di storie a contatto con la pelle.",
      `Usatelo per aggiungere complessità agli incontri legati ai libri e per mettere in pericolo le risorse letterarie a cui l'equipaggio tiene. Tabella: ${L.table("muralfruit-mite")}. Tracciato ferita da trascinare sulla scheda: ${L.item("muralists-mirage-injury")}.`
    ),
    presence: {
      sight: ["Pagine strappate e rilegature vuote", "Arti avvolti nella letteratura", "Volti contorti dalla confusione"],
      smell: ["Sudore e carta bagnata, l'aroma stantio di vecchio inchiostro di nuovo umido"]
    },
    drives: [],
    aspects: [
      { name: "Acari della muralfruit", details: "Le muralfruit crescono in tutto il thrash di Three Masks e delle onde circostanti: tecnicamente grosse bacche da sbucciare prima di mangiarle. Ogni volta che l'equipaggio ne ingerisce un mazzo, potete tirare di nascosto un d6: con 1 conteneva un acaro attivo, che sopravvive all'ingestione e vive nell'intestino per qualche settimana. Una scena o due dopo compaiono i sintomi: avvisate il giocatore che il personaggio ha contratto una malattia lieve e aggiungete un tracciato ferita da tre o quattro caselle. Ironbound e tzelicrae sono immuni." },
      { name: "Carapace di pagine", details: "Il primo sintomo: il bisogno di corazzarsi con qualsiasi letteratura a portata di mano. Prima come impulso a tenere in mano libri o mappe (il personaggio segna mire quando non ha in mano un libro, una pergamena o una carta), poi, nei giorni seguenti, come incapacità di dormire o concentrarsi su compiti complessi (cut di uno per la stanchezza in tutto ciò che non riguarda leggere o scrivere). Il cut si evita cedendo all'impulso di strappare pagine o carte e avvolgerle attorno ad arti e gambe, tenute ferme con il sudore o con colla da rilegatura: ogni fasciatura consuma probabilmente una risorsa di carta, come un libro o una carta nautica." },
      { name: "Tutto passa", details: "Il muralist's mirage si cura come qualsiasi altra ferita, con riposo e cure basate sulle risorse. Inoltre, ogni notte passata a dormire stringendo dei libri (o in una pila di libri, se l'equipaggio ne ha una) cura una casella del tracciato ferita." }
    ],
    quirks: [
      { slug: "third-symptom", name: "Il terzo sintomo", details: "Un terzo stadio estremamente raro, più probabile in chi ha un'indole letteraria (un horizoneer o uno spielographer). Il malato non riesce a parlare senza leggere allo stesso tempo, sfogliando pagine per trovare le parole: per qualunque frase più complessa di due parole deve tirare Low Sour (o la lingua parlata) come abilità. Non dura: un paio di scene di sofferenza bruciano l'acaro, curando del tutto il tracciato ferita e ponendo fine all'affezione." }
    ],
    resources: ["muralfruit-mite", "reformed-pages", "ruined-chart", "armoured-with-stories"],
    encounters: []
  }
];

/* ============================================================ */
/*  PNG                                                          */
/* ============================================================ */

export const NPCS_ENHANCED = [
  {
    slug: "zendai-deeps",
    name: "Zendai Deeps",
    img: "icons/environment/people/commoner.webp",
    system: {
      bloodline: "Mothryn", profession: "Gruista", faction: "Port Fyzeo",
      appearance: "Completamente senz'ali, mai vista senza un libro in mano",
      manner: "Affascinante e con gli occhi che brillano", voice: "", personality: "Sogna di salpare come char"
    },
    description: npcBox([
      ["Essenziale", "Lei, giovane mothryn, si trova a sollevare le navi dalle onde fino ai moli"],
      ["Specialità", "Meccanismi complessi, costruzione navale, pettegolezzi locali, ricette di terre lontane"]
    ]) + p("Zendai ha grandi sogni, che vanno ben oltre il sollevare navi nei loro alloggiamenti: vuole essere a bordo quando una nave salpa, idealmente come char. Non è la mancanza di una formazione a trattenerla, ma la paura che, se dovesse reimpuparsi, dimenticherebbe del tutto la sua casa a Fyzeo. La sua conoscenza culinaria è notevole per qualcuno che non ha mai messo piede in una cucina diversa dalla propria: l'equipaggio che la prende a bordo come passeggera si ritroverà con una cuoca con cui fare i conti."),
    drives: [{ name: "Salpare come char", details: "Vuole lasciare Fyzeo su una nave, senza dimenticare la sua casa." }]
  },
  {
    slug: "uageremit-small-spine",
    name: "Uageremit Small-Spine",
    img: "icons/environment/people/cleric-grey.webp",
    system: {
      bloodline: "Ektus", profession: "Cacciatore di libri", faction: "The Argument",
      appearance: "Una barba di petali ben curata, spine tagliate corte su quasi tutto il corpo tranne la schiena, pantaloni da corsaro a zampa passati di moda da decenni",
      manner: "Riservato e distaccato finché non lo si conosce, poi amichevole e appena un po' meno distaccato", voice: "Poliglotta", personality: "Altezzoso, ma con le capacità per sostenerlo"
    },
    description: npcBox([
      ["Essenziale", "Lui, ektus tarchiato, attualmente al servizio di The Argument"],
      ["Specialità", "Domare bestie ribelli, etichetta piratesca, poliglottismo, armi da fuoco"]
    ]) + p("C'è chi lotta tutta la vita per trovare una nicchia in cui essere rispettato, ma Uageremit sostiene di essere nato con una pistola in una mano e una lista di nomi nell'altra. È un cacciatore di libri: porta a The Argument nuovi tomi dalle onde più lontane e dà la caccia a chi osa rubare loro. Se messo alla prova, ha le capacità per sostenere i suoi modi altezzosi."),
    drives: [{ name: "Recuperare ciò che è stato rubato", details: "Nessun ladro di libri sfugge a lungo a The Argument." }]
  }
];

/* ============================================================ */
/*  POST SPIELOGRAPHER                                           */
/* ============================================================ */

export const SPIELOGRAPHER_ASPECTS = [
  { slug: "taming-the-word", name: "Taming the Word", track: 3, kind: "Trait", img: "icons/sundries/books/book-embossed-gold-red.webp", details: "Sei immune alla compulsione e alla confusione arconautica provocate da parole scritte o pronunciate, e resisti a qualsiasi danno o effetto causato dal rilascio di sussurri nel mondo." },
  { slug: "inspiration", name: "Inspiration", track: 3, kind: "Trait", img: "icons/magic/light/explosion-star-glow-yellow.webp", details: "Se un compagno ha lavorato per soddisfare un drive (o ha ottenuto una pietra miliare), ottieni impatto aumentato sulle azioni o sui compiti dedicati a un progetto personale fino alla fine della scena successiva." },
  { slug: "rewrite-the-ending", name: "Rewrite the Ending", track: 2, kind: "Trait", img: "icons/sundries/documents/document-torn-diagram-tan.webp", details: "Quando un compagno segnerebbe l'ultima casella di uno dei suoi tracciati, puoi consumare un sussurro. Se lo fai, quella casella resta vuota e ti impossessi del focus." },
  { slug: "writers-repose", name: "Writer's Repose", track: 1, kind: "Trait", img: "icons/sundries/books/book-open-purple.webp", details: "Ogni volta che aggiungi una casella a un progetto letterario di qualche tipo, o ottieni una risorsa letteraria (come un libro o una carta), elimina un segno di danno da uno dei tuoi tratti." },
  { slug: "we-both-know-how-this-ends", name: "We Both Know How This Ends", track: 3, kind: "Trait", img: "icons/sundries/books/book-black-grey.webp", details: "Brucia per permettere a un membro dell'equipaggio a tua scelta di ignorare il cut quando attacca o si difende da un pericolo che hai già incontrato (per la durata di una scena)." },
  { slug: "type-hammer-ordinator", name: "Type-Hammer Ordinator", track: 4, kind: "Gear", img: "icons/tools/smithing/hammer-sledge-steel-grey.webp", details: "Una macchina sgraziata per stampare caratteri sulla carta, che si inceppa tanto spesso quanto funziona. Infligge danni Blunt CQ, e può essere segnata per rimuovere un tag negativo da una carta nautica." },
  { slug: "rose-codex", name: "Rose Codex", track: 2, kind: "Gear", img: "icons/commodities/stone/boulder-grey.webp", details: "Una bellissima pietra incisa in più lingue. Usa un compito per studiare il codice e ottieni un rango temporaneo in due lingue a tua scelta finché non usi di nuovo questo aspetto. Se segni il codice durante il compito, anche i tuoi compagni ottengono un rango temporaneo in una di quelle lingue per la stessa durata." },
  { slug: "scrap-paper-notebook", name: "Scrap-Paper Notebook", track: 2, kind: "Gear", img: "icons/sundries/documents/notebook-spiral-red.webp", details: "Ogni volta che usi un compito, ottieni anche la risorsa Hastily Scrawled Notes." },
  { slug: "quillhound", name: "Quillhound", track: 2, kind: "Companion", img: "icons/creatures/mammals/wolf-shadow-black.webp", details: "Un lontano cugino del pinwolf che infligge danni Spike CQ. Puoi usare un compito per ottenere una risorsa: Hound's Ink, Hound's Quill o Hound's Binding." },
  { slug: "the-masterpiece", name: "The Masterpiece", track: 3, kind: "Complex Gear", img: "icons/sundries/books/book-worn-brown-grey.webp", details: "È più di un diario, più di un libro... È una storia vivente di te stesso, della tua nave e dei tuoi compagni. Quando scegli il Capolavoro come aspetto, ottiene due benefici a tua scelta:</p><ul><li><strong>Note a margine:</strong> puoi leggere (ma non parlare) tutte le scritture delle onde fruscianti, come se avessi un'infarinatura di ogni lingua.</li><li><strong>Ricordati di quello:</strong> scegli tra bestie, piante, insetti, costrutti o predoni. Sei immune ai danni (ma non agli effetti associati) del primo attacco della fonte scelta in ogni scena.</li><li><strong>Lo spiel:</strong> conosci le tue storie. Tratta i conflitti come trionfi quando convinci o ti fai amico qualcuno raccontando eventi a cui hai preso parte.</li><li><strong>Aggiungere dettagli al tomo:</strong> ogni volta che un compagno ottiene un sussurro, segna il Capolavoro per ottenere una carta nautica legata a quel sussurro.</li></ul><p>" }
];

export const SPIELOGRAPHER_ATTRIBUTES = [
  { slug: "drive-masterpiece", name: "Concludere il capolavoro in modo soddisfacente", kind: "drive" },
  { slug: "drive-true-story", name: "Leggere una storia vera del tuo equipaggio scritta da uno sconosciuto", kind: "drive" },
  { slug: "mire-words-swim", name: "Le parole nuotano sulla pagina davanti a te", kind: "mire" },
  { slug: "mire-tremor", name: "Un tremore alla mano che rende illeggibile la tua scrittura", kind: "mire" }
];

export const SPIELOGRAPHER_POST = {
  slug: "spielographer",
  name: "Spielographer",
  img: `${ART}/art/spielographer.webp`,
  details: () => `<p><em>Hai preso la febbre della parola scritta, e l'unica cura è diffonderla agli altri.</em></p>
<p>Alcuni wildsailor passano la vita intera senza aprire un libro. Non che non ce ne siano: i monaci dei moli scrivono ancora pergamene, i doganieri annotano i carichi, i poeti sbattono parole sulla carta e le rilegano in pelle di lupo. È che le ore strappate ai pericoli del mare se ne vanno spesso in manutenzione e pianificazione, e le gioie di un buon libro restano indietro.</p>
<p>Eppure è un peccato: migliaia di storie nascono ogni giorno sulle onde fruscianti, storie di sopravvivenza ed eroismo, di perdita e orgoglio. Passano di marinaio in marinaio, o muoiono con i loro equipaggi... parole perse nel vento. È compito dello spielographer cercare di cambiare le cose, un libro scritto di proprio pugno alla volta. Inondare il mondo di storie, e qualcuna potrebbe attecchire.</p>
<h3>L'inchiostro non è l'unica arma, né la carta l'unico scudo</h3>
<p>Cos'è un libro, in fondo? Un insieme di informazioni da far leggere ad altri, raccolto in qualche forma fisica. Sul wildsea un 'libro' va ben oltre carta, inchiostro e cuoio: uno spielographer potrebbe scolpire le sue storie in tavolette di pietra, un altro far scorrere le parole da sei penne contemporaneamente (ogni mano in una scrittura diversa), un altro ancora intrecciare sussurri in un arazzo, formando sigilli che si contorcono al chiaro di luna.</p>
<h3>Domande da considerare</h3>
<ul><li>Quanti libri hai scritto, e sono mai stati letti da occhi diversi dai tuoi?</li><li>Ti concentri sulle realtà del mondo attorno a te, o su finzioni più confortevoli?</li><li>Scrivi in prosa, in poesia, in codice, o in qualcosa di ancora più strano?</li></ul>
<h3>Presentazioni alternative</h3>
<p>Lo spielographer si adatta facilmente a un bibliotecario più tradizionale, custode e collezionista di libri. Oppure può andare nella direzione opposta, fondendosi con l'horizoneer per tramandare storie orali attraverso le epoche e concentrarsi sull'esibizione del racconto piuttosto che sulla sua cattura.</p>
<h3>Aspetti</h3>
<ul>${SPIELOGRAPHER_ASPECTS.map((a) => `<li>${L.item(a.slug)} (${a.track}, ${a.kind})</li>`).join("")}</ul>
<h3>Kit di avvio (quickstart)</h3>
<p>Scegli 2 aspetti dall'elenco. <strong>Edge</strong> (1): Instinct, Sharps, Tides. <strong>Abilità e lingue</strong> (5): Delve, Rattle, Sense, Study, Sway; Chthonic, Saprekk, Gaudimm, Knock, Brasstongue, Raka Spit, Lyrebite, Old Hand, Signalling, Highvin.</p>
<p><strong>Risorse</strong> (2): ${resList(["sticks-of-chalk", "torn-pages", "coloured-dye", "chitin-slate", "one-more-word", "stories-never-end", "an-annotated-list", "a-book-cover-showing-directions"])}.</p>
<p><strong>Drive</strong> (1): ${L.item("drive-masterpiece")}, ${L.item("drive-true-story")}. <strong>Mire</strong> (1): ${L.item("mire-words-swim")}, ${L.item("mire-tremor")}.</p>
<blockquote class="oas-fiction"><p>“Scrivilo! Scrivi tutto!” – Clarence T'Mob, spielographer ketra</p></blockquote>`
};

/* ============================================================ */
/*  TABELLE                                                      */
/* ============================================================ */

const VERDANT_BOOKS = [
  "Trattato sulle tecniche di caccia al pinwolf", "Sull'acqua, e su come raccoglierla", "Il longjaw: bestia da soma delle onde", "Capitaneria efficace", "La conflagrazione, ovvero 'Come cominciò la fine'", "Fisiologia dei gau e pulsioni di sporificazione",
  "101 ricette per il char in movimento", "I segreti dell'antler: la versione di un mixologo", "Trovare il caffè", "Lievitare: storia del pane selvatico", "I sapori del deserto divorato", "Cucinare con i ragni",
  "Terremoti di radici: uno studio nell'oscurità", "Il cielo che si oscura: le tempeste viventi e le loro abitudini", "I vantaggi del surf sui semi", "Pergamena dell'abbraccio d'inverno", "I giorni liminali, ovvero 'Tra i quarti'", "Cavalcare la marea di fioritura",
  "Padroneggiare la jag-lash in quattordici difficili passi", "Calico slink: minaccia o birbanti?", "60 usi non medicinali delle sanguisughe", "Profezie di seta", "Come addestrare il tuo sporehund", "Dal rottame alla jagserry: guida per l'operaio",
  "Comporre poesia in Brasstongue", "Il lamento dell'alchimista", "Una fine immeritata: visioni di un futuro ancorato", "Sogni nel sonno dorato", "Rime in Raka Spit", "Fare amicizia con l'abjad",
  "Capitan Basch contro le stelle del Segugio d'Argento", "Oltre l'ultima collina: un racconto di viaggio", "Mercury (prima tiratura)", "Ciò che avremmo potuto essere", "Racconti da BRIVIDO per le lunghe notti di guardia", "Necessità, ovvero 'E poi ne rimase uno'"
];

export const TABLES_ENHANCED = [
  {
    key: "verdant-words", name: "Le parole di un mondo verdant", formula: "(1d6*10)+1d6", img: "icons/sundries/books/book-stack.webp",
    description: "Libri e pergamene post-verdant, scritti o stampati negli ultimi secoli, che l'equipaggio può trovare a Port Fyzeo (ad esempio da The Argument). Leggete i due dadi come decine e unità (1-1 … 6-6).",
    results: VERDANT_BOOKS.map((text, i) => {
      const v = (Math.floor(i / 6) + 1) * 10 + (i % 6) + 1;
      return { range: [v, v], text: `${Math.floor(v / 10)}-${v % 10}: ${text}` };
    })
  },
  {
    key: "muralfruit-mite", name: "Muralfruit – C'è un acaro?", formula: "1d6", img: "icons/consumables/fruit/berries-hanging-red.webp",
    description: "Da tirare di nascosto ogni volta che l'equipaggio mangia un mazzo di muralfruit (Muralist's Mirage). Ironbound e tzelicrae sono immuni.",
    results: [
      { range: [1, 1], text: "Acaro attivo! Una scena o due dopo compaiono i sintomi: aggiungete il tracciato ferita Muralist's Mirage (3-4 caselle)." },
      { range: [2, 6], text: "Solo frutta: nessun acaro." }
    ]
  }
];

/** Tracciato ferita da trascinare sulla scheda (Item temporaryTrack). */
export const MIRAGE_INJURY = {
  slug: "muralists-mirage-injury",
  name: "Muralist's Mirage (ferita)",
  img: "icons/magic/unholy/orb-glowing-purple.webp",
  track: 4,
  kind: "Malattia",
  details: "<p>Malattia lieve trasmessa dall'acaro della muralfruit: tracciato ferita da 3 o 4 caselle (riducete il massimo a 3 se preferite). Si cura con riposo e risorse; ogni notte passata a dormire stringendo dei libri cura una casella. Sintomi: Carapace di pagine (mire senza un libro in mano; cut di uno per la stanchezza se non si fascia con pagine strappate).</p>"
};

/* ============================================================ */
/*  DIARI                                                        */
/* ============================================================ */

export const JOURNALS_ENHANCED = [
  {
    key: "resurgent",
    name: "La villa risorge (seguiti)",
    pages: [
      {
        slug: "after", name: "Dopo l'avventura",
        content: fiction([
          "Le cose erano cambiate a bordo della One-Armed Scissor negli ultimi mesi di navigazione. Il cambiamento più grande, come ci si potrebbe aspettare, era l'equipaggio: stanze vuote ora piene di chiacchiere e risate, la cabina del capitano di nuovo usata per riunioni, cene e partite a carte.",
          "Ma c'erano anche altri cambiamenti. Una finestra di vetro d'ambra rotta, riparata. Il motore revisionato da cima a fondo, sparito un sinistro sferragliare che durava da anni. La stiva ancora piena di libri ma ora con molto di più, dai wormapple alle pellicce di lupo, dalle assi incatramate alle medicine.",
          "L'equipaggio aveva fatto sua la nave perduta, e la Scissor solcava di nuovo le onde fruscianti.",
          "Quanto sarebbe durato? Quanto mancava al prossimo disastro, a un nuovo equipaggio, o al giorno in cui la nave sarebbe stata infine inghiottita dagli abissi? Una risposta semplice: abbastanza."
        ]) + `<h2>La villa risorge</h2>` + p(
          "Se gli eventi di One-Armed Scissor portano a una campagna (o ne fanno parte), c'è sempre la possibilità di riportare elementi dell'avventura nella narrazione settimane o mesi dopo. Queste pagine suggeriscono alcuni modi per riportare al centro gli eventi della Hanging Manor, a seconda degli elementi su cui si è concentrata la vostra partita. Oppure passate a " + L.journal("fyzeo", "Port Fyzeo") + ", un luogo opzionale per gli equipaggi che si sono davvero innamorati della letteratura."
        ) + `<ul>
<li>Se l'equipaggio ha interagito con ${L.actor("makhis-ahman", "Makhis")} a Three Masks e ha deciso di prendere la Scissor come nave (o di incorporarne elementi nella propria), potreste approfondire con <strong>Il fantasma di una fiamma</strong>.</li>
<li>Se l'equipaggio si è divertito con ${L.actor("old-spar-lizbeth")}, potreste dargli altro di ciò che gli piace con <strong>New Spar, New Horizons</strong>.</li>
<li>Se l'equipaggio non ha mai trovato la Scissor, o l'ha trovata ma l'ha lasciata marcire sulle onde invece di riportarla in porto, potrebbe pentirsene grazie a <strong>Snip-Snap Maw</strong>.</li>
<li>Se l'equipaggio ha avuto a che fare a lungo con i ${L.actor("jackalbone-marauders")}, soprattutto se li ha cacciati dalla loro base o ne ha sconfitti molti, potrebbe sentire il morso di <strong>Segnati per la vendetta</strong>.</li>
<li>E se uno dei giocatori adotta elementi dello ${L.item("spielographer", "Spielographer")}, potrebbe essere inseguito da un vecchio nemico in <strong>Parole che non si possono ignorare</strong>.</li>
</ul>`
      },
      {
        slug: "ghost-of-a-flame", name: "Il fantasma di una fiamma",
        content: p(
          "La One-Armed Scissor è una nave dalla lunga storia. Ha setacciato le onde in cerca di parole perdute, trasportato letteratura per leghe, respinto predoni e, nel suo ultimo viaggio con il vecchio equipaggio, scoperto la leggendaria Hanging Manor. Ma quella storia non è finita, perché la nave riparte sulle onde con un nuovo equipaggio (e forse uno scopo del tutto nuovo). E le storie senza una fine hanno il vizio di scivolare in nuovi capitoli.",
          `C'è stato un tempo in cui ${L.actor("makhis-ahman")}, l'ardent ora sovrintendente del molo di Three Masks, faceva parte dell'equipaggio della Scissor. Se n'è andato molto prima che trovassero la villa, ma era presente a un altro evento cruciale della storia della nave: la perdita di un carico di libri tra le fiamme, un disastro che causò lui stesso. E sebbene il fuoco sia stato spento, e il giovane Makhis rimproverato e fatto sbarcare, gli echi di quell'evento continuano nel presente e toccano il nuovo equipaggio mentre viaggia sulle onde fruscianti.`
        ) + discover([
          "Un compartimento nascosto nella stiva della Scissor, pesantemente fortificato come se non dovesse mai più essere aperto, con il legno interno segnato da vecchie fiamme e il pavimento soffocato dalla cenere. È stato lasciato come monito di ciò che la negligenza può causare? Come memoriale? Come avvertimento?",
          "Registri da bibliotecario dei libri portati a bordo per essere catalogati e trasportati sono stati alterati: una pagina strappata o voci cancellate con inchiostro rosso. Un'impronta digitale, in vecchia cenere, segna il retro del libro.",
          "Un'infestazione sulla Scissor: un fantasma disegnato da fiamme spettrali vaga per i corridoi per brevi istanti, o rivive i suoi ultimi momenti nel tentativo di salvare una serie di tomi perduti nella stiva. La fiamma che porta è potenzialmente mortale, ma non intende fare del male. Si può liberarlo dall'oggetto a cui è ancorato, o accompagnarlo in un aldilà meno disastroso senza esorcizzarlo per sicurezza?"
        ])
      },
      {
        slug: "new-spar", name: "New Spar, New Horizons",
        content: p(
          `All'insaputa dell'equipaggio, ${L.actor("old-spar-lizbeth")} ha visto qualcosa in loro quando sono passati dalla sua cartoika in cerca di consigli. Forse i loro modi, o il loro entusiasmo, o la loro disponibilità ad aiutare. Forse erano solo nel posto giusto al momento giusto. Ma, qualunque sia la causa, hanno risvegliato in lei qualcosa che pensava di aver perso tanto tempo fa: una fame per il mondo oltre le mura della sua cartoika.`
        ) + discover([
          "Un wordbearer che si affianca alla nave sul suo vecchio outrider malconcio, porgendo trionfante all'equipaggio un messaggio in una bottiglia. Dentro c'è una missiva di Lizbeth, che chiede di ripassare da Three Masks appena possibile. Si sta preparando a partire, e al diavolo la destinazione! Per la prima volta da tanto tempo è disposta a lasciare che le cose vadano come devono.",
          "Un frammento del suo corpo ironbound, staccato dal resto ma ancora tenuamente legato a Three Masks, che deve aver fatto contrabbandare a bordo prima che l'equipaggio lasciasse il porto. Chiede, come può, aiuto per diventare qualcosa di più. Vuole vedere il mondo con i propri occhi. Vuole, se possibile, diventare un wildsailor.",
          "Lizbeth in persona, che naviga le onde fruscianti. Forse è su una nave. Forse è una nave. Ma ricorda l'equipaggio, e ha con loro un debito di gratitudine."
        ])
      },
      {
        slug: "snip-snap-maw", name: "Snip-Snap Maw",
        content: p(
          "Il tempo nella natura selvaggia porta a cambiamenti imprevedibili, nel legno lavorato e nel ferro battuto quanto nella carne e nelle ossa. La One-Armed Scissor, un tempo nave fiera e nobile usata per portare conoscenza, è caduta in basso. Abbandonata alle onde, alla predazione indifferente delle termiti e ai cambiamenti portati dal crezzerin, la nave ha fatto la fine di tutti i relitti lasciati soli abbastanza a lungo. Ha sviluppato una fame di equipaggio.",
          "E ricorda gli stivali che hanno calpestato il suo ponte."
        ) + discover([
          "Profughi dalla lingua di terra di Three Masks, ormai caduta, fatta a pezzi dalla mawship Scissor mentre cercava Makhis. Forse l'ha trovato, o lui si è riunito a lei di sua volontà per fermare la distruzione, e ora la nave solca le onde con lui come prigioniero infelice, perseguitato dai ricordi.",
          "Una nuova voce di pericolo negli snodi in cui fanno sosta: sussurri su una nave vivente affamata di carta quanto di equipaggio. Quella nave sembra perfino cercare qualcosa di specifico, dicono i diffusori di voci. Forse qualcosa che le è stato tolto, o chi avrebbe potuto salvarla dalla sua condizione attuale.",
          "Il relitto della Scissor in un luogo del tutto nuovo, lo scafo squarciato dai colpi, il vetro d'ambra in frantumi, il motore ansimante."
        ])
      },
      {
        slug: "marked-for-revenge", name: "Segnati per la vendetta",
        content: p(
          "Non c'è fratellanza tra i predoni, né sorellanza della pirateria, né famiglia del furto sulle cime delle onde. Ma le voci girano, e anche se l'equipaggio è stato duro con i Jackalbone, non lo è stato abbastanza da non lasciare nessuno in vita a raccontarlo.",
          "Ora c'è una taglia sulla nave che navigano, o perfino su un particolare membro dell'equipaggio. E se una cosa è certa, è che qualcuno verrà a riscuoterla..."
        ) + discover([
          "Un avviso di taglia scritto male, inchiodato alla parete di uno snodo malfamato o incollato a un palo del porto. I Jackalbone Marauders (o ciò che ne resta) offrono una ricca ricompensa in materiali di recupero a chi porterà la prova che il lavoro è stato fatto.",
          "Una nave che li segue sulle onde fruscianti. Forse è slanciata e furtiva, e si immerge sotto il thrash ogni volta che si voltano o un cambiamento delle onde rischia di rivelarla troppo. Forse è sfrontata, e punta su di loro a tutto vapore con le trombe che suonano e le armi di coperta pronte a fare fuoco. O forse il proprietario vuole solo... parlare?",
          "Una nave dei Jackalbone ormeggiata in un porto che visitano. E anche se loro non hanno mai sentito parlare degli occupanti, gli occupanti hanno sicuramente sentito parlare di loro!"
        ])
      },
      {
        slug: "words-cant-be-ignored", name: "Parole che non si possono ignorare",
        content: p(
          "È quasi un insulto: sfrattare un accumulatore di parole e poi diventarlo a propria volta. Che la librico ray sia stata cacciata, distrutta o sistemata in altro modo, getta un'ombra sull'equipaggio mentre continua i suoi viaggi sul mare di foglie. A volte letteralmente, se abbassano la guardia nel momento sbagliato."
        ) + discover([
          "Minuscole uova di librico deposte nelle rilegature dei libri presi dalla Hanging Manor, che lentamente si fanno strada nell'inchiostro e nelle storie mentre le ray all'interno maturano. Ci vorrà molto tempo perché si schiudano, ma alla fine succederà.",
          "Una serie di attacchi ai porti vicini: cartoika svuotate delle carte macchiate d'inchiostro e perfino uffici doganali dei moli fatti a pezzi per i loro registri. La librico ray, o una sua cugina, è salita in superficie e ha cominciato a cacciare tutto ciò che può servirle per costruire un nuovo nido. La posizione del nido è ignota, ma si possono fare ipotesi e seguire tracce: la caccia al divoratore di parole può ricominciare!",
          `La ${L.actor("librico-ray", "librico ray")}, enorme e vendicativa, che insegue l'equipaggio e la sua nave sulle onde. Con la villa in rovina o precipitata, e la creatura ormai priva di casa e di cibo, le resta un unico scopo: la vendetta.`
        ])
      }
    ]
  },
  {
    key: "fyzeo",
    name: "Port Fyzeo",
    images: [{ slug: "fyzeo-art", name: "Port Fyzeo", src: `${ART}/scenes/fyzeo.webp`, caption: "Port Fyzeo, il porto-pallone dei mercanti di libri" }],
    pages: [
      {
        slug: "port", name: "Il porto",
        content: p(
          "'Porto' è una parola interessante, sulle onde. Un porto può essere un pontile attaccato a un'isola in cima a una montagna, una serie di piattaforme costruite nelle fauci spalancate del teschio di un leviatano, o un gruppo di barche legate insieme e ancorate alle cime degli alberi circostanti, per non muoversi mai più. Ma anche tra tanti porti diversi, Fyzeo spicca per la sua singolarità.",
          "Port Fyzeo è un enorme pallone sospeso a un tiro di sasso sopra il thrash, una massa di tela rinforzata e lamiera ondulata alimentata da un motore chimico gemente che rifornisce continuamente l'intera struttura di gas più leggero dell'aria. Basta appena a tenerla a galla, non solo per le dimensioni del pallone ma per l'insediamento costruito attorno: una serie di strade curve di rottami metallici che salgono a spirale sui fianchi di tela, con gru da attracco protese come zampe di ragno per pescare dalle onde le navi che lo desiderano.",
          "Ma nemmeno questo, per quanto insolito come sistemazione, è la cosa più strana del porto. Quella sarebbe il rumore.",
          "Perché Fyzeo è un porto mercantile, e le limitazioni locali alla pubblicità sono, per usare un eufemismo, blande. Bancarellari e intraprendenti commercianti allestiscono dispositivi di amplificazione personali, alcuni tecnologici e altri arconautici, per sparare a tutto volume descrizioni entusiaste di qualsiasi cosa cerchino di vendere. L'aria attorno al porto è inondata di voci, metalliche e rimbombanti, in ogni lingua comune sulle onde: parlano del commercio di carne, dell'affidabilità delle armi fabbricate in loco, degli affari loschi in cui senza dubbio si impegnano i concorrenti.",
          "Ma soprattutto, parlano di libri."
        ) + `<h2>Descrivere Port Fyzeo</h2>` + p("Port Fyzeo dista solo una settimana circa di viaggio da Three Masks, ma nonostante la vicinanza e qualche notevole somiglianza nel modo in cui apprezzano la letteratura, i due luoghi non potrebbero essere più diversi.") + `<ul>
<li><strong>Vista:</strong> un pallone di dimensioni che non dovrebbero essere possibili, l'esterno ricoperto da uno strato di strade, case e botteghe con le vetrine d'ambra. Un groviglio di tubi e valvole alla base aperta del pallone, l'aria sopra il congegno scolorita e ribollente. Altoparlanti, mascelle di animali e tubi acustici raggruppati su pali a ogni angolo e incrocio. Mercanti in abiti eleganti, completi e pellicce tagliati in modo asimmetrico secondo un caratteristico stile locale.</li>
<li><strong>Udito:</strong> un frastuono chiassoso di frecciate e lodi, vanterie e pubblicità. Il chiacchiericcio di abitanti e visitatori che curiosano e comprano. Il rumore degli stivali sulle strade di metallo.</li>
<li><strong>Olfatto:</strong> un miscuglio di sostanze chimiche insolite che risale nel porto quando cambia il vento, sottoprodotto della lavorazione continua del motore.</li>
<li><strong>Gusto:</strong> birre ricche e dal sapore di nocciola, prodotte con ingredienti locali issati dai rami sotto il porto. La porskinea, prelibatezza locale a base di maiale marinato negli acidi delle pitcher.</li>
</ul>`
      },
      {
        slug: "chemical-tax", name: "La tassa chimica (Festa)",
        content: box({
          essential: "Un rito settimanale: il commercio si ferma dal tramonto all'alba perché i mercanti locali contino gli incassi e paghino il dovuto",
          resources: ["barrel-of-takings"],
          poi: "Musi lunghi e brontolii, bancarelle che offrono da bere gratis"
        }) + p("Nessuno ama la tassa chimica, ma anche il mercante più tirchio sa quanto sia importante. Dopo una settimana di buoni affari, tutti i venditori devono mettere da parte una parte degli incassi (di solito diversi barili di beni materiali) e consegnarla alla base del pallone attorno a cui è costruito l'insediamento. Il contenuto dei barili viene versato in tramogge aperte che portano al motore del porto, alimentando il volo del pallone per un'altra settimana.",
          "Non è tutto male, però. Snodi e birrifici, esenti dalla tassa, hanno preso l'abitudine di offrire da bere gratis ai mercanti per tutta la durata della riscossione, un piccolo sollievo per chi rinuncia a grandi quantità di profitto. I visitatori non sono tenuti a contribuire, ma chi sceglie di farlo riceve le stesse bevute gratuite degli abitanti ed è generalmente considerato una brava persona.")
      },
      {
        slug: "arrival", name: "Quando l'equipaggio arriva",
        content: `<ul>
<li><strong>Metterli a proprio agio:</strong> Fyzeo è affollato, rumoroso e apparentemente sempre sul punto di precipitare tra le onde, ma gli abitanti sono allegri e c'è pochissima criminalità. Non c'è quasi nessuna minaccia dai mari circostanti, perché pochi pericoli riescono a colmare la distanza tra le cime degli alberi e l'area d'attracco sopraelevata.</li>
<li><strong>Issare la loro nave</strong> su una delle gru d'attracco, un servizio gratuito che la tiene al sicuro mentre esplorano (gestito da ${L.actor("zendai-deeps")}).</li>
<li><strong>Bombardarli</strong> di pubblicità e opportunità, occasioni di scambiare vecchie risorse con merci interessanti.</li>
<li><strong>Far notare</strong> che, pur con un'enorme varietà di merci in vendita, le bancarelle di letteratura sembrano avere i banditori più rumorosi e i clienti più vivaci: la vicinanza a Three Masks e alle onde circostanti ha dato a Fyzeo un fiorente commercio di letture.</li>
<li><strong>Festeggiare il loro arrivo</strong> con doni e buone notizie da parte dei PNG, soprattutto se arrivano a bordo della One-Armed Scissor (una nave che molti abitanti del porto riconoscerebbero all'istante).</li>
</ul>`
      },
      {
        slug: "locals", name: "Abitanti notevoli",
        content: p("Fyzeo ospita molti residenti e un continuo via vai di wildsailor e mercanti, ma le due persone seguenti saranno le più utili all'equipaggio in visita.") + `<ul>
<li>${L.actor("zendai-deeps")} – Gruista. Giovane mothryn senz'ali, sempre con un libro in mano; sogna di salpare come char ed è una cuoca formidabile.</li>
<li>${L.actor("uageremit-small-spine")} – Cacciatore di libri al servizio di The Argument. Ektus tarchiato e altezzoso, pistolero poliglotta.</li>
</ul>`
      },
      {
        slug: "the-argument", name: "The Argument (Cartoika e libreria)",
        content: box({
          essential: "Il più grande deposito di letteratura e carte nautiche per miglia (se si dimentica opportunamente l'esistenza di Three Masks), con un modello d'affari che punta a procurarsi tomi pre-V e a scambiare esemplari di fresca letteratura post-verdant",
          resources: ["fresh-and-empty-tome", "processed-ink", "fresh-fireflies", "map-of-pitcher-hotspots", "sealed-log-of-marauder-activity", "amateur-printing-press"],
          poi: "Scaffali torreggianti, una sala di lettura ben fornita, un bar del caffè per i visitatori"
        }) + p(`Un labirinto di scaffali e banconi che occupa quasi mezzo miglio del lato ovest del pallone: questa combinazione di cartoika tradizionale e avanzatissimo emporio letterario è molto frequentata da visitatori e abitanti. Si stima che un buon dieci per cento dei cittadini di Fyzeo lavori in qualche modo dentro o per The Argument, che si tratti di battere porti lontani in cerca di libri appena scritti o di sorvegliare gli scaffali dai visitatori dalle dita appiccicose. Per altri libri disponibili, vedi ${L.table("verdant-words")}.`)
      },
      {
        slug: "such-great-heights", name: "Such Great Heights (Snodo)",
        content: box({
          essential: "Uno snodo in cima al pallone, che oscilla leggermente a ogni brezza",
          resources: ["chilled-muralfruit-coffee", "bowl-of-porskinea", "bitterbracht-seasoning"],
          poi: "Un buco nel tetto, comode poltrone reclinabili, maiali allo spiedo su bruciatori chimici"
        }) + p("Such Great Heights è uno dei pochi locali della città autorizzati ad attingere carburante dall'interno del pallone di Fyzeo, che usano per cuocere la porskinea. La specialità della casa, un caffè di muralfruit, viene raffreddato dal vento sollevando le bottiglie fuori da un buco nel soffitto.")
      },
      {
        slug: "verdant-words", name: "Le parole di un mondo verdant",
        content: p(
          `Dopo aver visitato la villa, l'equipaggio conoscerà probabilmente la letteratura pre-V meglio di molti altri. Port Fyzeo è l'occasione per godersi le riflessioni del mondo post-verdant, procurandosi libri e pergamene scritti o stampati negli ultimi secoli. Tirate su ${L.table("verdant-words")} (d66).`
        ) + `<ol>${VERDANT_BOOKS.map((b, i) => `<li><strong>${Math.floor(i / 6) + 1}-${(i % 6) + 1}:</strong> ${b}</li>`).join("")}</ol>`
      },
      {
        slug: "dangers", name: "Pericoli dei dintorni",
        content: p(
          `${L.actor("fyzean-pitchers")}: piante carnivore che attirano i marinai con mucchi di materiali di recupero (incontro “La generosità dei fiori”, ${L.track("3,2", "Fyzean Pitcher – La generosità dei fiori")}).`,
          `${L.actor("muralists-mirage")}: una malattia trasmessa dalla muralfruit che cresce attorno a Three Masks. Tirate su ${L.table("muralfruit-mite")} quando l'equipaggio mangia muralfruit, e trascinate ${L.item("muralists-mirage-injury")} sulla scheda di chi viene contagiato.`
        ) + fiction([
          "“Wessen... Cosa stai...?” Non riuscì a trovare le parole. Wessen era sempre stato un tipo affidabile, il marinaio a cui ti rivolgi in una crisi. Negli ultimi anni lo aveva visto affrontare lupi con spilli al posto degli arti senza sudare, arrampicarsi sul guscio-relitto di un eremita più grande della loro nave e perfino negoziare una specie di pace con un branco di makadrill.",
          "Ma il ragazzo che barcollava verso di lei non era il Wessen che conosceva: sembrava spaventato, confuso, carico di una bracciata dei libri recuperati dalle onde il giorno prima. Ogni volta che uno cadeva dalla pila, lui sussultava; e ogni volta che sussultava, la pila precaria vacillava ancora di più.",
          "“Mi dispiace, capitano!” gridò, con autentico panico nella voce. “Non credo di riuscire a metterli giù!”"
        ])
      }
    ]
  }
];
