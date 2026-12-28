{
const $ = i => document.getElementById(i), CLE = "vu2341";
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const net = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const APPS = {
  sms: ["Messages", "#2f8f5b", "M4 5h16v11H10l-5 4v-4H4z"], photos: ["Photos", "#c98a1b", "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01"], mails: ["Mail", "#2f6fa8", "M3 6h18v12H3zM3 7l9 7 9-7"],
  notes: ["Notes", "#8a6a2c", "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"], agenda: ["Agenda", "#c0452f", "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"], appels: ["Appels", "#4a7a3a", "M6 3l4 5-2 3q2 4 5 5l3-2 5 4q-2 4-6 3Q5 18 3 7q0-3 3-4z"],
  memos: ["Mémos", "#7a4a8a", "M12 3v10M9 6v5a3 3 0 0 0 6 0V6a3 3 0 0 0-6 0M5 11a7 7 0 0 0 14 0M12 18v3"], carte: ["Lieux", "#2b7f86", "M12 21q-7-7-7-12a7 7 0 0 1 14 0q0 5-7 12zM12 9h.01"], banque: ["Banque", "#3f4f78", "M3 9l9-5 9 5zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"],
  cercle: ["Cercle", "#b8406a", "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0"], corbeille: ["Corbeille", "#5f6664", "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"]
};
let G = {}, A, E, V = [], saisie = "", clavier = false, choix = [], faux = "", minuteur;
try { G = JSON.parse(localStorage.getItem(CLE)) || {} } catch (e) { }
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(G)) } catch (e) { } };
const neuf = () => ({ n: 0, ouvert: {}, pins: [], ind: 0, tind: 0, err: 0, ko: [], news: {} });
const vis = x => !x.a || E.n >= x.a, msgVis = m => !(m[3] && m[3].a) || E.n >= m[3].a;

/* sons fabriqués, aucun fichier */
let ac;
const ton = (f, t, d, v = .15, type = "sine", f2) => { const o = ac.createOscillator(), g = ac.createGain(), q = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, q); if (f2) o.frequency.exponentialRampToValueAtTime(f2, q + d); g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(v, q + .02); g.gain.exponentialRampToValueAtTime(.001, q + d); o.connect(g).connect(ac.destination); o.start(q); o.stop(q + d) };
const SON = { corne() { for (const t of [0, 1.8]) { ton(98, t, 1.5, .3, "sawtooth"); ton(147, t, 1.5, .12) } }, cloche() { for (let i = 0; i < 6; i++) { ton(220, i * .9, 1.6, .22); ton(553, i * .9, .9, .08) } }, canne() { for (const t of [0, .6, 1.2]) ton(190, t, .09, .35, "square", 70) }, pas() { for (let i = 0; i < 6; i++) { ton(900, i * .35, .06, .06, "square", 300); ton(120, i * .35, .1, .2) } }, porte() { ton(90, 0, .6, .45, "square", 35); ton(1400, .9, .07, .12, "square") }, avis() { ton(660, 0, .15, .1); ton(880, .13, .25, .1) }, bon() { ton(523, 0, .2, .12); ton(784, .15, .4, .12) } };
const jouer = k => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SON[k] && SON[k]() } catch (e) { } };

function menu() {
  A = null; clearTimeout(minuteur); $("menu").hidden = false; $("jeu").hidden = true;
  $("cas").innerHTML = AFFAIRES.map((a, i) => { const g = G[a.id]; return `<button data-cas="${i}" style="background:${a.tint}">${SCENES[a.fond]()}<span class="x"><h3>${esc(a.titre)}</h3><small>${esc(a.lieu)}. ${esc(a.niveau)}.</small><span>${esc(a.resume)}</span><span class="e">${!g ? "Commencer" : g.n >= a.questions.length ? "Affaire résolue, revoir" : `Reprendre, ${g.n} réponse${g.n > 1 ? "s" : ""} sur ${a.questions.length}`}</span></span></button>` }).join("");
  scrollTo(0, 0);
}
function ouvrir(i) {
  A = AFFAIRES[i]; const premier = !G[A.id]; E = G[A.id] = G[A.id] || neuf(); garder(); V = []; saisie = ""; clavier = false; choix = []; faux = "";
  $("menu").hidden = true; $("jeu").hidden = false; $("tcas").textContent = A.titre; $("hh").textContent = A.heure; $("jj").textContent = A.jour; $("refaire").textContent = "Recommencer"; $("avis").hidden = true;
  onglet(premier || E.n >= A.questions.length ? "c" : "t"); tel(); carnet();
}
const onglet = o => $("jeu").dataset.o = o;

