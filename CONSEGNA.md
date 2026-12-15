# BLCK MRKT — consegna per la prossima sessione di Claude

Aggiornato il 15/12/2026. Leggilo prima di toccare qualsiasi cosa. Spiega i tre giochi, soprattutto FLOW, e il modo di lavorare con Zenit.

---

## 1. Con chi lavori e come

Zenit è un direttore creativo (video AI, Higgsfield). Scrive in italiano, spesso dal telefono, con refusi: interpreta con buon senso.

**Regole che ha dato lui (valgono sempre):**
- Risposte **brevi ed essenziali**. Si approfondisce solo se lo chiede.
- **Mai icone o simboli al posto delle parole** nei giochi (frecce ▶, emoji…). Su iPhone diventano icone blu orrende. Si usano solo testo e colore.
- **Ogni modifica va su due fronti: artefatto e GitHub.** Su GitHub le modifiche le fai tu.
- Una modifica fatta in THE GAME va anche nel LITE quando lì esiste la stessa regola. Però il LITE va ricalibrato più avanti partendo da THE GAME, quindi oggi non lo si tocca se non serve.
- **A volte vuole solo parlarne.** «Rispondimi invece di fare sempre le modifiche». Se non è chiaro, chiedi se vuole discutere o modificare.
- **Durante le prove** non aggiornare gli artefatti a ogni suo commento. Memorizza le osservazioni e aspetta «Vai», «Falle» o «Mettili».
- THE GAME: il 14/12 ha rifiutato due pubblicazioni non richieste. Pubblicalo quando lo chiede o quando ha dato il via.
- **Semplificare sempre.** «Non devi continuare a complicare, devi trovare sempre le soluzioni migliori per semplificare.» Niente giochi pieni di scritte.
- **Si perde sempre per un proprio errore o per l'abilità dell'avversario, mai a caso.**
- Grafica: niente look piatto o finto. Illustrazioni Higgsfield nello stile carte da gioco già in uso. Non generare immagini senza averne parlato. Prima di generare in Higgsfield, proponi.
- Memoria: le scritture vanno solo sotto `/projects/01a19b80-3b30-7660-a886-6f0dc7b88117/`. I file utili sono `areas/gioco-asta.md` (storico THE GAME fino al 1/12), `areas/gioco-asta-progressione.md` (dal 1/12 a oggi, con tutte le richieste recenti), `areas/blck-mrkt-flow.md` (FLOW) e `preferences.md`.

---

## 2. Dove sta tutto

### GitHub (fonte vera)
Repository `HarvinMarvin/BLCKMRKT`, ramo `main`, servito con GitHub Pages sul dominio **https://blckmrkt.games/** (dal 15/12/2026 si gioca da lì; file `CNAME`, non toccarlo). Zenit lo usa come app web sulla Home dell'iPhone, anche offline. Indirizzi: `/` (bivio), `/classico.html` (THE GAME), `/nuovo.html` (LITE), `/anello.html` (FLOW).

| File | Cosa |
|---|---|
| `index.html` | bivio con tre porte: THE GAME, LITE, FLOW |
| `classico.html` | **THE GAME** (circa 35 MB, illustrazioni dentro) |
| `nuovo.html` | **LITE** |
| `anello.html` | **FLOW** |
| `flow-prova.html` | vecchia prova delle cariche di FLOW, non collegata |
| `sw.js` | cache offline. **A ogni aggiornamento cambia `VERSIONE`**, sennò i telefoni tengono la vecchia |
| `strumenti/artefatto.py` | prepara le pagine per gli artefatti (vedi sotto) |
| `CNAME` | dominio blckmrkt.games |
| `palestra.html` | porta a `classico.html?palestra`: tutti i combattimenti e minigiochi da provare uno per uno, con scritto quando escono (salvataggio a parte, `PAL` e `EV.palMenu` in classico.html) |
| `CONSEGNA.md` | questo file |

