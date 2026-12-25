/* ---------- 26/12: obiettivi ----------
   Si completano anche se non lo sai: scende una piccola medaglia col nome. Tutti visibili nella scheda Obiettivi (dai Clienti).
   Valgono per sempre, anche tra una partita e l'altra (si salvano a parte); il premio, soldi e un po' di fama, va nella partita in corso.
   Gradi: bronzo, argento, oro. «Tutti gli stili» è l'obiettivo più difficile: finire il gioco con ogni stile dell'interfaccia. */
const ACH_KEY = 'bm-obiettivi' + (PAL ? '-palestra' : '');
let AS = (() => { try { return JSON.parse(localStorage.getItem(ACH_KEY) || 'null'); } catch (e) { return null; } })();
const achFirst = !AS; if (!AS) AS = { c:{}, s:{}, d:{} };
const achSave = () => { try { localStorage.setItem(ACH_KEY, JSON.stringify(AS)); } catch (e) {} };
const achC = k => AS.c[k] || 0, achN = k => (AS.s[k] || []).length;
function achBump(k, n = 1) { if (PAL) return; AS.c[k] = achC(k) + n; achSave(); achCheck(); }
function achMax(k, v) { if (PAL || !(v > achC(k))) return; AS.c[k] = v; achSave(); achCheck(); }
function achAdd(k, v) { if (PAL) return; const a = AS.s[k] || (AS.s[k] = []); if (a.includes(v)) return; a.push(v); achSave(); achCheck(); }
let achCats = null, achTop = null;
const ACATS = () => achCats || (achCats = [...new Set(CATALOG.filter(i => !i.set).map(i => i.cat))]);
const ATOP = () => achTop || (achTop = CATALOG.filter(i => !i.set).reduce((a, b) => b.est > a.est ? b : a));
const MEDAL = { bronzo:'Bronzo', argento:'Argento', oro:'Oro', leggenda:'Leggenda' };
const ACH = [
  // Aste e acquisti
  { id:'grosso', g:'Aste e acquisti', n:'Pezzo grosso', d:t => `Compra un pezzo che vale più di ${eur(t)}`, t:[100000, 500000, 1000000], v:() => achC('maxEst'), eur:true },
  { id:'top', g:'Aste e acquisti', n:'Il più caro di tutti', d:() => `Compra il pezzo più caro del gioco: vale ${eur(ATOP().est)}`, t:[1], m:'oro', v:() => achC('top') },
  { id:'lotti', g:'Aste e acquisti', n:'Martelletto', d:t => `Vinci ${t} lotti`, t:[50, 200, 500], v:() => achC('lotti') },
  { id:'basso', g:'Aste e acquisti', n:'Colpo basso', d:t => t === 1 ? 'Vinci un lotto a meno di metà della stima' : `Vinci ${t} lotti a meno di metà della stima`, t:[1, 10, 25], v:() => achC('basso') },
  { id:'europa', g:'Aste e acquisti', n:'Giro d’Europa', d:t => `Entra in ${t === CITIES.length ? 'tutte le ' + t : t} città della mappa`, t:[5, 15, 0], v:() => achN('citta') },
  { id:'collez', g:'Aste e acquisti', n:'Collezionista', d:t => `Tieni nel bunker, tutti insieme, pezzi di ${t} categorie diverse`, t:[5, 10, 0], v:() => achC('collez') },
  // Le tue aste
  { id:'mista', g:'Le tue aste', n:'Asta mista', d:t => t === 1 ? 'Fai un’asta firmata con pezzi di categorie diverse (almeno 3)' : `Fai ${t} aste firmate miste`, t:[1, 5, 15], v:() => achC('mista') },
  { id:'spec', g:'Le tue aste', n:'Specialista', d:t => t === 1 ? 'Fai un’asta di categoria: almeno 3 pezzi, tutti della stessa' : `Fai aste di categoria in ${t} categorie diverse`, t:[1, 5, 0], v:() => achN('spec') },
  { id:'tutto', g:'Le tue aste', n:'Tutto venduto', d:t => t === 1 ? 'Vendi tutti i pezzi di una tua asta (almeno 3)' : `Vendi tutto in ${t} tue aste`, t:[1, 5, 15], v:() => achC('tutto') },
  { id:'deserta', g:'Le tue aste', n:'Asta deserta', d:() => 'Una tua asta in cui non vendi niente (almeno 2 pezzi)', t:[1], m:'bronzo', v:() => achC('deserta') },
  { id:'amatori', g:'Le tue aste', n:'Amatori', d:t => t === 1 ? 'Nella tua asta vendi un pezzo a più di 3 volte la stima' : `Vendi ${t} pezzi a più di 3 volte la stima`, t:[1, 5, 15], v:() => achC('amatori') },
  { id:'box', g:'Le tue aste', n:'Box chiuse', d:t => `Vendi ${t} box chiuse`, t:[10, 30, 100], v:() => achC('box') },
  { id:'pacco', g:'Le tue aste', n:'Il pacco', d:() => 'Vendi una box chiusa che valeva meno di quanto l’hai fatta pagare', t:[1], m:'bronzo', v:() => achC('pacco') },
  // Clienti e trattative
  { id:'cons', g:'Clienti e trattative', n:'Consegne', d:t => `Consegna ${t} incarichi`, t:[25, 100, 300], v:() => achC('cons') },
  { id:'affare', g:'Clienti e trattative', n:'Affarone', d:t => t === 1 ? 'Consegna tenendoti più di metà del budget del cliente' : `Fallo ${t} volte: consegna tenendoti più di metà del budget`, t:[1, 10, 30], v:() => achC('affare') },
  { id:'parla', g:'Clienti e trattative', n:'Parlantina', d:t => t === 1 ? 'Chiudi una trattativa con un pezzo diverso da quello che chiedeva' : `Chiudi ${t} trattative con un pezzo diverso`, t:[1, 10, 30], v:() => achC('parla') },
  { id:'filo', g:'Clienti e trattative', n:'Sul filo', d:t => t === 1 ? 'Accontenta un cliente col pallino rosso, quando è al limite' : `Accontenta ${t} clienti col pallino rosso`, t:[1, 10, 30], v:() => achC('filo') },
  { id:'padrino', g:'Clienti e trattative', n:'Il Padrino', d:t => t === 1 ? 'Accontenta il Padrino' : `Accontenta il Padrino ${t} volte`, t:[1, 5], v:() => achC('padrino') },
  { id:'legg', g:'Clienti e trattative', n:'Leggenda', d:() => 'Rifila un falso al Padrino senza che se ne accorga', t:[1], m:'oro', v:() => achC('legg') },
  // Strada
  { id:'sfide', g:'Strada', n:'Re della strada', d:t => t === 1 ? 'Vinci una sfida col rivale' : `Vinci ${t} sfide col rivale`, t:[1, 5, 15], v:() => achC('sfide') },
  { id:'pugni', g:'Strada', n:'A mani nude', d:() => 'Vinci una sfida prima che tiri fuori il coltello', t:[1], m:'argento', v:() => achC('w_pugni') },
  { id:'coltello', g:'Strada', n:'Al coltello', d:() => 'Vinci una sfida mentre ha il coltello in mano', t:[1], m:'bronzo', v:() => achC('w_coltello') },
  { id:'pistola', g:'Strada', n:'Mezzogiorno di fuoco', d:() => 'Vinci una sfida alla pistola', t:[1], m:'bronzo', v:() => achC('w_pistola') },
  { id:'rivali', g:'Strada', n:'Tutti i rivali', d:() => 'Batti tutti e 5 i rivali, uno per fascia', t:[5], m:'oro', v:() => achN('rivali') },
  { id:'graffio', g:'Strada', n:'Senza un graffio', d:() => 'Vinci una sfida senza prendere un colpo', t:[1], m:'oro', v:() => achC('graffio') },
  { id:'fughe', g:'Strada', n:'Seminati', d:t => t === 1 ? 'Semina la volante in una retata' : `Semina la volante ${t} volte`, t:[1, 5, 15], v:() => achC('fughe') },
  { id:'sbirro', g:'Strada', n:'Amico sbirro', d:() => 'Chiudi una retata pagando lo sbirro', t:[1], m:'bronzo', v:() => achC('sbirro') },
  { id:'lav', g:'Strada', n:'Tuttofare', d:t => `Riesci in ${t} lavoretti diversi`, t:[3, 6], v:() => achN('lav') },
  { id:'lavoro', g:'Strada', n:'Mani d’oro', d:() => 'Riesci in tutti e 6 i lavoretti dal livello 60 in su', t:[6], m:'oro', v:() => achN('lavHi') },
  // Carriera
  { id:'scalata', g:'Carriera', n:'Scalata', d:t => `Arriva al livello ${t}`, t:[20, 60, 99], v:() => achC('lvl') },
  { id:'soldi', g:'Carriera', n:'Milionario', d:t => `Arriva a ${eur(t)} di soldi tuoi`, t:[100000, 1000000, 10000000], v:() => achC('soldi'), eur:true },
  { id:'bunker', g:'Carriera', n:'Bunker pieno', d:t => `Tieni nel bunker pezzi per ${eur(t)} di valore`, t:[500000, 2000000, 5000000], v:() => achC('bval'), eur:true },
  { id:'rinascita', g:'Carriera', n:'Rinascita', d:() => 'Dopo una caduta di livello, risali di 5 livelli', t:[1], m:'argento', v:() => achC('rinascita') },
  { id:'stili', g:'Carriera', n:'Tutti gli stili', d:() => `Finisci il gioco, cioè arrivi al livello 99, con ognuno dei ${THEMES.length} stili dell’interfaccia. Per ogni partita conta lo stile con cui hai fatto più livelli`, t:[0], m:'leggenda', v:() => achN('stili'), hard:true }
];
const achT = a => a.t.map(x => x || (a.id === 'europa' ? CITIES.length : a.id === 'stili' ? THEMES.length : ACATS().length));
const achMedals = a => a.t.length === 1 ? [a.m || 'oro'] : a.t.length === 2 ? ['argento', 'oro'] : ['bronzo', 'argento', 'oro'];
const achDone = a => (AS.d[a.id] || []).length;
const achTotal = () => ACH.reduce((s, a) => s + a.t.length, 0);
const achGot = () => ACH.reduce((s, a) => s + achDone(a), 0);
const ACH_PRIZE = { bronzo:[.5, 1], argento:[1.2, 2], oro:[3, 3], leggenda:[25, 6] };
let achQ = [], achBusy = false, achLock = false;
function achCheck(quiet) {
  if (PAL || achLock) return; let got = false;
  for (const a of ACH) {
    const T = achT(a), v = a.v(), d = AS.d[a.id] || (AS.d[a.id] = []);
    while (d.length < T.length && v >= T[d.length]) {
      const med = achMedals(a)[d.length]; d.push(G.day || 1); got = true;
      const [pm, fm] = ACH_PRIZE[med], money = r10(Math.max(100, typPiece(rankIdx()) * pm));
      if (G.state !== 'INTRO') { G.personal += money; const ft = topFame()[0], last = G.bunker[G.bunker.length - 1];
        if (ft) G.fame[ft[0]] = +((G.fame[ft[0]] || 0) + fm).toFixed(2); else if (last) addFame(last.itemId, fm);
        note(`Obiettivo «${a.n}» (${MEDAL[med].toLowerCase()}): +${eur(money)} e un po’ di fama`); }
      if (!quiet) achQ.push({ a, med, money, lvl:d.length, of:T.length });
    }
  }
  if (got) { achSave(); if (!quiet) achShow(); }
}
function achShow() {
  if (achBusy || !achQ.length) return;
  // non disturba mentre giochi un lotto, la tua asta o un minigioco: aspetta che finisca
  if (G.state === 'LOT_RUNNING' || (G.state === 'MYAUCTION' && G.my && G.my.phase === 'run') || document.querySelector('#skill.on, #evl .mgw, #evl canvas')) { setTimeout(achShow, 700); return; }
  achBusy = true; const q = achQ.shift(), el = document.createElement('div'); el.className = 'achpop ' + q.med;
  el.innerHTML = `<div class="achm"><i></i><b>${q.of > 1 ? q.lvl : ''}</b></div><div class="acht"><small>Obiettivo · ${MEDAL[q.med]}</small><strong>${esc(q.a.n)}</strong><span>+${eur(q.money)} e un po’ di fama</span></div>`;
  document.body.appendChild(el); flashMoney();
  const out = () => { if (!el.isConnected) return; el.classList.add('out'); setTimeout(() => { el.remove(); achBusy = false; achShow(); }, 380); };
  el.addEventListener('pointerdown', out); setTimeout(out, 3000);
}
// cose che si controllano guardando la partita (soldi, livello, bunker, città, stile con cui hai finito)
let achSweepT = 0;
function achSweep() {
  if (PAL || G.state === 'INTRO' || !G.bunker) return; const now = performance.now(); if (now - achSweepT < 400) return; achSweepT = now;
  achLock = true;
  achMax('lvl', G.lvl); achMax('soldi', Math.floor(G.personal));
  achMax('bval', G.bunker.reduce((t, e) => t + (e.appraised === 'falso' ? 0 : marketVal(e)), 0));
  achMax('collez', new Set(G.bunker.filter(e => !e.fake && e.appraised !== 'falso').map(e => BY_ID[e.itemId].cat)).size);
  if (G.city) achAdd('citta', G.city);
  if (G.achLow != null && G.lvl >= G.achLow + 5) { G.achLow = null; achBump('rinascita'); }
  if (G.lvl >= 99 && !G.achEnd) { G.achEnd = 1; const th = Object.entries(G.achTh || {}).sort((a, b) => b[1] - a[1])[0]; achAdd('stili', th ? th[0] : curTheme()); }
  achLock = false; achCheck(achFirst && !AS.init);
  if (!AS.init) { AS.init = 1; achSave(); const n = achGot(); if (n) setTimeout(() => toast('', `<b class="tup">Obiettivi</b> · ne hai già ${n}: li trovi nei Clienti`, 3600), 900); }
}
function achPanel() {
  if (PAL) return '';
  const next = ACH.filter(a => achDone(a) < a.t.length).map(a => { const T = achT(a), t = T[achDone(a)]; return { a, f:Math.min(1, a.v() / t) }; }).sort((x, y) => y.f - x.f).slice(0, 2);
  return `<div class="card achcard"><div class="achhead"><div><div class="eyebrow">Obiettivi</div><b>${achGot()} medaglie su ${achTotal()}</b></div><button class="btn btn-ghost btn-sm" data-act="achSheet">Vedi tutti</button></div>
    ${next.map(({ a, f }) => `<div class="achnext"><span>${esc(a.n)}</span><i><u style="width:${Math.round(f * 100)}%"></u></i></div>`).join('')}</div>`;
}
function achSheetHTML() {
  const fmt = (a, x) => a.eur ? eur(x) : String(Math.floor(x));
  const groups = [...new Set(ACH.map(a => a.g))];
  return `<div class="eyebrow">Obiettivi · ${achGot()} di ${achTotal()}</div><p class="desc" style="margin:4px 0 12px">Si completano da soli mentre giochi, anche se non lo sai. Valgono per sempre, anche se ricominci. Ogni medaglia ti dà soldi e un po’ di fama.</p>
    ${groups.map(g => `<div class="eyebrow" style="margin:16px 0 8px">${g}</div>` + ACH.filter(a => a.g === g).map(a => {
      const T = achT(a), dn = achDone(a), M = achMedals(a), all = dn >= T.length, t = T[Math.min(dn, T.length - 1)], v = a.v();
      return `<div class="achrow${all ? ' done' : ''}${a.hard ? ' hard' : ''}"><div class="achms">${M.map((m, i) => `<i class="${m}${i < dn ? ' on' : ''}" title="${MEDAL[m]}"></i>`).join('')}</div>
        <div><b>${esc(a.n)}</b><span>${a.d(t)}</span>${all ? `<em>Fatto${T.length > 1 ? ' · tutti i gradi' : ''}</em>` : `<div class="achbar"><u style="width:${Math.round(Math.min(1, v / t) * 100)}%"></u></div><small>${fmt(a, Math.min(v, t))} di ${fmt(a, t)}${a.id === 'stili' && achN('stili') ? ` · fatti: ${AS.s.stili.map(k => esc((THEMES.find(x => x[0] === k) || [0, k])[1])).join(', ')}` : ''}</small>`}</div></div>`; }).join('')).join('')}
    <div class="row" style="margin-top:14px"><button class="btn btn-ghost btn-sm" data-act="close">Chiudi</button></div>`;
}