/* ---------- téléphone ---------- */
const epingle = (txt, src) => E.pins.some(p => p.t === txt && p.s === src);
const btnPin = (t, s) => `<button data-pin="${esc(t)}" data-src="${esc(s)}" class="${epingle(t, s) ? "on" : ""}">${epingle(t, s) ? "Dans le carnet" : "Garder comme preuve"}</button>`;
const verrou = (id, aide) => `<div class="sai"><p>${esc(aide)}</p><input id="cv" inputmode="numeric" autocomplete="off" placeholder="Code" aria-label="Code"><button class="b" data-deverr="${id}">Ouvrir</button></div>`;
const trad = (x, m) => x ? `<button class="tr ${m || ""}" data-tr>Traduire</button><p class="tx" hidden style="font-style:italic;padding-top:0">${esc(x)}</p>` : "";

const VUES = {
  sms(id) {
    if (!id) return "<h2>Messages</h2>" + A.sms.map(s => { const l = s.m.filter(m => m[0] !== "d" && msgVis(m)).pop(); return `<button class="li c" data-va="sms/${s.id}"><span class="av" style="background:${s.c}">${s.nom[0]}</span><span><b>${esc(s.nom)}</b><small>${esc(l[2])}</small></span>${E.news["sms/" + s.id] ? "<em>Nouveau</em>" : ""}</button>` }).join("");
    const s = A.sms.find(s => s.id === id);
    return `<h2>${esc(s.nom)}</h2><div class="fil"><span class="jr">Touchez un message pour le garder comme preuve</span>` + s.m.filter(msgVis).map(m => m[0] === "d" ? `<span class="jr">${esc(m[1])}</span>` : `<button class="bu ${m[0]} ${epingle(m[2], s.nom + ", " + m[1]) ? "pin" : ""}" data-pin="${esc(m[2])}" data-src="${esc(s.nom + ", " + m[1])}">${esc(m[2])}<small>${m[1]}</small></button>` + (m[3] && m[3].tr ? `<button class="tr ${m[0]}" data-trb="${esc(m[3].tr)}">Traduire</button>` : "")).join("") + "</div>";
  },
  photos(i) {
    const f = p => `<button data-va="photos/${A.photos.indexOf(p)}" aria-label="${esc(p.t)}">${SCENES[p.s]()}</button>`;
    if (i === undefined) return `<h2>Photos</h2><div class="gr">${A.photos.filter(p => !p.cache).map(f).join("")}</div>` + (A.coffre ? `<h2>Album caché</h2>` + (E.ouvert.coffre ? `<div class="gr">${A.photos.filter(p => p.cache).map(f).join("")}</div>` : verrou("coffre", A.coffreAide)) : "");
    const p = A.photos[i]; return `<button class="gd" data-zoom style="display:block;width:100%">${SCENES[p.s]()}</button><p class="tx"><b>${esc(p.t)}</b>\n${esc(p.d)}</p><div class="act"><button data-zoomb>Agrandir</button>${btnPin(p.t, "Photo, " + p.d)}</div>`;
  },
  mails(i) {
    if (i === undefined) return "<h2>Mail</h2>" + A.mails.map((m, i) => vis(m) ? `<button class="li" data-va="mails/${i}"><span><b>${esc(m.de)}</b>${esc(m.o)}<small>${esc(m.d)}</small></span>${E.news["mails/" + i] ? "<em>Nouveau</em>" : ""}</button>` : "").reverse().join("");
    const m = A.mails[i]; return `<h2>${esc(m.o)}</h2><p class="tx" style="padding-block:0;color:#5a6666">${esc(m.de)}, ${esc(m.d)}</p><p class="tx">${esc(m.t)}</p>${trad(m.tr)}<div class="act">${btnPin(m.o, "Mail, " + m.de)}</div>`;
  },
  notes(i) {
    if (i === undefined) return "<h2>Notes</h2>" + A.notes.map((n, i) => `<button class="li" data-va="notes/${i}"><span><b>${esc(n.t)}</b><small>${n.verrou && !E.ouvert["n" + i] ? "Verrouillée" : esc(n.x.split("\n")[0])}</small></span></button>`).join("");
    const n = A.notes[i]; return `<h2>${esc(n.t)}</h2>` + (n.verrou && !E.ouvert["n" + i] ? verrou("n" + i, n.aide) : `<p class="tx">${esc(n.x)}</p><div class="act">${btnPin(n.t, "Note")}</div>`);
  },
  agenda: () => "<h2>Agenda</h2>" + A.agenda.map(a => `<div class="li"><b style="width:86px">${esc(a[0])}</b><span>${esc(a[1])}</span></div>`).join(""),
  appels: () => "<h2>Appels</h2>" + A.appels.map(a => `<div class="li"><span><b>${esc(a[0])}</b><small>${esc(a[1])}</small></span><small>${esc(a[2])}</small></div>`).join(""),
  memos(i) {
    if (i === undefined) return "<h2>Mémos vocaux</h2>" + A.memos.map((m, i) => `<button class="li" data-va="memos/${i}"><span><b>${esc(m.t)}</b><small>${esc(m.d)}</small></span></button>`).join("");
    const m = A.memos[i]; return `<h2>${esc(m.t)}</h2><p class="tx" style="padding-block:0;color:#5a6666">${esc(m.d)}</p><div class="act" style="padding-top:12px"><button data-lire="${i}" class="on">Écouter</button><button data-tout="${i}">Lire la transcription</button></div><div id="lignes"></div><div class="act">${btnPin(m.t, "Mémo, " + m.d)}</div>`;
  },
  carte(i) {
    const c = A.carte, r = c.p.map(p => p[0] * 4 + " " + p[1] * 3);
    return `<h2>Lieux</h2><div class="plan"><svg viewBox="0 0 400 300" aria-hidden="true"><path d="M0 0h400v120q-90 40-160 10T90 190T0 240z" fill="#d9e2c4"/><path d="M60 0q30 80-10 150M400 60q-120 10-190 100T140 300" stroke="#fff" stroke-width="7" fill="none"/><path d="M${r.join("L")}" stroke="#12343b" stroke-width="2.500" stroke-dasharray="3 8" fill="none"/></svg>${c.p.map((p, j) => `<button style="left:${p[0]}%;top:${p[1]}%" class="${i == j ? "on" : ""}" data-lieu="${j}" aria-label="${esc(p[2])}"></button>`).join("")}</div><p class="tx" style="padding-top:4px"><b>${esc(c.info)}</b></p>` + c.p.map((p, j) => `<button class="li" data-pin="${esc(p[2] + " : " + p[3])}" data-src="Lieux" style="${i == j ? "background:#ffe3d6" : ""}"><span><b>${esc(p[2])}</b><small>${esc(p[3])}</small></span>${epingle(p[2] + " : " + p[3], "Lieux") ? "<em>Gardé</em>" : ""}</button>`).join("");
  },
  banque: () => "<h2>Banque</h2>" + A.banque.map(b => `<div class="li"><span><b>${esc(b[1])}</b><small>${esc(b[0])}</small></span><b>${esc(b[2])}</b></div>`).join(""),
  cercle: () => "<h2>Cercle</h2>" + A.cercle.map(p => `<article style="border-top:1px solid #e3dfd2"><p class="tx" style="padding-bottom:6px"><b>${esc(p.n)}</b>\n<small>${esc(p.d)}</small></p>${p.s ? `<button class="gd" data-zoom style="display:block;width:100%">${SCENES[p.s]()}</button>` : ""}<p class="tx">${esc(p.t)}</p>${trad(p.tr)}${(p.c || []).map(c => `<p class="tx" style="padding-block:4px;font-size:15px;background:#f0ede3">${esc(c)}</p>`).join("")}<div class="act" style="padding-top:10px">${btnPin(p.t, "Cercle, " + p.n + ", " + p.d)}</div></article>`).join(""),
  corbeille: () => "<h2>Corbeille</h2>" + (vis(A.corbeille) ? A.corbeille.l.map(c => `<div style="border-top:1px solid #e3dfd2"><p class="tx"><b>${esc(c[0])}</b>\n<small>${esc(c[1])}</small>\n${esc(c[2])}</p><div class="act">${btnPin(c[2], c[0])}</div></div>`).join("") : `<p class="tx">Le laboratoire essaie de récupérer les éléments effacés. Continuez l'enquête, vous serez prévenu.</p>`)
};
function tel(garderPos) {
  clearTimeout(minuteur); const v = $("vue"), y = v.scrollTop; $("retour").hidden = !E.ouvert.tel || !V.length;
  if (!E.ouvert.tel) {
    v.innerHTML = `<div class="verrou"><div class="h">${A.heure}</div><div>${esc(A.jour)}</div>${SCENES[A.fond]()}${clavier ? `<div class="pts" id="pts">${"●".repeat(saisie.length) + "○".repeat(A.code.length - saisie.length)}</div><div class="pave">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "←"].map(k => k === "" ? "<span></span>" : `<button data-k="${k}" ${k === "←" ? 'aria-label="Effacer"' : ""}>${k}</button>`).join("")}</div>` : A.notifs.map(n => `<div class="n"><b>${esc(n[0])}</b><br>${esc(n[1])}</div>`).join("")}<button class="b" data-clav>${clavier ? "Revoir les notifications" : "Entrer le code"}</button></div>`;
    if (garderPos) v.scrollTop = y; else v.scrollTop = 0; return;
  }
  if (!V.length) v.innerHTML = `<div class="accueil">${Object.entries(APPS).map(([k, a]) => `<button data-va="${k}" class="${Object.keys(E.news).some(n => n.split("/")[0] === k) ? "pt" : ""}"><i style="background:${a[1]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${a[2]}"/></svg></i>${a[0]}</button>`).join("")}</div>`;
  else { const [k, id] = V[V.length - 1].split("/"); v.innerHTML = VUES[k](id); const cle = id === undefined && (k === "sms" || k === "mails") ? null : V[V.length - 1]; if (cle && E.news[cle]) { delete E.news[cle]; garder() } }
  v.scrollTop = garderPos ? y : 0;
}
function lire(i, tout) {
  const l = A.memos[i].l, z = $("lignes"); clearTimeout(minuteur); z.innerHTML = "";
  const D = { corne: 3800, cloche: 6000, canne: 2200, pas: 2600, porte: 1800 };
  const une = j => { if (j >= l.length || !z.isConnected) return; z.insertAdjacentHTML("beforeend", `<p class="tx" style="padding-block:6px;${l[j][0] ? "font-weight:700;color:#7a4a8a" : ""}">${esc(l[j][1])}</p>`); if (tout) return une(j + 1); if (l[j][0]) jouer(l[j][0]); z.lastChild.scrollIntoView({ block: "nearest" }); minuteur = setTimeout(une, D[l[j][0]] || 1200 + l[j][1].length * 45, j + 1) };
  une(0);
}

