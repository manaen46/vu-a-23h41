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
/* textes de l'interface, français puis espagnol */
const M = {
  sms: "Messages|Mensajes", photos: "Photos|Fotos", mails: "Mail|Correo", notes: "Notes|Notas", agenda: "Agenda|Agenda", appels: "Appels|Llamadas", memos: "Mémos vocaux|Audios", carte: "Lieux|Lugares", banque: "Banque|Banco", cercle: "Cercle|Círculo", corbeille: "Corbeille|Papelera",
  affaires: "Affaires|Casos", recom: "Recommencer|Empezar de nuevo", effacer: "Tout effacer ?|¿Borrar todo?", retour: "Retour|Atrás", accueil: "Accueil|Inicio", tel: "Téléphone|Móvil", carnet: "Carnet|Cuaderno",
  touchez: "Touchez un message pour le garder comme preuve|Toca un mensaje para guardarlo como prueba", garder: "Garder comme preuve|Guardar como prueba", garde: "Dans le carnet|En el cuaderno", garde2: "Gardé|Guardado", nouveau: "Nouveau|Nuevo", album: "Album caché|Álbum oculto", code: "Code ou mot|Código o palabra", ouvrir: "Ouvrir|Abrir", faux: "Code incorrect|Código incorrecto", verr: "Verrouillé|Bloqueado", trad: "Traduire|Traducir", zoom: "Agrandir|Ampliar", ecouter: "Écouter|Escuchar", lire: "Lire la transcription|Leer la transcripción", photo: "Photo|Foto", note: "Note|Nota",
  labo: "Le laboratoire essaie de récupérer les éléments effacés. Continuez l'enquête, vous serez prévenu.|El laboratorio intenta recuperar lo borrado. Sigue investigando, te avisaremos.", notifs: "Revoir les notifications|Ver las notificaciones", entrer: "Entrer le code|Introducir el código",
  resolue: "Affaire résolue|Caso resuelto", autre: "Choisir une autre affaire|Elegir otro caso", err: "Erreurs|Errores", ind: "Indices|Pistas", codetel: "Le code du téléphone|El código del móvil", prendre: "Prendre le téléphone|Abrir el móvil", seche: "Je sèche|Me rindo", codeest: "Le code est|El código es", rep: "Votre réponse|Tu respuesta", valider: "Valider|Comprobar", un: "Un indice|Una pista", encore: "Encore un indice|Otra pista", voir: "Voir la réponse|Ver la respuesta", reponse: "Réponse :|Respuesta:",
  preuves: "Preuves gardées|Pruebas guardadas", rien: "Rien pour l'instant. Touchez un message, une photo ou un lieu pour le retrouver ici.|Nada por ahora. Toca un mensaje, una foto o un lugar para encontrarlo aquí.", oter: "Ôter|Quitar", sait: "Ce que l'on sait|Lo que sabemos", dossier: "Le dossier|El expediente", vocab: "Vocabulaire|Vocabulario", pasca: "Ce n'est pas ça. Revérifiez dans le téléphone.|No es eso. Vuelve a mirar en el móvil.", peu: "Il vous faut au moins trois preuves dans le carnet. Retournez fouiller le téléphone.|Necesitas al menos tres pruebas en el cuaderno. Vuelve a registrar el móvil.", trois: "Choisissez trois preuves.|Elige tres pruebas.", max: "Trois preuves au maximum. Enlevez-en une d'abord.|Tres pruebas como máximo. Quita una primero.", surtrois: "preuve(s) utile(s) sur trois. Cherchez encore.|prueba(s) útil(es) de tres. Sigue buscando.",
  nmsg: "Nouveau message de|Nuevo mensaje de", nmail: "Nouveau mail :|Nuevo correo:", ncorb: "Éléments effacés récupérés dans la corbeille|Elementos borrados recuperados en la papelera", rangs: "Enquête parfaite;Fin limier;Bon enquêteur;Têtu, et ça a payé|Investigación perfecta;Gran detective;Buen detective;Cabezota, y con razón"
};
const m_ = k => M[k].split("|")[A && A.es ? 1 : 0], plat = s => net(s).replace(/[^a-z0-9]/g, "");
let G = {}, A, E, V = [], saisie = "", clavier = false, choix = [], faux = "", minuteur;
try { G = JSON.parse(localStorage.getItem(CLE)) || {} } catch (e) { }
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(G)) } catch (e) { } };
const neuf = () => ({ n: 0, ouvert: {}, pins: [], ind: 0, tind: 0, err: 0, ko: [], news: {} });
const vis = x => !x.a || E.n >= x.a, msgVis = m => !(m[3] && m[3].a) || E.n >= m[3].a;

