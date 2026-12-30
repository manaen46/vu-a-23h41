/* Version 3, première partie : disparitions et meurtres, 14 questions chacune.
   faits = explication complète à la fin. q.ordre = événements dans le bon ordre. av = photo de contact. */
AFFAIRES.push(
{
  id: "ponton", neuf: 1, v3: 1, titre: "Le ponton", lieu: "Lac de Sainte-Aude, Jura", niveau: "Expert", type: "Disparition", nom: "Clémence Roy", tint: "#2b4a52",
  jour: "Dimanche 18 janvier", heure: "08:20", fond: "chalets", ecran: "lac",
  resume: "Une saisonnière disparaît au bord d'un lac. Dix-sept ans plus tôt, une autre avait disparu au même endroit.",
  dossier: "Clémence Roy, 24 ans, travaille depuis novembre à l'Hôtel du Lac. Samedi soir, elle n'est pas venue prendre son service. Dimanche à l'aube, une barque a été retrouvée vide au milieu de l'eau, et son téléphone sur le ponton. Tout le monde pense à une noyade. Mais Clémence ne savait pas ramer, et elle posait beaucoup de questions.",
  code: "2143", aideCode: "Sa colocataire Sarah : « Sa chambre, puis le nombre de chalets qu'elle voit de sa fenêtre. »",
  notifs: [["Réception", "Chambre 214 : un colis vous attend"], ["Maman", "Ma chérie, rappelle-moi ce soir, s'il te plaît"]],
  sms: [
    { id: "sarah", nom: "Sarah (réception)", av: "a_chat1", m: [
      ["d", "Vendredi 16 janvier"], ["e", "22:10", "Tu dors jamais toi. Je t'entends écrire à travers le mur"], ["m", "22:12", "je range des vieilles histoires"], ["e", "22:14", "Régis demande pourquoi tu as sorti les registres de 2009. J'ai dit que tu faisais du ménage 😅"],
      ["d", "Samedi 17 janvier"], ["m", "16:05", "Tu sais comment on ouvre le hangar à bateaux ?"], ["e", "16:20", "Y a que l'autre du ponton qui a le code. Il se vante partout que c'est la taille de son plus beau brochet, en centimètres. Quel poète"], ["e", "19:15", "T'es où ? Le service a commencé"], ["e", "21:40", "Clem ça me fait pas rire"]] },
    { id: "regis", nom: "M. Monnet (directeur)", av: "a_hotel", m: [
      ["d", "Jeudi 15 janvier"], ["e", "18:00", "Clémence, votre curiosité met tout le monde mal à l'aise. Je vous propose de partir dès lundi, avec trois mois de salaire d'avance. Personne n'a besoin de le savoir."], ["m", "18:22", "Et si je préfère rester ?"], ["e", "18:23", "Alors, réfléchissez mieux."],
      ["d", "Samedi 17 janvier"], ["e", "17:55", "Panne générale. Descendez aider aux bougies dès que possible."]] },
    { id: "alban", nom: "Alban (barques)", av: "a_barque", m: [
      ["d", "Samedi 10 janvier"], ["e", "14:00", "Si tu veux voir le lac autrement, je t'emmène. Les filles de l'hôtel adorent"], ["m", "14:30", "Les filles de l'hôtel ? Il y en a eu beaucoup ?"], ["e", "14:31", "Haha. Quelques-unes. Ça fait vingt ans que je suis là"],
      ["d", "Dimanche 18 janvier"], ["e", "07:40", "Clémence, on te cherche tous. Hier je suis resté chez moi. Vers 18 h, je regardais encore les trois chalets allumés en face, tout était calme. Tu aurais dû m'appeler pour la barque."]] },
    { id: "yoann", nom: "Yoann", av: "a_moto1", m: [
      ["d", "Mercredi 14 janvier"], ["e", "20:00", "T'es partie à 400 km pour servir des petits-déj. Y a un mec ?"], ["m", "20:10", "Non. Il y a une fille. Je t'expliquerai"], ["e", "20:11", "Super."],
      ["d", "Samedi 17 janvier"], ["e", "18:30", "Je suis au match avec Karim. Désolé pour l'autre jour. Appelle quand tu veux"]] },
    { id: "maman", nom: "Maman", av: "a_fleur1", m: [
      ["d", "Mardi 13 janvier"], ["e", "19:00", "Tu manges bien ? Tu ne m'as toujours pas dit dans quel hôtel tu travailles"], ["m", "19:30", "Un hôtel au bord d'un lac maman"], ["e", "19:31", "Quel lac, Clémence ?"], ["e", "19:50", "Clémence. Dis-moi que ce n'est pas celui-là."]] }
  ],
  photos: [
    { s: "lac", t: "Tous les matins, je viens là", d: "9 janvier 2026, 07:50" },
    { s: "chalets", t: "La vue de ma fenêtre", d: "4 janvier 2026, 10:12" },
    { s: "hotellac", t: "L'hôtel, vu de l'autre rive", d: "22 novembre 2025, 16:40" },
    { s: "d_barques", t: "Le cahier des barques, en passant", d: "17 janvier 2026, 16:31" },
    { s: "cabane", t: "Le hangar. Toujours fermé, même l'été d'après Sarah", d: "17 janvier 2026, 16:02" },
    { s: "d_carte", t: "Sa dernière carte", d: "scannée le 2 octobre 2025", cache: 1 }
  ],
  coffre: "0805", coffreAide: "Son anniversaire, jour et mois. Je n'oublie jamais.",
  mails: [
    { de: "Archives du Courrier jurassien", o: "Votre recherche", d: "12 janv.", t: "Mademoiselle,\n\nVoici l'article demandé, paru il y a dix-sept hivers.\n\n« Laure F., 22 ans, saisonnière à l'Hôtel du Lac, n'a plus donné signe de vie depuis le samedi 31 janvier. Le directeur, M. Monnet, évoque un départ volontaire. Le lac n'a pas été fouillé, faute de moyens. »" },
    { de: "Mairie de Sainte-Aude", o: "Travaux du ponton : dates", d: "15 janv.", t: "Bonjour,\n\nD'après nos registres, le ponton a été démoli puis reconstruit une seule fois, du 2 au 9 février 2009. Les travaux ont été offerts à la commune par le loueur de barques, qui les a faits lui-même. En plein hiver, on s'en souvient encore." },
    { de: "Réseau électrique", o: "Fin de la panne sur votre secteur", d: "17 janv.", t: "Une panne générale a touché Sainte-Aude ce samedi, de 17 h 40 à 19 h 10. Toutes les habitations et les chalets de la rive ont été privés de lumière. Veuillez nous excuser." },
    { de: "Gendarmerie", o: "Barque retrouvée (copie à l'hôtel)", d: "18 janv., 07:30", t: "La barque n° 4 a été retrouvée ce matin à la dérive, sans rames. Aucune trace d'eau à l'intérieur. Merci de nous dire qui l'a empruntée." },
    { de: "Hôtel du Lac", o: "Votre bulletin de décembre", d: "2 janv.", t: "Salaire net : 1 480 €\nLogement déduit.\n\nLe directeur, R. Monnet" }
  ],
  notes: [
    { t: "Questions", x: "- Pourquoi le directeur parle de « départ volontaire » alors qu'elle a laissé sa valise ?\n- Qui est A. ?\n- Les nombres au dos de la carte : une lettre par nombre, tout bêtement (A = 1, B = 2…)" },
    { t: "Courses", x: "bonnet\npiles\nthé de Sarah\nune corde ?" },
    { t: "Pour maman, si je n'y arrive pas", verrou: "fontan", aide: "Notre vrai nom de famille, celui que j'ai enlevé de mon CV", x: "Maman, je t'ai menti. J'ai pris le nom de papa pour qu'on m'embauche.\n\nJ'avais sept ans quand Laure est partie. Elle me faisait des tresses et elle me gardait la plus grosse part.\n\nJe ne suis pas venue pour servir des petits-déjeuners. Je suis venue ramener ma sœur." }
  ],
  agenda: [["8 mai", "39 ans de Laure. Porter des fleurs"], ["Lun. 12", "Archives du journal"], ["Jeu. 15", "Mairie, dates du ponton"], ["Sam. 17", "16 h 30 : le cahier. Puis lui parler"], ["Lun. 19", "Gendarmerie, avec tout"]],
  appels: [["Maman (Françoise Fontan)", "entrant, manqué (4 fois)", "Sam. 20:30"], ["Alban (barques)", "entrant, 1 min", "Sam. 17:12"], ["Sarah", "entrant, manqué", "Sam. 19:16"], ["Mairie de Sainte-Aude", "sortant, 6 min", "Jeu. 10:02"]],
  memos: [{ t: "Samedi", d: "Samedi 17 janvier, 17:31", l: [["", "Clémence (tout bas) : Il a dit de venir seule, qu'il me montrerait quelque chose de Laure."], ["porte", "[une porte coulisse, une chaîne]"], ["", "Voix d'homme : Entre. Ne reste pas dans le froid."], ["", "Clémence : Ça sent le gasoil. C'est quoi, ce treuil ?"], ["", "Voix d'homme : Tu lui ressembles. J'aurais dû le voir tout de suite."], ["porte", "[la porte se referme]"]] }],
  carte: { info: "Dernière position : samedi, 17:33.", p: [[44, 44, "Hôtel du Lac", "Départ à 17:20."], [58, 62, "Ponton", "Téléphone retrouvé ici dimanche à 7 h."], [72, 58, "Hangar à bateaux", "Porte coulissante, treuil, réserve de gasoil. Cadenas à trois chiffres."], [24, 24, "Chalets de la rive", "Loués l'hiver."], [82, 24, "Station de pompage", "Clôturée, automatique."]] },
  banque: [["12 janv.", "Archives du Courrier", "-6,00 €"], ["2 janv.", "Salaire Hôtel du Lac", "+1 480,00 €"], ["29 déc.", "Fleuriste", "-22,00 €"], ["8 nov.", "Billet de train", "-61,00 €"]],
  cercle: [
    { n: "Barques de Sainte-Aude", d: "3 août 2025", s: "barque", t: "Vingt ans au bord de l'eau, fidèle au poste. On m'appelle encore le martin-pêcheur !", c: ["Alban P. : et mon record tient toujours : un brochet de 1,12 m", "Régis M. : Tu nous le racontes chaque été"] },
    { n: "Hôtel du Lac", d: "20 décembre 2025", s: "hotellac", t: "Il reste des chambres pour Noël.", c: ["Marie-Jo : on n'oublie pas la petite Laure"] },
    { n: "Karim B.", d: "17 janvier, 18:35", t: "Match avec Yoann, on est gelés mais on gagne." }
  ],
  corbeille: { a: 7, l: [["Message effacé, d'Alban", "Samedi 17 janvier, 17:08", "J'ai gardé une chose à elle. Viens avant la nuit, seule, et laisse ton téléphone, ça me rend nerveux."]] },
  questions: [
    { q: "En quelle année la première saisonnière a-t-elle disparu ?", n: 1, r: ["2009"], ex: "Une année", ok: "Le 31 janvier 2009, il y a dix-sept hivers.", h: ["Clémence a écrit aux archives d'un journal.", "2026 moins 17."] },
    { q: "Quel était son nom de famille ?", r: ["fontan", "laurefontan"], ex: "Un nom", ok: "Laure Fontan. Le même nom que la mère de Clémence.", h: ["Le journal ne donne que l'initiale : F.", "Regardez comment la mère de Clémence est enregistrée dans les appels."] },
    { q: "Qui était Laure pour Clémence ?", r: ["sasoeur", "soeur", "sagrandesoeur", "grandesoeur", "lasoeur"], ex: "Un mot", ok: "Sa sœur. Elle est venue travailler ici exprès, sous un autre nom.", h: ["Une note est écrite pour sa mère.", "Le mot de passe est leur vrai nom : Fontan."] },
    { q: "Quelle somme le directeur lui a-t-il proposée pour qu'elle s'en aille ?", n: 1, r: ["4440"], ex: "En euros", ok: "Trois mois à 1 480 € : 4 440 €. Il a peur du scandale, mais il n'est peut-être pas le pire.", h: ["Il parle en mois de salaire.", "Son salaire est dans un mail, ou à la banque."] },
    { q: "La barque retrouvée était déjà rentrée samedi. À quelle heure, d'après le cahier ?", n: 1, r: ["1520", "320"], ex: "Exemple : 21:15", ok: "La barque 4 était rentrée à 15:20. Quelqu'un l'a poussée au large, vide, pour faire croire à une noyade.", h: ["Quel est le numéro de la barque retrouvée ?", "Clémence a photographié le cahier."] },
    { q: "Dans sa dernière carte, Laure donne un surnom à l'homme qu'elle fréquente. Lequel ?", r: ["martinpecheur", "lemartinpecheur", "monmartinpecheur"], ex: "Un oiseau", ok: "« Mon martin-pêcheur ».", h: ["La carte est dans l'album caché.", "L'anniversaire de Laure est dans l'agenda : 0805."] },
    { q: "Qui porte encore ce surnom aujourd'hui ?", r: ["alban", "albanperrot", "perrot", "albanp"], ex: "Un prénom", ok: "Alban, le loueur de barques. La corbeille vient d'être récupérée.", h: ["Quelqu'un s'en vante en public.", "Appli Cercle, un message du mois d'août."] },
    { q: "Alban dit avoir vu les chalets allumés vers 18 h. À quelle heure la lumière était-elle revenue, en vérité ?", n: 1, r: ["1910", "710"], ex: "Exemple : 21:15", ok: "19:10. À 18 h, toute la rive était dans le noir. Alban n'était pas chez lui.", h: ["Il y a eu un incident samedi soir.", "Un mail en donne l'heure de début et de fin."] },
    { q: "Au dos de la carte, Laure a écrit une suite de nombres. Quel mot cachent-ils ?", r: ["ponton", "leponton"], ex: "Six lettres", ok: "PONTON. C'était leur lieu de rendez-vous.", h: ["Une note explique la méthode : A = 1, B = 2.", "16 = P, 15 = O, 14 = N…"] },
    { q: "Combien de jours après la disparition de Laure a-t-on commencé à refaire ce ponton ?", n: 1, r: ["2"], ex: "Un chiffre", ok: "Deux jours. Offert par Alban, en plein hiver, et fait de ses mains.", h: ["Comparez la date du journal et celle de la mairie.", "Du 31 janvier au 2 février."] },
    { q: "Remettez la soirée de samedi dans l'ordre.", ordre: ["Clémence photographie le cahier des barques", "Alban lui téléphone", "Elle entre dans le bâtiment au treuil", "La lumière s'éteint sur toute la rive", "Sarah s'inquiète de son absence"], ok: "16:31, 17:12, 17:31, 17:40, 19:15.", h: ["Chaque événement a une heure dans une appli.", "Photo, appels, mémo, mail, message."] },
    { q: "Clémence est peut-être encore en vie. Où faut-il chercher ?", r: ["hangar", "lehangar", "hangarabateaux", "danslehangar", "lehangarabateaux", "auhangar"], ex: "Un lieu", ok: "Le hangar à bateaux : le treuil, le gasoil, la porte qui coulisse.", h: ["Réécoutez l'enregistrement de samedi.", "Comparez avec la description des lieux."] },
    { q: "Quel est le code du cadenas ?", n: 1, r: ["112"], ex: "Trois chiffres", ok: "112, la taille du brochet. La porte s'ouvre.", h: ["Sarah sait d'où vient ce code.", "Son record est sur Cercle, en mètres. Il le faut en centimètres."] },
    { q: "Réunissez trois preuves contre Alban : le surnom, le mensonge, le ponton.", p: [["Sa dernière carte", "le martin-pêcheur"], ["les trois chalets allumés", "Fin de la panne"], ["Travaux du ponton", "J'ai gardé une chose"]], ok: "Il ne peut plus rien nier.", h: ["Gardez les preuves depuis le téléphone.", "La carte ou la publication, la panne ou son message, le mail de la mairie."] }
  ],
  faits: [["Hiver 2009", "Laure Fontan, 22 ans, fréquente Alban en secret. Le 31 janvier, ils se disputent sur le ponton. Il la pousse, elle tombe et se noie. Il cache le corps et, deux jours plus tard, reconstruit le ponton par-dessus."], ["2009 à 2025", "Régis Monnet a des doutes, mais il parle de « départ volontaire » pour protéger son hôtel."], ["Novembre 2025", "Clémence, la petite sœur, se fait embaucher sous le nom de son père."], ["Samedi, 17:12", "Alban l'appelle. Il a compris qui elle est et lui promet un souvenir de Laure."], ["17:31", "Elle entre dans le hangar. Il l'enferme. La panne de 17:40 le surprend : il ne saura pas que toute la rive était dans le noir."], ["Dans la nuit", "Il pousse la barque 4, vide, au milieu du lac, et pose le téléphone sur le ponton. On doit croire à une noyade."]],
  fin: "Clémence est vivante, attachée au treuil, gelée jusqu'aux os. Alban n'avait pas décidé ce qu'il ferait d'elle. Il pleure quand on lui montre la carte.\n\nLe lundi, on démonte le ponton. Laure est là, sous la troisième planche, avec son sac et ses bottes. Dix-sept ans qu'on marchait au-dessus d'elle.\n\nClémence la ramène à la maison.",
  dernier: ["Clémence", "Maman a refait des tresses hier soir, sans rien dire. Merci de m'avoir crue vivante."]
},
{
  id: "seance", neuf: 1, v3: 1, titre: "Dernière séance", lieu: "Sète, Hérault", niveau: "Expert", type: "Meurtre", nom: "Bastien Lorca", tint: "#6b1a1f",
  jour: "Vendredi 13 novembre", heure: "09:30", fond: "projecteur", ecran: "fauteuils",
  resume: "Le projectionniste est mort pendant le film. Dans la salle, dix spectateurs n'ont rien vu.",
  dossier: "Bastien Lorca, 58 ans, projectionniste du cinéma Le Central, a été retrouvé mort jeudi soir en bas de l'escalier de sa cabine. On l'a poussé. Une semaine plus tôt, il avait découvert une pellicule que tout le monde croyait perdue. La bobine a disparu. Sa gérante, un promoteur, un étudiant passionné et son vieux maître savaient tous qu'il l'avait trouvée.",
  code: "2435", aideCode: "Sa fille Inès : « Les images par seconde, puis la largeur du film. Il ne pensait qu'à ça. »",
  notifs: [["Projecteur 1", "Rappel : film 35 mm, 24 images par seconde"], ["Inès", "Papa, les gendarmes sont là. Papa ?"]],
  verrous: { memos: { code: "1683", aide: "Comme le coffre : la naissance du cinéma, moins tous les fauteuils du Central. É. V. saura." } },
  sms: [
    { id: "nadege", nom: "Nadège Pons (gérante)", av: "a_fleur2", m: [
      ["d", "Lundi 9 novembre"], ["e", "11:00", "Bastien, ta bobine est dans MON cinéma. On en parle ?"], ["m", "11:20", "Elle appartient à tout le monde, Nadège"], ["e", "11:21", "Tout le monde ne paie pas le chauffage"],
      ["d", "Jeudi 12 novembre"], ["e", "21:58", "Rang H, côté allée, un fauteuil vient de se vider. Encore un que ton film endort"], ["m", "21:59", "C'est un chef-d'œuvre"], ["e", "22:07", "Bastien, l'image s'est arrêtée !! Ils tapent des pieds"], ["e", "22:20", "J'étais à la caisse toute la soirée. Je monte."]] },
    { id: "ludovic", nom: "L. Sarre (promoteur)", av: "a_moto2", m: [
      ["d", "Mardi 3 novembre"], ["e", "15:00", "M. Lorca, un petit geste pour que vous ne vous opposiez pas à la vente du Central. Regardez votre compte."], ["m", "17:40", "Regardez le vôtre. Je vous ai tout renvoyé."], ["e", "17:45", "Dommage. Les vieux cinémas brûlent si facilement."],
      ["d", "Jeudi 12 novembre"], ["e", "20:00", "Je dîne à Paris ce soir. Dernière chance pour demain"]] },
    { id: "quentin", nom: "Quentin (ciné-club)", av: "a_noir", m: [
      ["d", "Vendredi 6 novembre"], ["e", "18:00", "Monsieur Lorca, c'est vrai ? Vous l'avez retrouvé ? C'est au demeurant le plus grand film perdu du cinéma français !"], ["m", "18:10", "Doucement, garçon. Je te le montrerai avant tout le monde"], ["e", "18:11", "Je l'attends depuis que j'ai douze ans. Mon site est prêt, suivez-moi : @kane.cinema"],
      ["d", "Mercredi 11 novembre"], ["m", "20:00", "Je vais le donner à la Cinémathèque. Tu viendras avec moi le porter"], ["e", "20:03", "Le donner ? Vous ne vous rendez pas compte de ce qu'il vaut."], ["m", "20:04", "Si. Justement"],
      ["d", "Vendredi 13 novembre"], ["e", "08:50", "Je viens d'apprendre. Je n'étais même pas au cinéma hier soir. Je suis au demeurant sans voix"]] },
    { id: "emile", nom: "Émile Vidal", av: "a_chat2", m: [
      ["d", "Dimanche 8 novembre"], ["e", "10:00", "Petit, une bobine pareille, on ne la montre pas. On en fait une copie, et on cache la vraie."], ["m", "10:15", "C'est toi qui m'as tout appris, Émile"], ["e", "10:16", "Alors le coffre a toujours le même code ? 1895, l'année des frères Lumière, et tu enlèves les fauteuils ?"], ["m", "10:17", "Toujours. Comme de ton temps"]] },
    { id: "ines", nom: "Inès", av: "a_chat3", m: [
      ["d", "Mercredi 11 novembre"], ["e", "19:00", "Papa, vends-la, cette pellicule. Tu pourrais enfin t'arrêter"], ["m", "19:30", "Si on me la vole, regarde mes films préférés. Juste le début. Tu comprendras"], ["e", "19:31", "Tu es fatigant"]] }
  ],
  photos: [
    { s: "projecteur", t: "Mes vieux compagnons", d: "2 septembre 2026" },
    { s: "fauteuils", t: "La salle, avant l'ouverture", d: "10 octobre 2026, 13:40" },
    { s: "d_etiquettes", t: "Les étiquettes décollées des boîtes. À remettre dans l'ordre !", d: "5 novembre 2026, 23:10" },
    { s: "bobines", t: "Elle est là. 351 mètres de miracle.", d: "5 novembre 2026, 23:48" },
    { s: "d_billet", t: "Trouvé sur la marche de la cabine, envoyé par la gendarmerie", d: "13 novembre 2026, 01:15" },
    { s: "escalier", t: "L'escalier de la cabine. Un jour je me casserai le cou.", d: "18 mars 2026" }
  ],
  mails: [
    { de: "Cinémathèque", o: "Votre découverte", d: "9 nov.", t: "Cher monsieur,\n\nNous sommes bouleversés. Nous pouvons vous proposer une indemnité de 180 000 €, ou accepter votre don avec une plaque à votre nom.\n\nNe la projetez surtout pas : c'est de la pellicule ancienne, très fragile." },
    { de: "Hartmann, collectionneur", o: "Offre confidentielle", d: "10 nov.", t: "Monsieur,\n\nJe dépasse toute offre officielle de 60 000 €. Discrétion absolue, paiement immédiat. La même offre a été faite à une autre personne de votre entourage, au cas où vous hésiteriez.\n\nHartmann" },
    { de: "Billetterie Le Central", o: "Réservations du jeudi 12, séance de 21:05", d: "12 nov.", t: "10 places vendues sur 212 fauteuils.\n\nC4 et C5 : M. et Mme Roux\nE9 : S. Diallo\nF2, F3 : famille Petit\nH1 : A. Martin\nH14 : Kane\nK7 : J. Lopez\nM10, M11 : L. et T. Garcia" },
    { de: "Système de projection", o: "Rapport de séance", d: "12 nov., 23:59", t: "Début de séance : 21:05\nPublicités et bandes-annonces : 12 minutes\nFilm : arrêt manuel à la 47e minute\n\nPorte de la cabine ouverte à 22:00. Porte de secours ouverte à 22:09." },
    { de: "Notaire en ligne", o: "Signature de Mme Pons confirmée", d: "12 nov.", a: 8, t: "Compromis de vente du cinéma Le Central, au profit de Sarre Immobilier.\n\nSigné électroniquement par Mme N. Pons depuis l'ordinateur de la caisse.\nDébut de lecture : 21:52. Signature : 22:06.\nPrésence vérifiée par la caméra pendant toute la lecture." }
  ],
  notes: [
    { t: "Aide-mémoire", x: "À 24 images par seconde, un film de 35 mm défile à 27 mètres par minute.\n\nDonc une boîte de 270 mètres = 10 minutes." },
    { t: "Mes films préférés", x: "Psychose\nAscenseur pour l'échafaud\nRio Bravo\nQuai des brumes\nUn condamné à mort s'est échappé\nElephant Man\nTaxi Driver" },
    { t: "Plan de la salle", x: "14 fauteuils par rang, sauf les trois derniers rangs, plus petits.\nLe 1 est contre le mur.\nLe 14 est au bord de l'allée, près de l'escalier de la cabine." }
  ],
  agenda: [["Jeu. 5", "Nettoyer le grenier de la cabine"], ["Dim. 8", "Émile : faire la copie"], ["Jeu. 12", "Séance 21:05"], ["Ven. 13", "Train pour la Cinémathèque, 11 h, avec Q."]],
  appels: [["Quentin", "entrant, 2 min", "Jeu. 18:30"], ["Inès", "entrant, manqué", "Ven. 00:40"], ["Émile Vidal", "sortant, 12 min", "Mer. 21:00"], ["Cinémathèque", "sortant, 8 min", "Mer. 10:00"]],
  memos: [
    { t: "Bruit du projecteur, pour Inès", d: "Dimanche 1er novembre", l: [["pas", "[cliquetis régulier]"], ["", "Bastien : Écoute ça, ma grande. C'est le bruit de toute ma vie."]] },
    { t: "Sans titre", d: "Jeudi 12 novembre, 22:00", l: [["", "Bastien : Tu n'as rien à faire en cabine pendant la séance."], ["", "Une voix : Il ne peut pas finir dans un tiroir de musée. C'est au demeurant un crime."], ["", "Bastien : Repose ça. Tu ne sais même pas ce que tu tiens."], ["pas", "[bousculade, des marches]"], ["porte", "[le projecteur s'arrête]"]] }
  ],
  carte: { info: "Le téléphone n'a pas quitté Le Central.", p: [[40, 48, "Cinéma Le Central", "Salle, caisse, cabine à l'étage. Parquet d'origine de 1921."], [70, 28, "Résidence étudiante", "À 6 minutes à pied."], [20, 72, "Chez Émile Vidal", "En face du port."], [78, 74, "Gare", "Premier train à 5:50."]] },
  banque: [["3 nov.", "Virement reçu, Sarre Immobilier", "+15 000,00 €"], ["3 nov.", "Virement émis, Sarre Immobilier, « non »", "-15 000,00 €"], ["8 nov.", "Laboratoire photo, copie film", "-410,00 €"], ["1 nov.", "Salaire Le Central", "+1 390,00 €"]],
  cercle: [
    { n: "kane.cinema", d: "13 novembre, 02:15", s: "neon", t: "Bientôt sur mon site : une annonce qui va changer l'histoire du cinéma.", c: ["Lou : Quentin tu dors jamais ?", "Hartmann_coll : Impatient."] },
    { n: "Sarre Immobilier", d: "12 novembre, 21:30", t: "Dîner des bâtisseurs à Paris, avec 200 convives. Bravo à notre orateur, Ludovic Sarre, sur scène en ce moment." },
    { n: "Le Central", d: "12 novembre, 18:00", s: "fauteuils", t: "Ce soir, 21:05. Les places du rang H ont la meilleure vue." }
  ],
  corbeille: { a: 9, l: [["Message effacé, de Quentin", "Jeudi 12 novembre, 21:40", "Il faut qu'on se parle ce soir. Vous faites une erreur, vous allez tuer ce film une deuxième fois."]] },
  questions: [
    { q: "Combien de minutes dure la bobine retrouvée ?", n: 1, r: ["13"], ex: "En minutes", ok: "351 mètres à 27 mètres par minute : 13 minutes.", h: ["La longueur est écrite sous une photo.", "Une note donne la vitesse de défilement."] },
    { q: "Quel est le titre de ce film perdu ?", r: ["mirages"], ex: "Sept lettres", ok: "« Mirages ». Une légende depuis 1931.", h: ["Bastien a photographié les étiquettes des boîtes.", "Une lettre par boîte : remettez les numéros dans l'ordre."] },
    { q: "Combien le collectionneur Hartmann en offrait-il ?", n: 1, r: ["240000"], ex: "En euros", ok: "180 000 + 60 000 = 240 000 €. Et il a fait la même offre à quelqu'un d'autre.", h: ["Il dépasse l'offre officielle.", "L'offre officielle est dans le mail de la Cinémathèque."] },
    { q: "Quelle somme Bastien a-t-il renvoyée au promoteur ?", n: 1, r: ["15000"], ex: "En euros", ok: "15 000 €. Ludovic Sarre menaçait, mais jeudi il parlait sur scène à Paris devant 200 personnes.", h: ["Regardez les comptes du 3 novembre.", "Un virement reçu, un virement émis."] },
    { q: "À quelle heure exacte le film s'est-il arrêté ?", n: 1, r: ["2204", "1004"], ex: "Exemple : 21:15", ok: "21:05, plus 12 minutes de publicités, plus 47 minutes de film : 22:04.", h: ["Le système de projection a tout noté.", "Additionnez à partir du début de la séance."] },
    { q: "Un spectateur a quitté son fauteuil. Lequel ? Donnez le numéro.", n: 1, r: ["14"], ex: "Rang H, numéro…", ok: "H14, au bord de l'allée, près de l'escalier. C'est aussi le billet trouvé sur la marche.", h: ["Nadège l'a remarqué à 21:58.", "Le plan de la salle dit quel numéro est « côté allée »."] },
    { q: "Qui avait réservé cette place, en réalité ?", r: ["quentin", "quentinblasco", "blasco"], ex: "Un prénom", ok: "« Kane », c'est @kane.cinema : Quentin. Il prétend qu'il n'était pas au cinéma.", h: ["La réservation est à un drôle de nom.", "Qui signe comme ça sur Cercle ?"] },
    { q: "Quel est le code du coffre de la cabine ?", n: 1, r: ["1683"], ex: "Quatre chiffres", ok: "1895 moins 212 fauteuils : 1683. Le même code ouvre ses mémos. Un nouveau mail est arrivé.", h: ["Émile rappelle la recette.", "Le nombre de fauteuils est dans le mail de la billetterie."] },
    { q: "Nadège a menti sur ce qu'elle faisait à la caisse. À quelle heure a-t-elle signé la vente du cinéma ?", n: 1, r: ["2206", "1006"], ex: "Exemple : 21:15", ok: "22:06, filmée par la caméra depuis 21:52. Elle vendait le cinéma dans son dos, mais elle ne l'a pas tué.", h: ["Un mail vient d'arriver.", "Attention : début de lecture et signature sont deux choses."] },
    { q: "Dans le mémo, l'assassin utilise une expression bien à lui. Laquelle ?", r: ["audemeurant", "demeurant", "cestaudemeurant"], ex: "Deux mots", ok: "« Au demeurant ». Quentin l'écrit dans presque tous ses messages.", h: ["Écoutez le mémo de 22:00, il s'ouvre avec le code du coffre.", "Cherchez les mêmes mots dans les conversations."] },
    { q: "Combien de temps le spectateur du rang H a-t-il eu, entre son départ et sa fuite par la porte de secours ?", n: 1, r: ["11"], ex: "En minutes", ok: "De 21:58 à 22:09 : onze minutes.", h: ["Deux horaires, dans deux applis.", "Le message de Nadège et le rapport de séance."] },
    { q: "Remettez la soirée dans l'ordre.", ordre: ["Le film commence, après les publicités", "Quentin écrit à Bastien qu'il fait une erreur", "Un fauteuil se vide au rang H", "Le projecteur s'arrête", "La vente du cinéma est signée", "La porte de secours s'ouvre"], ok: "21:17, 21:40, 21:58, 22:04, 22:06, 22:09.", h: ["Le film ne commence pas à 21:05.", "La corbeille contient un message utile."] },
    { q: "Quentin n'a volé qu'une copie. Où Bastien a-t-il caché la vraie bobine ?", r: ["parquet", "leparquet", "sousleparquet"], ex: "Un mot", ok: "P, A, R, Q, U, E, T : sous le parquet de la salle.", h: ["Il l'avait dit à sa fille : « Juste le début. »", "La première lettre de chaque film préféré."] },
    { q: "Réunissez trois preuves contre Quentin : sa présence, sa voix, son mobile.", p: [["Réservations du jeudi", "Trouvé sur la marche", "Je n'étais même pas au cinéma"], ["Sans titre", "au demeurant"], ["Offre confidentielle", "une annonce qui va changer", "Vous ne vous rendez pas compte"]], ok: "Générique de fin.", h: ["Gardez les preuves depuis le téléphone.", "Le billet ou la réservation, le mémo, l'offre d'Hartmann ou son annonce sur Cercle."] }
  ],
  faits: [["5 novembre", "En rangeant le grenier, Bastien trouve « Mirages », un film perdu depuis 1931."], ["8 novembre", "Sur le conseil d'Émile, il fait une copie et cache l'original sous le parquet."], ["10 novembre", "Hartmann, un collectionneur, promet 240 000 € à Bastien, puis la même chose à Quentin."], ["11 novembre", "Bastien annonce à Quentin qu'il va donner le film. Pour l'étudiant, c'est une trahison."], ["Jeudi, 21:58", "Quentin, venu sous le nom de Kane, quitte le fauteuil H14 et monte à la cabine."], ["22:04", "Ils se disputent la bobine. Quentin le pousse dans l'escalier et arrête le projecteur."], ["22:09", "Il s'enfuit par la porte de secours avec la copie. Son billet est tombé sur une marche."], ["Pendant ce temps", "Nadège vend le cinéma en secret, et Ludovic Sarre dîne à Paris. Coupables de bien des choses, mais pas de celle-là."]],
  fin: "Quentin est arrêté à la gare, au premier train, la boîte serrée contre lui. À l'intérieur : une copie à 410 €. Quand on le lui apprend, il demande seulement si l'original est à l'abri.\n\nInès soulève trois lattes du parquet, rang H. « Mirages » est projeté au printemps, au Central, que la ville a finalement racheté. Sur la plaque, à l'entrée de la cabine : « Bastien Lorca, projectionniste ».",
  dernier: ["Inès", "J'ai gardé son téléphone juste pour le bruit du projecteur. Je l'écoute avant de dormir."]
},
{
  id: "passagere", neuf: 1, v3: 1, titre: "La passagère du 23 h 52", lieu: "Gare de Valmont", niveau: "Expert", type: "Disparition", nom: "Elsa Marchetti", tint: "#24344f",
  jour: "Lundi 9 novembre", heure: "07:05", fond: "casiers", ecran: "quai",
  resume: "Elle est montée dans le train de nuit. À l'arrivée, sa couchette était vide.",
  dossier: "Elsa Marchetti, 29 ans, comptable chez Transalpin Fret, avait un billet pour le train de nuit de dimanche. Le contrôleur l'a vue. À Nice, sa couchette était vide, et le train ne s'est pas arrêté en route. Son téléphone sonnait dans un casier de consigne, à la gare de départ. Il y a trois semaines, son collègue Thomas Weil a été retrouvé mort au fond d'une carrière. Accident, a dit la police. Elsa n'y a jamais cru.",
  code: "0362", aideCode: "Sur le casier, un mot scotché : « Le numéro de la porte restée ouverte, puis la voie. »",
  notifs: [["Voyage", "Votre train de 23:52 part de la voie 2"], ["Marc ❤", "Mon amour, réponds. Je suis devant la gare"]],
  sms: [
    { id: "marc", nom: "Marc ❤", av: "a_rando1", m: [
      ["d", "Vendredi 6 novembre"], ["e", "20:00", "On se marie dans trois mois et tu ne me dis plus rien. C'est encore ton travail ?"], ["m", "20:30", "Je suis fatiguée. J'ai trouvé quelque chose sur Thomas"], ["e", "20:31", "Quoi ? Où est-ce que tu l'as mis ?"], ["m", "20:45", "Drôle de question. Je n'ai pas dit que c'était un objet"],
      ["d", "Dimanche 8 novembre"], ["e", "23:20", "Tu pars ? Sans me prévenir ? Quel train ?"], ["e", "23:58", "Je t'ai vue monter. Manteau rouge. Pourquoi tu ne t'es pas retournée ?"]] },
    { id: "judith", nom: "Judith", av: "a_chat4", m: [
      ["d", "Samedi 7 novembre"], ["m", "15:00", "Tu m'as toujours dit que tu ferais n'importe quoi pour moi"], ["e", "15:01", "Oui. Enterrer un corps, tout ça"], ["m", "15:02", "Plutôt porter un manteau. Et rester allongée, face au mur, jusqu'à Nice"], ["e", "15:10", "Tu me fais peur"], ["m", "15:11", "Pour mes papiers, regarde dans le YOTPOT. J'écris toujours décalé d'une touche vers la droite, comme au lycée"],
      ["d", "Lundi 9 novembre"], ["e", "06:50", "Arrivée. Personne n'a rien vu. J'ai remis mon blouson et je suis descendue comme une fleur. Donne-moi vite des nouvelles", { a: 2 }]] },
    { id: "gilles", nom: "Gilles Ferrand (directeur)", av: "a_route", m: [
      ["d", "Mercredi 21 octobre"], ["e", "09:00", "Chers tous, Thomas nous a quittés. J'étais à Lyon ce soir-là, je n'ai appris la nouvelle qu'au matin. Restons soudés."],
      ["d", "Vendredi 6 novembre"], ["e", "18:10", "Elsa, il paraît que vous restez tard. Les archives sont fermées désormais."], ["m", "18:15", "Bien monsieur"]] },
    { id: "thomas", nom: "Thomas Weil", av: "a_echecs", m: [
      ["d", "Mardi 20 octobre"], ["e", "18:40", "J'ai compris pour les factures. J'ai rendez-vous avec Gilles à la carrière, il veut m'expliquer loin du bureau"], ["m", "18:52", "Une carrière ? N'y va pas"], ["e", "18:53", "Je laisse ma montre enregistrer, au cas où. T'inquiète"]] },
    { id: "nonna", nom: "Nonna", av: "a_fleur3", m: [
      ["d", "Dimanche 8 novembre"], ["m", "12:00", "Je pars un moment, nonna. Là où ma valise est déjà allée. Trois bandes : vert, blanc, orange"], ["e", "12:30", "Couvre-toi, il pleut tout le temps là-bas"]] }
  ],
  photos: [
    { s: "casiers", t: "La consigne", d: "8 novembre 2026, 23:33" },
    { s: "quai", t: "Il est encore temps de renoncer", d: "8 novembre 2026, 23:12" },
    { s: "valise", t: "Ma vieille valise. Elle a plus voyagé que moi.", d: "7 novembre 2026, 18:00" },
    { s: "d_train", t: "Le billet", d: "7 novembre 2026, 14:20" },
    { s: "d_facture", t: "Une des trois. Les deux autres sont identiques.", d: "5 novembre 2026, 21:37", cache: 1 }
  ],
  coffre: "7991", coffreAide: "Mon année de naissance, à l'envers. (J'ai eu 29 ans en mars.)",
  mails: [
    { de: "Consigne de Valmont", o: "Reçu de dépôt", d: "8 nov.", t: "Casier fermé le 8 novembre à 23:31.\nDurée payée : 24 heures.\n\nAttention : un casier voisin est resté ouvert, ne pas l'utiliser." },
    { de: "Contrôleur, train 5771", o: "Témoignage transmis à la famille", d: "9 nov., 06:30", t: "J'ai contrôlé la couchette 63 à 0:20. Une femme en manteau rouge, tournée vers le mur. Elle m'a tendu le billet de la main gauche, sans parler. Sur le poignet, un petit tatouage d'hirondelle." },
    { de: "Dossier classé (1)", o: "Rappel : clôture annuelle", d: "2 juin", t: "À lire dans l'ordre des dates. Thomas m'a appris à ranger comme ça." },
    { de: "Dossier classé (2)", o: "Échéance fournisseur", d: "9 juin", t: "Rien d'intéressant ici. Regarde plutôt le titre." },
    { de: "Dossier classé (3)", o: "Nouveau relevé bancaire", d: "16 juin", t: "Six titres. Un par semaine." },
    { de: "Dossier classé (4)", o: "Archives à trier", d: "23 juin", t: "Il disait : les gens lisent les mails, jamais les initiales." },
    { de: "Dossier classé (5)", o: "Retard de paiement", d: "30 juin", t: "Plus qu'un." },
    { de: "Dossier classé (6)", o: "Dernier avertissement", d: "7 juil.", t: "Voilà le nom. Il manque « Conseil » à la fin." },
    { de: "Registre des sociétés", o: "Votre recherche", d: "8 nov.", verrou: "renard", vaide: "Document protégé. Mot de passe : le nom de la société recherchée", t: "RENARD CONSEIL\nActivité : aucune\nCréée en janvier 2025\n\nGérant : M. Delcourt, 31 ans, Valmont\nSeul client : Transalpin Fret" },
    { de: "Parc automobile Transalpin", o: "Relevé de la voiture de direction", d: "31 oct.", t: "Véhicule de M. Ferrand, mardi 20 octobre :\n\n17:58 : sortie du parking\n20:06 : péage de Valmont-Sud, retour\n\nAucun passage au péage de Lyon ce mois-ci." },
    { de: "Bijouterie du Pont", o: "Alliances Delcourt et Marchetti", d: "2 nov.", t: "Bonjour,\n\nVos alliances sont prêtes. Gravure : « Marc et Elsa ».\n\nMerci de votre confiance, monsieur Delcourt." }
  ],
  notes: [
    { t: "À ne pas oublier", x: "Judith est gauchère. Bien.\nSon hirondelle, au poignet : mettre des gants ? Trop tard.\nLe vrai vol part lundi matin." },
    { t: "Heure", x: "Là-bas, il est une heure de moins qu'ici.\nAtterrissage : 08:15, heure locale.\nAppeler nonna juste après." },
    { t: "Thomas", x: "Sa montre s'est arrêtée 15 minutes après le début de son dernier message vocal.\nLa police n'a jamais demandé le message." }
  ],
  agenda: [["20 oct.", "Thomas"], ["Sam. 7", "Judith, 15 h"], ["Dim. 8", "Gare. Casier. Ne pas se retourner"], ["Lun. 9", "Vol du matin"], ["6 fév.", "Mariage (rayé)"]],
  appels: [["Marc ❤", "entrant, manqué (17 fois)", "Lun. 06:40"], ["Thomas Weil", "message vocal, 14 min", "20 oct. 19:32"], ["Judith", "sortant, 4 min", "Dim. 22:15"], ["Gilles Ferrand", "entrant, manqué", "Dim. 23:59"]],
  memos: [{ t: "Dernier message de Thomas", d: "Mardi 20 octobre, 19:32", l: [["", "Thomas : Je laisse tourner. Il arrive."], ["", "Une voix : Vous êtes un bon comptable, Thomas. Trop bon."], ["", "Thomas : Les trois factures de cette année, monsieur Ferrand. Il n'y a pas de société. Il n'y a rien."], ["pas", "[des pas dans les cailloux]"], ["", "La voix : Reculez encore un peu, je vous prie."], ["", "Fin de l'enregistrement."]] }],
  carte: { info: "Le téléphone est resté dans la consigne depuis dimanche 23:31.", p: [[40, 50, "Gare de Valmont", "Voies 1 à 4. Consigne au sous-sol."], [72, 26, "Carrière des Vaux", "À 19 minutes du péage de Valmont-Sud."], [20, 30, "Transalpin Fret", "Bureaux, archives."], [66, 76, "Aéroport", "Navette toute la nuit."], [26, 78, "Chez Marc et Elsa", "Un bureau à six tiroirs."]] },
  banque: [["7 nov.", "Billet de train", "-89,00 €"], ["7 nov.", "Billet d'avion, aller simple", "-124,00 €"], ["8 nov.", "Consigne", "-7,50 €"], ["1 nov.", "Salaire Transalpin Fret", "+2 150,00 €"]],
  cercle: [
    { n: "Judith A.", d: "14 juillet", s: "a_chat4", t: "Nouveau tatouage au poignet, une hirondelle ! Et non, maman, ça ne part pas au lavage.", c: ["Elsa M. : la main gauche en plus, celle qui fait tout"] },
    { n: "Transalpin Fret", d: "22 octobre", t: "Adieu Thomas. Toute l'équipe pense à sa famille.", c: ["Gilles F. : Un tragique accident."] },
    { n: "Marc D.", d: "5 octobre", s: "a_moto1", t: "Elle est à moi ! Payée comptant.", c: ["Fred : t'as braqué une banque ?", "Marc D. : des missions de conseil 😎"] }
  ],
  corbeille: { a: 6, l: [["Message transféré par erreur, de Marc", "Dimanche 8 novembre, 23:46", "Elle a pris le 23:52, voiture 14. Quelqu'un doit l'attendre à Nice, Gilles. Moi j'arrête, je ne veux pas finir comme Weil."]] },
  questions: [
    { q: "À quelle heure Elsa a-t-elle enfermé son téléphone ?", n: 1, r: ["2331", "1131"], ex: "Exemple : 21:15", ok: "23:31. Vingt et une minutes avant le départ. Elle avait tout prévu.", h: ["La consigne délivre un reçu.", "Regardez ses mails."] },
    { q: "Qui dormait vraiment sur la couchette 63 ?", r: ["judith", "juditha"], ex: "Un prénom", ok: "Judith, gauchère, avec son hirondelle au poignet. Elsa n'a jamais pris ce train.", h: ["Le contrôleur a remarqué deux détails.", "Quelqu'un montre son tatouage sur Cercle."] },
    { q: "Thomas avait découvert une société fantôme. Quel est son nom ?", r: ["renard", "renardconseil"], ex: "Un mot", ok: "RENARD Conseil. Six mails, six initiales.", h: ["Elsa a rangé six « dossiers classés ».", "Première lettre de chaque titre, de juin à juillet."] },
    { q: "Qui en est le gérant ?", r: ["marc", "marcdelcourt", "delcourt", "mdelcourt"], ex: "Un prénom", ok: "M. Delcourt : Marc, son fiancé. Elle l'a découvert dimanche.", h: ["Le registre est protégé par le nom de la société.", "La bijouterie connaît le nom de famille du futur marié."] },
    { q: "Combien Transalpin a-t-il versé en tout à cette société cette année ?", n: 1, r: ["127500"], ex: "En euros", ok: "Trois factures de 42 500 € : 127 500 €.", h: ["Une facture est dans l'album caché. Le code est son année de naissance à l'envers.", "1997 devient 7991. Il y a trois factures identiques."] },
    { q: "À quelle heure la montre de Thomas s'est-elle arrêtée ?", n: 1, r: ["1947", "747"], ex: "Exemple : 21:15", ok: "19:32 plus 15 minutes : 19:47. La corbeille vient d'être récupérée.", h: ["Une note parle de sa montre.", "Le message vocal a une heure de début."] },
    { q: "Gilles Ferrand dit qu'il était à Lyon. À quelle heure sa voiture est-elle passée au péage de Valmont ?", n: 1, r: ["2006", "806"], ex: "Exemple : 21:15", ok: "20:06.", h: ["Le parc automobile envoie un relevé.", "Mardi 20 octobre, au retour."] },
    { q: "La carrière est à combien de minutes de ce péage ?", n: 1, r: ["19"], ex: "En minutes", ok: "19 minutes. 19:47 plus 19 : 20:06. Il est parti à la seconde où Thomas est mort.", h: ["Les lieux ont une description.", "Regardez la carrière des Vaux."] },
    { q: "Elsa a caché ses papiers dans le « YOTPOT ». Quel mot faut-il lire ?", r: ["tiroir", "letiroir"], ex: "Six lettres", ok: "TIROIR. Chaque lettre est tapée une touche trop à droite.", h: ["Il faut un clavier français devant soi : A Z E R T Y U I O P.", "Y est à droite de T. O est à droite de I."] },
    { q: "Dans quelle voiture Marc a-t-il cru la voir monter ?", n: 1, r: ["14"], ex: "Un numéro", ok: "La 14, celle du billet. Il l'a aussitôt dit à Gilles.", h: ["Regardez la corbeille, ou le billet.", "Marc a transféré un message par erreur."] },
    { q: "Dans quel pays Elsa s'est-elle réfugiée ?", r: ["irlande", "ireland", "enirlande", "lirlande"], ex: "Un pays", ok: "L'Irlande. C'était collé sur sa valise.", h: ["Elle a donné trois couleurs à sa grand-mère.", "Agrandissez la photo de la valise."] },
    { q: "Quelle heure sera-t-il ici, en France, quand son avion se posera ?", n: 1, r: ["915", "0915"], ex: "Exemple : 21:15", ok: "08:15 là-bas, 09:15 ici.", h: ["Une note parle d'heure locale.", "Une heure de moins là-bas, donc une de plus ici."] },
    { q: "Remettez l'affaire dans l'ordre.", ordre: ["Renard Conseil est créée", "Thomas tombe dans la carrière", "Elsa interroge le registre des sociétés", "Le casier se referme", "Marc prévient Gilles", "Le contrôleur vérifie la couchette 63"], ok: "Janvier 2025, 20 octobre, 8 novembre dans la journée, 23:31, 23:46, 0:20.", h: ["Tout est daté dans les mails et la corbeille.", "Les trois derniers se jouent en moins d'une heure."] },
    { q: "Réunissez trois preuves contre Gilles Ferrand : la voix, la route, l'argent.", p: [["Dernier message de Thomas"], ["voiture de direction", "J'étais à Lyon"], ["Une des trois", "Votre recherche"]], ok: "La police rouvre l'enquête sur la mort de Thomas Weil.", h: ["Gardez les preuves depuis le téléphone.", "Le mémo de Thomas, le relevé de la voiture, la facture ou le registre."] }
  ],
  faits: [["Janvier 2025", "Gilles Ferrand fait créer une société vide, Renard Conseil, au nom de Marc Delcourt. Transalpin lui verse 127 500 € pour rien, et ils se partagent l'argent."], ["20 octobre", "Thomas Weil a compris. Gilles l'attire à la carrière et le pousse dans le vide à 19:47. Il repasse le péage à 20:06, alors qu'il se dit à Lyon."], ["Début novembre", "Elsa écoute le message de Thomas, retrouve les factures et découvre que son fiancé est complice."], ["Dimanche, 23:31", "Elle enferme son téléphone dans un casier pour que personne ne la suive."], ["23:52", "Judith monte dans le train avec son manteau rouge. Marc tombe dans le piège et prévient Gilles."], ["Dans la nuit", "Elsa prend la navette pour l'aéroport. À Nice, on attend une femme qui n'a jamais pris le train."]],
  fin: "Dans le deuxième tiroir du bureau, la police trouve les trois factures et une copie du message de Thomas. Gilles Ferrand est arrêté pour meurtre. Marc parle tout de suite, et beaucoup.\n\nElsa revient en décembre, pour témoigner. Elle porte le manteau rouge. Cette fois, elle se retourne.",
  dernier: ["Elsa", "Il pleut vraiment tout le temps. J'adore. Judith arrive vendredi, en vrai manteau à elle."]
});
