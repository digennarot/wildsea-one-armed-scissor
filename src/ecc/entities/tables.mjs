/**
 * ENTITÀ – TABELLE CASUALI (RollTable)
 * results: stringhe (testo) oppure { res: "slug" } per un risultato-documento che punta a una risorsa.
 * alternatives: opzioni A/B del generatore di stanze, salvate nei flag e usate dalla Plancia.
 */
export const TABLES = [
  {
    key: "watch-peace", name: "Risultati di guardia – Pace", formula: "1d6", img: "icons/sundries/documents/document-sealed-brown-red.webp",
    description: "Risultati di guardia durante il viaggio sulle onde attorno a Three Masks.",
    results: [
      "Il lontano luccichio della luce sul metallo: potrebbe essere ciò che state cercando?",
      "Una nave mercantile incrocia la vostra rotta, carica di pelli di pinwolf e ossa da brodo.",
      "Un membro della ciurma si fa avanti, offrendo una carta locale pescata dal fondo del suo zaino.",
      "Un tallshank disabitato con la corteccia imbrattata degli stessi murales di Three Masks.",
      "Tamburi lontani, che battono senza dubbio un ritmo Jackalbone, ma si stanno allontanando: nessuna minaccia.",
      "Una cima d'albero avvolta da pergamene di tela stampata, in una scrittura che nessuno dell'equipaggio riconosce."
    ]
  },
  {
    key: "watch-order", name: "Risultati di guardia – Ordine", formula: "1d6", img: "icons/sundries/documents/document-sealed-brown-red.webp",
    description: "Risultati di guardia durante il viaggio sulle onde attorno a Three Masks.",
    results: [
      "Un relitto, con il carico scomparso: probabilmente opera dei Jackalbone.",
      "Tamburi in avvicinamento.",
      "Un insieme di antiche catene che si snodano tra le cime degli alberi, perfette per impigliare il morso di una nave.",
      "Una minuscola lingua di terra, adatta solo a dieci o dodici abitanti, ma la casa costruita sopra è fredda e vuota.",
      "Un enorme tesoro di libri antichi, in parte imballati ma abbandonati alle onde.",
      "Una piccola nave-biblioteca di proprietà di un ektus, specializzata nel raccogliere e scambiare carte di regioni lontane."
    ]
  },
  {
    key: "watch-nature", name: "Risultati di guardia – Natura", formula: "1d6", img: "icons/sundries/documents/document-sealed-brown-red.webp",
    description: "Risultati di guardia durante il viaggio sulle onde attorno a Three Masks.",
    results: [
      "Un brontolio dal basso: una tardiva scossa d'assestamento del terremoto del mese scorso, o i primi segnali di un movimento sismico del tutto nuovo?",
      "Un tallshank lontano con i rami carichi di catene, che oscillano minacciose nel vento.",
      "Una nave dei Jackalbone Marauders irrompe dalla volta vicina, inseguita da un branco di pinwolf ululanti.",
      "Un boschetto di alberi di wormapple parassita con i segni di una battaglia recente incisi nei tronchi.",
      "I resti di uno tzelicrae legato con la seta a un ramo sporgente: è stato lasciato qui come punizione, o si è trattato di un qualche atto volontario?",
      "Uccelli dai colori vivaci iniziano ad appollaiarsi sui parapetti della nave, cantando piacevolmente."
    ]
  },
  {
    key: "narrowing-luck", name: "Restringere le possibilità – Tiro di fortuna", formula: "1d6", img: "icons/sundries/gaming/dice-runed-brown.webp",
    description: "Da tirare a ogni interruzione del tracciato di viaggio “Restringere le possibilità”. Se l'equipaggio arriva alla fine del tracciato trova la nave perduta senza tirare.",
    results: [
      { range: [1, 3], text: "Lì non c'è niente." },
      { range: [4, 5], text: "Trovano una traccia della One-Armed Scissor." },
      { range: [6, 6], text: "La One-Armed Scissor è qui!" }
    ]
  },
  {
    key: "manor-area", name: "Hanging Manor – Primo dado: Area", formula: "1d6", img: "icons/environment/settlement/house-manor.webp",
    description: "Generatore di stanze: il primo dado descrive l'area generale.",
    results: [
      "Un sottotetto fatiscente, simile a una soffitta...",
      "Una grande stanza dal soffitto a volta, con muri che si sgretolano e mobili rotti...",
      "Una sala di lettura con le scrivanie rovesciate...",
      "Un piccolo ma splendido giardino recintato, pieno di alberi da frutto pre-verdant...",
      "Una sala di ricevimento, con il pavimento deformato e spaccato da un'enorme catena che sale fino al tetto...",
      "Un balcone o soppalco che si affaccia su una stanza piena di vetrine per libri, colme di volumi rari..."
    ],
    alternatives: { A: "Un lungo corridoio...", B: "Una grande stanza..." }
  },
  {
    key: "manor-feature", name: "Hanging Manor – Secondo dado: Caratteristica", formula: "1d6", img: "icons/environment/settlement/house-manor.webp",
    description: "Generatore di stanze: il secondo dado descrive una caratteristica dell'area.",
    results: [
      "... punteggiata di scaffali vuoti e armadi saccheggiati...",
      "... con una scala rotta in un angolo, che sale a un sottotetto o scende in un seminterrato...",
      "... con un cadavere, un tempo membro dell'equipaggio della Scissor...",
      "... con un enorme buco in una delle pareti, forse causato dai movimenti della librico ray...",
      "... con ampie finestre di vetro, che offrono una vista sulla villa che si estende attorno a voi e sulle onde sottostanti...",
      "... con impronte e segni di trascinamento nella polvere..."
    ],
    alternatives: { A: "... fiancheggiata da librerie...", B: "... con un pavimento scricchiolante e instabile..." }
  },
  {
    key: "manor-challenge", name: "Hanging Manor – Terzo dado: Sfida o punto d'interesse", formula: "1d6", img: "icons/environment/settlement/house-manor.webp",
    description: "Generatore di stanze: il terzo dado descrive una possibile sfida o un punto d'interesse.",
    results: [
      "... e bava di librico spalmata sul pavimento.",
      "... e cumuli di foglie di tallshank mescolate a carta strappata e brandelli di vecchio cuoio.",
      "... e tracce di un accampamento dei Jackalbone.",
      "... e un tetto crollato che la lascia aperta al cielo.",
      "... completamente invasa dalla vegetazione, a causa dei rami che spingono dal tallshank sovrastante.",
      "... e un branco di pinwolf addormentati, facili da svegliare."
    ],
    alternatives: { A: "... e una barricata costruita in fretta in fondo.", B: "... e pile di libri pre-V negli angoli." }
  },
  {
    key: "waves-resources", name: "Risorse trovate sulle onde", formula: "1d8", img: "icons/consumables/fruit/apple-glowing-green.webp",
    description: "Risorse che l'equipaggio può raccogliere viaggiando. I twist potrebbero aggiungere la parola chiave pre-V o Heirloom.",
    results: [
      { res: "fresh-splineapples" }, { res: "muralfruit-bundles" }, { res: "ancient-literature" }, { res: "leather-twists" },
      { res: "binding-glue" }, { res: "the-open-waves" }, { res: "words-on-the-wind" }, { res: "a-bark-carving" }
    ]
  },
  {
    key: "unsetting", name: "Domande di unsetting", formula: "1d3", img: "icons/sundries/books/book-open-turquoise.webp",
    description: "Domande da porre al gruppo prima della sessione, per entrare nello stato d'animo giusto.",
    results: [
      "“Uno degli insetti locali è una vera prelibatezza. Qual è l'insetto, e come viene preparato?”",
      "“La lingua di terra di Three Masks è famosa per un festival letterario. Come lo festeggiano?”",
      "“L'equipaggio ha sentito voci su un'antica struttura nei dintorni. Cosa ha sentito?”"
    ]
  }
];