/* sons fabriqués, aucun fichier */
let ac;
const ton = (f, t, d, v = .15, type = "sine", f2) => { const o = ac.createOscillator(), g = ac.createGain(), q = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, q); if (f2) o.frequency.exponentialRampToValueAtTime(f2, q + d); g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(v, q + .02); g.gain.exponentialRampToValueAtTime(.001, q + d); o.connect(g).connect(ac.destination); o.start(q); o.stop(q + d) };
const SON = { corne() { for (const t of [0, 1.8]) { ton(98, t, 1.5, .3, "sawtooth"); ton(147, t, 1.5, .12) } }, cloche() { for (let i = 0; i < 6; i++) { ton(220, i * .9, 1.6, .22); ton(553, i * .9, .9, .08) } }, canne() { for (const t of [0, .6, 1.2]) ton(190, t, .09, .35, "square", 70) }, pas() { for (let i = 0; i < 6; i++) { ton(900, i * .35, .06, .06, "square", 300); ton(120, i * .35, .1, .2) } }, porte() { ton(90, 0, .6, .45, "square", 35); ton(1400, .9, .07, .12, "square") }, morse() { let t = 0; for (const l of [".-.", ".", ".-..", ".-", "..", "..."]) { for (const c of l) { const d = c === "." ? .1 : .3; ton(700, t, d, .2); t += d + .1 } t += .4 } }, avis() { ton(660, 0, .15, .1); ton(880, .13, .25, .1) }, bon() { ton(523, 0, .2, .12); ton(784, .15, .4, .12) } };
const jouer = k => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); SON[k] && SON[k]() } catch (e) { } };

function menu() {
  A = null; clearTimeout(minuteur); $("menu").hidden = false; $("jeu").hidden = true;
  $("cas").innerHTML = AFFAIRES.map((a, i) => [a, i]).sort((x, y) => (y[0].neuf || 0) - (x[0].neuf || 0)).map(([a, i]) => { const g = G[a.id]; return `<button data-cas="${i}" style="background:${a.tint}">${SCENES[a.fond]()}<span class="x">${a.neuf && !g ? '<b class="nv">Nouvelle affaire</b>' : ""}<h3>${esc(a.titre)}</h3><small>${esc(a.lieu)}. ${esc(a.niveau)}.</small><span>${esc(a.resume)}</span><span class="e">${!g ? "Commencer" : g.n >= a.questions.length ? "Affaire résolue, revoir" : `Reprendre, ${g.n} réponse${g.n > 1 ? "s" : ""} sur ${a.questions.length}`}</span></span></button>` }).join("");
  scrollTo(0, 0);
}
function ouvrir(i) {
  A = AFFAIRES[i]; const premier = !G[A.id]; E = G[A.id] = G[A.id] || neuf(); garder(); V = []; saisie = ""; clavier = false; choix = []; faux = "";
  $("menu").hidden = true; $("jeu").hidden = false; $("tcas").textContent = A.titre; $("hh").textContent = A.heure; $("jj").textContent = A.jour; $("refaire").textContent = m_("recom"); $("sortir").textContent = m_("affaires"); $("ot").textContent = m_("tel"); $("oc").textContent = m_("carnet"); $("bret").textContent = m_("retour"); $("bacc").textContent = m_("accueil"); $("jeu").lang = A.es ? "es" : "fr"; $("avis").hidden = true;
  onglet(premier || E.n >= A.questions.length ? "c" : "t"); tel(); carnet();
}
const onglet = o => $("jeu").dataset.o = o;