Clona con `git clone https://github.com/HarvinMarvin/BLCKMRKT.git`. Se non risponde, usa `add_repo`. Per spingere: `git push -q https://github.com/HarvinMarvin/BLCKMRKT.git main`. Messaggi di commit in italiano, che dicano cosa cambia per il giocatore.

### Artefatti
| Artefatto | slug | Visibilità | Note |
|---|---|---|---|
| BLCK MRKT (THE GAME) | `2a45fa51-a056-41c2-952d-a0d16c6bbc99` | pubblico | servire come `index.html` |
| Black Market (THE GAME, copia fissata in alto) | `e06d845d-052a-434b-8694-682a89db78cc` | pubblico | stesso file |
| BLCK MRKT - FLOW | `25887f9a-d26b-40c7-82e8-b29db0f4b05d` | privato | |
| BLCK MRKT · minigiochi | `d4812b2a-654b-4825-bf2c-66f26e7151a6` | privato | pagina di prova dei minigiochi |
| BLCK MRKT · Palestra | `83d07b44-883a-46bb-b785-65009648a04e` | privato | classico.html con `window.PALESTRA = 1` in testa e solo 140 illustrazioni dentro (le altre vuote), così sta sotto i 32 MB |
| Combattimenti / Prove retate / Prova Torre / Prova Persuadilo / La Notte / tre minigiochi | vari | privati | prove vecchie |

Il LITE non ha un artefatto suo: vive solo su GitHub.

**Pubblicare un artefatto pubblico:** chiama `get_artifact` per avere versione e titolo, poi `publish_files` con `shared_live:"public"`, `artifact_title` uguale al titolo, `base_version` e il file come `index.html`.

**Perché serve `strumenti/artefatto.py`:** un artefatto accetta al massimo 32 MB per file e `classico.html` è più grande. Negli artefatti le illustrazioni vecchie sono già caricate come file `img/<chiave>.webp`: 471 per THE GAME, 182 per FLOW. Lo script riscrive la riga delle illustrazioni:
```
python3 strumenti/artefatto.py classico.html /tmp/game_art.html   # poi pubblica su tutti e due gli artefatti di THE GAME
python3 strumenti/artefatto.py anello.html  /tmp/flow_art.html    # FLOW
```
Le illustrazioni aggiunte dopo restano dentro la pagina e funzionano lo stesso. Lo script è verificato: produce esattamente i file pubblicati.

### Provare senza telefono
Playwright e Chromium ci sono. THE GAME espone degli agganci di prova:
- `window.BM.G` (stato), `BM.newGame(seed)`, `BM.render()`, `BM.CFG`, `BM.CLIENTS`…
- `window.EVX`: la coda degli eventi a livello. Per forzare un lavoretto: `BM.G.evq=[{k:'prova',l:0}]; EVX.maybeStart()`.

Il resto del codice di THE GAME è chiuso in una funzione: dall'esterno non si chiamano `typPiece`, `G` ecc. se non tramite `BM`. L'errore sul Service Worker aprendo da `file://` è normale.

---

## 3. THE GAME (`classico.html`) — il gioco principale

**Idea:** sei un ricettatore che parte dal basso. I clienti ti danno un budget per un pezzo e compri nelle aste **al ribasso**: il prezzo scende e chi tocca per primo compra. Quello che avanza del budget è tuo. Il pezzo lo consegni, lo tieni nel bunker o lo rivendi. Si sale dal livello 1 al 99, in cinque fasce da 20: Galoppino, Procacciatore, Mediatore, Broker, Intoccabile. A ogni passaggio di fascia c'è un'animazione (`bandUp`).

