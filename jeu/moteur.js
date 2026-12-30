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
  sms: "Messages|Mensajes", photos: "Photos|Fotos", mails: "Mail|Correo", notes: "Notes|Notas", agenda: "Agenda|Agenda", appels: "Appels|Llamadas", memos: "Dictaphone|Grabadora", carte: "Lieux|Lugares", banque: "Banque|Banco", cercle: "Cercle|Círculo", corbeille: "Corbeille|Papelera",
  affaires: "Affaires|Casos", recom: "Recommencer|Empezar de nuevo", effacer: "Tout effacer ?|¿Borrar todo?", retour: "Retour|Atrás", accueil: "Accueil|Inicio", tel: "Téléphone|Móvil", carnet: "Carnet|Cuaderno",
  touchez: "Touchez un message pour le garder comme preuve|Toca un mensaje para guardarlo como prueba", garder: "Garder comme preuve|Guardar como prueba", garde: "Dans le carnet|En el cuaderno", garde2: "Gardé|Guardado", nouveau: "Nouveau|Nuevo", album: "Album caché|Álbum oculto", code: "Code ou mot|Código o palabra", ouvrir: "Ouvrir|Abrir", faux: "Code incorrect|Código incorrecto", verr: "Verrouillé|Bloqueado", trad: "Traduire|Traducir", zoom: "Agrandir|Ampliar", ecouter: "Écouter|Escuchar", lire: "Lire la transcription|Leer la transcripción", photo: "Photo|Foto", note: "Note|Nota",
  labo: "Le laboratoire essaie de récupérer les éléments effacés. Continuez l'enquête, vous serez prévenu.|El laboratorio intenta recuperar lo borrado. Sigue investigando, te avisaremos.", notifs: "Revoir les notifications|Ver las notificaciones", entrer: "Entrer le code|Introducir el código",
  resolue: "Affaire résolue|Caso resuelto", autre: "Choisir une autre affaire|Elegir otro caso", err: "Erreurs|Errores", ind: "Indices|Pistas", codetel: "Le code du téléphone|El código del móvil", prendre: "Prendre le téléphone|Abrir el móvil", seche: "Je sèche|Me rindo", codeest: "Le code est|El código es", rep: "Votre réponse|Tu respuesta", valider: "Valider|Comprobar", un: "Un indice|Una pista", encore: "Encore un indice|Otra pista", voir: "Voir la réponse|Ver la respuesta", reponse: "Réponse :|Respuesta:",
  preuves: "Preuves gardées|Pruebas guardadas", rien: "Rien pour l'instant. Touchez un message, une photo ou un lieu pour le retrouver ici.|Nada por ahora. Toca un mensaje, una foto o un lugar para encontrarlo aquí.", oter: "Ôter|Quitar", sait: "Ce que l'on sait|Lo que sabemos", dossier: "Le dossier|El expediente", vocab: "Vocabulaire|Vocabulario", pasca: "Ce n'est pas ça. Revérifiez dans le téléphone.|No es eso. Vuelve a mirar en el móvil.", peu: "Il vous faut au moins trois preuves dans le carnet. Retournez fouiller le téléphone.|Necesitas al menos tres pruebas en el cuaderno. Vuelve a registrar el móvil.", trois: "Choisissez trois preuves.|Elige tres pruebas.", max: "Trois preuves au maximum. Enlevez-en une d'abord.|Tres pruebas como máximo. Quita una primero.", surtrois: "preuve(s) utile(s) sur trois. Cherchez encore.|prueba(s) útil(es) de tres. Sigue buscando.",
  vu: "en ligne récemment|últ. vez hace poco", msg: "Message|Mensaje", recus: "Boîte de réception|Recibidos", amoi: "à moi|para mí", oper: "Dernières opérations|Últimos movimientos", ordre: "Touchez les événements du premier au dernier.|Toca los hechos del primero al último.", ordrefaux: "Ce n'est pas le bon ordre. Vérifiez les heures dans le téléphone.|No es el orden correcto. Comprueba las horas en el móvil.", vraiment: "Ce qui s'est vraiment passé|Lo que pasó de verdad",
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
  const un = ([a, i]) => { const g = G[a.id]; return `<button data-cas="${i}" style="background:${a.tint}">${SCENES[a.v3 ? a.ecran : a.fond]()}<span class="x">${a.type ? `<b class="nv">${a.type}</b>` : ""}<h3>${esc(a.titre)}</h3><small>${esc(a.lieu)}. ${esc(a.niveau)}.</small><span>${esc(a.resume)}</span><span class="e">${!g ? "Commencer" : g.n >= a.questions.length ? "Affaire résolue, revoir" : `Reprendre, ${g.n} réponse${g.n > 1 ? "s" : ""} sur ${a.questions.length}`}</span></span></button>` }, L = AFFAIRES.map((a, i) => [a, i]);
  $("cas").innerHTML = L.filter(x => x[0].v3).map(un).join(""); $("cas2").innerHTML = L.filter(x => !x[0].v3).map(un).join("");
  scrollTo(0, 0);
}
function ouvrir(i) {
  A = AFFAIRES[i]; const premier = !G[A.id]; E = G[A.id] = G[A.id] || neuf(); garder(); V = []; saisie = ""; clavier = false; choix = []; faux = "";
  $("menu").hidden = true; $("jeu").hidden = false; $("tcas").textContent = A.titre; $("hh").textContent = A.heure; $("jj").textContent = A.jour; $("refaire").textContent = m_("recom"); $("sortir").textContent = m_("affaires"); $("ot").textContent = m_("tel"); $("oc").textContent = m_("carnet"); $("jeu").lang = A.es ? "es" : "fr"; $("avis").hidden = true;
  onglet(premier || E.n >= A.questions.length ? "c" : "t"); tel(); carnet();
}
const onglet = o => $("jeu").dataset.o = o;