/* ---------- téléphone ---------- */
const epingle = (txt, src) => E.pins.some(p => p.t === txt && p.s === src);
const btnPin = (t, s) => `<button data-pin="${esc(t)}" data-src="${esc(s)}" class="${epingle(t, s) ? "on" : ""}">${m_(epingle(t, s) ? "garde" : "garder")}</button>`;
const verrou = (id, aide) => `<div class="sai"><p>${esc(aide)}</p><input id="cv" autocomplete="off" autocapitalize="off" placeholder="${m_("code")}" aria-label="${m_("code")}"><button class="b" data-deverr="${id}">${m_("ouvrir")}</button></div>`;
const ligne = (t, s, h) => `<button class="li" data-pin="${esc(t)}" data-src="${esc(s)}">${h}${epingle(t, s) ? `<em>${m_("garde2")}</em>` : ""}</button>`;
const trad = (x, m) => x ? `<button class="tr ${m || ""}" data-tr>${m_("trad")}</button><p class="tx" hidden style="font-style:italic;padding-top:0">${esc(x)}</p>` : "";

const VUES = {
  sms(id) {
    if (!id) return `<h2>${m_("sms")}</h2>` + A.sms.map(s => { const l = s.m.filter(m => m[0] !== "d" && msgVis(m)).pop(); return `<button class="li c" data-va="sms/${s.id}"><span class="av" style="background:${s.c}">${s.nom[0]}</span><span><b>${esc(s.nom)}</b><small>${esc(l[2])}</small></span>${E.news["sms/" + s.id] ? `<em>${m_("nouveau")}</em>` : ""}</button>` }).join("");
    const s = A.sms.find(s => s.id === id);
    return `<h2>${esc(s.nom)}</h2><div class="fil"><span class="jr">${m_("touchez")}</span>` + s.m.filter(msgVis).map(m => m[0] === "d" ? `<span class="jr">${esc(m[1])}</span>` : `<button class="bu ${m[0]} ${epingle(m[2], s.nom + ", " + m[1]) ? "pin" : ""}" data-pin="${esc(m[2])}" data-src="${esc(s.nom + ", " + m[1])}">${esc(m[2])}<small>${m[1]}</small></button>` + (m[3] && m[3].tr ? `<button class="tr ${m[0]}" data-trb="${esc(m[3].tr)}">${m_("trad")}</button>` : "")).join("") + "</div>";
  },
  photos(i) {
    const f = p => `<button data-va="photos/${A.photos.indexOf(p)}" aria-label="${esc(p.t)}">${SCENES[p.s]()}</button>`;
    if (i === undefined) return `<h2>${m_("photos")}</h2><div class="gr">${A.photos.filter(p => !p.cache).map(f).join("")}</div>` + (A.coffre ? `<h2>${m_("album")}</h2>` + (E.ouvert.coffre ? `<div class="gr">${A.photos.filter(p => p.cache).map(f).join("")}</div>` : verrou("coffre", A.coffreAide)) : "");
    const p = A.photos[i]; return `<button class="gd" data-zoom style="display:block;width:100%">${SCENES[p.s]()}</button><p class="tx"><b>${esc(p.t)}</b>\n${esc(p.d)}</p><div class="act"><button data-zoomb>${m_("zoom")}</button>${btnPin(p.t, m_("photo") + ", " + p.d)}</div>`;
  },
  mails(i) {
    if (i === undefined) return `<h2>${m_("mails")}</h2>` + A.mails.map((m, i) => vis(m) ? `<button class="li" data-va="mails/${i}"><span><b>${esc(m.de)}</b>${esc(m.o)}<small>${esc(m.d)}</small></span>${E.news["mails/" + i] ? `<em>${m_("nouveau")}</em>` : ""}</button>` : "").reverse().join("");
    const m = A.mails[i], t = `<h2>${esc(m.o)}</h2><p class="tx" style="padding-block:0;color:#5a6666">${esc(m.de)}, ${esc(m.d)}</p>`; if (m.verrou && !E.ouvert["mails" + i]) return t + verrou("mails" + i, m.vaide); return t + `<p class="tx">${esc(m.t)}</p>${trad(m.tr)}<div class="act">${btnPin(m.o, m_("mails") + ", " + m.de)}</div>`;
  },
  notes(i) {
    if (i === undefined) return `<h2>${m_("notes")}</h2>` + A.notes.map((n, i) => `<button class="li" data-va="notes/${i}"><span><b>${esc(n.t)}</b><small>${n.verrou && !E.ouvert["n" + i] ? m_("verr") : esc(n.x.split("\n")[0])}</small></span></button>`).join("");
    const n = A.notes[i]; return `<h2>${esc(n.t)}</h2>` + (n.verrou && !E.ouvert["n" + i] ? verrou("n" + i, n.aide) : `<p class="tx">${esc(n.x)}</p><div class="act">${btnPin(n.t, m_("note"))}</div>`);
  },
  agenda: () => `<h2>${m_("agenda")}</h2>` + A.agenda.map(a => ligne(a[1], m_("agenda") + ", " + a[0], `<b style="width:86px">${esc(a[0])}</b><span>${esc(a[1])}</span>`)).join(""),
  appels: () => `<h2>${m_("appels")}</h2>` + A.appels.map(a => ligne(a[0] + ", " + a[1], m_("appels") + ", " + a[2], `<span><b>${esc(a[0])}</b><small>${esc(a[1])}</small></span><small>${esc(a[2])}</small>`)).join(""),
  memos(i) {
    if (i === undefined) return `<h2>${m_("memos")}</h2>` + A.memos.map((m, i) => `<button class="li" data-va="memos/${i}"><span><b>${esc(m.t)}</b><small>${esc(m.d)}</small></span></button>`).join("");
    const m = A.memos[i]; return `<h2>${esc(m.t)}</h2><p class="tx" style="padding-block:0;color:#5a6666">${esc(m.d)}</p><div class="act" style="padding-top:12px"><button data-lire="${i}" class="on">${m_("ecouter")}</button><button data-tout="${i}">${m_("lire")}</button></div><div id="lignes"></div><div class="act">${btnPin(m.t, (A.es ? "Audio, " : "Mémo, ") + m.d)}</div>`;
  },
  carte(i) {
    const c = A.carte, r = c.p.map(p => p[0] * 4 + " " + p[1] * 3);
    return `<h2>${m_("carte")}</h2><div class="plan"><svg viewBox="0 0 400 300" aria-hidden="true"><path d="M0 0h400v120q-90 40-160 10T90 190T0 240z" fill="#d9e2c4"/><path d="M60 0q30 80-10 150M400 60q-120 10-190 100T140 300" stroke="#fff" stroke-width="7" fill="none"/><path d="M${r.join("L")}" stroke="#12343b" stroke-width="2.500" stroke-dasharray="3 8" fill="none"/></svg>${c.p.map((p, j) => `<button style="left:${p[0]}%;top:${p[1]}%" class="${i == j ? "on" : ""}" data-lieu="${j}" aria-label="${esc(p[2])}"></button>`).join("")}</div><p class="tx" style="padding-top:4px"><b>${esc(c.info)}</b></p>` + c.p.map((p, j) => `<button class="li" data-pin="${esc(p[2] + " : " + p[3])}" data-src="${m_("carte")}" style="${i == j ? "background:#ffe3d6" : ""}"><span><b>${esc(p[2])}</b><small>${esc(p[3])}</small></span>${epingle(p[2] + " : " + p[3], m_("carte")) ? `<em>${m_("garde2")}</em>` : ""}</button>`).join("");
  },
  banque: () => `<h2>${m_("banque")}</h2>` + A.banque.map(b => ligne(b[1] + ", " + b[2], m_("banque") + ", " + b[0], `<span><b>${esc(b[1])}</b><small>${esc(b[0])}</small></span><b>${esc(b[2])}</b>`)).join(""),
  cercle: () => `<h2>${m_("cercle")}</h2>` + A.cercle.map(p => `<article style="border-top:1px solid #e3dfd2"><p class="tx" style="padding-bottom:6px"><b>${esc(p.n)}</b>\n<small>${esc(p.d)}</small></p>${p.s ? `<button class="gd" data-zoom style="display:block;width:100%">${SCENES[p.s]()}</button>` : ""}<p class="tx">${esc(p.t)}</p>${trad(p.tr)}${(p.c || []).map(c => `<p class="tx" style="padding-block:4px;font-size:15px;background:#f0ede3">${esc(c)}</p>`).join("")}<div class="act" style="padding-top:10px">${btnPin(p.t, m_("cercle") + ", " + p.n + ", " + p.d)}</div></article>`).join(""),
  corbeille: () => `<h2>${m_("corbeille")}</h2>` + (vis(A.corbeille) ? A.corbeille.l.map(c => `<div style="border-top:1px solid #e3dfd2"><p class="tx"><b>${esc(c[0])}</b>\n<small>${esc(c[1])}</small>\n${esc(c[2])}</p><div class="act">${btnPin(c[2], c[0])}</div></div>`).join("") : `<p class="tx">${m_("labo")}</p>`)
};
function tel(garderPos) {
  clearTimeout(minuteur); const v = $("vue"), y = v.scrollTop; $("retour").hidden = !E.ouvert.tel || !V.length;
  if (!E.ouvert.tel) {
    v.innerHTML = `<div class="verrou"><div class="h">${A.heure}</div><div>${esc(A.jour)}</div>${SCENES[A.fond]()}${clavier ? `<div class="pts" id="pts">${"●".repeat(saisie.length) + "○".repeat(A.code.length - saisie.length)}</div><div class="pave">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "←"].map(k => k === "" ? "<span></span>" : `<button data-k="${k}" ${k === "←" ? 'aria-label="Effacer"' : ""}>${k}</button>`).join("")}</div>` : A.notifs.map(n => `<div class="n"><b>${esc(n[0])}</b><br>${esc(n[1])}</div>`).join("")}<button class="b" data-clav>${m_(clavier ? "notifs" : "entrer")}</button></div>`;
    if (garderPos) v.scrollTop = y; else v.scrollTop = 0; return;
  }
  if (!V.length) v.innerHTML = `<div class="accueil">${Object.entries(APPS).map(([k, a]) => `<button data-va="${k}" class="${Object.keys(E.news).some(n => n.split("/")[0] === k) ? "pt" : ""}"><i style="background:${a[1]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${a[2]}"/></svg></i>${m_(k)}</button>`).join("")}</div>`;
  else { const [k, id] = V[V.length - 1].split("/"); const va = A.verrous && A.verrous[k]; v.innerHTML = va && !E.ouvert["app" + k] ? `<h2>${m_(k)}</h2>` + verrou("app" + k, va.aide) : VUES[k](id); const cle = id === undefined && (k === "sms" || k === "mails") ? null : V[V.length - 1]; if (cle && E.news[cle]) { delete E.news[cle]; garder() } }
  v.scrollTop = garderPos ? y : 0;
}
function lire(i, tout) {
  const l = A.memos[i].l, z = $("lignes"); clearTimeout(minuteur); z.innerHTML = "";
  const D = { corne: 3800, cloche: 6000, canne: 2200, pas: 2600, porte: 1800, morse: 6800 };
  const une = j => { if (j >= l.length || !z.isConnected) return; z.insertAdjacentHTML("beforeend", `<p class="tx" style="padding-block:6px;${l[j][0] ? "font-weight:700;color:#7a4a8a" : ""}">${esc(l[j][1])}</p>`); if (tout) return une(j + 1); if (l[j][0]) jouer(l[j][0]); z.lastChild.scrollIntoView({ block: "nearest" }); minuteur = setTimeout(une, D[l[j][0]] || 1200 + l[j][1].length * 45, j + 1) };
  une(0);
}