**Le tre schede (Clienti, Aste, Bunker):**
- **Clienti** (`vClienti`, `fillBoard`, `makeOffer`, `A.accept`). Dal 15/12 nella bacheca vedi **solo un soprannome e il budget**. Cosa vuole lo scopri accettando, e da lì l'incarico è tuo: se rinunci lo deludi, scendi di livello e i soldi già spesi diventano debito. I soprannomi sono nella mappa `NICK`, prima di `BOSSES`. Puoi tenere più incarichi insieme (`CFG.maxClients`). Il cliente «non se ne intende» ha budget largo e si lascia persuadere.
- **Clienti speciali:** il **Padrino** paga molto. Se lo deludi torni in strada; se lo accontenti salti 5 livelli. Quando compri il suo pezzo giochi **L'originale**: tre copie, una vera, con zoom a due dita (`skillOrig`, `OG.alter`). Se sbagli, il pezzo è un falso e puoi ancora provare a rifilarglielo. Il **Pezzo grosso** paga il doppio; se lo deludi perdi soldi, fama e livelli.
- **Aste** (`vAste`, `genSession`, `makeLot`, `loop`). Sale in città d'Europa e del mondo, con il costo della trasferta. Mostrano i prezzi minimo, stima e partenza con colori fissi: minimo bianco, stima verde, partenza gialla. I rivali comprano soprattutto sotto la stima. Ci sono pezzi rari e pezzi che «Crescerà». Ci sono settimane di mercato per categoria e trend. Il «caduto dal camion» è un puzzle a 9 tessere che regala il pezzo.
- **Bunker** (`vBunker`). Pezzi con il prezzo pagato (azzurro) e il valore (verde se ci guadagni, rosso se ci perdi). Ci sono offerte e richieste dei compratori, la tua asta firmata (`myGo`…), la box chiusa, la mystery box e gli informatori:
  - la **soffiata** ti dice in quali sale c'è il pezzo per l'incarico. Dal 15/12 ne hai **3 per fascia**, con il contatore «La soffiata · n/3». Costa **un quarto di un pezzo tipico della fascia** (`bribeCost`, `SOFF_MAX`, `G.soffN`) e il doppio per il Padrino. Rivederla nello stesso giorno è gratis.
  - il **banditore**: alla prossima visita in quella sala i rivali si fanno da parte.
- **Proponi un pezzo / trattativa** (`trSheet`, `trTurn`…). Proponi a un cliente un pezzo diverso da quello che chiede. È una chat a scene con carattere nascosto del cliente e una leva di insistenza da 0 a 10. Se proponi un **falso** parte un minigioco: Persuadilo o la Torre (`trFakeGame`).
- **Falsi:** il perito li scopre. Un falso lo puoi rifilare: ai compratori del bunker con Persuadilo (`fakeGate`), ai clienti con la trattativa.
- **Fama e soprannomi:** vendere sempre lo stesso tipo di pezzo ti dà un soprannome e fama in quello stile.
- **Debito e caduta:** con debiti aperti le consegne non fanno salire. I creditori si prendono soldi e pezzi. Puoi cadere «in strada», ma la perdita di livelli è limitata.

**Eventi a livelli fissi** (IIFE `EV` in fondo al file: `SFIDE`, `RETATE`, `PROVE`, `queue`, `maybeStart`):
- **Sfide** ai livelli 9, 15, 24, 33, 43, 52, 63, 72, 84, 93. Il rivale della fascia ti sfida: combattimento unico, pugni → coltello → pistola (`corpo`). I rivali per fascia sono in `ROSTER`.
- **Retate** ai livelli 29, 39 … 89. Lo sbirro amico fa un'offerta secca (`sbirro`); oppure scappi con la **fuga in macchina** di notte sotto la pioggia, in Three.js (`fuga`). Se ti prendono c'è il sequestro: o il bunker o metà dei soldi (`seize`).
- **Lavoretti** (dal 15/12) ai livelli 3, 6, 12, 18, 21, 27, 31, 36, 41, 46, 55, 61, 66, 75, 81, 87, 91, 97. Sei minigiochi a turno, ognuno 3 volte nella partita, scelti da un sacchetto mescolato (`G.mgBag`):
  - **La bilancia:** pesa la polvere d'oro.
  - **Il furgone:** carica le casse e molla quando passano i fari blu.
  - **La dogana:** lo scanner ai raggi X.
  - **Il doppiofondo:** la valigia con la fisica Matter.
  - **La perizia:** l'originale.
  - **Le piastre:** la Torre.

  Se vinci ti danno soldi (`typPiece × 0,8`); se perdi non perdi niente. Puoi rispondere «Non ora», ma il lavoretto lo perdi. Se sali di tanti livelli in un colpo esce al massimo un lavoretto. La difficoltà va con la fascia (`LV` da 0 a 4 dentro `MINI`).