/* ---------- carnet ---------- */
function carnet(haut) {
  const c = $("carnet"), Q = A.questions, q = Q[E.n], y = c.scrollTop;
  let h = `<div class="jauge" aria-label="${E.n} sur ${Q.length}">${Q.map((_, i) => `<i class="${i < E.n ? "f" : i === E.n ? "o" : ""}"></i>`).join("")}</div>`;
  if (!q) {
    const s = E.err + E.tind, r = s === 0 ? "Enquête parfaite" : s < 5 ? "Fin limier" : s < 12 ? "Bon enquêteur" : "Têtu, et ça a payé";
    h += `<p class="q">Affaire résolue</p><p class="fin">${esc(A.fin)}</p><div class="dm"><b>${esc(A.dernier[0])}</b><br>${esc(A.dernier[1])}</div><h3>${r}</h3><p>${E.err} erreur${E.err > 1 ? "s" : ""}, ${E.tind} indice${E.tind > 1 ? "s" : ""}.</p><div class="ra"><button class="b" data-menu>Choisir une autre affaire</button></div>`;
  } else if (!E.ouvert.tel) h += `<p class="q">${esc(A.nom)}</p><p>${esc(A.dossier)}</p><h3>Le code du téléphone</h3><p>${esc(A.aideCode)}</p><div class="ra"><button class="b" data-tel>Prendre le téléphone</button><button class="b2" data-codeaide>Je sèche</button></div>` + (E.ouvert.aide ? `<p class="ind">Le code est ${A.code}.</p>` : "");
  else {
    h += `<p class="q">${esc(q.q)}</p>`;
    if (q.o) h += `<div class="ch">${q.o.map((o, i) => `<button data-ch="${i}" class="${choix.includes(i) ? "s" : ""} ${E.ko.includes(i) ? "ko" : ""}" aria-pressed="${choix.includes(i)}">${esc(o)}</button>`).join("")}</div>`;
    else h += `<input id="rep" autocomplete="off" ${q.n ? 'inputmode="text"' : ""} placeholder="${esc(q.ex)}" aria-label="Votre réponse">`;
    h += `${faux ? `<p class="ko2" role="status">${esc(faux)}</p>` : ""}<div class="ra"><button class="b" data-val>Valider</button>${E.ind < q.h.length ? `<button class="b2" data-ind>${E.ind ? "Encore un indice" : "Un indice"}</button>` : ""}</div>` + q.h.slice(0, E.ind).map(t => `<p class="ind">${esc(t)}</p>`).join("");
  }
  if (E.ouvert.tel || !q) h += `<h3>Preuves gardées</h3>` + (E.pins.length ? E.pins.map((p, i) => `<div class="ep"><span>${esc(p.t)}<br><small>${esc(p.s)}</small></span><button data-otep="${i}">Ôter</button></div>`).join("") : "<p>Rien pour l'instant. Touchez un message, une photo ou un lieu pour le retrouver ici.</p>");
  if (E.n) h += `<h3>Ce que l'on sait</h3>` + Q.slice(0, E.n).map(q => `<div class="rep"><b>${esc(q.q)}</b>${esc(q.ok)}</div>`).reverse().join("");
  if (E.ouvert.tel) h += `<h3>Le dossier</h3><p>${esc(A.dossier)}</p>`;
  c.innerHTML = h; c.scrollTop = haut ? 0 : y;
}
function valider() {
  const q = A.questions[E.n]; let bon;
  if (q.o) {
    const r = [].concat(q.r); if (choix.length < r.length) { faux = r.length > 1 ? `Choisissez ${r.length} réponses.` : "Choisissez une réponse."; return carnet() }
    bon = r.every(x => choix.includes(x)); if (!bon) { if (r.length === 1) { E.ko.push(choix[0]); choix = []; faux = "Non, ça ne tient pas." } else { const k = r.filter(x => choix.includes(x)).length; faux = k ? `${k} bonne${k > 1 ? "s" : ""} sur ${r.length}. Cherchez encore.` : "Aucune de ces trois ne tient." } }
  } else {
    const t = $("rep").value; if (!t.trim()) return $("rep").focus();
    const v = q.n ? t.replace(/[.,]00(?!\d)/, "").replace(/\D/g, "") : net(t).replace(/[^a-z]/g, "");
    bon = q.r.includes(v) || (q.n && q.r.includes(v.replace(/^0+/, ""))); if (!bon) faux = "Ce n'est pas ça. Revérifiez dans le téléphone.";
  }
  if (!bon) { E.err++; garder(); return carnet() }
  E.n++; E.ind = 0; E.ko = []; choix = []; faux = ""; jouer("bon");
  const n = [];
  A.sms.forEach(s => s.m.forEach(m => { if (m[3] && m[3].a === E.n) { E.news["sms/" + s.id] = 1; n.push([`Nouveau message de ${s.nom}`, "sms/" + s.id]) } }));
  A.mails.forEach((m, i) => { if (m.a === E.n) { E.news["mails/" + i] = 1; n.push([`Nouveau mail : ${m.o}`, "mails/" + i]) } });
  if (A.corbeille.a === E.n) { E.news.corbeille = 1; n.push(["Éléments effacés récupérés dans la corbeille", "corbeille"]) }
  garder(); carnet(true); tel(true);
  if (n.length) avis(n.map(x => x[0]).join(". "), n[0][1]);
}
let ta; function avis(t, va) { const a = $("avis"); a.textContent = t; a.dataset.va = va || ""; a.hidden = false; $(innerWidth > 820 ? "tel" : "jeu").append(a); setTimeout(() => jouer("avis"), 700); clearTimeout(ta); ta = setTimeout(() => a.hidden = true, 9000) }
function aller(p) { V = p.includes("/") ? [p.split("/")[0], p] : [p]; onglet("t"); tel() }
function deverr(id) {
  const code = id === "coffre" ? A.coffre : A.notes[id.slice(1)].verrou, i = $("cv");
  if (i.value.replace(/\D/g, "") === code) { E.ouvert[id] = 1; garder(); jouer("bon"); tel() } else { i.value = ""; i.placeholder = "Code incorrect"; i.classList.remove("rate"); void i.offsetWidth; i.classList.add("rate") }
}
/* le bouton retour d'Android appelle ceci ; false = on peut quitter */
window.retourArriere = () => { if (!A) return false; if ($("jeu").dataset.o === "t" && V.length) { V.pop(); tel(); return true } menu(); return true };

addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (b.id === "avis") { b.hidden = true; if (d.va) aller(d.va) }
  else if (d.cas !== undefined) ouvrir(+d.cas);
  else if (b.id === "sortir" || "menu" in d) menu();
  else if (b.id === "refaire") { if (b.textContent === "Tout effacer ?") { delete G[A.id]; ouvrir(AFFAIRES.indexOf(A)) } else { b.textContent = "Tout effacer ?"; setTimeout(() => b.textContent = "Recommencer", 4000) } }
  else if (b.id === "ot" || "tel" in d) onglet("t"); else if (b.id === "oc") { onglet("c") }
  else if (b.id === "bret") { V.pop(); tel() } else if (b.id === "bacc") { V = []; tel() }
  else if ("clav" in d) { clavier = !clavier; saisie = ""; tel() }
  else if (d.k !== undefined) { saisie = d.k === "←" ? saisie.slice(0, -1) : saisie + d.k; if (saisie.length === A.code.length) { if (saisie === A.code) { E.ouvert.tel = 1; garder(); jouer("bon"); saisie = ""; tel(); return carnet(true) } saisie = ""; tel(true); return $("pts").classList.add("rate") } tel(true) }
  else if (d.deverr) deverr(d.deverr);
  else if (d.pin !== undefined) { const i = E.pins.findIndex(p => p.t === d.pin && p.s === d.src); i < 0 ? E.pins.unshift({ t: d.pin, s: d.src }) : E.pins.splice(i, 1); garder(); const on = i < 0; if (b.classList.contains("bu")) b.classList.toggle("pin", on); else if (b.classList.contains("li")) tel(true); else { b.classList.toggle("on", on); b.textContent = on ? "Dans le carnet" : "Garder comme preuve" } carnet() }
  else if (d.trb) { const o = b.previousElementSibling; o.insertAdjacentHTML("beforeend", `<div class="trad">${esc(d.trb)}</div>`); b.remove() }
  else if ("tr" in d) { b.nextElementSibling.hidden = false; b.remove() }
  else if ("zoom" in d) b.classList.toggle("z"); else if ("zoomb" in d) $("vue").querySelector(".gd").classList.toggle("z");
  else if (d.lire) lire(+d.lire); else if (d.tout) lire(+d.tout, true);
  else if (d.lieu) { V[V.length - 1] = "carte/" + d.lieu; tel(true) }
  else if (d.va) { V.push(d.va); if (d.va === "corbeille") delete E.news.corbeille; tel() }
  else if (d.ch !== undefined) { const i = +d.ch, multi = Array.isArray(A.questions[E.n].r); faux = ""; if (E.ko.includes(i)) return; if (multi) { if (choix.includes(i)) choix = choix.filter(x => x !== i); else if (choix.length < 3) choix.push(i); else faux = "Trois preuves au maximum. Enlevez-en une d'abord." } else choix = [i]; carnet() }
  else if ("val" in d) valider();
  else if ("ind" in d) { const r = $("rep") && $("rep").value; E.ind++; E.tind++; garder(); carnet(); if (r) $("rep").value = r }
  else if ("codeaide" in d) { E.ouvert.aide = 1; E.tind++; garder(); carnet() }
  else if (d.otep) { E.pins.splice(+d.otep, 1); garder(); carnet(); tel(true) }
});
addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "rep") valider(); if (e.key === "Enter" && e.target.id === "cv") deverr(e.target.nextElementSibling.dataset.deverr) });
menu();
const hot = window.claude && window.claude.hot;
if (hot) { hot.snapshot && hot.snapshot(() => ({ i: A ? AFFAIRES.indexOf(A) : -1, v: V, o: $("jeu").dataset.o })); hot.ready && hot.ready(d => { if (d && d.i >= 0) { ouvrir(d.i); V = d.v || []; onglet(d.o); tel() } }) }
}