/* ---------- carnet ---------- */
const glos = () => A.glos ? `<h3>${m_("vocab")}</h3><p>${A.glos.map(g => `<b>${esc(g[0])}</b> : ${esc(g[1])}`).join("<br>")}</p>` : "";
function carnet(haut) {
  const c = $("carnet"), Q = A.questions, q = Q[E.n], y = c.scrollTop;
  let h = `<div class="jauge" aria-label="${E.n} sur ${Q.length}">${Q.map((_, i) => `<i class="${i < E.n ? "f" : i === E.n ? "o" : ""}"></i>`).join("")}</div>`;
  if (!q) {
    const s = E.err + E.tind, r = m_("rangs").split(";")[s === 0 ? 0 : s < 5 ? 1 : s < 12 ? 2 : 3];
    h += `<p class="q">${m_("resolue")}</p><p class="fin">${esc(A.fin)}</p><div class="dm"><b>${esc(A.dernier[0])}</b><br>${esc(A.dernier[1])}</div><h3>${r}</h3><p>${m_("err")} : ${E.err}. ${m_("ind")} : ${E.tind}.</p><div class="ra"><button class="b" data-menu>${m_("autre")}</button></div>`;
  } else if (!E.ouvert.tel) h += `<p class="q">${esc(A.nom)}</p><p>${esc(A.dossier)}</p><h3>${m_("codetel")}</h3><p>${esc(A.aideCode)}</p><div class="ra"><button class="b" data-tel>${m_("prendre")}</button><button class="b2" data-codeaide>${m_("seche")}</button></div>` + glos() + (E.ouvert.aide ? `<p class="ind">${m_("codeest")} ${A.code}.</p>` : "");
  else {
    h += `<p class="q">${esc(q.q)}</p>`;
    if (q.o) h += `<div class="ch">${q.o.map((o, i) => `<button data-ch="${i}" class="${choix.includes(i) ? "s" : ""} ${E.ko.includes(i) ? "ko" : ""}" aria-pressed="${choix.includes(i)}">${esc(o)}</button>`).join("")}</div>`;
    else if (q.p) h += E.pins.length < 3 ? `<p>${m_("peu")}</p>` : `<div class="ch">${E.pins.map((p, i) => `<button data-ch="${i}" class="${choix.includes(i) ? "s" : ""}" aria-pressed="${choix.includes(i)}">${esc(p.t.length > 110 ? p.t.slice(0, 110) + "…" : p.t)}<br><small>${esc(p.s)}</small></button>`).join("")}</div>`;
    else h += `<input id="rep" autocomplete="off" ${q.n ? 'inputmode="text"' : ""} placeholder="${esc(q.ex)}" aria-label="${m_("rep")}" autocapitalize="off">`;
    h += `${faux ? `<p class="ko2" role="status">${esc(faux)}</p>` : ""}<div class="ra"><button class="b" data-val>${m_("valider")}</button>${E.ind < q.h.length ? `<button class="b2" data-ind>${m_(E.ind ? "encore" : "un")}</button>` : !q.o && !q.p && !E.sol ? `<button class="b2" data-sol>${m_("voir")}</button>` : ""}</div>` + q.h.slice(0, E.ind).map(t => `<p class="ind">${esc(t)}</p>`).join("") + (E.sol ? `<p class="ind"><b>${m_("reponse")}</b> ${esc(q.r[0].toUpperCase())}</p>` : "");
  }
  if (E.ouvert.tel || !q) h += `<h3>${m_("preuves")}</h3>` + (E.pins.length ? E.pins.map((p, i) => `<div class="ep"><span>${esc(p.t)}<br><small>${esc(p.s)}</small></span><button data-otep="${i}">${m_("oter")}</button></div>`).join("") : `<p>${m_("rien")}</p>`);
  if (E.n) h += `<h3>${m_("sait")}</h3>` + Q.slice(0, E.n).map(q => `<div class="rep"><b>${esc(q.q)}</b>${esc(q.ok)}</div>`).reverse().join("");
  if (E.ouvert.tel) h += glos() + `<h3>${m_("dossier")}</h3><p>${esc(A.dossier)}</p>`;
  c.innerHTML = h; c.scrollTop = haut ? 0 : y;
}
function valider() {
  const q = A.questions[E.n]; let bon;
  if (q.o) {
    const r = [].concat(q.r); if (choix.length < r.length) { faux = r.length > 1 ? `Choisissez ${r.length} réponses.` : "Choisissez une réponse."; return carnet() }
    bon = r.every(x => choix.includes(x)); if (!bon) { if (r.length === 1) { E.ko.push(choix[0]); choix = []; faux = "Non, ça ne tient pas." } else { const k = r.filter(x => choix.includes(x)).length; faux = k ? `${k} bonne${k > 1 ? "s" : ""} sur ${r.length}. Cherchez encore.` : "Aucune de ces trois ne tient." } }
  } else if (q.p) {
    if (E.pins.length < 3) return onglet("t");
    if (choix.length < 3) { faux = m_("trois"); return carnet() }
    const l = choix.map(i => plat(E.pins[i].t + " " + E.pins[i].s)), pris = []; let k = 0;
    q.p.forEach(g => { const j = l.findIndex((x, i) => !pris.includes(i) && g.some(w => x.includes(plat(w)))); if (j >= 0) { pris.push(j); k++ } });
    bon = k === q.p.length; if (!bon) faux = k + " " + m_("surtrois");
  } else {
    const t = $("rep").value; if (!t.trim()) return $("rep").focus();
    const v = q.n ? t.replace(/[.,]00(?!\d)/, "").replace(/\D/g, "") : net(t).replace(/[^a-z]/g, "");
    bon = q.r.includes(v) || (q.n && q.r.includes(v.replace(/^0+/, ""))); if (!bon) faux = m_("pasca");
  }
  if (!bon) { E.err++; garder(); return carnet() }
  E.n++; E.ind = 0; E.sol = 0; E.ko = []; choix = []; faux = ""; jouer("bon");
  const n = [];
  A.sms.forEach(s => s.m.forEach(m => { if (m[3] && m[3].a === E.n) { E.news["sms/" + s.id] = 1; n.push([`${m_("nmsg")} ${s.nom}`, "sms/" + s.id]) } }));
  A.mails.forEach((m, i) => { if (m.a === E.n) { E.news["mails/" + i] = 1; n.push([`${m_("nmail")} ${m.o}`, "mails/" + i]) } });
  if (A.corbeille.a === E.n) { E.news.corbeille = 1; n.push([m_("ncorb"), "corbeille"]) }
  garder(); carnet(true); tel(true);
  if (n.length) avis(n.map(x => x[0]).join(". "), n[0][1]);
}
let ta; function avis(t, va) { const a = $("avis"); a.textContent = t; a.dataset.va = va || ""; a.hidden = false; $(innerWidth > 820 ? "tel" : "jeu").append(a); setTimeout(() => jouer("avis"), 700); clearTimeout(ta); ta = setTimeout(() => a.hidden = true, 9000) }
function aller(p) { V = p.includes("/") ? [p.split("/")[0], p] : [p]; onglet("t"); tel() }
function deverr(id) {
  const code = id === "coffre" ? A.coffre : id.startsWith("app") ? A.verrous[id.slice(3)].code : id.startsWith("mails") ? A.mails[id.slice(5)].verrou : A.notes[id.slice(1)].verrou, i = $("cv");
  if (plat(i.value) === code) { E.ouvert[id] = 1; garder(); jouer("bon"); tel() } else { i.value = ""; i.placeholder = m_("faux"); i.classList.remove("rate"); void i.offsetWidth; i.classList.add("rate") }
}
/* le bouton retour d'Android appelle ceci ; false = on peut quitter */
window.retourArriere = () => { if (!A) return false; if ($("jeu").dataset.o === "t" && V.length) { V.pop(); tel(); return true } menu(); return true };

addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (b.id === "avis") { b.hidden = true; if (d.va) aller(d.va) }
  else if (d.cas !== undefined) ouvrir(+d.cas);
  else if (b.id === "sortir" || "menu" in d) menu();
  else if (b.id === "refaire") { if (b.textContent === m_("effacer")) { delete G[A.id]; ouvrir(AFFAIRES.indexOf(A)) } else { b.textContent = m_("effacer"); setTimeout(() => { if (A) b.textContent = m_("recom") }, 4000) } }
  else if (b.id === "ot" || "tel" in d) onglet("t"); else if (b.id === "oc") { onglet("c") }
  else if (b.id === "bret") { V.pop(); tel() } else if (b.id === "bacc") { V = []; tel() }
  else if ("clav" in d) { clavier = !clavier; saisie = ""; tel() }
  else if (d.k !== undefined) { saisie = d.k === "←" ? saisie.slice(0, -1) : saisie + d.k; if (saisie.length === A.code.length) { if (saisie === A.code) { E.ouvert.tel = 1; garder(); jouer("bon"); saisie = ""; tel(); return carnet(true) } saisie = ""; tel(true); return $("pts").classList.add("rate") } tel(true) }
  else if (d.deverr) deverr(d.deverr);
  else if (d.pin !== undefined) { const i = E.pins.findIndex(p => p.t === d.pin && p.s === d.src); i < 0 ? E.pins.unshift({ t: d.pin, s: d.src }) : E.pins.splice(i, 1); if (A.questions[E.n] && A.questions[E.n].p) choix = []; garder(); const on = i < 0; if (b.classList.contains("bu")) b.classList.toggle("pin", on); else if (b.classList.contains("li")) tel(true); else { b.classList.toggle("on", on); b.textContent = m_(on ? "garde" : "garder") } carnet() }
  else if (d.trb) { const o = b.previousElementSibling; o.insertAdjacentHTML("beforeend", `<div class="trad">${esc(d.trb)}</div>`); b.remove() }
  else if ("tr" in d) { b.nextElementSibling.hidden = false; b.remove() }
  else if ("zoom" in d) b.classList.toggle("z"); else if ("zoomb" in d) $("vue").querySelector(".gd").classList.toggle("z");
  else if (d.lire) lire(+d.lire); else if (d.tout) lire(+d.tout, true);
  else if (d.lieu) { V[V.length - 1] = "carte/" + d.lieu; tel(true) }
  else if (d.va) { V.push(d.va); if (d.va === "corbeille") delete E.news.corbeille; tel() }
  else if (d.ch !== undefined) { const i = +d.ch, q = A.questions[E.n], multi = q.p || Array.isArray(q.r); faux = ""; if (E.ko.includes(i)) return; if (multi) { if (choix.includes(i)) choix = choix.filter(x => x !== i); else if (choix.length < 3) choix.push(i); else faux = m_("max") } else choix = [i]; carnet() }
  else if ("val" in d) valider();
  else if ("ind" in d) { const r = $("rep") && $("rep").value; E.ind++; E.tind++; garder(); carnet(); if (r) $("rep").value = r }
  else if ("sol" in d) { E.sol = 1; E.tind += 2; garder(); carnet() }
  else if ("codeaide" in d) { E.ouvert.aide = 1; E.tind++; garder(); carnet() }
  else if (d.otep) { E.pins.splice(+d.otep, 1); if (A.questions[E.n] && A.questions[E.n].p) choix = []; garder(); carnet(); tel(true) }
});
addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "rep") valider(); if (e.key === "Enter" && e.target.id === "cv") deverr(e.target.nextElementSibling.dataset.deverr) });
menu();
const hot = window.claude && window.claude.hot;
if (hot) { hot.snapshot && hot.snapshot(() => ({ i: A ? AFFAIRES.indexOf(A) : -1, v: V, o: $("jeu").dataset.o })); hot.ready && hot.ready(d => { if (d && d.i >= 0) { ouvrir(d.i); V = d.v || []; onglet(d.o); tel() } }) }
}