- I cinque minigiochi nuovi stanno nel blocco `MINI` (stile `.mgw …` e `<script>` prima del service worker in fondo al file). Ogni gioco ha `init/step/draw/goal/start/move/drop`. Prima del via c'è **sempre una schermata con l'obiettivo e il tasto OK**: il tempo parte dopo. Le grafiche (ART/ARTM, ICONS, ORIG) sono dentro il blocco.

**Richieste registrate ma da verificare nel codice prima di dire che sono fatte** (vedi `gioco-asta-progressione.md`):
- combattimenti un po' più difficili, con il bersaglio della pistola che si muove (12/12);
- illustrazioni dei combattimenti pixellate;
- il tasto per ricomprare un pezzo perso troppo a portata di dito;
- retate da ripensare: con tanti soldi non conviene mai scappare.

Per i minigiochi Zenit ha chiesto: in ogni gioco la schermata iniziale con l'obiettivo, lo scanner con più oggetti salendo, rotazioni semplici nel doppiofondo, e mai il cellulare aperto nella valigia.

---

## 4. LITE (`nuovo.html`)

Versione snella di THE GAME: un solo budget (il tuo), falsi, clienti, la Torre e Persuadilo. Zenit **non ci gioca e non ricorda come funziona**. Va ricalibrato più avanti partendo da THE GAME e poi snellendo. Non investirci tempo se non lo chiede.

---

## 5. FLOW (`anello.html`) — il party game

**Nome completo:** BLCK MRKT - FLOW. È la terza versione, nata il 29/11/2026 perché il LITE non lo appassionava al momento dell'acquisto. È un **party game breve, «mordi e fuggi»**: più è corto, meglio è. Tono mistico e aureo.

### Lo schermo
- Un'**arena circolare vista in prospettiva**: pannelli su anelli concentrici, inclinati come pannelli solari (`RRING, RIN, ROUT, NR, BETA`, proiezione `proj`). Al centro c'è l'oggetto del lotto.
- **Tu sei sempre il bianco.** I rivali hanno colori fissi: nella palette Neon ciano, fucsia, lime e arancio. A ogni serata cambia **solo la tavolozza dell'arena** (`PALETTES`: Neon, Pastello, Gemme, Retrò; `newTheme`), mai quella dei giocatori.
- In alto c'è il **prezzo giallo che si mangia fino alla zona rossa del minimo**. La tacca verde è la stima. C'è un margine verde che sale in tempo reale sotto la stima: a Zenit serve e va tenuto. Niente scia del dito sullo schermo.