/* ---------- téléphone ---------- */
const epingle = (txt, src) => E.pins.some(p => p.t === txt && p.s === src);
const ic = (d, c = "") => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = { ret: "M15 5l-7 7 7 7", loupe: "M11 11m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0M16 16l5 5", pts: "M12 5h.01M12 12h.01M12 19h.01", tel: "M6 3l4 5-2 3q2 4 5 5l3-2 5 4q-2 4-6 3Q5 18 3 7q0-3 3-4z", vid: "M3 7h11v10H3zM14 11l6-4v10l-6-4", cad: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3", coeur: "M12 20q-9-6-9-12a4.500 4.500 0 0 1 9-1a4.500 4.500 0 0 1 9 1q0 6-9 12z", bul: "M4 5h16v11H10l-5 4v-4H4z", env: "M4 12l16-8-6 17-3-7z", ent: "M18 6L7 17M7 9v8h8", sor: "M6 18L17 7M9 7h8v8", man: "M4 8l8 7 8-7M4 8v5M4 8h5", loc: "M12 21q-7-7-7-12a7 7 0 0 1 14 0q0 5-7 12zM12 9h.01" };
const av = (n, c, p) => p ? `<span class="av"><img src="photos/${p}.jpg" alt=""></span>` : `<span class="av" style="background:${c || "hsl(" + [...n].reduce((a, x) => a + x.charCodeAt(0) * 7, 0) % 360 + " 38% 42%)"}">${esc(n.replace(/[^\p{L}\d]/gu, "")[0] || "?").toUpperCase()}</span>`;
const barre = (t, sous, g = "", d = "") => `<div class="app">${V.length > 1 ? `<button data-ret aria-label="${m_("retour")}">${ic(I.ret)}</button>` : ""}${g}<div><h2>${t}</h2>${sous ? `<small>${sous}</small>` : ""}</div>${d}</div>`;
const btnPin = (t, s) => `<button data-pin="${esc(t)}" data-src="${esc(s)}" class="${epingle(t, s) ? "on" : ""}">${m_(epingle(t, s) ? "garde" : "garder")}</button>`;
const verrou = (id, aide) => `<div class="sai">${ic(I.cad, "gros")}<p>${esc(aide)}</p><input id="cv" autocomplete="off" autocapitalize="off" placeholder="${m_("code")}" aria-label="${m_("code")}"><button class="b" data-deverr="${id}">${m_("ouvrir")}</button></div>`;
const ligne = (t, s, h) => `<button class="li" data-pin="${esc(t)}" data-src="${esc(s)}">${h}${epingle(t, s) ? `<em>${m_("garde2")}</em>` : ""}</button>`;
const trad = x => x ? `<button class="tr" data-tr>${m_("trad")}</button><p class="tx" hidden style="font-style:italic;padding-top:0">${esc(x)}</p>` : "";
const quand = d => { const x = net(d).match(/(\d+)\s*([a-z]+)/) || [0, 0, ''], h = d.match(/(\d\d):(\d\d)/); return [['janv', 'ene'], ['fev', 'feb'], ['mars', 'mar'], ['avr', 'abr'], ['mai', 'may'], ['juin', 'jun'], ['juil', 'jul'], ['aout', 'ago'], ['sept'], ['oct'], ['nov'], ['dec', 'dic']].findIndex(m => m.some(k => x[2].startsWith(k))) * 31 + +x[1] + (h ? (+h[1] * 60 + +h[2]) / 1500 : 0) };
const onde = n => `<span class="onde" aria-hidden="true">${Array.from({ length: 34 }, (_, i) => `<i style="height:${14 + Math.abs(Math.sin(i * 1.7 + n * 2.3) * Math.cos(i * .6 + n)) * 86}%"></i>`).join("")}</span>`;

const VUES = {
  sms(id) {
    if (!id) return barre(m_("sms"), "", "", ic(I.loupe) + ic(I.pts)) + A.sms.map(s => { const l = s.m.filter(m => m[0] !== "d" && msgVis(m)).pop(), n = E.news["sms/" + s.id]; return `<button class="li c" data-va="sms/${s.id}">${av(s.nom, s.c, s.av)}<span><b>${esc(s.nom)}</b><small>${l[0] === "m" ? "✓✓ " : ""}${esc(l[2])}</small></span><span class="dr ${n ? "n" : ""}">${l[1]}${n ? "<i>1</i>" : ""}</span></button>` }).join("");
    const s = A.sms.find(s => s.id === id), l = s.m.filter(msgVis);
    return `<div class="conv">${barre(esc(s.nom), m_("vu"), av(s.nom, s.c, s.av), ic(I.vid) + ic(I.tel))}<div class="fil"><span class="jr astuce">${m_("touchez")}</span>` + l.map((m, i) => m[0] === "d" ? `<span class="jr">${esc(m[1])}</span>` : `<button class="bu ${m[0]} ${!l[i - 1] || l[i - 1][0] !== m[0] ? "pr" : ""} ${epingle(m[2], s.nom + ", " + m[1]) ? "pin" : ""}" data-pin="${esc(m[2])}" data-src="${esc(s.nom + ", " + m[1])}">${esc(m[2])}<small>${m[1]}${m[0] === "m" ? ' <b class="lu">✓✓</b>' : ""}</small></button>` + (m[3] && m[3].tr ? `<button class="tr ${m[0]}" data-trb="${esc(m[3].tr)}">${m_("trad")}</button>` : "")).join("") + `</div><div class="ecrire" aria-hidden="true"><span>${m_("msg")}</span>${ic(I.env)}</div></div>`;
  },
  photos(i) {
    const f = p => `<button data-va="photos/${A.photos.indexOf(p)}" aria-label="${esc(p.t)}">${SCENES[p.s]()}</button>`;
    if (i === undefined) return barre(m_("photos"), "", "", ic(I.loupe) + ic(I.pts)) + `<div class="gr">${A.photos.filter(p => !p.cache).map(f).join("")}</div>` + (A.coffre ? `<h3 class="st">${ic(I.cad)}${m_("album")}</h3>` + (E.ouvert.coffre ? `<div class="gr">${A.photos.filter(p => p.cache).map(f).join("")}</div>` : verrou("coffre", A.coffreAide)) : "");
    const p = A.photos[i]; return `<div class="noir">${barre(esc(p.d), "", "", ic(I.pts))}<button class="gd" data-zoom>${SCENES[p.s]()}</button><p class="tx">${esc(p.t)}</p><div class="act"><button data-zoomb>${m_("zoom")}</button>${btnPin(p.t, m_("photo") + ", " + p.d)}</div></div>`;
  },
  mails(i) {
    if (i === undefined) return barre(m_("recus"), "", "", ic(I.loupe)) + A.mails.map((m, i) => [m, i]).sort((x, y) => A.v3 ? quand(x[0].d) - quand(y[0].d) : 0).map(([m, i]) => vis(m) ? `<button class="li c ${E.news["mails/" + i] ? "gras" : ""}" data-va="mails/${i}">${av(m.de)}<span><b>${esc(m.de)}</b><i>${esc(m.o)}</i><small>${m.verrou && !E.ouvert["mails" + i] ? m_("verr") : esc(m.t.split("\n").filter(Boolean)[0])}</small></span><span class="dr ${E.news["mails/" + i] ? "n" : ""}">${esc(m.d.split(",")[0])}${E.news["mails/" + i] ? "<i>1</i>" : ""}</span></button>` : "").reverse().join("");
    const m = A.mails[i], t = barre("", "", "", ic(I.pts)) + `<h2 class="obj">${esc(m.o)}</h2><div class="exp">${av(m.de)}<span><b>${esc(m.de)}</b><small>${m_("amoi")}</small></span><small>${esc(m.d)}</small></div>`;
    if (m.verrou && !E.ouvert["mails" + i]) return t + verrou("mails" + i, m.vaide);
    return t + `<p class="tx">${esc(m.t)}</p>${trad(m.tr)}<div class="act">${btnPin(m.o, m_("mails") + ", " + m.de)}</div>`;
  },
  notes(i) {
    if (i === undefined) return barre(m_("notes"), A.notes.length + " " + m_("notes").toLowerCase(), "", ic(I.loupe)) + `<div class="cartes">${A.notes.map((n, i) => `<button data-va="notes/${i}"><b>${esc(n.t)}</b>${n.verrou && !E.ouvert["n" + i] ? ic(I.cad, "gros") + `<small>${m_("verr")}</small>` : `<small>${esc(n.x)}</small>`}</button>`).join("")}</div>`;
    const n = A.notes[i]; return `<div class="papier">${barre(esc(n.t), "", "", ic(I.pts))}` + (n.verrou && !E.ouvert["n" + i] ? verrou("n" + i, n.aide) : `<p class="tx">${esc(n.x)}</p><div class="act">${btnPin(n.t, m_("note"))}</div>`) + "</div>";
  },
  agenda: () => barre(m_("agenda"), "", "", ic(I.loupe)) + `<div class="ag">${A.agenda.map((a, i) => `<div><b>${esc(a[0])}</b>${ligne(a[1], m_("agenda") + ", " + a[0], `<span>${esc(a[1])}</span>`)}</div>`).join("")}</div>`,
  appels: () => barre(m_("appels"), "", "", ic(I.loupe) + ic(I.pts)) + A.appels.map(a => { const x = net(a[1]), man = /manque|perdida|sin respuesta|sans reponse|refuse/.test(x), s = A.sms.find(s => a[0].startsWith(s.nom)); return ligne(a[0] + ", " + a[1], m_("appels") + ", " + a[2], `${av(a[0], s && s.c, s && s.av)}<span><b class="${man ? "rg" : ""}">${esc(a[0])}</b><small>${ic(man ? I.man : /sortant|saliente/.test(x) ? I.sor : I.ent, "pt2 " + (man ? "rg" : "vt"))}${esc(a[1])}</small></span><span class="dr">${esc(a[2])}</span>`) }).join(""),
  memos(i) {
    if (i === undefined) return barre(m_("memos"), "", "", ic(I.pts)) + A.memos.map((m, i) => `<button class="li" data-va="memos/${i}"><span><b>${esc(m.t)}</b><small>${esc(m.d)}</small>${onde(i)}</span></button>`).join("");
    const m = A.memos[i]; return `${barre(esc(m.t), esc(m.d))}<div class="lecteur">${onde(+i)}<button data-lire="${i}" class="on" aria-label="${m_("ecouter")}">${ic("M8 5l11 7-11 7z")}</button><b>${m_("ecouter")}</b></div><div class="act"><button data-tout="${i}">${m_("lire")}</button>${btnPin(m.t, (A.es ? "Audio, " : "Mémo, ") + m.d)}</div><div id="lignes"></div>`;
  },
  carte(i) {
    const c = A.carte, r = c.p.map(p => p[0] * 4 + " " + p[1] * 3);
    return `<div class="plan"><svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="#e9e6df"/><path d="M0 0h150q30 60-20 110T0 150z" fill="#cfe3c0"/><path d="M400 300H230q20-50 80-60t90-60z" fill="#a9d0ea"/><path d="M290 0h110v70q-60 20-110-10z" fill="#d6e8c8"/><g stroke="#fff" fill="none"><path d="M-10 210Q120 170 200 190T410 120" stroke-width="13"/><path d="M90 -10Q130 120 110 310M260 -10Q230 130 270 310" stroke-width="9"/><path d="M-10 70Q150 90 410 40M20 310Q60 200-10 120M180 310L170 190M330 -10L350 130" stroke-width="5"/></g><path d="M-10 210Q120 170 200 190T410 120" stroke="#f6d58a" stroke-width="7" fill="none"/></svg>${c.p.map((p, j) => `<button style="left:${p[0]}%;top:${p[1]}%" class="${i == j ? "on" : ""}" data-lieu="${j}" aria-label="${esc(p[2])}">${ic(I.loc)}</button>`).join("")}</div><div class="feuille"><p class="tx"><b>${esc(c.info)}</b></p>` + c.p.map((p, j) => `<button class="li ${i == j ? "sel" : ""}" data-pin="${esc(p[2] + " : " + p[3])}" data-src="${m_("carte")}">${ic(I.loc, "vt")}<span><b>${esc(p[2])}</b><small>${esc(p[3])}</small></span>${epingle(p[2] + " : " + p[3], m_("carte")) ? `<em>${m_("garde2")}</em>` : ""}</button>`).join("") + "</div>";
  },
  banque: () => barre(m_("banque"), "", "", ic(I.pts)) + `<div class="cb"><span>${esc(A.nom)}</span><b>•••• •••• •••• ${4000 + A.nom.length * 137}</b></div><h3 class="st">${m_("oper")}</h3>` + A.banque.map(b => ligne(b[1] + ", " + b[2], m_("banque") + ", " + b[0], `${av(b[1])}<span><b>${esc(b[1])}</b><small>${esc(b[0])}</small></span><b class="${b[2][0] === "+" ? "vt" : ""} mt">${esc(b[2])}</b>`)).join(""),
  cercle: () => barre('<span class="logo">Cercle</span>'.replace("Cercle", m_("cercle")), "", "", ic(I.coeur) + ic(I.env)) + A.cercle.map(p => { const k = A.sms.find(s => net(s.nom).includes(net(p.n).split(/[ .]/)[0])); return `<article class="post"><div class="exp">${av(p.n, k && k.c, k && k.av)}<span><b>${esc(p.n)}</b><small>${esc(p.d)}</small></span>${ic(I.pts)}</div>${p.s ? `<button class="gd" data-zoom>${SCENES[p.s]()}</button>` : ""}<div class="ico">${ic(I.coeur)}${ic(I.bul)}${ic(I.env)}</div><p class="tx"><b>${esc(p.n)}</b> ${esc(p.t)}</p>${trad(p.tr)}${(p.c || []).map(c => { const j = c.indexOf(" : "); return `<p class="tx com">${j > 0 ? `<b>${esc(c.slice(0, j))}</b> ${esc(c.slice(j + 3))}` : esc(c)}</p>` }).join("")}<div class="act">${btnPin(p.t, m_("cercle") + ", " + p.n + ", " + p.d)}</div></article>` }).join(""),
  corbeille: () => barre(m_("corbeille"), "", "", ic(I.pts)) + (vis(A.corbeille) ? A.corbeille.l.map(c => `<div class="rec"><b>${esc(c[0])}</b><small>${esc(c[1])}</small><p>${esc(c[2])}</p><div class="act">${btnPin(c[2], c[0])}</div></div>`).join("") : `<div class="sai">${ic(APPS.corbeille[2], "gros")}<p>${m_("labo")}</p></div>`)
};
const papierPeint = () => A.ecran ? `url(photos/${A.ecran}.jpg) center/cover` : `radial-gradient(120% 80% at 20% 0,color-mix(in srgb,${A.tint} 70%,#fff),transparent 60%),linear-gradient(160deg,${A.tint},#0c1719)`;
function tel(garderPos) {
  clearTimeout(minuteur); const v = $("vue"), y = v.scrollTop, ec = $("ecran"), nu = !E.ouvert.tel || !V.length; $("retour").hidden = !E.ouvert.tel;
  ec.className = nu ? "fp" : (V[V.length - 1] || "").startsWith("photos/") ? "sombre" : ""; ec.style.background = nu ? papierPeint() : "";
  if (!E.ouvert.tel) {
    v.innerHTML = `<div class="verrou"><div class="h">${A.heure}</div><div class="j">${esc(A.jour)}</div>${clavier ? `<div class="pts" id="pts">${[...A.code].map((_, i) => `<i class="${i < saisie.length ? "p" : ""}"></i>`).join("")}</div><div class="mini">${SCENES[A.fond]()}</div><div class="pave">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "←"].map(k => k === "" ? "<span></span>" : `<button data-k="${k}" ${k === "←" ? 'class="ef" aria-label="Effacer"' : ""}>${k}</button>`).join("")}</div>` : `<div class="cadre">${SCENES[A.fond]()}</div>` + A.notifs.map(n => `<div class="n">${av(n[0])}<span><b>${esc(n[0])}</b>${esc(n[1])}</span></div>`).join("")}<button class="dv" data-clav>${m_(clavier ? "notifs" : "entrer")}</button></div>`;
    v.scrollTop = garderPos ? y : 0; return;
  }
  if (!V.length) {
    const un = ([k, a]) => `<button data-va="${k}" class="${Object.keys(E.news).some(n => n.split("/")[0] === k) ? "pt" : ""}"><i style="background:linear-gradient(160deg,color-mix(in srgb,${a[1]} 72%,#fff),${a[1]} 65%)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${a[2]}"/></svg></i><span>${m_(k)}</span></button>`, L = Object.entries(APPS), D = ["appels", "sms", "photos", "mails"];
    v.innerHTML = `<div class="bureau"><div class="wid"><b>${A.heure}</b><span>${esc(A.jour)}</span></div><div class="accueil">${L.filter(x => !D.includes(x[0])).map(un).join("")}</div><div class="accueil dock">${D.map(k => un([k, APPS[k]])).join("")}</div></div>`;
  }
  else { const [k, id] = V[V.length - 1].split("/"); const va = A.verrous && A.verrous[k]; v.innerHTML = va && !E.ouvert["app" + k] ? barre(m_(k)) + verrou("app" + k, va.aide) : VUES[k](id); const cle = id === undefined && (k === "sms" || k === "mails") ? null : V[V.length - 1]; if (cle && E.news[cle]) { delete E.news[cle]; garder() } }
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
const melange = q => q.ordre.map((t, i) => [([...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7)), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
function carnet(haut) {
  const c = $("carnet"), Q = A.questions, q = Q[E.n], y = c.scrollTop;
  let h = `<div class="jauge" aria-label="${E.n} sur ${Q.length}">${Q.map((_, i) => `<i class="${i < E.n ? "f" : i === E.n ? "o" : ""}"></i>`).join("")}</div>`;
  if (!q) {
    h += `<p class="q">${m_("resolue")}</p><p class="fin">${esc(A.fin)}</p><div class="dm"><b>${esc(A.dernier[0])}</b><br>${esc(A.dernier[1])}</div>${A.faits ? `<h3>${m_("vraiment")}</h3><ol class="faits">${A.faits.map(f => `<li><b>${esc(f[0])}</b>${esc(f[1])}</li>`).join("")}</ol>` : ""}<div class="ra"><button class="b" data-menu>${m_("autre")}</button></div>`;
  } else if (!E.ouvert.tel) h += `<p class="q">${esc(A.nom)}</p><p>${esc(A.dossier)}</p><h3>${m_("codetel")}</h3><p>${esc(A.aideCode)}</p><div class="ra"><button class="b" data-tel>${m_("prendre")}</button><button class="b2" data-codeaide>${m_("seche")}</button></div>` + glos() + (E.ouvert.aide ? `<p class="ind">${m_("codeest")} ${A.code}.</p>` : "");
  else {
    h += `<p class="q">${esc(q.q)}</p>`;
    if (q.o) h += `<div class="ch">${q.o.map((o, i) => `<button data-ch="${i}" class="${choix.includes(i) ? "s" : ""} ${E.ko.includes(i) ? "ko" : ""}" aria-pressed="${choix.includes(i)}">${esc(o)}</button>`).join("")}</div>`;
    else if (q.ordre) h += `<p style="margin-bottom:10px">${m_("ordre")}</p><div class="ch">${melange(q).map(i => `<button data-ch="${i}" class="${choix.includes(i) ? "s" : ""}"><b class="nb">${choix.includes(i) ? choix.indexOf(i) + 1 : "·"}</b>${esc(q.ordre[i])}</button>`).join("")}</div>`;
    else if (q.p) h += E.pins.length < 3 ? `<p>${m_("peu")}</p>` : `<div class="ch">${E.pins.map((p, i) => `<button data-ch="${i}" class="${choix.includes(i) ? "s" : ""}" aria-pressed="${choix.includes(i)}">${esc(p.t.length > 110 ? p.t.slice(0, 110) + "…" : p.t)}<br><small>${esc(p.s)}</small></button>`).join("")}</div>`;
    else h += `<input id="rep" autocomplete="off" ${q.n ? 'inputmode="text"' : ""} placeholder="${esc(q.ex)}" aria-label="${m_("rep")}" autocapitalize="off">`;
    h += `${faux ? `<p class="ko2" role="status">${esc(faux)}</p>` : ""}<div class="ra"><button class="b" data-val>${m_("valider")}</button>${E.ind < q.h.length ? `<button class="b2" data-ind>${m_(E.ind ? "encore" : "un")}</button>` : !q.o && !q.p && !q.ordre && !E.sol ? `<button class="b2" data-sol>${m_("voir")}</button>` : ""}</div>` + q.h.slice(0, E.ind).map(t => `<p class="ind">${esc(t)}</p>`).join("") + (E.sol ? `<p class="ind"><b>${m_("reponse")}</b> ${esc(q.r[0].toUpperCase())}</p>` : "");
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
  } else if (q.ordre) {
    bon = choix.length === q.ordre.length && choix.every((x, i) => x === i); if (!bon) { faux = choix.length < q.ordre.length ? m_("ordre") : m_("ordrefaux"); if (choix.length === q.ordre.length) choix = [] }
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
  if (!bon) { garder(); return carnet() }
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
  else if (b.id === "bret" || "ret" in d) { V.pop(); tel() } else if (b.id === "bacc") { V = []; tel() }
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
  else if (d.ch !== undefined) { const i = +d.ch, q = A.questions[E.n], multi = q.p || Array.isArray(q.r); faux = ""; if (E.ko.includes(i)) return; if (q.ordre) { if (choix.includes(i)) choix = choix.slice(0, choix.indexOf(i)); else choix.push(i) } else if (multi) { if (choix.includes(i)) choix = choix.filter(x => x !== i); else if (choix.length < 3) choix.push(i); else faux = m_("max") } else choix = [i]; carnet() }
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
