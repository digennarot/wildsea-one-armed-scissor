/**
 * ENTITÀ – DIARI (JournalEntry con pagine testuali)
 * Il testo è quello dell'avventura; i segnaposto [[...]] vengono risolti dal build in @UUID
 * (compendium o mondo), e L.track() produce l'enricher @Track del sistema Wildsea.
 * I componenti ECC (viaggi, tracciati di scena) sono dichiarati in `components`.
 */
import { L, p, box, fiction, resList } from "../lib.mjs";

/* ---------- blocchi riutilizzabili ---------- */

/** Descrizione sensoriale. */
const senses = (obj) => `<ul>${Object.entries(obj).map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join("")}</ul>`;

/** Elenco "Quando l'equipaggio arriva, potreste...". */
const could = (items) => `<ul>${items.map(([k, v]) => `<li><strong>${k}</strong> ${v}</li>`).join("")}</ul>`;

/** Istantanee e fili narrativi. */
const threads = (items) => items.map(([k, v]) => `<p><strong>${k}</strong> ${v}</p>`).join("");

/* ============================================================ */

export const JOURNALS = [
  /* ---------------------------------------------------------- */
  {
    key: "guide",
    name: "The One-Armed Scissor – Guida della Lucciola",
    pages: [
      {
        slug: "overview", name: "Panoramica",
        content: fiction([
          "Un clangore di catene. Uno sfogliare di pagine. Il sospiro del vento tra i rami sopra di noi. L'avevamo trovata, dopo tutto questo tempo? Così vicina al punto in cui avevamo navigato per cent'anni, un segreto dei secoli rivelato dal rimestare di radici lontane.",
          "La villa sospesa, fatiscente e gloriosa."
        ]) + p(
          "Una nave-biblioteca, la One-Armed Scissor, è in ritardo di un mese per l'attracco alla lingua di terra di Three Masks.",
          "Probabilmente non è niente, si ripetono gli abitanti. Le navi vengono ritardate di continuo dagli imprevisti delle onde fruscianti. Eppure... C'è stato quel terremoto di radici, qualche tempo fa, che ha spostato le vecchie rotte commerciali consolidate. E le voci di altri marinai su predoni in libertà e pinwolf in aumento. E una cassa di libri consegnata di recente, con le rilegature in pelle rovinate e le parole impazzite e sussurranti.",
          "Forse c'è motivo di preoccuparsi.",
          "E, forse, un'occasione per un equipaggio intraprendente..."
        ) + `<h2>Suggerimenti prima del gioco</h2>` + p(
          "Fate creare ai giocatori personaggi da Young Guns (con 3 scelte di background, 4 aspetti, 12 ranghi da spendere in abilità e lingue, 4 risorse, 3 drive e 3 mire).",
          `C'è una nave d'esempio, ${L.actor("skeleton-key")}, che l'equipaggio può usare se non avete tempo di crearne una insieme. Se invece la create, vi consigliamo le seguenti opzioni (non sono necessarie, ma potrebbero rivelarsi particolarmente utili mentre l'avventura si sviluppa)...`
        ) + `<ul>
<li><strong>Una gru:</strong> per recuperare oggetti grandi o rimorchiare un'altra imbarcazione.</li>
<li><strong>Una cambusa o un laboratorio:</strong> come luogo d'incontro interessante per l'equipaggio quando è in mare.</li>
<li><strong>Un'arma di coperta di qualche tipo:</strong> per sfruttare al meglio i diversi livelli di impatto in un combattimento tra navi.</li>
</ul><h2>Esempi di domande di “unsetting”</h2>` + p(
          `Prima dell'inizio di una sessione di Wildsea, consigliamo di porre al gruppo un piccolo numero di “domande di unsetting”, incentrate sulle voci o le idee che i personaggi potrebbero avere sul loro mondo. Forse alcune delle risposte si riveleranno vere, forse nessuna. L'importante è portare il gruppo nello stato d'animo giusto per un gioco creativo e incentrato sulla narrazione. Tabella: ${L.table("unsetting")}.`
        ) + `<ul>
<li>“Uno degli insetti locali è una vera prelibatezza. Qual è l'insetto, e come viene preparato?”</li>
<li>“La lingua di terra di Three Masks è famosa per un festival letterario. Come lo festeggiano?”</li>
<li>“L'equipaggio ha sentito voci su un'antica struttura nei dintorni. Cosa ha sentito?”</li>
</ul>`
      },
      {
        slug: "structure", name: "Struttura dell'avventura",
        content: p(
          "Le avventure nel wildsea sono guidate e indirizzate dalle azioni e dagli interessi dell'equipaggio: è impossibile “pianificare” un percorso d'avventura completo da far seguire ai giocatori, perché la natura stessa di un sistema incentrato sulla narrazione fa sì che qualsiasi piano andrà probabilmente in pezzi nel giro di pochi minuti.",
          "Abbiamo invece una struttura di eventi, PNG e luoghi, con spunti e suggerimenti su come usarli. Il resto lo lasciamo costruire a voi al volo durante il gioco, in risposta alle imprese dell'equipaggio e alle trame che sceglieranno di seguire.",
          "Ecco una rapida panoramica di quella struttura: quattro luoghi principali, nell'ordine in cui verranno probabilmente visitati, e cosa potreste offrire come agganci ai giocatori mentre si trovano lì."
        ) + `<ul>
<li><strong>${L.journal("three-masks", "Three Masks")}:</strong> un piccolo porto su una lingua di terra a tema letterario. Un buon posto in cui l'equipaggio può scoprire la nave scomparsa, incontrare un contrabbandiere, sapere dei pinwolf e dei predoni locali, e imbarcare passeggeri con obiettivi propri.</li>
<li><strong>${L.journal("waves", "Le onde circostanti")}:</strong> una distesa di wildsea attorno a Three Masks. Un buon posto per esplorare usando le meccaniche di viaggio, cercare un'antica rovina, incontrare pirati e bestie selvagge e saccheggiare letteratura pre-V.</li>
<li><strong>${L.journal("scissor", "La One-Armed Scissor")}:</strong> una nave perduta che probabilmente all'equipaggio sarà stato chiesto di cercare. Un buon posto per raccogliere indizi, seguire le trame dei PNG, combattere in ambienti sconosciuti e angusti e magari perfino reclamare una nuova imbarcazione.</li>
<li><strong>${L.journal("manor", "La Hanging Manor")}:</strong> un'antica rovina piena di libri pre-verdant e pericoli inaspettati. Un buon posto per un finale culminante della campagna, con uno scontro contro predoni, pinwolf o uno spazzino unico e terrificante.</li>
<li><strong>${L.journal("fyzeo", "Port Fyzeo")}</strong> <em>(edizione Enhanced)</em>: un'area opzionale per il gioco dopo la campagna. Un buon posto per riposare, rilassarsi e scambiare libri con tipi insoliti.</li>
</ul>` + p(`Per continuare la storia dopo la villa, vedi ${L.journal("resurgent")} (edizione Enhanced).`)
      },
      {
        slug: "truths", name: "Eventi importanti",
        content: p(
          "Invece di proporre una storia completa da seguire, ecco una raccolta di informazioni che l'equipaggio potrebbe apprendere esplorando e interagendo con i PNG, insieme a possibili grandi rivelazioni di trama su cui imperniare momenti importanti o finali di sessione, organizzate in quattro grandi verità."
        ) + `<h2>La One-Armed Scissor è scomparsa</h2>` + p(
          "<strong>Informazioni da raccogliere:</strong> la One-Armed Scissor è una nave-biblioteca che setaccia antiche rovine in cerca di libri e pergamene, per poi scambiarli con gli insediamenti della regione. È famosa da queste parti, visita ogni lingua di terra e ogni porto seguendo una rotta fissa ogni anno, quindi il fatto che non si sia presentata a Three Masks preoccupa moltissimo gli abitanti, soprattutto perché alcuni potrebbero aver saputo che ha attraccato in un'altra isola della regione circa cinque settimane prima, e che tutto sembrava a posto.",
          "<strong>La grande rivelazione:</strong> la One-Armed Scissor ha trovato un deposito di letteratura appena riemerso, della cui esistenza nella regione si vociferava da tempo (la Hanging Manor), e si è ormeggiata nelle vicinanze per indagare. La sorte che è toccata all'equipaggio là dentro è una scelta che la Lucciola può fare in base al resto dell'avventura, a seconda di ciò con cui l'equipaggio interagisce."
        ) + `<h2>Le onde locali sono disseminate di letteratura</h2>` + p(
          "<strong>Le indagini rivelano:</strong> è sempre stato così, e alcuni teorizzano che nelle Under-Eaves sottostanti si trovi un vasto complesso di biblioteche o un'antica città colta. Si trovano libri nelle biforcazioni dei rami, pergamene impigliate nei rampicanti, appendici strappate dalle rilegature e usate dai gabbiani come materiale per il nido. Poiché dare la caccia a questi materiali è un compito pericoloso, le isole si affidano a navi-biblioteca come la Scissor per sfruttare al meglio questa insolita ricchezza locale.",
          "<strong>La grande rivelazione:</strong> ci sono molte stranezze sulle onde fruscianti, e alcune restano misteri anche a lungo dopo la fine di una sessione. Se l'equipaggio vuole una spiegazione per i rami soffocati dai libri, potrebbe trattarsi di qualunque cosa, dalle macchinazioni di un culto segreto di bibliotecari ai resti di quel vasto complesso già menzionato."
        ) + `<h2>Un mese fa c'è stato un terremoto di radici</h2>` + p(
          "<strong>Le indagini rivelano:</strong> i terremoti di radici modificano la topografia delle onde, portando in superficie cose nascoste e antiche. Quest'ultimo è stato particolarmente violento, e nell'ultimo mese c'è stata un'attività crescente di cercatori di tesori e dragatori che setacciano la volta in cerca di segreti e risorse. Alcuni pensano che il terremoto possa aver rivelato una leggenda locale, la Hanging Manor, da tempo ritenuta custode di un tesoro intatto di letteratura. Di certo ha segnato una ripresa delle incursioni dei Jackalbone Marauders, una banda di pirati locali che prende di mira navi mercantili e isole minori.",
          "<strong>La grande rivelazione:</strong> la Hanging Manor non è mai stata davvero nascosta, solo lontana dalle rotte commerciali e dalle zone di recupero locali, e avvolta dai rami del Tangle. Il terremoto ha fatto spezzare e crollare una delle ironroot, esponendo al cielo la struttura imprigionata nelle catene per la prima volta da centinaia di anni."
        ) + `<h2>Le onde sono pericolose per i viaggiatori</h2>` + p(
          "<strong>Le indagini rivelano:</strong> questo vale ovunque sulle onde, naturalmente, ma le isole segnalano un aumento dell'attività sia dei pinwolf sia dei pirati nel mese successivo al terremoto. I pinwolf sono semplicemente affamati ed esplorano, in cerca di nuove occasioni di caccia dopo lo sconvolgimento dell'ecosistema locale. I pirati, pensa la gente, stanno solo approfittando dell'aumento di commerci e viaggi dopo il terremoto. Potrebbero avere ragione.",
          `<strong>La grande rivelazione:</strong> ... E potrebbero non averla. È del tutto possibile che i predoni usino la Hanging Manor come base da anni, e ora che è stata rivelata agiscano in modo aggressivo per tenere lontani gli esploratori. D'altra parte, forse la villa è sempre stata vuota, o è una nuova tana di pinwolf, o ospita una ${L.actor("librico-ray", "librico ray")}: tutte queste opzioni sono approfondite nel diario della Hanging Manor.`
        )
      },
      {
        slug: "hazards", name: "Pericoli e incontri",
        content: p(
          "La maggior parte delle partite di wildsea prevede uno o più incontri con gli elementi pericolosi del mondo, spesso sotto forma di creature. Possono essere combattimenti, ma non devono esserlo per forza: un incontro con un branco di pinwolf selvatici potrebbe essere un'esplosione di lame e sangue, una tesa negoziazione senza parole su dominio e territorio, un inseguimento frenetico sulle onde o un enigma pericoloso da risolvere contro un limite di tempo affamato.",
          "Ci sono due cose principali da ricordare quando mettete alla prova un equipaggio con uno dei pericoli del wildsea: dovete prepararlo, e dovete gestire il focus.",
          `Pericoli dell'avventura: ${L.actor("librico-ray")}, ${L.actor("jackalbone-marauders")}, ${L.actor("pinwolf")}. Nella <strong>Plancia della Lucciola</strong> (scheda Incontri) potete comporre ciascun pericolo con le stranezze scelte e aggiungere con un clic i tracciati degli incontri d'esempio.`
        ) + `<h2>Quando preparate un pericolo, dovreste...</h2><ul>
<li><strong>Usare i drive del pericolo</strong> per renderlo più di un incontro privo di significato. Perché questa minaccia è qui, e cosa stava facendo prima che arrivasse l'equipaggio?</li>
<li><strong>Usare la presenza del pericolo</strong> per accennarlo prima che venga rivelato, permettendo all'equipaggio di elaborare un piano o di interrogarsi sul pericolo che incombe.</li>
<li><strong>Pensare alle stranezze</strong> (quirk), e se volete usarle. Aggiungere una stranezza può cambiare radicalmente l'andamento dell'incontro, e far sembrare nuovo un pericolo già incontrato: un alfa maculato è una sfida molto diversa rispetto a un normale branco di spazzini.</li>
<li><strong>Impostare tracce realistiche</strong> in base all'andamento dell'avventura fin qui. Quelle proposte sono linee guida: accorciate una traccia per un incontro breve e incisivo, o allungatela se l'equipaggio vuole un combattimento vero. Aggiungete interruzioni per segnalare quando cambiare il comportamento di un pericolo o il luogo di uno scontro.</li>
</ul><h2>Quando gestite il focus in un incontro, dovreste...</h2><ul>
<li><strong>Creare una traccia del focus</strong> per sapere quali giocatori hanno agito e quali hanno bisogno di più spazio. I pericoli possono comparire sulla traccia del focus ma non devono per forza.</li>
<li><strong>Valutare se volete la traccia del focus aperta o nascosta</strong>. Una traccia aperta rappresenta equità ma elimina il mistero, ed è consigliata per gruppi e Lucciole alle prime armi.</li>
<li><strong>Non usare il focus per punire i giocatori</strong>, ma per dar loro potere. Un'azione non deve essere per forza un attacco: deve solo dare a quel personaggio un momento per brillare.</li>
<li><strong>Non abbiate mai paura di concedere una pausa al gruppo</strong>, soprattutto in un incontro più lungo o complesso. Fate ritirare il pericolo o fategli cambiare luogo.</li>
</ul>`
      },
      {
        slug: "tools", name: "Strumenti della Lucciola (Foundry)",
        content: p(
          "Questo modulo segue un approccio <em>Entity-Component-Composition</em>: le schede (Pericoli, PNG, navi, risorse) sono documenti standard del sistema Wildsea, mentre tracciati, incontri d'esempio e viaggi sono <em>componenti</em> riutilizzabili salvati nei flag del modulo e <em>composti</em> al momento dalla Plancia della Lucciola."
        ) + `<ul>
<li><strong>Plancia della Lucciola:</strong> pulsante <i class="fa-solid fa-book-skull"></i> nei controlli Token, scorciatoia <kbd>Maiusc+B</kbd>, o la macro “Plancia della Lucciola”.</li>
<li><strong>Tracciati cliccabili:</strong> nei diari, un clic su un tracciato (es. ${L.track("5,1", "Trovare la One-Armed Scissor")}) lo aggiunge al pannello tracciati di Wildsea.</li>
<li><strong>Incontri componibili:</strong> scheda Incontri → spuntate le stranezze → “Componi”. Viene creato un Actor nella cartella “One-Armed Scissor – Incontri composti” e i tracciati dell'incontro compaiono nel pannello.</li>
<li><strong>Presenza e risorse:</strong> i pulsanti <i class="fa-solid fa-eye"></i> e <i class="fa-solid fa-sack"></i> mostrano in chat i segni della presenza di un pericolo (senza nominarlo) e le risorse raccoglibili.</li>
<li><strong>Tabelle:</strong> ${L.table("watch-peace")}, ${L.table("watch-order")}, ${L.table("watch-nature")}, ${L.table("narrowing-luck")}, ${L.table("waves-resources")}, e le tre tabelle del generatore di stanze della villa.</li>
<li><strong>Fazione:</strong> trascinate ${L.journal("faction-jackalbone")} sulla scheda della nave dell'equipaggio per aggiungere un tracciato reputazione.</li>
</ul>`
      }
    ]
  },

  /* ---------------------------------------------------------- */
  {
    key: "three-masks",
    name: "Three Masks",
    pages: [
      {
        slug: "arrival", name: "Arrivo a Three Masks",
        content: p(
          "Un tranquillo porto su una lingua di terra, con un centinaio di abitanti, Three Masks dipende dalle navi mercantili e dai wildsailor di passaggio per sopravvivere. Pur disponendo di una buona quantità di cibo locale, sotto forma di splineapple raccolti dalle ironroot vicine e di funghi provenienti da una cupa fattoria che corre lungo tutta la parte inferiore della lingua di terra, la loro vera passione è la letteratura, e le rovine delle onde circostanti sembrano fornirne in abbondanza. L'estremità occidentale del paese ospita il molo, mentre il lato sud è dominato dal teschio di un tasso leviatano morto da tempo, usato come base per un edificio imponente.",
          "Gli abitanti sono un buon miscuglio delle varie stirpi del wildsea, ma ardent, ironbound e tzelicrae sono le più comuni. Quando l'equipaggio arriva, verrà accolto con cortesia da alcuni e con sospetto da altri, a causa della situazione attuale del porto: una delle loro navi mercantili abituali, la One-Armed Scissor, è in ritardo di un mese. Poiché diversi membri dell'equipaggio della Scissor hanno familiari e contatti d'affari a Three Masks, la gente è comprensibilmente preoccupata."
        ) + `<h2>Quando l'equipaggio arriva, potreste...</h2>` + could([
          ["Metterli alla prova", "quando entrano in porto, con un controllo “casuale” del carico, cercando specificamente libri"],
          ["Suggerire", "all'equipaggio di esplorare il paese e la lingua di terra dopo l'arrivo, o di parlare con alcuni degli abitanti preoccupati"],
          ["Introdurre", "l'idea di un senso di inquietudine nella solitamente piacevole cittadina, causato dalla preoccupazione per il ritardo della Scissor"],
          ["Agganciarli", `al loro arrivo, con ${L.actor("makhis-ahman", "Makhis")} che li accoglie al molo per chiedere se hanno visto una nave-biblioteca durante i loro viaggi`],
          ["Metterli a confronto", "con un abitante diffidente, convinto che possano essere predoni o ladri di libri"]
        ]) + `<h2>Descrivere Three Masks</h2>` + senses({
          Vista: "Onde di rami e foglie che frusciano nel vento. Navi nel porto con enormi seghe a prua. Edifici bassi fatti di materiali recuperati (scafi di navi, assi segate grossolanamente, tele tese) resi colorati da murales dipinti. Cittadini ardent, tzelicrae e ironbound intenti alle loro faccende. Un titanico teschio di tasso che segna un'estremità del paese, con sottili sbuffi di fumo che escono da orbite grandi come case.",
          Udito: "Conversazioni in Low Sour, Chthonic e Knock. Venditori ambulanti che gridano per attirare o salutare vicini e potenziali clienti. Rami che graffiano contro il molo di rottami metallici. L'onnipresente fruscio delle onde.",
          Olfatto: "Funghi che arrostiscono su piastre chimiche. Il pungente aroma agrumato degli splineapple. Legno vecchio e aria fresca. Accenni di olio per macchine dagli ironbound di passaggio.",
          Gusto: "La prelibatezza locale è uno spiedino di funghi arrosto servito con salsa di spline, ravvivata da spezie d'importazione. La birra servita da Polaski's è scura come l'inchiostro, amara, e macchia i denti dopo qualche sorso."
        })
      },
      {
        slug: "shattered-socket", name: "The Shattered Socket (Fumeria)",
        content: box({
          essential: "Una fumeria locale ben arredata, un edificio ignifugo fatto per indulgere nei prodotti del tabacco",
          resources: ["citrus-cheroot", "acid-pipe", "rootquake-rumours", "words-in-bone"],
          poi: `Vetrine color ambra con una varietà di tabacchi commerciati, un gruppo di contadini coperti di terra che discutono del recente terremoto e della nave in ritardo, uno tzelicrae elegantemente vestito che se ne sta disteso un po' in disparte dagli altri avventori (${L.actor("tzerik-tochiaska")})`
        }) + p("La fumeria di Three Masks è costruita dentro e attorno al teschio di un tasso leviatano senza nome che sporge sul bordo sud del paese. L'interno di osso ingiallito può sembrare un po' macabro a chi viene da insediamenti del wildsea più grandi e urbani, ma qui fuori, sulle onde aperte, è solo un buon uso delle risorse. La fumeria resta vuota per la maggior parte del giorno, a parte qualche scaricatore, ma si riempie nel pomeriggio e la sera, quando i coltivatori di funghi finiscono i loro turni.")
      },
      {
        slug: "polaskis", name: "Polaski's (Snodo)",
        content: box({
          essential: "Una combinazione di pub/taverna/ufficio postale/biblioteca vicino al molo, frequentata da un misto di abitanti dalla voce sommessa e wildsailor di passaggio in cerca di un drink",
          resources: ["slow-brewed-mushroom-tea", "ink-black-ale", "chipped-amber-mugs", "librarian-leavings", "map-of-three-masks", "box-of-well-read-books"],
          poi: "Un'esposizione di asce appese sopra il bancone, librerie lungo le pareti (molte più di quante se ne aspetterebbe un forestiero), avventori che bevono e leggono"
        }) + p("Polaski's è il posto migliore della lingua di terra per ubriacarsi, ma gli abitanti lo fanno di rado: si radunano qui piuttosto per chiacchierare davanti a un tè e leggere tra un turno e l'altro al molo o alla fattoria di funghi. I libri di Polaski's sono comuni, e i biglietti dei prestiti sono appuntati su una delle pareti. Nel locale si respira un senso di pace, venato di preoccupazione ogni volta che gli avventori guardano una serie di scaffali nuovi ma ancora vuoti... Li avevano preparati per la visita annuale della One-Armed Scissor, ma è in ritardo di oltre un mese.")
      },
      {
        slug: "overlook-house", name: "Overlook House (Cartoika)",
        content: box({
          essential: "In pieno centro, circondata da un piccolo giardino di alberi da frutto parassiti, ospita tutte le mappe e le carte nautiche che Three Masks ha raccolto negli anni da rilevamenti e visitatori",
          resources: ["parasite-wormapple", "broken-spyglass", "printing-equipment", "map-of-local-trade-routes", "weather-scarred-chart", "annotated-map", "ancient-library-index-cards"],
          poi: `Scaffali di carte in ordine meticoloso, ${L.actor("old-spar-lizbeth")} (la cartografa locale) alla sua enorme scrivania, una bacheca con le nuove spedizioni di libri, frutta da cogliere liberamente nel giardino circostante`
        }) + p("Gli abitanti hanno poco bisogno della cartoika, perché per molti il punto più vicino alle onde che raggiungono è il lavoro nelle fattorie di funghi pesantemente fortificate sotto il paese. Eppure l'edificio è curato con amore, un archivio di informazioni scambiate sulle onde circostanti. Old-Spar Lizbeth è una presenza calma e rassicurante, ansiosa di chiarire che di solito il paese è più allegro.")
      },
      {
        slug: "residents", name: "Abitanti notevoli",
        content: p(
          "Three Masks conta un centinaio di residenti stabili e un certo numero di wildsailor e mercanti di passaggio, ma le quattro persone seguenti saranno le più utili all'equipaggio in visita."
        ) + `<ul>
<li>${L.actor("makhis-ahman")} – Sovrintendente del molo. Ardent anziano, burbero, navigato e colto; ex bibliotecario-recuperatore della Scissor, con mani segnate da vecchie ustioni.</li>
<li>${L.actor("tzerik-tochiaska")} – Contrabbandiere e fornitore di pettegolezzi. Tzelicrae, arrogante e distaccato; amico dei Jackalbone; ha notato l'aumento di muratura e mobili pre-Verdant dopo il terremoto.</li>
<li>${L.actor("old-spar-lizbeth")} – Cartografa. Ironbound massiccia, allegra ma lenta; se le si espone tutto, può ricostruire la posizione della Hanging Manor.</li>
<li>${L.actor("carshaw")} – Guardia della fattoria di funghi. Tzelicrae disperato: sua sorella ${L.actor("techevez")} è un'ingegnera della Scissor.</li>
</ul>`
      },
      {
        slug: "threads", name: "Istantanee e fili narrativi",
        content: p("I giocatori hanno l'abitudine di puntare dritti all'imprevisto, e per quello non si può pianificare. Ma ciò che potete pianificare in anticipo sono alcuni percorsi probabili che seguiranno, legati ai Punti d'interesse che presentate loro. Con questo in mente...") + threads([
          ["Se l'equipaggio beve da Polaski's:", "gli abitanti potrebbero interrogarli sulla nave-biblioteca scomparsa. È un buon posto per ottenere informazioni sulla One-Armed Scissor, e magari anche per accettare il compito di cercarla in cambio di una taglia. I twist sulle azioni correlate potrebbero rivelare che uno dei bevitori ha un familiare sulla nave, o che conosce la direzione da cui di solito arriva (riducendo potenzialmente una futura traccia di viaggio)."],
          ["Se l'equipaggio visita la fattoria di funghi:", `probabilmente troverà ${L.actor("carshaw")}, che (rendendosi conto che sono wildsailor e non mercanti) li supplicherà di cercare la One-Armed Scissor. I twist sulle azioni correlate potrebbero portare Carshaw ad accompagnarli, a un attacco di ${L.actor("pinwolf")} alla fattoria mentre lui è distratto dall'equipaggio, o forse a informazioni specifiche su uno spazio nascosto all'interno della nave (se dovessero trovarla).`],
          ["Se l'equipaggio cerca di partire senza offrire il proprio aiuto:", "Carshaw si sarà imbarcato di nascosto sulla loro nave, deciso a convincerli ad aiutare sua sorella. I twist sulle azioni correlate potrebbero riguardare la possibilità di una ricompensa, o un attacco di pinwolf o pirati nel bel mezzo della situazione (che Carshaw aiuterà a respingere come meglio può)."],
          ["Se l'equipaggio cerca quante più informazioni possibile sulla One-Armed Scissor:", `potrà scoprire i nomi di alcuni membri dell'equipaggio, il fatto che le visite della nave sono state estremamente regolari per anni, lo scopo e la struttura dell'imbarcazione, e storie legate ai libri che ha portato in passato sulla lingua di terra. I twist sulle azioni correlate potrebbero rivelare informazioni nascoste su un contrabbando non librario da parte di un membro dell'equipaggio della Scissor, su spazi segreti all'interno della nave, sui ${L.actor("jackalbone-marauders")} (una banda di pirati locale che in passato ha molestato sia l'isola sia la nave-biblioteca) e sulla possibilità che il recente terremoto localizzato abbia portato alla luce un tesoro nascosto di letteratura che potrebbe averli trattenuti (anche se probabilmente non per un mese intero).`]
        ])
      }
    ]
  },

  /* ---------------------------------------------------------- */
  {
    key: "waves",
    name: "Le onde circostanti",
    components: {
      journeys: [
        {
          id: "find-scissor", label: "Trovare la One-Armed Scissor",
          summary: "Sei caselle con un'interruzione dopo la quinta: le prime cinque si segnano procedendo normalmente, la sesta solo esplorando la zona e usando abilità o valori della nave per scovare la nave perduta.",
          track: { id: "journey-find-scissor", label: "Viaggio – Trovare la One-Armed Scissor", groups: "5,1", visibility: "open" }
        },
        {
          id: "to-manor", label: "Dirigersi alla villa",
          summary: "Viaggio breve e diretto alla Hanging Manor (posizione probabilmente fornita da Old-Spar Lizbeth).",
          track: { id: "journey-to-manor", label: "Viaggio – Dirigersi alla villa", groups: "4", visibility: "open" }
        },
        {
          id: "narrowing", label: "Restringere le possibilità",
          summary: "Nove caselle con un'interruzione ogni tre: a ogni interruzione, tiro di fortuna d6 (6 c'è, 4-5 una traccia, 1-3 niente). Alla fine del tracciato la nave si trova senza tirare.",
          track: { id: "journey-narrowing", label: "Viaggio – Restringere le possibilità", groups: "3,3,3", visibility: "open" },
          luckTable: "narrowing-luck"
        }
      ]
    },
    pages: [
      {
        slug: "describe", name: "Descrivere le onde circostanti",
        content: fiction([
          "“Preso!”",
          "La quartiermastro tirò indietro la canna da pesca, e il suo impassibile volto di cactoid riuscì in qualche modo a mostrare qualcosa di simile a un ghigno di eccitazione.",
          "Qualunque cosa avesse agganciato oppose resistenza, ma alla fine i muscoli vegetali ebbero la meglio: con un fruscio di foglie, uno scricchiolio di rami piegati e un grugnito di sforzo, depose la sua preda sul ponte davanti alla ciurma a bocca aperta.",
          "“È un... Mmh... Un almanacco di qualche tipo. Chthonic antico, credo. Lo aggiungo alla pila.”",
          "Lo posò con delicatezza accanto alla collezione di altri tomi al suo fianco.",
          "“Fanno quattro romanzi, due manuali di istruzioni, una specie di dizionario da chissà-cosa a chissà-dove, e una guida alla... vegetazione, forse?”",
          "Risistemò gli ami, rilanciò la lenza.",
          "“Inutile fermarsi adesso!”"
        ]) + p(
          "Che sia per andare a caccia della One-Armed Scissor o meno, a un certo punto l'equipaggio porterà probabilmente la propria nave sulle onde fruscianti che circondano Three Masks. Lasciare la relativa sicurezza del porto e lanciarsi verso l'ignoto è un'ottima occasione per chiedere ai giocatori cosa provano i loro personaggi nei confronti del wildsea, e quali esperienze particolari hanno vissuto navigando o fendendolo.",
          "Descriverle bene è importante quanto il porto stesso: prima i giocatori afferrano l'immensità e la varietà della foresta-mondo, prima ragioneranno in termini che li aiuteranno a interagire con l'ambientazione."
        ) + senses({
          Vista: "Il molo che si allontana dietro la nave, l'orizzonte che si apre. Una scia di rami spezzati che lentamente si ricuciono dietro la nave. Le cime degli alberi che premono contro lo scafo, ondeggiando nel vento. Insetti e uccelli in una danza predatoria. Spore e foglie trascinate dalle raffiche. Il vasto verde ruvido della marea di lignina. Alture e avvallamenti nella volta, e ogni tanto la chioma di un albero che svetta sulle altre, offrendo ombra o un ormeggio sotto grandi rami spessi.",
          Udito: "Il rombo del motore di una nave e lo schianto dei rami. Foglie che frusciano, onnipresenti. Richiami di uccelli e ululati lontani. La ciurma che scherza e grida mentre svolge i propri compiti.",
          Olfatto: "Polpa di foglie e corteccia ruvida e terrosa. Pungenti note chimiche ogni tanto, quando una sacca di vegetazione intensamente intrisa di crezzerin viene rimestata dal morso della nave. Sterco di lupo e foglie nuove.",
          Gusto: "Spore sulla lingua, sgradevolmente vivaci. Agrumi di splineapple nella brezza. Prosciutto di qualche ignota bestia suina, in un panino di segale, condiviso da un membro della ciurma."
        })
      },
      {
        slug: "journey", name: "Gestire un viaggio",
        content: p(
          "Quando l'equipaggio parte, la Lucciola dovrebbe impostare una traccia di viaggio, da riempire compiendo azioni che spingono la nave verso la destinazione scelta (per la maggior parte degli equipaggi sarà probabilmente la direzione da cui la One-Armed Scissor si sarebbe avvicinata a Three Masks). Chi ha approfondito le opzioni dei PNG potrebbe aver ristretto la possibile posizione della Hanging Manor (anche senza sapere ancora se esiste davvero). Potrebbero perfino dirigersi verso una zona di attività piratesca, con l'intenzione di trattare con una banda di Jackalbone Marauders per ottenere più informazioni.",
          "La lunghezza della traccia dovrebbe dipendere da quanta guida e conoscenza preventiva hanno della destinazione e della zona che attraversano. Un clic su un tracciato lo aggiunge al pannello tracciati."
        ) + `<h3>${L.track("5,1", "Trovare la One-Armed Scissor")}</h3>` + p(
          "Una traccia di sei caselle, con un'interruzione dopo la quinta, che rappresenta un equipaggio con un'idea approssimativa di dove possa trovarsi la Scissor. Le prime cinque caselle si possono segnare procedendo normalmente, la sesta solo esplorando la zona e usando le proprie abilità o i valori della nave per scovare con successo la nave perduta."
        ) + `<h3>${L.track("4", "Dirigersi alla villa")}</h3>` + p(
          `Una traccia di quattro caselle, che rappresenta un viaggio breve e diretto alla Hanging Manor (la cui possibile posizione è stata probabilmente fornita da ${L.actor("old-spar-lizbeth")}).`
        ) + `<h3>${L.track("3,3,3", "Restringere le possibilità")}</h3>` + p(
          `Una traccia di nove caselle con un'interruzione ogni tre. Ogni volta che l'equipaggio raggiunge un'interruzione ha trovato una possibile posizione della Scissor, ma è un tiro di fortuna con un d6 a stabilire se si trova lì (${L.table("narrowing-luck")}). Con 6 c'è, con 4 o 5 trovano una traccia, con 3, 2 o 1 lì non c'è niente. Se arrivano alla fine della traccia, troveranno la nave perduta senza bisogno di tirare.`
        )
      },
      {
        slug: "watch", name: "Risultati di guardia",
        content: p(`Tirate su ${L.table("watch-peace")}, ${L.table("watch-order")} o ${L.table("watch-nature")}, oppure usate la macro “Turno di guardia”.`) +
          `<h3>Pace</h3><ol reversed>
<li>Una cima d'albero avvolta da pergamene di tela stampata, in una scrittura che nessuno dell'equipaggio riconosce.</li>
<li>Tamburi lontani, che battono senza dubbio un ritmo Jackalbone, ma si stanno allontanando: nessuna minaccia.</li>
<li>Un tallshank disabitato con la corteccia imbrattata degli stessi murales di Three Masks.</li>
<li>Un membro della ciurma si fa avanti, offrendo una carta locale pescata dal fondo del suo zaino.</li>
<li>Una nave mercantile incrocia la vostra rotta, carica di pelli di pinwolf e ossa da brodo.</li>
<li>Il lontano luccichio della luce sul metallo: potrebbe essere ciò che state cercando?</li>
</ol><h3>Ordine</h3><ol reversed>
<li>Una piccola nave-biblioteca di proprietà di un ektus, specializzata nel raccogliere e scambiare carte di regioni lontane.</li>
<li>Un enorme tesoro di libri antichi, in parte imballati ma abbandonati alle onde.</li>
<li>Una minuscola lingua di terra, adatta solo a dieci o dodici abitanti, ma la casa costruita sopra è fredda e vuota.</li>
<li>Un insieme di antiche catene che si snodano tra le cime degli alberi, perfette per impigliare il morso di una nave.</li>
<li>Tamburi in avvicinamento.</li>
<li>Un relitto, con il carico scomparso: probabilmente opera dei Jackalbone.</li>
</ol><h3>Natura</h3><ol reversed>
<li>Uccelli dai colori vivaci iniziano ad appollaiarsi sui parapetti della nave, cantando piacevolmente.</li>
<li>I resti di uno tzelicrae legato con la seta a un ramo sporgente: è stato lasciato qui come punizione, o si è trattato di un qualche atto volontario?</li>
<li>Un boschetto di alberi di wormapple parassita con i segni di una battaglia recente incisi nei tronchi.</li>
<li>Una nave dei Jackalbone Marauders irrompe dalla volta vicina, inseguita da un branco di pinwolf ululanti.</li>
<li>Un tallshank lontano con i rami carichi di catene, che oscillano minacciose nel vento.</li>
<li>Un brontolio dal basso: una tardiva scossa d'assestamento del terremoto del mese scorso, o i primi segnali di un movimento sismico del tutto nuovo?</li>
</ol>`
      },
      {
        slug: "threads", name: "Istantanee e fili narrativi",
        content: p("I viaggi sono una vera finestra sulla natura imprevedibile del wildsea dal punto di vista dei giocatori, ma come Lucciola potete pianificare certi eventi o sfide in cui l'equipaggio si imbatterà probabilmente (in base alla zona che attraversa). Con questo in mente...") + threads([
          ["Se l'equipaggio trova risorse:", `potrebbe raccogliere ${resList(["fresh-splineapples", "muralfruit-bundles", "ancient-literature", "leather-twists", "binding-glue", "the-open-waves", "words-on-the-wind", "a-bark-carving"])} (${L.table("waves-resources")}). I twist potrebbero aggiungere la parola chiave pre-V o Heirloom alle risorse trovate.`],
          ["Se l'equipaggio incontra dei pinwolf:", `avrà la possibilità di affrontarli o di tirare dritto, ma i ${L.actor("pinwolf")} adorano cacciare: anche se l'equipaggio ignora il possibile incontro, le bestie potrebbero rintracciarlo più avanti nella sessione. I twist sulle azioni correlate potrebbero individuare un pinwolf alfa, sconfiggendo il quale il resto del branco si darebbe alla fuga.`],
          ["Se l'equipaggio incontra i Jackalbone Marauders:", `probabilmente dovrà combattere, ma non necessariamente. Avvicinarsi con doni o tributi, o semplicemente sembrare una preda che non vale la pena attaccare, può portare a un incontro pacifico con i ${L.actor("jackalbone-marauders", "pirati")}. I twist sulle azioni correlate potrebbero far sì che i predoni offrano informazioni sulla One-Armed Scissor, o perfino sulla Hanging Manor (se non la state usando come loro base operativa). In alternativa, sconfiggere i predoni potrebbe permettere di saccheggiare una delle loro navi (${L.actor("southern-march")}), che potrebbe contenere carte delle onde circostanti aggiornate dopo il terremoto.`],
          ["Se l'equipaggio non riesce a trovare la Hanging Manor o la One-Armed Scissor:", "potrebbe imbattersi in una nave mercantile proveniente da una delle isole vicine, che potrebbe aver scorto l'uno o l'altro di questi due punti d'interesse nei suoi viaggi (o aver sentito di qualcuno che l'ha fatto). I twist sulle azioni correlate potrebbero portare a bordo dei mercanti un sopravvissuto dell'equipaggio della Scissor come passeggero, o perfino far imbattere l'equipaggio nel cadavere di un membro della nave-biblioteca (forse addirittura la sorella di Carshaw, a seconda del tono della partita), segno che si stanno avvicinando."]
        ])
      }
    ]
  },

  /* ---------------------------------------------------------- */
  {
    key: "scissor",
    name: "La One-Armed Scissor",
    components: {
      tracks: [
        { id: "scissor-sinking", label: "La Scissor scivola tra le onde", groups: "5", visibility: "open", notes: "Tracciato a tempo dell'incontro “Carico affamato”, se la ray sfonda il soffitto della stiva (lunghezza proposta dal modulo)." }
      ]
    },
    pages: [
      {
        slug: "arrival", name: "Arrivo alla Scissor",
        content: fiction([
          "“Trovata, la bastarda.”",
          "Una nave lunga e slanciata è incastrata nella volta davanti a loro; lanterne a lucciole tremolanti illuminano in parte un ponte disseminato di libri, casse, gru e attrezzatura alchemica.",
          "Il vento sospirava piano attorno a loro, sfogliando le pagine di tomi abbandonati. Da qualche parte dentro la nave qualcosa sferragliò, sordo.",
          "“Sono io,” Oslo si voltò a metà verso l'hacker accanto a lui, “o quella cosa sembra proprio il tipo di posto che davvero, davvero non vogliamo esplorare?”",
          "Blythe, l'hacker, controllò i denti della sua jagserry mentre rispondeva.",
          "“È una nave, amico. Silenziosa, sì. Abbandonata, forse. Ma è sempre solo una nave. Non è diventata mireful, non è diventata affamata. È come qualsiasi altra nave su cui hai messo piede.”",
          "Oslo tornò a guardare la Scissor e rabbrividì.",
          "“Se lo dici tu, fratello. Togliamoci il pensiero.”"
        ]) + p(
          `Chiamata dai più semplicemente “la Scissor”, ${L.actor("one-armed-scissor", "la nave-biblioteca")} è un monumento alla letteratura un tempo perduta. Pagine incorniciate pendono dalle pareti della cambusa, il ponte è disseminato di un misto di attrezzature industriali di sollevamento e vasche alchemiche di conservazione, e la stiva trabocca di casse e scaffali progettati per contenere migliaia di libri alla volta.`,
          "Ma ora la nave giace vuota sulle onde, l'equipaggio devoto non si trova da nessuna parte e gli outrider sono spariti. Dove sono andati? Torneranno mai? Potrebbero, anche volendo?"
        ) + `<h2>Quando l'equipaggio arriva, potreste...</h2>` + could([
          ["Far notare", "che molti elementi a bordo (attrezzi lasciati in giro, cibo nei piatti, porte non chiuse, pile di libri catalogati a metà) indicano un'uscita inaspettata o frettolosa, o almeno l'idea che, ovunque sia andato l'equipaggio, intendesse tornare"],
          ["Suggerire", "all'equipaggio di usare un montaggio per esplorare la nave in modo efficace, ciascuno occupandosi di un luogo diverso"],
          ["Spostare l'attenzione", `su ${L.actor("carshaw")} (se viaggia con l'equipaggio) che salta a bordo per cercare la sorella`],
          ["Informare", "il wildsailor più esperto dell'equipaggio che percepisce qualcosa di profondamente sbagliato, anche se non riesce a capire esattamente cosa gli dia questa sensazione di disagio"],
          ["Metterli alla prova", `con un pericolo immediato: forse un piccolo branco di ${L.actor("pinwolf", "pinwolf spazzini")}, o un paio di ${L.actor("jackalbone-marauders")} che frugano tra gli oggetti di valore rimasti sulla nave`]
        ]) + `<h2>Descrivere la Scissor</h2>` + senses({
          Vista: "Una nave lunga e dal ponte piatto, con un longjaw che corre per tutta la lunghezza dello scafo e fiancate irte di arpioni e gru. Attrezzature alchemiche e industriali in vari stati di abbandono. Pile di libri, alcuni a metà di una nuova rilegatura o riparazione, altri in pile pericolanti. Pergamene, carte e pagine di libri incorniciate o inchiodate alle pareti. Impronte di mani e sbavature d'inchiostro su quasi ogni superficie. Scaffali di vecchi tomi in stanzini sigillati a pressione, alcuni catalogati, altri ancora ammucchiati.",
          Udito: "Il fruscio delle onde circostanti. Un silenzio inquietante sul ponte. Lo scricchiolio di metallo e legno nella stiva. Pagine che si girano nel vento.",
          Olfatto: "Metallo e legno vecchio. Inchiostro e colla da rilegatura. Sostanze chimiche acri e pungenti da vasche rovesciate. Olio per macchine. Polpa di legno. L'odore della carta, in parte fresca, in parte stantia e muffita.",
          Gusto: "Cibo raffermo nella cambusa. Wormapple avvizziti in barili aperti. Acqua acida dalle borracce negli alloggi dell'equipaggio. Una scorta di vino di splineapple, tappata. Spezie che sanno d'inchiostro."
        })
      },
      {
        slug: "where", name: "Dov'è la Scissor?",
        content: p(
          `La posizione della Scissor è importante per la narrazione, e potrebbe trovarsi in diversi luoghi a seconda di come le scelte, le azioni e gli interessi dell'equipaggio hanno fatto evolvere la storia. Schede nave: ${L.actor("one-armed-scissor")} e ${L.actor("skeleton-key")}.`,
          "<strong>Persa tra le onde:</strong> alla deriva o ormeggiata a un ramo particolarmente robusto della volta. Questa posizione si adatta a equipaggi che cercano la One-Armed Scissor ma non conoscono ancora la posizione della Hanging Manor, o a chi apprezza un combattimento e potrebbe volersi imbattere in pinwolf o predoni. Perquisendo la nave, l'equipaggio dovrebbe trovare carte che rendono chiara la posizione della Hanging Manor.",
          "<strong>Ancorata alla villa:</strong> agganciata con arpioni o un'ancora al tronco del tallshank rivelato dal terremoto che regge la Hanging Manor. Questa posizione si adatta a equipaggi che hanno saputo della villa prima di lasciare Three Masks, e che probabilmente perquisiranno la nave in modo più sommario prima di salire alla villa vera e propria. Perquisendo la nave, l'equipaggio potrebbe trovare prove della presenza della librico ray."
        ) + `<h2>Possibile sopravvissuta</h2>` + p(
          `A seconda del tono della vostra partita e di quanto il vostro gruppo ami i PNG, potreste voler includere ${L.actor("techevez")}, unica sopravvissuta e sorella di Carshaw, trovata nascosta nella sala macchine o nella stiva. È affamata, ferita e nervosa, ma ha una buona idea di cosa sia successo alla nave e all'equipaggio: potrebbe essersi nascosta dai predoni, da un attacco di pinwolf, o perfino da un attacco a caccia di libri da parte della librico ray della villa.`
        )
      },
      {
        slug: "main-deck", name: "Il ponte principale",
        content: box({
          essential: "Un luogo per issare e lavorare il carico",
          resources: ["acid-flasks", "alchemical-globules", "ancient-text", "branch-observations"],
          poi: "Vasche chimiche, pile di libri saccheggiati, gru caricate a metà"
        }) + p("Con boccaporti che scendono nella stiva e porte verso gli alloggi dell'equipaggio e la cabina del capitano, il ponte principale è il luogo perfetto per iniziare un montaggio. È anche un buon posto per un combattimento, o per avvistare una nave in avvicinamento.")
      },
      {
        slug: "captains-cabin", name: "La cabina del capitano",
        content: box({
          essential: "Una stanza lussuosa che ospita il letto e il lavabo del capitano, armadi pieni di carte e i comandi della nave",
          resources: ["stack-of-charts", "portrait-of-makhis", "portrait-of-hove-haruman", "far-reaching", "we-do-this-for-the-words", "captains-annotated-log"],
          poi: `Ritratti incorniciati di capitani precedenti e membri d'alto grado dell'equipaggio (tra cui ${L.actor("makhis-ahman")}), il tavolo del capitano, il cruscotto e il timone`
        }) + p(`La cabina non ospita solo le file di interruttori e leve che fungono da comandi della Scissor, ma anche lo spazio personale dell'attuale(?) capitano, ${L.actor("hove-haruman")}. È il posto migliore per raccogliere informazioni sugli spostamenti della Scissor, oltre che sui suoi piani futuri e sui successi passati.`)
      },
      {
        slug: "crew-quarters", name: "Gli alloggi dell'equipaggio",
        content: box({
          essential: "Dove l'equipaggio della Scissor dormiva e si rilassava",
          resources: ["half-drunk-ale", "page-stuffed-pillow", "crewmates-diary"],
          poi: "Cuccette dell'equipaggio, decorazioni letterarie"
        }) + p("Uno spazio angusto pieno di cuccette, con lanterne a lucciole alle pareti. Sarebbe un buon posto per saccheggiare gli effetti personali dell'equipaggio assente, ma alcuni personaggi potrebbero trovarlo di cattivo gusto (soprattutto se sono con Carshaw o Techevez).")
      },
      {
        slug: "hold", name: "La stiva",
        content: box({
          essential: "Uno spazio ampliato che occupa quasi tutta l'area sotto il ponte, con una serie di enormi boccaporti aperti verso le onde",
          resources: ["librico-slime", "crate-of-books", "stack-of-tomes", "rack-of-scrolls"],
          poi: "Wild-Bay Doors, alloggiamento vuoto degli outrider, pile e casse di libri antichi"
        }) + p(`Un tempo ben illuminato da lanterne a lucciole appese, questo vasto spazio è ora un mare di cuoio e carta ingiallita. L'intera area ha un odore di muffa quasi insopportabile, perché le wild-bay doors sulla parte anteriore della nave (una per lato rispetto ai denti del longjaw) sono state lasciate aperte per quelle che sembrano le ultime settimane. La ${L.actor("librico-ray", "librico ray")} potrebbe nascondersi in uno dei cumuli di libri, a seconda dell'andamento della vostra partita (incontro “Carico affamato”, con il tracciato a tempo ${L.track("5", "La Scissor scivola tra le onde")}).`)
      },
      {
        slug: "engine-galley", name: "La sala macchine e la cambusa",
        content: box({
          essential: "Stanze collegate, con i fornelli della cambusa alimentati dal calore generato dal motore chimico sottostante",
          resources: ["dried-fruit-rations", "rusting-cookware", "barrels-of-chemical-fuel"],
          poi: "Fornelli chimici, botola nel pavimento, il motore chimico"
        }) + p("Lunghi tavoli e panche di legno affollano la cambusa, inquietantemente vuoti. La botola nel pavimento porta alla sala macchine, altrettanto silenziosa. Il motore ha bisogno di qualche riparazione, ma con un po' di cura può ancora far andare la nave.")
      },
      {
        slug: "threads", name: "Istantanee e fili narrativi",
        content: p("A questo punto dell'avventura, l'equipaggio potrebbe star esplorando (o ignorando) vari possibili fili narrativi. La posizione della nave e la sorte dell'equipaggio della Scissor possono cambiare molto le cose. Con questo in mente...") + threads([
          ["Se l'equipaggio della Scissor è scomparso nella villa:", "allora una perquisizione della nave potrebbe portare a carte che ne mostrano la posizione, oppure i personaggi potrebbero perfino seguire la scia ricresciuta degli outrider scomparsi. I twist sulle azioni correlate potrebbero rivelare informazioni sulla Hanging Manor sotto forma di mappe incomplete, se l'equipaggio è riuscito a fare almeno un viaggio di ritorno, oppure evocare la librico ray (che potrebbe averli seguiti fino alla Scissor attraverso i libri che hanno preso)."],
          ["Se l'equipaggio della Scissor è caduto combattendo i Jackalbone Marauders:", "ci saranno segni evidenti di uno scontro, soprattutto nella stiva e sul ponte. I corpi dell'equipaggio potrebbero essere trovati barricati nella cambusa e nella sala macchine, e alcuni predoni potrebbero perfino essere ancora lì a frugare tra i cadaveri. I twist sulle azioni correlate potrebbero permettere all'equipaggio di cogliere di sorpresa un predone, trovare dettagli sul covo dei predoni (forse proprio la villa), saccheggiare armi dei predoni o perfino trovare un outrider dei predoni conficcato nella fiancata della stiva."],
          ["Se l'equipaggio della Scissor è caduto combattendo i pinwolf:", "ci saranno buchi aperti nelle pareti, nei pavimenti e nei soffitti dai loro arti, e sangue e pelo lasciati nelle aree comuni. I twist sulle azioni correlate potrebbero far cogliere di sorpresa l'equipaggio da un pinwolf alfa, fargli trovare una carcassa ancora buona da lavorare e saccheggiare, o permettergli di seguire i pinwolf fino alla loro tana."],
          ["Se la Scissor è ormeggiata al tallshank della Hanging Manor:", "l'equipaggio avrà allestito una specie di gru o montacarichi per accedere più facilmente dal ponte alla villa, e il ponte sarà stracolmo di libri e materiali di conservazione. I twist sulle azioni correlate potrebbero permettere all'equipaggio di trovare presto tracce della librico ray, intravedere la creatura stessa, o forse mappare la villa dal loro punto di osservazione in basso."]
        ])
      }
    ]
  },

  /* ---------------------------------------------------------- */
  {
    key: "manor",
    name: "La Hanging Manor",
    components: {
      tracks: [
        { id: "pinwolf-wake", label: "Il branco si sveglia", groups: "4", visibility: "secret", notes: "Segreto: segnatelo ogni volta che l'equipaggio fa rumore nella tana dei pinwolf (o nelle vicinanze)." },
        { id: "spectral-echoes", label: "Attività spettrale insolita", groups: "4", visibility: "hidden", notes: "Gli echi dei corridoi si fanno più strani: può causare mire e seguire l'equipaggio da un'area all'altra." },
        { id: "manor-collapse", label: "La villa si stacca dal tallshank", groups: "6", visibility: "open", notes: "Gran finale: corsa verso la salvezza mentre la struttura precipita verso le cime delle onde." }
      ]
    },
    pages: [
      {
        slug: "overview", name: "La villa",
        content: p(
          "Incatenata ai rami di un tallshank rivelato dallo spostamento della volta dopo l'ultimo terremoto di radici, la Hanging Manor è un complesso vasto e fatiscente che un tempo (in epoca pre-verdant) era la tenuta di un noto bibliofilo. Chi l'ha incatenata ai rami? Non si sa, anche se è evidente che negli ultimi secoli è stata abbastanza vicina alla superficie perché gli abitanti del wildsea l'abbiano già visitata (e perché le lingue di terra e gli insediamenti circostanti abbiano una leggenda o due sull'esistenza della villa). Muri bianchi e tegole rosse custodiscono segreti letterari che sazierebbero le onde circostanti per un secolo, ma gli edifici ospitano cose molto più pericolose dei libri..."
        ) + `<h2>La villa è sicuramente...</h2><ul>
<li>Un deposito di notevole letteratura pre-verdant</li>
<li>L'ultima dimora della maggior parte dell'equipaggio della One-Armed Scissor</li>
<li>Il luogo di nidificazione della ${L.actor("librico-ray", "librico ray")}</li>
</ul><h2>La villa potrebbe essere...</h2><ul>
<li>Una base operativa dei ${L.actor("jackalbone-marauders")}</li>
<li>Un sito di nidificazione per un branco di ${L.actor("pinwolf")}</li>
<li>Abbastanza instabile dopo il terremoto da poter crollare da un momento all'altro</li>
</ul><h2>Quando l'equipaggio arriva, potreste...</h2>` + could([
          ["Far percepire", "loro le dimensioni della villa, che in realtà è un intero complesso di edifici appesi ad angolazioni strane"],
          ["Suggerire", "all'equipaggio di restare unito una volta dentro, a causa dell'instabilità degli edifici e delle catene"],
          ["Mostrare", "che l'equipaggio della Scissor è stato qui indicando un piccolo accampamento o i resti di attrezzature"],
          ["Metterli alla prova", "con il problema di trovare un modo sicuro per salire nella villa (vedi Entrare nella villa)"]
        ]) + `<h2>Entrare nella villa</h2>` + p("La prima sfida per molti equipaggi sarà trovare un modo per accedere alla Hanging Manor, sospesa ai rami di un tallshank senza nome qualche centinaio di piedi sopra la volta. A seconda della narrazione fin qui e delle capacità dell'equipaggio, potrebbero...") + `<ul>
<li>Prendere una via già tracciata dall'equipaggio della Scissor, sfruttando le gru e gli arpioni della loro nave, o una catena che pende dalla villa sovrastante.</li>
<li>Arrampicarsi sulla corteccia del tallshank, magari aiutati da una serie di appigli per mani e piedi scavati nel tronco, o dai fori di arti appuntiti lasciati dai predatori.</li>
<li>Usare una gabbia-ascensore o una scala a chiocciola costruita nel tronco dai Jackalbone Marauders, a cui forse si accede da un molo a livello delle onde per le loro navi da incursione.</li>
<li>Costruire una sorta di montacarichi, un pallone temporaneo o una scala, se l'equipaggio è particolarmente abile nel trasformare rottami casuali in meccanismi funzionanti.</li>
</ul>`
      },
      {
        slug: "rooms", name: "Generare le stanze",
        content: p(
          "Se volete un'esperienza davvero casuale nell'esplorazione della Hanging Manor, potete usare un tiro di 3d6 e le tabelle seguenti per creare una serie di stanze casuali da far esplorare all'equipaggio. Non è pensato per mappare l'intera villa, ma per generare rapidamente zone dell'edificio da far esplorare ai personaggi.",
          "Quando l'equipaggio si sposta da una stanza all'altra, tirate 3d6 e leggete i numeri in ordine da sinistra a destra (per esempio 4, 1, 2). Il primo risultato descrive l'area generale, il secondo una sua caratteristica e il terzo una possibile sfida o punto d'interesse. Se l'area tirata proprio non si accorda con la precedente, potete sostituire a qualsiasi risultato le opzioni A e B, più generiche.",
          `Tabelle: ${L.table("manor-area")}, ${L.table("manor-feature")}, ${L.table("manor-challenge")}. La Plancia della Lucciola (scheda Hanging Manor) e la macro “Genera stanza della Hanging Manor” fanno tutto con un clic.`
        ) + `<h3>Primo dado – Area</h3><ol>
<li>Un sottotetto fatiscente, simile a una soffitta...</li>
<li>Una grande stanza dal soffitto a volta, con muri che si sgretolano e mobili rotti...</li>
<li>Una sala di lettura con le scrivanie rovesciate...</li>
<li>Un piccolo ma splendido giardino recintato, pieno di alberi da frutto pre-verdant...</li>
<li>Una sala di ricevimento, con il pavimento deformato e spaccato da un'enorme catena che sale fino al tetto...</li>
<li>Un balcone o soppalco che si affaccia su una stanza piena di vetrine per libri, colme di volumi rari...</li>
</ol><p><strong>A</strong> Un lungo corridoio... <strong>B</strong> Una grande stanza...</p>
<h3>Secondo dado – Caratteristica</h3><ol>
<li>... punteggiata di scaffali vuoti e armadi saccheggiati...</li>
<li>... con una scala rotta in un angolo, che sale a un sottotetto o scende in un seminterrato...</li>
<li>... con un cadavere, un tempo membro dell'equipaggio della Scissor...</li>
<li>... con un enorme buco in una delle pareti, forse causato dai movimenti della librico ray...</li>
<li>... con ampie finestre di vetro, che offrono una vista sulla villa che si estende attorno a voi e sulle onde sottostanti...</li>
<li>... con impronte e segni di trascinamento nella polvere...</li>
</ol><p><strong>A</strong> ... fiancheggiata da librerie... <strong>B</strong> ... con un pavimento scricchiolante e instabile...</p>
<h3>Terzo dado – Sfida o punto d'interesse</h3><ol>
<li>... e bava di librico spalmata sul pavimento.</li>
<li>... e cumuli di foglie di tallshank mescolate a carta strappata e brandelli di vecchio cuoio.</li>
<li>... e tracce di un accampamento dei Jackalbone.</li>
<li>... e un tetto crollato che la lascia aperta al cielo.</li>
<li>... completamente invasa dalla vegetazione, a causa dei rami che spingono dal tallshank sovrastante.</li>
<li>... e un branco di pinwolf addormentati, facili da svegliare.</li>
</ol><p><strong>A</strong> ... e una barricata costruita in fretta in fondo. <strong>B</strong> ... e pile di libri pre-V negli angoli.</p>`
      },
      {
        slug: "describe", name: "Descrivere la Hanging Manor",
        content: p("Ultimo luogo dell'avventura, la Hanging Manor è troppo grande (e architettonicamente troppo pericolosa) perché un equipaggio la esplori per intero, ma anche i luoghi a cui hanno accesso andrebbero descritti in modo impressionante e coinvolgente.") + senses({
          "Vista (esterno)": "Un antico insieme di edifici, fatiscenti e macchiati di muschio ma ancora mozzafiato. Spesse catene a centinaia che si tendono verso l'alto da tetti, statue, zolle di terra smossa. Un gioco di luci e ombre sotto la chioma del tallshank. Finestre di vetro del vecchio mondo, alcune rotte ma altre sorprendentemente intatte.",
          "Vista (interno)": "Dipinti un tempo grandiosi e tappeti in decomposizione. Librerie, teche e armadi con le ante di vetro pieni di tomi e pergamene. Buchi nei muri e nei pavimenti, alcuni che mostrano la volta centinaia di piedi più in basso, altri i rami del tallshank sopra. Spessi strati di polvere, alcuni solcati da tracce che suggeriscono impronte o oggetti trascinati. Macchie o strisciate di una bava simile a inchiostro.",
          Udito: "Un silenzio come quello di una biblioteca, sottolineato dal clangore di catene lontane e dallo scricchiolio dei rami. Un suono umido e viscido da dietro un muro o una porta. Passi leggeri che i tuoi compagni giurano non essere i loro.",
          Olfatto: "Carta vecchia, un odore insieme stantio e confortante. Polvere e muffa. Il profumo di foglie e agrumi nel vento.",
          Gusto: "Inchiostro, polvere e parole antiche."
        })
      },
      {
        slug: "threads", name: "Istantanee e fili narrativi",
        content: p("La Hanging Manor, ultimo luogo dell'avventura, è dove tutti i fili narrativi vengono annodati. Quali siano dipende da come avete condotto l'avventura, quali opportunità avete offerto ai giocatori e con quali trame l'equipaggio ha interagito. Con questo in mente...") + threads([
          ["Se l'obiettivo dell'equipaggio era trovare l'equipaggio della Scissor:", "probabilmente lo troveranno barricato in una vecchia biblioteca, probabilmente morto... ma forse vivo! I twist sulle azioni correlate potrebbero permettere di trovare un sopravvissuto, un diario degli ultimi giorni dell'equipaggio, una mappa incompleta della villa che rivela stanze segrete con attrezzature pre-V di enorme importanza (come una macchina da stampa funzionante), o perfino scoprire un'alleanza tra l'equipaggio della Scissor e i Jackalbone di fronte ai pinwolf o alla librico ray."],
          ["Se l'equipaggio affronta la librico ray:", `sarà uno scontro duro, e tutt'altro che lineare. I twist sulle azioni correlate potrebbero mostrare modi per distrarre la creatura lanciando libri dal complesso fatiscente, o trovare la sorella di Carshaw (${L.actor("techevez")}) nel nido della ray: prigioniera, nascosta, o perfino diventata sua amica.`],
          ["Se l'equipaggio affronta un'orda di pinwolf o i predoni:", "lo scontro potrebbe spingerli verso parti meno stabili della villa. I twist sulle azioni correlate potrebbero comportare il destabilizzare ulteriormente la struttura, o perfino tagliare di proposito le catene che reggono un'intera sezione per far precipitare i nemici nella volta."]
        ])
      },
      {
        slug: "shaping", name: "Dare forma alla villa",
        content: fiction([
          "Il fruscio delle onde era attutito così in alto sopra la volta, ma era ancora lì: un sussurro al limite dell'udibile, una costante alla base del mondo.",
          "Ma c'erano anche altri sussurri.",
          "Passò un dito nella sostanza simile a catrame spalmata sui muri, e sentì storie in agonia. La parola scritta, masticata, ridotta in poltiglia, digerita, espulsa, ma ancora aggrappata alla vita. Racconti in lingue che non conosceva, che non avrebbe mai potuto sperare di leggere. Di una sorella che affronta un uomo dal cappello a tesa larga, con una rivoltella pesante sul fianco. Di uno spiantato, un perdigiorno, che legge un diario destinato a cambiare per sempre il suo modo di vedere il mondo. Di un giovane in un labirinto senza fine, che parlava alle statue.",
          "Erano storie che volevano sopravvivere. Essere lette. Che non lo sarebbero mai più state.",
          "Pianse per la loro scomparsa."
        ]) + p(
          "A seconda degli elementi dell'avventura con cui l'equipaggio ha interagito, la villa potrebbe essere un enorme complesso vuoto di tutto tranne bottino e cadaveri, una tana di pinwolf, una base dei Jackalbone Marauders o il nido della librico ray, sollevato dai livelli inferiori dal terremoto del mese precedente.",
          "Il generatore casuale di stanze dovrebbe aiutare nell'esplorazione generale, ma le pagine seguenti offrono stanze d'esempio da usare così come sono, a tema con le diverse versioni della villa: standard, nido della ray, tana dei pinwolf o covo dei Jackalbone."
        )
      },
      {
        slug: "echoing-halls", name: "Corridoi echeggianti (Standard)", level: 2,
        content: box({
          essential: "Lunghi corridoi che collegano stanze più grandi, ognuno largo abbastanza da far passare due carri contemporaneamente",
          resources: ["roof-roots", "wallpaper-fungus", "to-and-fro", "right-back-at-you"],
          poi: "Carta da parati sbiadita a motivi a spirale, le radici di alberi parassiti che spingono giù attraverso il tetto aprendo i corridoi al cielo"
        }) + p(`Vuoti ed echeggianti, i corridoi della villa parlano di un passato ricco e vibrante perduto nell'oscurità sotto la volta. La carta da parati in particolare è chiaramente il residuo di un progetto un tempo grandioso, ora ingiallita e butterata da graffi e muffe. Gli echi nati in questi spazi sembrano farsi più strani quanto più tempo vi si trascorre, al punto che i marinai potrebbero giurare che le parole udite non fossero una ripetizione delle proprie, ma una provocazione, o una risposta. Questo potrebbe causare mire, o perfino persistere da un'area all'altra sotto forma di una traccia di attività spettrale insolita: ${L.track("4", "Attività spettrale insolita")}.`)
      },
      {
        slug: "chain-crossing", name: "Attraversamento delle catene (Standard)", level: 2,
        content: box({
          essential: "Un intreccio di catene collegate su cui si riesce a camminare a malapena, se si sta attenti, che unisce due sezioni della Hanging Manor",
          resources: ["rusting-iron-scrap", "chain-sweet-chain"],
          poi: "Un anello spezzato, un tratto troppo arrugginito per camminarci sopra"
        }) + p("Spostarsi da un gruppo di edifici rubati della villa a un altro a volte si può fare con un salto vertiginoso da un tetto all'altro, o da una parte di un giardino rialzato e sfilacciato a una fontana ornata e inclinata... Ma a volte l'unico modo per avanzare è camminare su alcune delle catene che tengono insieme l'edificio. Per quanto un personaggio sia abituato all'altezza, è pericoloso: uno shankling potrebbe non segnare mire per aver attraversato una superficie instabile poco più larga dei propri piedi, sospesa mezzo miglio sopra la volta, ma la maggior parte degli altri marinai lo farebbe.")
      },
      {
        slug: "observatory", name: "Sala dell'osservatorio (Standard)", level: 2,
        content: box({
          essential: "Anche le stelle raccontano storie: quale collezionista appassionato potrebbe resistere a un osservatorio?",
          resources: ["broken-lens", "iron-telescope", "astral-tale", "ancient-starchart", "speculative-map-of-the-planets"],
          poi: "Un planetario meccanico di pianeti sconosciuti, scaffali di carte stellari, un tetto a cupola di vetro (miracolosamente quasi intatto), un enorme telescopio pre-V"
        }) + p("Si trova da qualche parte vicino alla cima di una delle strutture della villa, e vi si accede da una scala a chiocciola particolarmente pericolosa. Gli abitanti del wildsea sanno poco dei regni oltre il cielo notturno: i loro predecessori unverdant ne sapevano forse di più?")
      },
      {
        slug: "ray-nest", name: "Tesoro di parole inquiete (Nido della ray)", level: 2,
        content: box({
          essential: "Il nido della librico ray (e la sua camera di nutrimento)",
          resources: ["librico-slime", "pulsing-egg", "slime-stained-book", "leather-binding-scraps", "spinning-a-sentence", "belly-of-the-beast", "smudged-historical-scraps"],
          poi: "Muri crollati e soffitti cedevoli, cumuli di libri semidigeriti, una covata di uova in un nido di pagine che perdono inchiostro"
        }) + p(`Ogni superficie del tesoro della ray è coperta da una bava simile a inchiostro, un sottoprodotto dei succhi digestivi a vocazione letteraria della creatura. I wildsailor che arrancano in questa melma si trovano in pericolo non solo per la ray, ma anche per i frammenti perduti di storie sfuggiti allo stomaco della bestia: l'intero spazio è pervaso da un brusio silenzioso e borbottante. Forse queste parole perdute temono di non essere mai lette, o rimpiangono i cugini scomparsi già divorati. La sostanza scura che ricopre tutte le superfici si increspa in modi inquietanti, sembrando muoversi verso l'equipaggio che avanza. Se la ray non è ancora stata incontrata, probabilmente sarà qui, intenta a nutrirsi (o a sorvegliare le uova): ${L.actor("librico-ray")}, incontro “Vantaggio in casa”.`)
      },
      {
        slug: "pinwolf-den", name: "Sottotetto in rovina (Tana dei pinwolf)", level: 2,
        content: box({
          essential: "Una soffitta che il branco di pinwolf usa come covo, con ogni superficie coperta di solchi e buchi",
          resources: ["pinwolf-fur", "gnawed-bones", "this-is-where-they-sleep"],
          poi: "Travi segnate, mucchio di tegole rotte, buco che porta all'interno della villa"
        }) + p(`I ${L.actor("pinwolf")} tendono a dormire a testa in giù, con gli arti appuntiti ancorati a una superficie da cui possono lasciarsi cadere in un attimo. Nel sottotetto della villa, i lupi hanno preso a dormire tra le travi e i travetti sotto le tegole: l'equipaggio, se arriva mentre il branco dorme, potrebbe riuscire a passare senza allertarli. Quando un pinwolf si sveglia, è molto probabile che si sveglino tutti. Sarebbe una buona occasione per impostare un segreto da segnare ogni volta che l'equipaggio fa rumore mentre attraversa l'area (o anche solo nelle vicinanze): ${L.track("4", "Il branco si sveglia")} (impostatelo come <em>Segreto</em>). Così sapranno che la traccia esiste e quando viene segnata, ma non quanto margine hanno mentre esplorano.`)
      },
      {
        slug: "jackalbone-port", name: "Porto riconvertito (Covo dei Jackalbone)", level: 2,
        content: box({
          essential: "Un seminterrato e una cantina privi di pavimento, aperti sui mari molto più in basso",
          resources: ["coil-of-rope", "winch-equipment", "abandoned-drum", "staging-area", "map-of-where-we-hit-them", "barrel-of-wine"],
          poi: "Una nave dei Jackalbone sorretta da un apparato di sollevamento, pile di bottino smistate a metà nelle casse, un bar improvvisato rifornito di liquori rubati"
        }) + p(`Se i predoni usano la Hanging Manor come base operativa, l'improvvisa ascesa della struttura dal Tangle ai cieli è stata probabilmente un bello shock. Ma i predoni, proprio come i wildsailor che probabilmente un tempo erano, sono gente adattabile: la cantina che avevano trasformato in un porto basso è stata riconvertita ancora una volta, attrezzata con gru e argani per calare le navi sulle onde quando è il momento di un'incursione. La nave attraccata in questa stanza (${L.actor("southern-march")}) può essere un enorme vantaggio o un pericolo orribile, perché le armi di coperta (che infliggono danni massicci) potrebbero essere rivolte contro l'equipaggio in caso di scontro... Oppure reclamate per uso proprio!`)
      },
      {
        slug: "finale", name: "Il gran finale!",
        content: p("L'avventura, qualunque forma abbia preso, finirà probabilmente nella Hanging Manor. Questo richiede una scena grande e d'impatto, un crescendo che lasci all'equipaggio un vero senso di realizzazione. Potreste considerare di offrire l'occasione di...") + `<ul>
<li>Concludere con una battaglia culminante contro i pinwolf, i predoni o la librico ray... o magari uno scontro a tre che coinvolga due di loro! Se finisce con un combattimento, ricordate di renderlo il più dinamico possibile.</li>
<li>Far sì che qualunque cosa l'equipaggio faccia nella villa la destabilizzi, portando a una corsa verso la salvezza mentre l'intera struttura inizia a staccarsi dal tallshank e a precipitare verso le cime delle onde: ${L.track("6", "La villa si stacca dal tallshank")}.</li>
<li>Far sì che i personaggi scoprano uno o più membri scomparsi dell'equipaggio della One-Armed Scissor, miracolosamente e inaspettatamente ancora vivi da qualche parte nella villa. In questo caso torneranno a Three Masks da eroi, qualunque altra cosa sia successa.</li>
</ul><h2>Quando la polvere si posa...</h2>` + p(
          "La storia è finita: l'equipaggio ha trovato la nave scomparsa, forse anche uno o due membri del suo equipaggio, ed esplorato la Hanging Manor (sistemando nel frattempo predoni, pinwolf o una librico ray). E quindi... Cosa succede adesso?",
          "Questa potrebbe essere la fine dell'avventura, e se è così non c'è niente di male, purché tutti si siano divertiti. Potrebbe essere l'inizio di un arco del tutto nuovo in un luogo nuovo, con gli stessi personaggi che esplorano altre onde fruscianti usando il manuale base. Potrebbe perfino essere la continuazione della stessa storia: ci sono altri problemi da risolvere a Three Masks? Possono portare le loro pile di letteratura saccheggiata in un porto lontano per commerciarle? Techevez si unirà a loro, desiderosa di vedere altre onde? Diventeranno loro stessi una nave-biblioteca, magari?",
          "Se l'avventura diventa una campagna, valutate di offrire uno o più degli aspetti seguenti come ricompensa per essere sopravvissuti alla villa (trascinateli sulla scheda del personaggio):"
        ) + `<table><thead><tr><th>Aspetto</th><th>Traccia</th><th>Tipo</th></tr></thead><tbody>
<tr><td>${L.item("librico-guts")}</td><td>3</td><td>Tratto</td></tr>
<tr><td>${L.item("ascendant-chain")}</td><td>2</td><td>Equipaggiamento</td></tr>
<tr><td>${L.item("weighty-scissor-satchel")}</td><td>4</td><td>Equipaggiamento</td></tr>
<tr><td>${L.item("pinwolf-pup")}</td><td>3</td><td>Compagno</td></tr>
</tbody></table>` + p(`Per riportare la villa nella storia settimane o mesi dopo: ${L.journal("resurgent")}. Per un nuovo porto da esplorare: ${L.journal("fyzeo", "Port Fyzeo")}.`)
      }
    ]
  },

  /* ---------------------------------------------------------- */
  {
    key: "faction-jackalbone",
    name: "Jackalbone Marauders",
    flags: { wildsea: { faction: true } },
    pages: [
      {
        slug: "faction", name: "Jackalbone Marauders",
        content: p(
          "<strong>Territorio:</strong> le onde attorno a Three Masks (forse con base nella Hanging Manor). <strong>Obiettivi:</strong> saccheggiare le navi mercantili, contrabbandare carichi illeciti.",
          "Uniti da legami familiari e dalla disponibilità a piegare la morale tradizionale, i Jackalbone sono predoni di navi e contrabbandieri. Annunciano le incursioni con un caratteristico rullo di tamburi, per permettere ai bersagli di arrendersi senza ferite o di difendersi con onore. Hanno aiutato Tzerik Tochiaska a contrabbandare merci, e in passato hanno molestato sia Three Masks sia la One-Armed Scissor.",
          `Pericolo: ${L.actor("jackalbone-marauders")} · Nave: ${L.actor("southern-march")}.`,
          "<em>Trascina questa voce sulla scheda della nave per aggiungere un tracciato reputazione.</em>"
        )
      }
    ]
  }
];