### Un lotto
1. Prima del via (`phase 'pre'`) si vede il lotto: «Tocca il centro per partire». Trascinando a sinistra salti il lotto; a destra rivedi i lotti passati (`showView`), nel formato dell'asta e fermi.
2. Al via (`'run'`) il prezzo scende da `start = stima × 1,5` a `floor = stima × 0,45` in **10 secondi** (`DUR`).
3. **I rivali** arrivano dal bordo e scendono verso il centro man mano che il prezzo si avvicina alla loro cifra (`stepRivals`). Alcuni **bluffano**: si avvicinano e poi se ne vanno. Quando uno arriva all'anello **carica**: un nastro piatto attorno all'anello si riempie in circa 2,3 / 2 / 1,7 secondi secondo la fascia (`CHARGE_T`). A carica piena il lotto è suo. Ogni tanto uno attacca diretto, senza carica (`DIRECT_P = .15`). A volte ne arrivano due insieme da lati opposti.
4. **Col dito scacci chi arriva**, anche con un tocco secco e anche se carica dietro l'oggetto (`chase`). Uno scacciato torna indietro e abbassa la sua cifra. I testardi si scacciano una volta sola, gli altri due volte.
5. **Tocchi il centro per comprare** (`buy`). Se in quel momento un rivale sta caricando o è a un passo, parte una **contesa**: si gioca **Persuadilo** contro di lui (`skillPersuadi`, in una di tre varianti: cerchi, sfera o arco; un solo tentativo).
6. Se compri, c'è una possibilità su 7 circa (`FAKE_P`) che sia **un falso**. In quel caso parte una prova: la Torre (`skillTorre`) o il puzzle a 9 tessere da scambiare trascinando (`skillPuzzle`). Se la vinci il falso è scoperto e ti ridanno i soldi; se la perdi il falso resta e a fine manche vale il 15% della stima (`FAKE_VAL`).
7. A fine lotto si tocca **ovunque** per andare al prossimo. Non si svela più chi bluffava: resta il mistero. L'avviso «ha finito i soldi» resta.

### Manche, obiettivi, livelli
- **Manche da 10 lotti** (`NLOTS`) con **un obiettivo da chiudere lì dentro**. Se non ci riesci rigiochi la manche e **perdi solo il premio**: quello che hai comprato e rivenduto resta tuo (`recap`).
- A obiettivo fatto puoi chiudere subito o **restare a fare cassa** (`objCard`).
- **A fine manche i pezzi si rivendono da soli:** i veri al 90% della stima (`RESALE`), i falsi al 15%. Il riepilogo fa i conti riga per riga e dà da 1 a 3 stelle.
- **9 livelli** (`LEVELS`), costruiti da 3 fasce (`TIERS`) con cassa iniziale 3.000 / 5.000 / 15.000 € e prezzi che salgono. Ogni livello ha **due obiettivi: uno tecnico e uno «di cuore»**. Ogni 3 livelli **cambiano i rivali** (`CASTS`):
  - fascia 1: il Conte (paziente), Vera (impulsiva), Kira (bluffa), Rocco (testardo);
  - fascia 2: la Contessa, Bruno, il Notaio, Lulù;
  - fascia 3: il Barone, Madame Li, Sasha, Ottavio.
- **Obiettivi tecnici:**
  - «Prendi 3 orologi» (categoria);
  - «2 borse sotto la stima»;
  - «Scopri un falso»;
  - «Vinci una contesa»;
  - «Un pezzo a metà stima o meno».
- **Obiettivi di cuore** (`HEART`): non dicono la categoria, devi guardare le icone. Esempi:
  - «Qualcosa che suona», «Tutto in blu», «Qualcosa che vola»;
  - «Due pezzi che vanno in coppia», «Qualcosa che fa le fusa», «Qualcosa da film»;
  - «Due pezzi da molto lontano»;
  - «Arreda lo studio del Conte»: una penna, un orologio e un oggetto da scrivania.
- In sala i pezzi dell'obiettivo ci sono sempre, a prezzi diversi: un paio cari, il resto alla portata (`spread`).
- **I rivali hanno un budget per la manche**: chi compra alto dopo ne ha meno. Hanno anche **una passione**, a volte uguale al tuo obiettivo, e su quella sono molto più decisi (`prepNight`). All'inizio della manche la scheda dice budget e passione di ognuno.
- **Pezzo da sogno**: uno per livello (`pickDream`, `STORIES`), pescato tra pezzi «wow» con una **storia propria**. Passa una volta sola in una delle manche e i rivali lo vogliono davvero. Se lo prendi va nella **bacheca** e ti rende una volta e mezza la stima. Non è mai falso.
- **Bacheca** (`bachecaScreen`): una sola cornice per tutta la bacheca, posti vuoti che si riempiono, valore totale. Tocchi un pezzo e vedi valore, prezzo pagato, livello e storia. Si salva a parte (`blck-flow-vetrina`) e resta anche ricominciando.
- Salvataggio della partita: `blck-anello-v1` (versione 2 dei dati). Dalla schermata iniziale: Continua, Nuova partita, La tua bacheca.
- Lo **storico del livello** (`histCard`, `habit`) mostra chi ha comprato cosa e a che percentuale della stima, per imparare le abitudini dei rivali.

