/* Version 3, seconde partie. */
AFFAIRES.push(
{
  id: "vigne", neuf: 1, v3: 1, titre: "Le sang de la vigne", lieu: "Domaine de Vaucreux, Bourgogne", niveau: "Expert", type: "Meurtre", nom: "Hubert Delmas", tint: "#5a2230",
  jour: "Dimanche 11 octobre", heure: "09:45", fond: "d_etiquette", ecran: "vignes",
  resume: "Le soir du repas de vendanges, le patriarche descend à la cave. La porte se referme sur lui.",
  dossier: "Hubert Delmas, 71 ans, propriétaire du domaine de Vaucreux, est mort dans sa cave samedi soir. Pendant que le vin fermente, l'air y devient irrespirable si la ventilation s'arrête. Elle s'est arrêtée. Les gendarmes parlent d'un accident. Mais la porte était bloquée de l'extérieur. À table, ce soir-là : sa fille Mathilde, son fils Côme, son intendante Solange, son maître de chai Paulo et le négociant Victor Renaud.",
  code: "1978", aideCode: "Solange : « Son meilleur millésime. L'année de la vendange, attention, pas celle de la mise en bouteille. »",
  notifs: [["Solange", "Monsieur, votre café refroidit"], ["Cave connectée", "Alerte ventilation, samedi. 1 message"]],
  verrous: { banque: { code: "2700", aide: "Le prix du domaine, en milliers d'euros, d'après l'expert" } },
  sms: [
    { id: "mathilde", nom: "Mathilde", av: "a_fleur4", m: [
      ["d", "Mercredi 7 octobre"], ["e", "12:00", "Papa, pour mes 43 ans tu m'as offert une caisse. Pour mes 44, offre-moi la vérité : tu vends ou tu ne vends pas ?"], ["m", "12:40", "Je ne vends pas. Je répare"], ["e", "12:41", "Réparer quoi ?"],
      ["d", "Dimanche 11 octobre"], ["e", "09:10", "J'ai pris le train de 22:10 hier, je n'ai appris qu'en arrivant. J'aurais dû rester"]] },
    { id: "come", nom: "Côme", av: "a_moto3", m: [
      ["d", "Jeudi 8 octobre"], ["e", "18:00", "J'ai 39 ans papa, j'en ai marre de demander la permission. Laisse-moi gérer les ventes"], ["m", "18:20", "J'ai vu comment tu les gères, les ventes"], ["e", "18:21", "Ça veut dire quoi ?"], ["m", "18:22", "Ça veut dire qu'on en parlera après les vendanges, devant tout le monde"],
      ["d", "Dimanche 11 octobre"], ["e", "08:30", "Je suis allé me coucher à 23 h, avec un mal de tête terrible. Je n'ai rien entendu. Pauvre papa"]] },
    { id: "solange", nom: "Solange", av: "a_chat1", m: [
      ["d", "Vendredi 9 octobre"], ["e", "09:00", "Votre notaire a appelé. Il demande si vous êtes bien sûr"], ["m", "09:10", "On n'est jamais sûr. Mais je suis décidé"],
      ["d", "Samedi 10 octobre"], ["e", "17:00", "Table pour six ce soir. J'ai mis Paulo à côté de vous, comme demandé. Monsieur Côme n'a pas aimé"]] },
    { id: "paulo", nom: "Paulo (maître de chai)", av: "a_chien1", m: [
      ["d", "Vendredi 2 octobre"], ["e", "07:00", "Patron, la ventilation tient bon. Si elle s'arrête, il faut 35 minutes pour que l'air devienne mortel. J'ai vérifié deux fois"], ["m", "07:15", "Tu vérifies toujours deux fois. Ta mère faisait pareil"], ["e", "07:16", "Vous avez connu ma mère ?"], ["m", "07:40", "Il y a 47 ans, oui. On en parlera"],
      ["d", "Samedi 10 octobre"], ["e", "22:50", "Je rentre au village, bonne nuit patron. J'ai pas compris votre toast, mais merci"]] },
    { id: "victor", nom: "Victor Renaud (négociant)", av: "a_verre", m: [
      ["d", "Lundi 5 octobre"], ["m", "10:00", "Un client de Hong Kong m'envoie la photo d'une de mes bouteilles. Je ne l'ai jamais produite"], ["e", "10:30", "Les contrefaçons, mon ami, c'est la rançon de la gloire"], ["m", "10:31", "Le bouchon est de chez vous, Victor"], ["e", "10:50", "Demandez donc à qui je les livre. Ouvrez l'œil : sur ses commandes, il signe en bouchons"]] }
  ],
  photos: [
    { s: "vignes", t: "Les côtes de Vaucreux, dernier jour", d: "9 octobre 2026, 17:30" },
    { s: "d_etiquette", t: "Le plus grand", d: "3 mars 2026" },
    { s: "cave", t: "Ma cathédrale", d: "14 septembre 2026, 08:00" },
    { s: "horloge", t: "L'horloge électrique de la cave, photo des gendarmes", d: "11 octobre 2026, 07:20" },
    { s: "d_bouchons", t: "Les bouchons du dernier carton de Victor. Numérotés ?", d: "6 octobre 2026, 15:02" },
    { s: "bouteilles", t: "Le caveau. Il en manque, ou il y en a trop ?", d: "6 octobre 2026, 15:20" },
    { s: "portail", t: "Le portail, enfin repeint", d: "1 octobre 2026" }
  ],
  mails: [
    { de: "Cabinet d'expertise Lemoine", o: "Valeur du domaine", d: "28 sept.", t: "Monsieur Delmas,\n\nNous estimons le domaine de Vaucreux à 2 700 000 €, bâtiments compris." },
    { de: "Maître Aubin, notaire", o: "Votre testament actuel (2015)", d: "1 oct.", t: "Pour mémoire, vos dispositions de 2015 :\n\n- la moitié du domaine à Mathilde\n- un tiers à Côme\n- le reste à Solange Petit\n\nLe nouveau texte que vous m'avez envoyé annule celui-ci. Il sera signé le lundi 12 octobre à 10 h." },
    { de: "Laboratoire Génétix", o: "Résultat confidentiel", d: "30 sept.", verrou: "patience", vaide: "Protégé par votre mot secret : « avec elle, tout vient à point », en huit lettres", t: "Échantillon 1 : H. Delmas\nÉchantillon 2 : mégot fourni par vos soins, étiqueté « P. »\n\nConclusion : M. Delmas est le père biologique de l'échantillon 2, à 99,98 %." },
    { de: "Cave connectée", o: "Rapport de samedi", d: "11 oct., 00:45", t: "Coupure du tableau électrique de la cave.\nCommande manuelle, code personnel se terminant par 7.\n\nVentilation et horloge arrêtées au même instant.\n\nRappel : le code de chaque membre de la famille est son année de naissance." },
    { de: "Portail automatique", o: "Journal du samedi 10", d: "11 oct.", t: "22:05 : sortie, télécommande 2\n22:51 : sortie, télécommande 4\n23:20 : sortie, visiteur\n\nAucun autre passage jusqu'à 7:00.\n\nTélécommandes : 1 Hubert, 2 Mathilde, 3 Côme, 4 Paulo." },
    { de: "Imprimerie Boisseau", o: "Vos étiquettes", d: "2 oct.", t: "Bonjour monsieur Delmas fils,\n\nVos trois commandes sont prêtes : 240, 360 et 480 étiquettes « Grand cru ».\n\nComme demandé, la facture n'est pas envoyée à votre père. (Envoyé par erreur à hubert@vaucreux)" }
  ],
  notes: [
    { t: "Toast de samedi", x: "« À ceux qui portent mon nom, et à celui qui aurait dû. »\n\nRegarder Paulo. Voir s'il comprend." },
    { t: "Devinette pour mes petits-enfants", x: "Elle est tout en blanc, elle attend au fond, et l'on ne la goûte qu'une fois. C'est elle qui garde mes papiers.\n\n(Indice : c'est un tonneau. Je leur ai tous donné un nom.)" },
    { t: "Part des anges", x: "Un fût neuf contient 225 litres. Chaque année, 4 litres s'envolent. On dit que les anges les boivent.\n\nLe cadenas de chaque fût porte le nombre de litres qui restent." },
    { t: "Nouveau testament", verrou: "1409", aide: "Le premier jour des vendanges, jour et mois", x: "Je laisse le domaine à mes trois enfants, à parts égales.\n\nOui, trois. Mathilde, Côme, et celui que je n'ai jamais eu le courage de reconnaître : Paulo.\n\nMais si Côme continue ses affaires avec Renaud, sa part ira aux deux autres." }
  ],
  agenda: [["14 sept.", "Premier jour des vendanges !"], ["Mar. 6", "Vérifier le caveau"], ["Sam. 10", "Repas de vendanges, 19:30"], ["Lun. 12", "Notaire, 10 h. Signer"], ["Lun. 12", "14 h : tout dire à Côme"]],
  appels: [["Maître Aubin", "sortant, 11 min", "Ven. 16:00"], ["Côme", "entrant, 2 min", "Sam. 23:38"], ["Solange", "entrant, manqué", "Dim. 07:05"], ["Imprimerie Boisseau", "sortant, 4 min", "Ven. 10:15"]],
  memos: [
    { t: "Pour Paulo", d: "Vendredi 9 octobre, 21:10", l: [["", "Hubert : Paulo, mon garçon… Non. Trop tôt."], ["", "Ta mère s'appelait Rosa. Elle faisait les vendanges. J'avais vingt-quatre ans et j'ai été lâche. Voilà. C'est ça que je dois te dire."]] },
    { t: "Cave, samedi", d: "Samedi 10 octobre, 23:52", l: [["", "Hubert : J'arrive, j'arrive. C'est cette cuve qui fait du bruit ?"], ["", "Une voix, derrière la porte : Oui, papa. Va voir au fond."], ["porte", "[la porte claque, une barre]"], ["", "Hubert : …La lumière. Eh ! La lumière !"]] }
  ],
  carte: { info: "Le téléphone a été retrouvé au fond de la cave.", p: [[36, 40, "Maison", "Six chambres, salle à manger."], [58, 58, "La cave", "Trois fûts au fond : La Veuve (chêne noir), La Mariée (peinte en blanc, 2023), L'Évêque (cerclé de rouge)."], [78, 34, "Caveau", "Bouteilles anciennes."], [22, 78, "Gare de Vaucreux", "Dernier train à 22:10, à 4 minutes du portail."], [80, 80, "Village", "Chez Paulo."]] },
  banque: [["9 oct.", "Notaire Aubin", "-1 200,00 €"], ["5 oct.", "Laboratoire Génétix", "-340,00 €"], ["2 oct.", "Compte joint, retrait de Côme", "-9 000,00 €"], ["4 sept.", "Compte joint, retrait de Côme", "-9 000,00 €"], ["3 août", "Compte joint, retrait de Côme", "-9 000,00 €"]],
  cercle: [
    { n: "Domaine de Vaucreux", d: "10 octobre, 19:45", s: "vignes", t: "Les vendanges sont finies. Merci à tous les bras, et surtout à Paulo.", c: ["Côme D. : Et à la famille, aussi."] },
    { n: "Mathilde D.", d: "10 octobre, 22:18", t: "Train de nuit, vue sur rien. Ce toast de papa était bizarre.", c: ["Léa : bizarre comment ?"] },
    { n: "Maison Renaud", d: "20 septembre", s: "bouteilles", t: "Exportations record vers l'Asie. Le bourgogne n'a pas de frontières !" }
  ],
  corbeille: { a: 8, l: [["Message effacé, de Côme", "Samedi 10 octobre, 23:41", "Papa, il y a un bruit bizarre dans une cuve. Tu devrais descendre voir avant de dormir."]] },
  questions: [
    { q: "À quelle heure l'électricité de la cave a-t-elle été coupée ?", n: 1, r: ["2355", "1155"], ex: "Exemple : 21:15", ok: "23:55. L'horloge électrique s'est arrêtée au même instant.", h: ["Les gendarmes ont photographié l'horloge.", "C'était samedi soir, juste avant minuit."] },
    { q: "Combien aurait touché Solange, l'intendante, avec l'ancien testament ?", n: 1, r: ["450000"], ex: "En euros", ok: "Une moitié, un tiers : il reste un sixième, soit 450 000 €. Le nouveau testament ne lui laisse rien, mais elle l'ignorait.", h: ["Il faut la valeur du domaine et l'ancien testament.", "2 700 000 moins 1 350 000 moins 900 000."] },
    { q: "Le laboratoire a comparé Hubert à un certain « P. ». Que sont-ils l'un pour l'autre ?", r: ["pereetfils", "pere", "fils", "sonfils", "sonpere", "lepereetlefils"], ex: "Un lien de famille", ok: "Père et fils.", h: ["Le résultat est protégé par un mot.", "« Tout vient à point à qui sait attendre » : il faut de la PATIENCE."] },
    { q: "Quel est le prénom de ce fils caché ?", r: ["paulo"], ex: "Un prénom", ok: "Paulo, le maître de chai. Hubert allait tout lui dire.", h: ["Hubert lui a parlé de sa mère.", "Le nouveau testament le confirme : le code est la date du premier jour des vendanges."] },
    { q: "Quelqu'un vend de fausses bouteilles. Les bouchons donnent sa signature. Qui est-ce ?", r: ["come", "comedelmas"], ex: "Un prénom", ok: "3, 15, 13, 5 : C, O, M, E. Côme.", h: ["Victor l'a dit : « il signe en bouchons ».", "A = 1, B = 2, C = 3…"] },
    { q: "Combien de fausses étiquettes a-t-il commandées ?", n: 1, r: ["1080"], ex: "Un nombre", ok: "240 + 360 + 480 = 1 080 faux grands crus.", h: ["Une imprimerie s'est trompée de destinataire.", "Additionnez les trois commandes."] },
    { q: "Combien Côme a-t-il pris sur le compte joint depuis août ?", n: 1, r: ["27000"], ex: "En euros", ok: "27 000 €, trois fois 9 000.", h: ["L'appli Banque est verrouillée par le prix du domaine, en milliers.", "2 700 000 € donne 2700."] },
    { q: "Mathilde est-elle vraiment partie ? À quelle heure sa télécommande a-t-elle ouvert le portail ?", n: 1, r: ["2205", "1005"], ex: "Exemple : 21:15", ok: "22:05, pour le train de 22:10. Paulo est sorti à 22:51 et le négociant à 23:20. Il restait deux personnes : Solange et Côme.", h: ["Le portail tient un journal.", "Chaque télécommande a un numéro."] },
    { q: "Quel code personnel a servi à couper le tableau électrique ?", n: 1, r: ["1987"], ex: "Quatre chiffres", ok: "Se terminant par 7 : né en 1987, 39 ans. C'est le code de Côme.", h: ["Le code est une année de naissance.", "Côme donne son âge dans un message. 2026 moins 39."] },
    { q: "À partir de quelle heure l'air de la cave était-il mortel ?", n: 1, r: ["0030", "030", "30", "1230"], ex: "Exemple : 21:15", ok: "23:55 plus 35 minutes : 0:30.", h: ["Paulo a donné la durée.", "Ajoutez-la à l'heure de la coupure."] },
    { q: "Dans quel tonneau Hubert a-t-il caché ses papiers ?", r: ["lamariee", "mariee"], ex: "Un nom", ok: "La Mariée, toute en blanc, au fond.", h: ["Il a laissé une devinette.", "Les noms des tonneaux sont dans Lieux."] },
    { q: "Quel est le code de son cadenas ?", n: 1, r: ["213"], ex: "En litres", ok: "Fût de 2023, trois ans, 4 litres par an : 225 moins 12 = 213.", h: ["Une note explique la part des anges.", "L'année du fût est dans Lieux. Nous sommes en 2026."] },
    { q: "Remettez la soirée dans l'ordre.", ordre: ["Mathilde passe le portail", "Paulo rentre au village", "Le négociant s'en va", "Côme téléphone à son père", "La porte de la cave claque", "Le courant est coupé"], ok: "22:05, 22:51, 23:20, 23:38, 23:52, 23:55.", h: ["Portail, appels, mémo, horloge.", "Côme disait dormir depuis 23 h."] },
    { q: "Réunissez trois preuves contre Côme : la voix, le tableau, le mobile.", p: [["Cave, samedi", "un bruit bizarre", "Côme, entrant"], ["Rapport de samedi", "L'horloge électrique"], ["Vos étiquettes", "Les bouchons", "Nouveau testament", "retrait de Côme"]], ok: "Le vin est tiré.", h: ["Gardez les preuves depuis le téléphone.", "Le mémo ou l'appel, le rapport de la cave, les étiquettes ou le testament."] }
  ],
  faits: [["Depuis août", "Côme et le négociant Victor Renaud vendent de faux grands crus en Asie : 1 080 étiquettes imprimées en cachette."], ["30 septembre", "Un test confirme ce qu'Hubert savait : Paulo est son fils, né d'une vendangeuse, Rosa."], ["Début octobre", "Hubert découvre la fraude. Il écrit un nouveau testament : trois parts égales, sauf si Côme continue."], ["Samedi, 22:05 à 23:20", "Mathilde, Paulo et Victor quittent le domaine. Solange dort."], ["23:38", "Côme téléphone à son père et parle d'un bruit dans une cuve."], ["23:52", "Hubert descend. Côme bloque la porte avec une barre."], ["23:55", "Avec son code, Côme coupe le tableau. Plus de lumière, plus de ventilation. À 0:30, l'air est mortel."], ["Lundi, 10 h", "Hubert devait signer. Avec sa mort, l'ancien testament restait valable, croyait Côme."]],
  fin: "Dans le tonneau blanc, sous un double fond sec, on trouve le testament. Hubert l'avait écrit et signé à la main, seul, deux jours avant : il est valable, notaire ou pas.\n\nCôme ne touchera rien. Victor Renaud est arrêté à l'aéroport. Mathilde demande à Paulo de rester. Il dit qu'il doit vérifier la ventilation d'abord. Deux fois.",
  dernier: ["Paulo", "J'ai écouté le mémo. Il a dit « mon garçon ». Le millésime 2026 s'appellera Rosa."]
},
{
  id: "litera", neuf: 1, v3: 1, es: 1, titre: "La chica de la litera 6", lieu: "Cartagena de Indias, Colombia", niveau: "Expert, en espagnol", type: "Disparition", nom: "Lola Benítez", tint: "#a8541f",
  jour: "Miércoles 18 de noviembre", heure: "09:20", fond: "hostal", ecran: "calle",
  resume: "Una mochilera española desaparece de su hostal. Su cama está hecha, su mochila sigue allí y nadie ha visto nada.",
  dossier: "Lola Benítez, 26 años, de Granada, viaja sola por Colombia. El martes por la tarde salió del hostal Casa Coral y no volvió. El dueño dice que se fue sin pagar. Pero su mochila sigue debajo de la litera, y su celular apareció dentro de una piña de plástico en el puesto de frutas de su amiga Dayana. « Ella no se fue », dice Dayana. « A ella se la llevaron. »",
  code: "0648", aideCode: "Dayana: « La litera, con dos cifras, y luego el número de la casa. »",
  notifs: [["Casa Coral", "Recuerde: litera 6. Dirección: calle del Coco, 48"], ["Mamá", "Hija, llevo dos días sin saber de ti"]],
  glos: [["parce", "amigo (Colombia)"], ["un tinto", "en Colombia, un café negro"], ["plata", "dinero"], ["lancha", "barco pequeño de motor"], ["guayabo", "resaca"], ["litera", "cama doble, una encima de otra"], ["mochilero", "viajero con mochila"]],
  sms: [
    { id: "dayana", nom: "Dayana 🍍", av: "a_fruta", m: [
      ["d", "Domingo 15 de noviembre"], ["e", "09:00", "¿Amaneciste con guayabo, mi amor? 😂"], ["m", "09:40", "Un poco. Dayana, ¿a cuántos huéspedes les ha « desaparecido » el pasaporte en ese hostal?"], ["e", "09:45", "Uy. A varios. Todos me compran jugo mientras lloran"],
      ["d", "Martes 17 de noviembre"], ["m", "16:50", "Te dejo una cosa en la piña de plástico. No la abras hasta mañana"], ["e", "16:52", "¿Estás bien?"], ["m", "16:53", "Voy a tomarme un tinto con alguien. Un cuarto para las seis. Después te cuento"], ["e", "20:30", "Lola??"]] },
    { id: "mateo", nom: "Mateo (recepción)", av: "a_guitarra", m: [
      ["d", "Lunes 16 de noviembre"], ["e", "23:10", "Parce, deje de preguntar por la caja fuerte. Lo digo por su bien"], ["m", "23:12", "¿Quién tiene la llave, Mateo?"], ["e", "23:15", "Yo solo trabajo aquí. El patrón la lleva colgada del cuello"],
      ["d", "Miércoles 18 de noviembre"], ["e", "08:00", "Señorita, el patrón dice que usted se fue sin pagar. Yo hice su cama. Su mochila la escondí para que no la boten"]] },
    { id: "hernan", nom: "Don Hernán (hostal)", av: "a_hostel", m: [
      ["d", "Viernes 13 de noviembre"], ["e", "10:00", "Señorita Lola, lamento lo de su pasaporte. Yo tengo un contacto que los encuentra. Cuesta 350.000 pesos, como a todos."], ["m", "10:20", "¿A todos? ¿Es que pasa mucho?"], ["e", "10:21", "Es una ciudad con mucho turismo."],
      ["d", "Martes 17 de noviembre"], ["e", "15:30", "Le tengo buenas noticias de su pasaporte. Nos vemos en el café del muelle. Venga sola, mi contacto es tímido."], ["e", "21:40", "La esperé una hora y no vino. Qué falta de respeto. Yo no me moví del hostal en toda la noche."]] },
    { id: "orozco", nom: "Capitán Orozco", av: "a_lancha", m: [
      ["d", "Sábado 14 de noviembre"], ["m", "18:00", "¡Gracias por el paseo, capitán! ¿Cómo se llama su lancha? No me acuerdo"], ["e", "18:30", "Mire la foto, mija, está pintado en el costado. Por ellos trabajo. Son la razón de todo, con mis cinco hijos y mi única mujer"],
      ["d", "Martes 17 de noviembre"], ["e", "18:10", "Señorita, hoy no puedo sacarla. Le alquilé la lancha al patrón de su hostal, dijo que era para llevar una nevera"], ["e", "20:55", "Ya me devolvió la lancha. Qué raro, la nevera pesaba poquito y el piso está lleno de arena blanca"]] },
    { id: "nico", nom: "Nico", av: "a_moto2", m: [
      ["d", "Martes 17 de noviembre"], ["e", "17:00", "Acabo de salir del concierto, son las once de la noche aquí en Madrid. Te echo de menos. Siento lo del otro día"]] }
  ],
  photos: [
    { s: "calle", t: "Mi calle favorita", d: "12 de noviembre de 2026, 08:10" },
    { s: "hostal", t: "Mi litera, abajo a la izquierda", d: "12 de noviembre de 2026, 14:00" },
    { s: "lancha", t: "La lancha del capitán", d: "14 de noviembre de 2026, 17:20" },
    { s: "muelle", t: "El muelle, visto desde el café", d: "17 de noviembre de 2026, 17:41 (cámara de Lola, sincronizada)" },
    { s: "d_cuaderno", t: "El cuaderno de don Hernán. Una raya por pasaporte.", d: "16 de noviembre de 2026, 22:58" },
    { s: "d_recibo", t: "Se le cayó del bolsillo", d: "16 de noviembre de 2026, 23:02", cache: 1 }
  ],
  coffre: "1111", coffreAide: "Clave: día y mes de la fiesta de Cartagena.",
  mails: [
    { de: "Consulado de España", o: "Pasaporte robado", d: "16 nov.", t: "Estimada Lola:\n\nEs usted la tercera española en dos meses que nos escribe desde el mismo hostal. No pague a ningún intermediario. Venga a vernos con todo lo que tenga." },
    { de: "Capitanía del puerto", o: "Salidas del martes 17", d: "18 nov.", t: "Embarcaciones privadas, tarde del martes:\n\n17:10: « La Sirena », pesca\n18:20: « Mis Tres Nietos », un pasajero y una nevera grande. Regreso: 20:50\n19:00: « Bacano II », paseo\n\nDuración normal hasta las islas: 45 minutos." },
    { de: "Aerolínea", o: "Nicolás te envía su reserva", d: "18 nov.", t: "Madrid-Bogotá-Cartagena.\nSalida: jueves 19 de noviembre, 08:00.\nPasajero: Nicolás Rueda.\n\nMensaje: « Voy a buscarte. »" }
  ],
  notes: [
    { t: "Horas", x: "En noviembre, Madrid va seis horas por delante de Cartagena.\nCuando aquí meriendo, allí se acuestan." },
    { t: "Lo que sé", verrou: "platano", aide: "Adivinanza de mi abuela: « Oro parece, plata no es. Quien no lo adivine, bien tonto es. »", x: "Don Hernán roba los pasaportes, los guarda en la caja fuerte y luego cobra por « encontrarlos ».\nLos que no pagan se quedan sin nada. Y sus pasaportes se venden.\n\nTengo la foto de su cuaderno. Mañana voy al consulado.\n\nSi me pasa algo: escuchad mi último audio. Cuatro cosas, cuatro iniciales." },
    { t: "Palabras nuevas", x: "tinto = café solo (¡no es vino!)\nun cuarto para las seis = las seis menos cuarto\nchévere = guay\nparce = colega" }
  ],
  agenda: [["11 nov.", "¡Fiesta de la Independencia de Cartagena! 11 del 11"], ["Sáb. 14", "Paseo en lancha"], ["Mar. 17", "Café del muelle"], ["Mié. 18", "Consulado, 9:00"]],
  appels: [["Don Hernán", "saliente, 1 min", "Mar. 15:35"], ["Mamá", "entrante, perdida (6)", "Mié."], ["Consulado de España", "saliente, 5 min", "Lun. 11:00"], ["Capitán Orozco", "entrante, perdida", "Mar. 21:00"]],
  memos: [
    { t: "Sonidos del mercado", d: "Viernes 13 de noviembre", l: [["", "Dayana: ¡Mango, piña, guayaba, lleve la ñapa!"], ["", "Lola: ¿Qué es la ñapa?"], ["", "Dayana: Lo que te regalo porque me caes bien."]] },
    { t: "Lista de la compra (no)", d: "Martes 17 de noviembre, 16:45", l: [["", "Lola: Por si acaso. Ayer vi un mapa en su despacho, con un edificio marcado."], ["", "Lola: Fresas. Arepas. Ron. Ojalá me equivoque."], ["", "Lola: Fresas, arepas, ron, ojalá. En ese orden."]] }
  ],
  carte: { info: "El celular está en el puesto de Dayana desde el martes a las 16:50.", p: [[30, 44, "Casa Coral", "Calle del Coco, 48."], [44, 62, "Puesto de Dayana", "Frutas y jugos."], [56, 50, "Café del muelle", "Mesas frente a las lanchas."], [82, 30, "Isla Tortuguilla", "Privada. Arena blanca, un faro viejo, una casa sin techo. Nadie vive allí."], [80, 74, "Isla Grande", "Turística. Hoteles, arena gris."]] },
  banque: [["13 nov.", "Retiro en cajero", "-350.000 $"], ["12 nov.", "Casa Coral, 5 noches", "-275.000 $"], ["14 nov.", "Paseo en lancha", "-60.000 $"], ["17 nov.", "Jugo de lulo", "-6.000 $"]],
  cercle: [
    { n: "Casa Coral Hostal", d: "17 de noviembre, 20:15", s: "hostal", t: "¡Noche de música en vivo en la terraza!", c: ["Emma : ¿Y don Hernán? Siempre toca las maracas", "Mateo R. : Hoy no está"] },
    { n: "Mochileros en Cartagena", d: "2 de noviembre", s: "calle", t: "¿A alguien más le han robado el pasaporte en Casa Coral?", c: ["Pierre : a mí, en septiembre", "Anna : a mí también. Pagué y apareció al día siguiente, qué casualidad"] }
  ],
  corbeille: { a: 9, l: [["Mensaje borrado, de Mateo", "Martes 17, 18:32", "Señorita, si lee esto: el patrón salió del muelle con la nevera del bar. La nevera del bar la vaciamos ayer. No sé qué lleva dentro. Perdóneme."]] },
  questions: [
    { q: "¿A qué hora era la cita de Lola?", n: 1, r: ["1745", "545"], ex: "Ejemplo: 21:15", ok: "« Un cuarto para las seis »: las 17:45.", h: ["Se lo dijo a Dayana el martes.", "Es la manera colombiana de decir « las seis menos cuarto »."] },
    { q: "¿Qué iba a tomar, exactamente?", r: ["cafe", "uncafe", "cafenegro", "cafesolo", "uncafenegro", "uncafesolo"], ex: "Una bebida", ok: "Un tinto, en Colombia, es un café. La cita era en el café del muelle.", h: ["Cuidado, no es vino.", "Mira sus palabras nuevas."] },
    { q: "¿Con quién había quedado?", r: ["hernan", "donhernan"], ex: "Un nombre", ok: "Con don Hernán, el dueño. Él dice que ella nunca llegó.", h: ["Alguien le propuso verse en el muelle.", "Mira los mensajes del martes a las 15:30."] },
    { q: "¿Cuántos pasaportes ha apuntado don Hernán en su cuaderno?", n: 1, r: ["17"], ex: "Un número", ok: "Tres grupos de cinco y dos más: 17.", h: ["Lola fotografió una página.", "Cada raya es un pasaporte. La raya que cruza también cuenta."] },
    { q: "Si todos pagaron, ¿cuánta plata ha ganado?", n: 1, r: ["5950000"], ex: "En pesos", ok: "17 por 350.000: 5.950.000 pesos.", h: ["El precio está en un mensaje.", "« Como a todos. » Multiplica."] },
    { q: "Lola cerró una nota con una adivinanza. ¿Cuál es la respuesta?", r: ["platano", "elplatano", "unplatano"], ex: "Una fruta", ok: "« Plata no es »: ¡plátano!", h: ["Lee la adivinanza en voz alta.", "« Oro parece, plá-ta-no es. »"] },
    { q: "Nico escribió desde Madrid a las 17:00, hora de Cartagena. ¿Qué hora era allí?", n: 1, r: ["2300", "1100"], ex: "Ejemplo: 21:15", ok: "Las 23:00, como él dijo. Nico no miente y estaba muy lejos.", h: ["Lola apuntó la diferencia de horas.", "Seis horas más."] },
    { q: "¿Cómo se llama la lancha que usó don Hernán?", r: ["mistresnietos", "tresnietos"], ex: "Tres palabras", ok: "« Mis Tres Nietos », la del capitán Orozco.", h: ["El nombre está pintado en el costado.", "Agranda la foto de la lancha."] },
    { q: "¿A qué hora llegó la lancha a la isla?", n: 1, r: ["1905", "705"], ex: "Ejemplo: 21:15", ok: "Salió a las 18:20 y tardó 45 minutos: las 19:05. La papelera acaba de abrirse.", h: ["La capitanía apunta todas las salidas.", "Suma la duración normal del viaje."] },
    { q: "¿A qué isla fue?", r: ["tortuguilla", "islatortuguilla", "latortuguilla"], ex: "Un nombre", ok: "Isla Tortuguilla: el recibo de gasolina, la arena blanca del capitán.", h: ["El recibo está en el álbum oculto. La clave es el día de la fiesta: 1111.", "El capitán encontró arena en su lancha. ¿De qué color?"] },
    { q: "En su último audio, Lola dejó una palabra escondida. ¿Cuál?", r: ["faro", "elfaro"], ex: "Cuatro letras", ok: "Fresas, Arepas, Ron, Ojalá: FARO.", h: ["« Cuatro cosas, cuatro iniciales. »", "Escucha la lista de la compra."] },
    { q: "La puerta tiene el candado de la lancha. El capitán lo abre siempre igual: nietos, hijos, mujer. ¿Qué código es?", n: 1, r: ["351"], ex: "Tres cifras", ok: "Tres nietos, cinco hijos, una sola mujer: 351.", h: ["Lo cuenta en un mensaje del sábado.", "Y el nombre de su lancha ayuda."] },
    { q: "Ordena la tarde del martes.", ordre: ["Lola esconde el celular", "Llega al café del muelle", "Sale la lancha con la nevera", "Mateo escribe y borra un mensaje", "La lancha llega a la isla", "El capitán encuentra arena blanca"], ok: "16:50, 17:41, 18:20, 18:32, 19:05, 20:55.", h: ["Cada hecho tiene una hora.", "Mensajes, fotos, capitanía, papelera."] },
    { q: "Reúne tres pruebas contra don Hernán: los pasaportes, la mentira y la lancha.", p: [["El cuaderno de don Hernán", "Lo que sé", "Pasaporte robado"], ["Yo no me moví del hostal", "Noche de música en vivo"], ["Salidas del martes", "Le alquilé la lancha", "La nevera del bar", "Se le cayó del bolsillo"]], ok: "La policía turística ya está en el muelle.", h: ["Guarda las pruebas desde el teléfono.", "El cuaderno, su mensaje de las 21:40 o la fiesta, la capitanía o el capitán."] }
  ],
  faits: [["Desde septiembre", "Don Hernán roba los pasaportes de sus huéspedes y luego cobra 350.000 pesos por « encontrarlos ». Los que nadie reclama, los vende."], ["Lunes, 22:58", "Lola entra en su despacho y fotografía el cuaderno. Mateo la ve y no dice nada."], ["Martes, 15:30", "Hernán lo descubre. La cita en el café del muelle es una trampa."], ["16:50", "Lola sospecha. Esconde el celular en la piña de Dayana y graba un audio con una palabra secreta."], ["18:20", "Hernán la duerme con algo en el café, la mete en la nevera vacía y la saca en la lancha del capitán, que no sabe nada."], ["19:05", "La encierra en el faro de la isla Tortuguilla. Vuelve a las 20:50 y escribe que « no se movió del hostal »."]],
  fin: "El capitán Orozco no espera a la policía. Llega a la isla con sus tres nietos, un cortafríos que no necesita y mucha rabia. Lola está en lo alto del faro, haciendo señales con el espejo de su neceser.\n\nEn la caja fuerte aparecen diecisiete pasaportes. Mateo declara todo. Casa Coral tiene ahora un cartel nuevo: « Administra: Dayana ».",
  dernier: ["Lola", "¡Estoy bien! Quemada, con hambre y con pasaporte. El capitán dice que ahora tiene cuatro nietos."]
},
{
  id: "corvo", neuf: 1, v3: 1, es: 1, titre: "La noche del Santa Comba", lieu: "Costa da Morte, Galicia", niveau: "Expert, en espagnol", type: "Meurtre", nom: "Dolores Castro", tint: "#34474f",
  jour: "Viernes 30 de octubre", heure: "10:15", fond: "ajedrez", ecran: "faro",
  resume: "La antigua farera aparece muerta al pie de su faro. Guardaba un secreto desde hacía treinta y siete años.",
  dossier: "Dolores Castro, 68 años, fue la última farera del cabo Corvo. Anoche, con una niebla cerrada, cayó desde lo alto del faro. Alguien estaba con ella: dos tazas en la mesa. Dolores iba a publicar un libro sobre el naufragio del Santa Comba. Su sobrino necesita dinero, el cura no quiere hablar, un marinero salió al mar en plena noche, y la alcaldesa pide « respeto ». Uno de ellos la empujó.",
  code: "6416", aideCode: "El padre Anxo: « Las casillas del tablero, y los peones antes de empezar. Era su broma. »",
  notifs: [["Padre Anxo", "Dolores, te toca mover a ti"], ["Editorial Mareas", "¡Mañana sale a imprenta!"]],
  glos: [["farero, farera", "persona que cuida un faro"], ["naufragio", "cuando se hunde un barco"], ["peldaño", "cada escalón de una escalera"], ["néboa", "en gallego, niebla"], ["matrícula", "número oficial de un barco"], ["pleno", "reunión del ayuntamiento"], ["contrabando", "comercio ilegal"]],
  verrous: { banque: { code: "163", aide: "Los muertos del Santa Comba, más los peldaños de mi faro." } },
  sms: [
    { id: "brais", nom: "Brais (sobrino)", av: "a_rando2", m: [
      ["d", "Lunes 26 de octubre"], ["e", "20:00", "Tía, solo son dos mil. Te los devuelvo en Navidad"], ["m", "20:20", "Llevas tres Navidades devolviéndomelos"],
      ["d", "Jueves 29 de octubre"], ["e", "23:10", "Tía, estoy en casa, mira el reloj del salón: son las diez en punto. No he salido con esta niebla"],
      ["d", "Viernes 30 de octubre"], ["e", "09:30", "Vale, te mentí. Ese reloj lleva parado desde que murió papá. Estaba en el casino. Me da vergüenza hasta escribirlo ahora", { a: 1 }]] },
    { id: "anxo", nom: "Padre Anxo", av: "a_echecs", m: [
      ["d", "Miércoles 28 de octubre"], ["e", "19:00", "Dolores, piensa en las familias antes de publicar. Hay cosas que solo se cuentan en confesión"], ["m", "19:15", "Por eso las cuento yo, que no soy cura"],
      ["d", "Jueves 29 de octubre"], ["m", "20:55", "Mi última partida, padre, por si no la terminamos:\n\nf3, a4, c6, h2, a7, d5, a1\n\nNo mire los números. Solo importan las columnas."], ["e", "21:05", "Eso no es ninguna jugada, Dolores"], ["m", "21:06", "No. Es un lugar."]] },
    { id: "uxia", nom: "Uxía Lema (alcaldesa)", av: "a_puerto", m: [
      ["d", "Martes 27 de octubre"], ["e", "12:00", "Dolores, el pueblo quiere olvidar. Retire ese capítulo y le ponemos su nombre al faro"], ["m", "12:30", "El faro ya tiene nombre, alcaldesa. Y once muertos también"],
      ["d", "Viernes 30 de octubre"], ["e", "08:45", "Una tragedia. Anoche tuve pleno hasta las diez y media, no me enteré de nada hasta hoy. Declararemos un día de luto"]] },
    { id: "suso", nom: "Suso (marinero)", av: "a_bote", m: [
      ["d", "Jueves 29 de octubre"], ["e", "18:00", "Doña Dolores, esta noche hay néboa. No suba usted al faro"], ["m", "18:10", "Subo todas las noches a las nueve y cuarenta y uno, Suso. Llueva o truene"], ["e", "22:40", "Vi una luz arriba y luego nada. Salgo con el barco a mirar por las rocas. Ojalá me equivoque"],
      ["d", "Viernes 30 de octubre"], ["e", "07:00", "La encontré yo, doña Dolores. Perdóneme. Llegué tarde"]] },
    { id: "ines", nom: "Inés Valle (editora)", av: "a_fleur2", m: [
      ["d", "Jueves 29 de octubre"], ["e", "17:00", "Tenemos el libro entero menos el nombre. ¿Quién apagó el faro aquella noche?"], ["m", "17:30", "Mañana se lo digo. Esta noche se lo digo a la cara a quien fue"], ["e", "17:31", "Dolores, no vaya sola"]] }
  ],
  photos: [
    { s: "faro", t: "Mi casa durante treinta años", d: "3 de octubre de 2026, 09:00" },
    { s: "ajedrez", t: "La partida con el padre Anxo", d: "20 de octubre de 2026" },
    { s: "reloj", t: "Foto recibida de Brais", d: "29 de octubre de 2026, 23:10" },
    { s: "barco921", t: "Salida del puerto, enviada por la cofradía", d: "30 de octubre de 2026, 08:00" },
    { s: "d_diario", t: "Mi diario de aquella noche. El nombre está escrito como me enseñó mi padre: al revés.", d: "25 de octubre de 2026" },
    { s: "biblioteca", t: "Mi rincón, con el mapa", d: "12 de octubre de 2026" },
    { s: "pazo", t: "La casa de la alcaldesa. ¿Con qué sueldo?", d: "18 de octubre de 2026" }
  ],
  mails: [
    { de: "Ayuntamiento de Corvo", o: "Acta del pleno del jueves 29", d: "30 oct.", t: "Asistentes: la alcaldesa, seis concejales, un vecino.\n\nSe abre la sesión a las 19:00.\nSe levanta la sesión a las 20:50, por la niebla.\n\nFirmado: el secretario" },
    { de: "Museo del Mar", o: "Datos del naufragio", d: "2 oct.", t: "Estimada Dolores:\n\nEl Santa Comba se hundió hace treinta y siete años, el 14 de diciembre. Murieron once marineros. El informe oficial dice: « El faro funcionaba. Error del capitán. »\n\nUsted siempre dijo lo contrario." },
    { de: "Pulsera de salud", o: "Resumen del jueves", d: "30 oct.", t: "21:41: inicio de subida\nRitmo: 8 peldaños por minuto\nPeldaños subidos: 152\n\nÚltima lectura del pulso: 22:07." },
    { de: "Cofradía de pescadores", o: "Barcos fuera en la noche del 29", d: "30 oct.", verrou: "pescadores", vaide: "Contraseña: « A río revuelto, ganancia de… »", t: "Con la niebla, el puerto cerró a las 21:00.\n\nUn solo barco salió después, a las 22:44: el de Jesús « Suso » Pena. Volvió a las 06:30. Avisó por radio y pidió ayuda para buscar en las rocas.\n\nMotivo: rescate. No lo molesten más." }
  ],
  notes: [
    { t: "Frases para el libro", x: "« El mar no miente. Los informes, sí. »\n« Aquella noche no hubo error del capitán. Hubo una mano en un interruptor. »" },
    { t: "Para quien venga después", x: "El diario verdadero no está en casa. El padre Anxo tiene el lugar.\n\nCuenta las piedras desde la puerta, hacia la izquierda. Tantas como apóstoles. Detrás de esa." },
    { t: "Contrabando", x: "1989. Las lanchas venían de noche y necesitaban oscuridad. Alguien pagó para que el faro se apagara una hora.\n\nYo tenía fiebre. Me sustituyó una chica de veinticinco años que quería ser importante." }
  ],
  agenda: [["Jue. 29", "Mandarle la partida al padre"], ["Jue. 29", "22:00, arriba. Dos tazas"], ["Vie. 30", "Llamar a Inés y darle el nombre"], ["14 dic.", "Flores para los once"]],
  appels: [["Inés Valle", "entrante, perdida (3)", "Jue. 22:30"], ["Uxía Lema", "entrante, 2 min", "Jue. 21:10"], ["Brais", "entrante, perdida", "Jue. 23:12"], ["Padre Anxo", "saliente, 7 min", "Mié. 20:00"]],
  memos: [
    { t: "Cómo suena la niebla", d: "Domingo 18 de octubre", l: [["corne", "[sirena de niebla: dos toques largos]"], ["", "Dolores: La gente cree que la niebla es silencio. Qué va. La niebla habla."]] },
    { t: "Arriba", d: "Jueves 29 de octubre, 22:01", l: [["", "Dolores: Ha venido. Creía que no se atrevería."], ["", "Voz de mujer: Tenía veinticinco años, Dolores. No sabía que venía un barco."], ["", "Dolores: Ellos tampoco sabían que no había faro."], ["", "Voz de mujer: Le he pagado todos los meses, desde entonces. ¿No era bastante?"], ["", "Dolores: Nunca toqué ese dinero. Es de las once familias."], ["porte", "[una taza se rompe]"]] }
  ],
  carte: { info: "El móvil estaba en la mesa del faro.", p: [[74, 24, "Faro de Corvo", "152 peldaños. Muro de piedra, una sola puerta."], [40, 52, "Puerto", "Cofradía de pescadores."], [28, 34, "Ayuntamiento", "A 15 minutos del faro."], [56, 78, "Iglesia", "Casa del padre Anxo."], [16, 70, "Casino de la villa", "Abierto hasta las 3:00."]] },
  banque: [["1 oct.", "Ingreso mensual, U. L.", "+500,00 €"], ["1 sept.", "Ingreso mensual, U. L.", "+500,00 €"], ["Desde enero de 1990", "El mismo ingreso, cada mes, sin faltar uno", "500,00 €"], ["Saldo de esa cuenta", "Nunca se ha tocado", "221.000,00 €"]],
  cercle: [
    { n: "Ayuntamiento de Corvo", d: "14 de diciembre de 2025", s: "puerto", t: "Hoy recordamos a los marineros del Santa Comba.", c: ["Dolores C. : Recordar no es lo mismo que contar la verdad", "Uxía L. : Hoy no, Dolores"] },
    { n: "Casino de la Villa", d: "29 de octubre, 22:05", t: "¡Premio en la mesa 4! Y otra ronda para Brais, que hoy pierde pero sonríe." },
    { n: "Uxía Lema", d: "3 de mayo de 2025", s: "pazo", t: "Cumplo 61. Gracias a mi pueblo por tanto.", c: ["Paz : ¡Y pensar que empezaste cuidando el faro!", "Uxía L. : Solo unas semanas, casi nadie se acuerda"] }
  ],
  corbeille: { a: 9, l: [["Mensaje borrado, de Uxía Lema", "Jueves 29, 21:12", "Subiré a las diez. Escucharé lo que tenga que decir. Pero no habrá libro, Dolores."]] },
  questions: [
    { q: "Brais mandó una foto « en directo » del reloj. ¿Cuántos minutos de diferencia hay con la hora del mensaje?", n: 1, r: ["70"], ex: "En minutos", ok: "El reloj marca las 22:00 y el mensaje es de las 23:10: 70 minutos. Brais acaba de confesar: estaba en el casino.", h: ["Compara la foto con la hora a la que llegó.", "De las diez a las once y diez."] },
    { q: "Suso avisó de que había « néboa ». ¿Cómo se dice en castellano?", r: ["niebla", "laniebla"], ex: "Una palabra", ok: "Niebla. En Galicia se mezclan las dos lenguas.", h: ["Es una palabra gallega.", "Mira por la ventana del faro, o en el vocabulario."] },
    { q: "Un barco salió en plena noche. ¿Qué número lleva su matrícula?", n: 1, r: ["921"], ex: "Tres cifras", ok: "G 921, el barco de Suso.", h: ["La cofradía mandó una foto.", "Agranda el barco azul, a la derecha."] },
    { q: "¿A qué hora salió Suso, exactamente?", n: 1, r: ["2244", "1044"], ex: "Ejemplo: 21:15", ok: "A las 22:44, cuando ya no había luz. Salió a buscarla. Suso es inocente.", h: ["El correo de la cofradía tiene contraseña: un refrán.", "« A río revuelto, ganancia de PESCADORES. »"] },
    { q: "¿En qué año se hundió el Santa Comba?", n: 1, r: ["1989"], ex: "Un año", ok: "El 14 de diciembre de 1989.", h: ["El museo dice cuántos años han pasado.", "2026 menos 37."] },
    { q: "¿A qué hora llegó Dolores a lo alto del faro?", n: 1, r: ["2200", "1000"], ex: "Ejemplo: 21:15", ok: "152 peldaños a 8 por minuto: 19 minutos. A las 22:00 en punto.", h: ["Su pulsera lo apuntó casi todo.", "Divide los peldaños por el ritmo y suma."] },
    { q: "¿Cuánto dinero hay en la cuenta que Dolores nunca tocó?", n: 1, r: ["221000"], ex: "En euros", ok: "221.000 €. Quinientos euros al mes, desde 1990. El precio de un silencio que nadie había pedido.", h: ["El banco se abre con una suma: muertos más peldaños.", "11 más 152: 163."] },
    { q: "En el diario, el nombre está escrito al revés. ¿Cuál es el apellido?", r: ["lema", "uxialema"], ex: "Cuatro letras", ok: "AMEL: LEMA.", h: ["Hay una foto de una página del diario.", "Lee la última palabra de derecha a izquierda."] },
    { q: "La alcaldesa dice que tuvo pleno hasta las diez y media. ¿A qué hora terminó de verdad?", n: 1, r: ["2050", "850"], ex: "Ejemplo: 21:15", ok: "A las 20:50. Le sobró tiempo. La papelera acaba de abrirse.", h: ["Un pleno siempre deja un acta.", "« Se levanta la sesión… »"] },
    { q: "¿Cuántos años tenía ella la noche del naufragio?", n: 1, r: ["25"], ex: "Un número", ok: "25 años. Ella misma lo dice en el audio, y Dolores lo escribió en sus notas.", h: ["Escucha el audio de las 22:01.", "O calcula: cumplió 61 en mayo de 2025."] },
    { q: "La « última partida » de Dolores esconde un lugar. ¿Cuál?", r: ["fachada", "lafachada"], ex: "Siete letras", ok: "f, a, c, h, a, d, a: FACHADA.", h: ["Está en los mensajes del padre Anxo.", "« Solo importan las columnas »: quédate con las letras."] },
    { q: "¿Detrás de qué piedra está el diario verdadero? Di el número.", n: 1, r: ["12"], ex: "Un número", ok: "La número 12, tantas como apóstoles. Detrás hay una caja de lata.", h: ["Dolores dejó instrucciones en una nota.", "¿Cuántos eran los apóstoles?"] },
    { q: "Ordena la noche del jueves.", ordre: ["Termina el pleno", "Dolores manda su « partida » al cura", "La alcaldesa promete subir", "Dolores empieza a subir", "Se rompe una taza arriba", "Suso sale con el barco"], ok: "20:50, 20:55, 21:12, 21:41, después de las 22:01, 22:44.", h: ["Acta, mensajes, papelera, pulsera, audio, cofradía.", "Los dos primeros están separados por cinco minutos."] },
    { q: "Reúne tres pruebas contra Uxía Lema: la mentira, el dinero y el diario.", p: [["Acta del pleno", "Subiré a las diez", "Anoche tuve pleno"], ["Ingreso mensual", "Nunca se ha tocado", "Arriba"], ["Mi diario de aquella noche", "Contrabando"]], ok: "El faro vuelve a encenderse.", h: ["Guarda las pruebas desde el teléfono.", "El acta o su mensaje, el banco o el audio, la foto del diario o la nota."] }
  ],
  faits: [["14 de diciembre de 1989", "Dolores tiene fiebre. La sustituye Uxía Lema, de 25 años. Unos contrabandistas le pagan para apagar el faro una hora. El Santa Comba choca contra las rocas y mueren once hombres."], ["Desde 1990", "Uxía, arrepentida o asustada, ingresa dinero cada mes en una cuenta de Dolores. Dolores nunca lo toca y espera a que confiese."], ["Octubre de 2026", "Dolores termina su libro. Solo falta el nombre."], ["Jueves, 20:50", "El pleno termina antes por la niebla. Uxía dirá que duró hasta las 22:30."], ["22:00", "Las dos mujeres se ven en lo alto del faro. Dolores le ofrece una taza y una última oportunidad de contarlo ella misma."], ["22:07", "Uxía la empuja. El pulso se detiene."], ["22:44", "Suso, que ha visto apagarse la luz, sale al mar para buscarla."]],
  fin: "Detrás de la piedra doce hay una caja de galletas, y dentro el diario original, con la firma de Uxía en la hoja de guardia de 1989.\n\nLa alcaldesa baja las escaleras del ayuntamiento entre los hijos de los once marineros. Nadie grita. Es peor.\n\nEl libro sale en diciembre, con el dinero repartido entre las familias. Brais vende su coche para pagar la primera edición. En la portada, un faro encendido.",
  dernier: ["Padre Anxo", "He movido por ella. Jaque mate. Habría dicho que tardé demasiado."]
});