### Regole di grafica e di gusto per FLOW
- Ogni livello dev'essere bello e riprendere il mood del gioco principale.
- Le prove di abilità (Torre, Persuadilo, anello della contesa, puzzle) sono **piatte, senza ombre né aloni**, nello stile dei tasselli dell'arena, con i colori della tavolozza del livello e belle sfumature. Un tocco ovunque le ferma.
- Nelle descrizioni non vanno frasi generiche uguali per tutti.
- Il puzzle funziona come quello del gioco classico: trascini un pezzo sull'altro e si scambiano. Il timer dev'essere ben visibile.

### Cose aperte su FLOW
- La **durata**: va accorciata ancora. Il 1/12 Zenit ha detto che 6 serate da 9 lotti per livello erano troppe; la struttura più breve è da decidere dopo averlo provato. Oggi sono 9 livelli × 2 obiettivi × manche da 10 lotti.
- I rivali gli sembravano facili. Ora sono più aggressivi e hanno una passione: va verificato con lui.
- Gli ultimi lavori su FLOW sono del 2–4/12. Dopo Zenit si è concentrato su THE GAME e i minigiochi. Repository e artefatto FLOW sono allineati (verificato il 15/12).

---

## 6. Minigiochi: la pagina di prova

L'artefatto `BLCK MRKT · minigiochi` contiene bilancia, furgone, scanner, doppiofondo, l'originale e padrino. È il laboratorio: prima si prova lì, poi si porta in THE GAME (blocco `MINI`).

I sorgenti della pagina erano nella cartella di lavoro della sessione e non sono su GitHub. Per modificare un minigioco parti dal blocco `MINI` dentro `classico.html` oppure da `read_artifact` della pagina di prova.

Decisioni chiave:
- **Bilancia:** la montagnetta è una **sabbia simulata a pixel veri**. Il profilo si fa girare attorno al centro e si disegna in prospettiva sul piatto, con base ellittica. La luce è fissa. Niente contorno nero, niente bordo «peloso», niente riflessi che vanno e vengono, niente punta rigida. Cresce sempre con la stessa forma. Bocciate le versioni a immagini che si ingrandiscono, la dissolvenza tra fasi e i fotogrammi da video.
- **Furgone:** furgone grande con la porta laterale aperta. Le casse sono sempre intere e l'uomo cammina con 6 fotogrammi.
- **Scanner:** quello da nascondere è giallo, il metallo blu, il resto rosso. Prima schermata «Nascondi» con le immagini. Copertura minima 80%.
- **L'originale:** il vero è quello che sta con la maggioranza (ogni falso ha un difetto diverso). Difetti: colori scambiati, un dettaglio di un altro colore, parti mancanti, profilo deformato, ma niente bordi su monete antiche. Layout 2+1 e zoom a due dita.

---

## 7. Trappole già incontrate
- Dopo ogni modifica a un gioco su GitHub **cambia `VERSIONE` in `sw.js`**.
- `classico.html` supera i 32 MB: non pubblicarlo così com'è, passa da `strumenti/artefatto.py`.
- Su Higgsfield un «Bad Gateway» con generazioni in parallelo può creare doppioni: guarda `show_generations` prima di riprovare.
- Su telefono una versione vecchia può restare in cache: digli di chiudere e riaprire.
- Nei minigiochi, se ridisegni al ridimensionamento, aggiorna anche il testo dell'obiettivo: rigenerare `init()` senza rifare la schermata crea testi che non tornano (es. «Versa 140 g» con 285 g sul display).
