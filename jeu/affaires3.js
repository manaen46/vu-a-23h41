/* Quatre affaires « Expert », sans question à choix.
   q.n = réponse chiffrée, q.p = preuves à prendre dans le carnet (une par groupe), sinon réponse en lettres.
   verrous : applis fermées par un code. verrou sur une note, un mail ou un mémo. es : affaire tout en espagnol. */
AFFAIRES.push(
{
  id: "notaire", neuf: 1, titre: "L'heure du notaire", lieu: "Montcairn, Auvergne", niveau: "Expert", nom: "Étienne Valcourt", tint: "#3d4a2c",
  jour: "Vendredi 4 décembre", heure: "08:40", fond: "plaque",
  resume: "Un notaire au pied de son échelle, une horloge arrêtée, et quatre alibis presque parfaits.",
  dossier: "Étienne Valcourt, 64 ans, notaire, a été retrouvé inconscient jeudi soir au pied de l'échelle de sa bibliothèque. Tout le monde parle d'une chute. Le médecin, lui, a relevé la trace d'une main dans son dos. En tombant, Étienne a accroché l'horloge du bureau, qui s'est arrêtée. Sa femme, son fils, sa clerc et un client avaient tous une raison de lui en vouloir. Chacun a un alibi. L'un d'eux est faux, et un autre aussi, mais pas pour la même raison.",
  code: "1887", aideCode: "« Comme l'étude », répète sa femme. Il faut savoir lire la plaque.",
  notifs: [["Hélène", "L'hôpital dit qu'il est stable. Je n'arrive pas à dormir"], ["Serrure de l'étude", "Rapport de la nuit disponible"]],
  verrous: { banque: { code: "1996", aide: "Code de l'appli : l'année de notre mariage. Hélène ne me pardonnerait pas de l'oublier." } },
  sms: [
    { id: "helene", nom: "Hélène", c: "#8a4a5a", m: [
      ["d", "Mardi 1er décembre"], ["e", "12:10", "Tu as encore laissé l'horloge avancer. Un jour tu rateras un train"], ["m", "12:30", "Elle avance pour que je sois à l'heure. C'est tout un système"],
      ["d", "Jeudi 3 décembre"], ["e", "17:50", "Répétition de la chorale à 20 h. Ne m'attends pas pour la tisane"], ["m", "17:58", "Je reçois quelqu'un ce soir. Une conversation désagréable"], ["e", "17:59", "Adrien ?"], ["m", "18:03", "Non. Pire. Quelqu'un que j'estimais"], ["e", "22:41", "Je rentre et tu ne réponds pas. Pourquoi la lumière du bureau est allumée ?"]] },
    { id: "adrien", nom: "Adrien", c: "#3a6a8a", m: [
      ["d", "Dimanche 29 novembre"], ["e", "19:02", "Papa, juste une avance. Je te rembourse en janvier"], ["m", "19:20", "Tu m'as dit la même chose en juin"], ["e", "19:21", "Garde ton argent. Tu finiras tout seul avec"],
      ["d", "Vendredi 4 décembre"], ["e", "07:15", "Maman m'a dit. J'étais au ciné hier, tout le film, jusqu'à la fin. J'aurais dû passer te voir"], ["e", "08:35", "Bon. J'ai pas vu le film jusqu'au bout. Je suis parti jouer aux cartes chez Max, il a mis une photo. Je voulais pas que maman sache, pour les cartes", { a: 3 }]] },
    { id: "cecile", nom: "Cécile Fabre (clerc)", c: "#5a5a8a", m: [
      ["d", "Lundi 30 novembre"], ["e", "09:05", "Bonjour Maître, je m'occupe du rapprochement des comptes, inutile de vous fatiguer avec ça"], ["m", "09:20", "Laissez, Cécile, cela m'amuse. Comme les mots croisés"],
      ["d", "Jeudi 3 décembre"], ["e", "18:20", "Je rentre chez moi, je vous envoie le dossier Teissier dans la soirée"], ["m", "18:22", "Ne partez pas trop loin, il faudra que nous parlions"],
      ["d", "Vendredi 4 décembre"], ["e", "08:02", "Quelle horreur, Maître. Et dire qu'à 21:48 je vous écrivais tranquillement de chez moi. Si vous m'aviez répondu, j'aurais su"]] },
    { id: "teissier", nom: "R. Teissier (client)", c: "#7a5a2a", m: [
      ["d", "Mercredi 2 décembre"], ["e", "16:00", "Maître, ma vente traîne depuis trois mois. Où est passé mon acompte ?"], ["m", "16:12", "Il est au séquestre, monsieur Teissier. Il devrait y être."], ["e", "16:13", "Devrait ?!"],
      ["d", "Jeudi 3 décembre"], ["e", "19:30", "Je suis à Clermont pour la nuit. Demain je viens, et on s'expliquera"], ["e", "21:55", "Ma femme me dit que je suis trop dur avec vous. Bonne soirée quand même"]] }
  ],
  photos: [
    { s: "plaque", t: "La plaque, enfin nettoyée", d: "10 mars 2026" },
    { s: "bureau1", t: "Mon bureau. Ne riez pas.", d: "1er décembre 2026, 18:05" },
    { s: "echelle", t: "L'échelle de la bibliothèque, réparée", d: "14 octobre 2026" },
    { s: "bureau2", t: "Envoyée par la gendarmerie, pour identification des objets", d: "4 décembre 2026, 00:30" }
  ],
  mails: [
    { de: "Ciné-Palace", o: "Votre billet, Adrien V.", d: "3 déc., 19:50", t: "Séance de 20:15, salle 2.\nDurée : 1 h 52.\n\nParking souterrain : réglé à la sortie, avec la carte familiale." },
    { de: "Météo Montcairn", o: "Bulletin du jeudi 3 décembre", d: "4 déc., 06:00", t: "Récapitulatif de la veille :\n\nPluie continue de 7:20 à 18:10.\nPassage à la neige à 18:10, sans interruption jusqu'à 3:00.\nSol blanc dès 19:00. 11 cm au matin." },
    { de: "Cécile Fabre", o: "Dossier Teissier", d: "3 déc., 21:48", t: "Maître,\n\nVoici le dossier Teissier complété, comme promis. Je l'ai terminé ce soir devant ma fenêtre. Quelle pluie ! On se croirait en Bretagne, je ne ressortirais pour rien au monde.\n\nBonne nuit,\nCécile" },
    { de: "Serrure de l'étude", o: "Rapport de la nuit", d: "4 déc., 06:01", t: "Jeudi 3 décembre, après 18 h :\n\n18:21 : fermeture, clavier\n21:34 : ouverture, code se terminant par 71\n21:57 : fermeture, sans code (bouton intérieur)\n22:38 : ouverture, clé\n\nPour votre sécurité, les codes ne sont pas affichés en entier." }
  ],
  notes: [
    { t: "Registre du séquestre (recopié)", x: "Sorties normales, avec acte signé :\n\n14 janvier : 12 400 €\n2 avril : 23 000 €\n8 juillet : 15 900 €\n\nTout le reste n'a rien à faire là." },
    { t: "Petit jeu", x: "Le bénéficiaire des virements, tel que je l'ai noté pour que personne ne le lise par-dessus mon épaule :\n\nHBILWPUL\n\nJ'ai avancé chaque lettre dans l'alphabet, d'autant de rangs qu'il y a de barreaux à mon échelle. Pour relire, il suffit de redescendre." },
    { t: "Codes de la porte", verrou: "chene", aide: "Un mot de cinq lettres : « Il donne des glands et peut vivre cinq cents ans » (sans accent)", x: "Hélène : 3071\nAdrien : 2909\nCécile : 4471\nMénage : 8800\n\nLes changer en janvier." }
  ],
  agenda: [["12 juin", "Nos noces de perle ! 30 ans cette année"], ["Mar. 1er", "Comparer banque et registre"], ["Jeu. 3", "Recevoir X à l'étude, tard. Porte à code"], ["Ven. 4", "Prévenir la Chambre des notaires"], ["Dim. 6", "Déjeuner avec Adrien, si Dieu veut"]],
  appels: [["Hélène", "entrant, manqué (3 fois)", "Jeu. 22:25"], ["Chambre des notaires", "sortant, 9 min", "Jeu. 17:12"], ["Adrien", "sortant, sans réponse", "Jeu. 20:40"], ["R. Teissier", "entrant, 6 min", "Mer. 16:20"]],
  memos: [{ t: "Dictée 112", d: "Jeudi 3 décembre, 17:40", l: [["", "Étienne : Note pour moi-même. J'ai compris, pour l'argent."], ["", "Je n'appelle pas les gendarmes ce soir. Je veux d'abord entendre l'explication."], ["", "On ne forme pas quelqu'un pendant onze ans sans lui devoir au moins une chaise et une tisane."]] }],
  carte: { info: "Dernière position : étude Valcourt, sans interruption depuis jeudi matin.", p: [[48, 46, "Étude Valcourt", "Rue des Tilleuls. Code à la porte."], [70, 26, "Église Saint-Loup", "Chorale, à 4 minutes à pied."], [22, 30, "Ciné-Palace", "À 25 minutes en voiture."], [78, 74, "Gare", "Dernier train pour Clermont à 19:05."]] },
  banque: [["21 nov.", "Séquestre, virement sortant", "-9 450,00 €"], ["3 déc. 21:05", "Parking Ciné-Palace (carte familiale)", "-4,50 €"], ["30 sept.", "Séquestre, virement sortant", "-6 300,00 €"], ["8 juil.", "Séquestre, virement sortant", "-15 900,00 €"], ["19 mai", "Séquestre, virement sortant", "-8 750,00 €"], ["2 avr.", "Séquestre, virement sortant", "-23 000,00 €"], ["14 janv.", "Séquestre, virement sortant", "-12 400,00 €"]],
  cercle: [
    { n: "Chorale Saint-Loup", d: "Jeudi 3 décembre, 21:52", s: "chorale", t: "Répétition générale ! Merci à Hélène pour ce solo.", c: ["Père Guy : Fin à 22:30, comme promis aux voisins."] },
    { n: "Max D.", d: "Jeudi 3 décembre, 21:46", t: "Belote chez moi, Adrien perd déjà.", c: ["Adrien V. : supprime ça"] },
    { n: "Cécile F.", d: "15 août 2026", s: "maison", t: "Week-end à l'Aubépine, la maison de ma grand-mère. Le toit est refait à neuf, enfin !", c: ["Lucie : ça a dû te coûter un bras", "Cécile F. : j'ai mis de côté 😊"] }
  ],
  corbeille: { a: 7, l: [["Message effacé, de Cécile Fabre", "Jeudi 3 décembre, 21:29", "J'arrive. Je passe par la cour. Vous avez raison, autant en finir ce soir."]] },
  questions: [
    { q: "L'horloge du bureau s'est arrêtée dans la chute. À quelle heure Étienne est-il réellement tombé ?", n: 1, r: ["2150"], ex: "Exemple : 21:15", ok: "L'horloge marque 22:15, mais elle avance de 25 minutes : la chute a eu lieu à 21:50.", h: ["Hélène se moque de cette horloge depuis des années.", "Sur la photo prise mardi à 18:05, quelle heure marque-t-elle ?"] },
    { q: "Un objet a disparu du bureau entre les deux photos. Lequel ?", r: ["registre", "leregistre", "registrerouge", "leregistrerouge", "livre", "livrerouge", "cahier", "cahierrouge", "lelivrerouge", "lelivre"], ex: "Un mot", ok: "Le registre rouge du séquestre. Heureusement, Étienne l'avait recopié.", h: ["Comparez les objets, un par un, de gauche à droite.", "Il est rouge, et il compte l'argent des autres."] },
    { q: "Adrien jure qu'il a vu le film jusqu'au bout. À quelle heure est-il parti, en vérité ?", n: 1, r: ["2105"], ex: "Exemple : 21:15", ok: "21:05 au parking, pour un film qui finit à 22:07. Il vient d'avouer : il jouait aux cartes, et Max a une photo de 21:46.", h: ["Le billet dit qui paie le parking, et avec quelle carte.", "L'appli Banque est fermée. Agenda : noces de perle, 30 ans, en 2026."] },
    { q: "Combien d'argent a quitté le séquestre sans acte signé ?", n: 1, r: ["24500"], ex: "En euros", ok: "8 750 + 6 300 + 9 450 = 24 500 €.", h: ["Six virements à la banque, trois dans le registre.", "Additionnez ceux qui n'ont pas de date au registre."] },
    { q: "À quel nom partaient ces virements ?", r: ["aubepine", "laubepine"], ex: "Un mot", ok: "Aubépine. Sept barreaux, donc sept lettres en arrière.", h: ["Une note contient un mot illisible.", "Comptez les barreaux de l'échelle, puis reculez : H devient A."] },
    { q: "Qui se cache derrière ce nom ?", r: ["cecile", "fabre", "cecilefabre", "fabrececile"], ex: "Prénom et nom", ok: "La maison de famille de Cécile Fabre, au toit tout neuf. Mais elle a un alibi : un mail envoyé à 21:48.", h: ["Ce n'est pas une entreprise, c'est un lieu.", "Quelqu'un y a passé son week-end du 15 août."] },
    { q: "Le mail de 21:48 a été écrit bien plus tôt, et programmé. Avant quelle heure, forcément ?", n: 1, r: ["1810"], ex: "Exemple : 21:15", ok: "Elle parle de la pluie. Or il neige depuis 18:10. Le mail a été écrit l'après-midi.", h: ["Relisez son mail et regardez par la fenêtre avec elle.", "Un autre mail raconte le temps qu'il a fait."] },
    { q: "Quel code complet a ouvert la porte à 21:34 ?", n: 1, r: ["4471"], ex: "Quatre chiffres", ok: "4471, celui de Cécile. L'autre code en 71 est celui d'Hélène, qui chantait à Saint-Loup.", h: ["Deux codes se terminent par 71. La note qui les contient est verrouillée : c'est un arbre.", "Laquelle des deux personnes est photographiée ailleurs à 21:52 ?"] },
    { q: "Réunissez trois preuves contre Cécile : l'argent, la porte, le faux alibi.", p: [["Aubépine", "Petit jeu"], ["Rapport de la nuit", "Codes de la porte", "Je passe par la cour"], ["Bulletin du jeudi", "Dossier Teissier"]], ok: "Rien ne manque.", h: ["Gardez les preuves depuis le téléphone, puis choisissez-les ici.", "Il faut : son week-end à l'Aubépine ou le « petit jeu », le rapport de la serrure ou les codes, et le bulletin météo ou son mail."] }
  ],
  fin: "Cécile Fabre tient jusqu'au mot « neige ». Puis elle s'assoit. Onze ans d'étude, un toit qui fuyait, une première somme « empruntée » en mai. Jeudi, il lui avait préparé une tisane. Elle dit que c'est ça, le pire.\n\nÉtienne se réveille le samedi. Il demande d'abord des nouvelles d'Hélène, ensuite d'Adrien, et en troisième l'heure exacte.",
  dernier: ["Étienne", "J'ai fait remettre l'horloge en marche. Elle avance toujours. Hélène a renoncé."]
},
{
  id: "zoneblanche", neuf: 1, titre: "Zone blanche", lieu: "Cévennes", niveau: "Expert", nom: "Salomé Ferrer", tint: "#5a2f3a",
  jour: "Lundi 21 décembre", heure: "07:55", fond: "radio",
  resume: "Une animatrice de radio rouvre une vieille disparition. Trois jours plus tard, elle ne répond plus.",
  dossier: "Salomé Ferrer, 27 ans, anime « Zone blanche », une émission sur les affaires oubliées. Depuis novembre, elle s'intéresse à Julien Astier, un lycéen de 17 ans disparu une nuit de juin. Un auditeur anonyme lui envoie des messages codés. Dimanche soir, elle est partie seule en montagne. Sa voiture a été retrouvée vide, son téléphone sur le siège. Il fait -6 °C là-haut.",
  code: "1076", aideCode: "Son coanimateur Malo : « Elle ne quitte jamais sa fréquence. »",
  notifs: [["Malo", "T'es où ??? On est à l'antenne dans deux heures"], ["Irène Astier", "Mademoiselle, soyez prudente, je vous en prie"]],
  sms: [
    { id: "malo", nom: "Malo", c: "#3a7a6a", m: [
      ["d", "Vendredi 18 décembre"], ["m", "21:10", "Tu fais une drôle de tête en ce moment"], ["e", "21:14", "Fatigué. Laisse tomber l'affaire Astier, ça ne nous apportera que des ennuis"], ["m", "21:15", "Depuis quand tu as peur des ennuis"], ["e", "21:30", "Depuis que j'ai un loyer"],
      ["d", "Dimanche 20 décembre"], ["m", "18:20", "Je monte. Je sais où il est"], ["e", "18:41", "N'y va pas seule ! Je suis à Montpellier, je peux pas venir"], ["e", "18:42", "Salomé ?"],
      ["d", "Lundi 21 décembre"], ["e", "07:50", "Il y a un mail que t'aurais pas dû voir. Je voulais t'en parler. Rien à voir avec ta disparition, je te jure", { a: 4 }]] },
    { id: "irene", nom: "Irène Astier", c: "#7a5a7a", m: [
      ["d", "Mardi 1er décembre"], ["e", "10:00", "Cela a fait 28 ans cet été, mademoiselle. La nuit de la Saint-Jean avant l'heure, le 21 juin. Il était allé écouter la musique au village."], ["m", "10:20", "Je vous promets d'aller jusqu'au bout"],
      ["e", "10:31", "Il avait un petit travail, le soir, pour payer sa mobylette. On m'a dit qu'il avait volé la caisse et qu'il s'était enfui. Mon Julien rendait les pièces qu'il trouvait par terre."],
      ["d", "Jeudi 17 décembre"], ["e", "16:45", "L'ancien brigadier est passé à la maison. Très gentil. Il m'a demandé si vous aviez trouvé quelque chose."]] },
    { id: "gerard", nom: "Gérard Vaugier (ex-gendarme)", c: "#4a5a3a", m: [
      ["d", "Mercredi 9 décembre"], ["m", "14:00", "Bonjour monsieur, c'est vous qui avez signé le procès-verbal de la nuit du 21 juin ?"], ["e", "15:10", "En effet. Affaire simple : fugue. J'ai fait la route du col moi-même cette nuit-là, rien vu."], ["m", "15:12", "Vous tenez un garage maintenant ?"], ["e", "15:30", "Un petit héritage. On se reconvertit."],
      ["d", "Samedi 19 décembre"], ["e", "11:00", "J'espère que vous avez laissé tomber. Je n'ai d'ailleurs plus votre numéro en tête, je vous écris depuis un vieux message. Bonnes fêtes."]] },
    { id: "a47", nom: "Auditeur 47", c: "#333", m: [
      ["d", "Lundi 14 décembre"], ["e", "02:14", "Vous savez écouter. Alors écoutez. Je ne peux pas signer, je travaille encore ici."], ["m", "08:00", "Qui êtes-vous ?"],
      ["d", "Mercredi 16 décembre"], ["e", "02:20", "Vous vouliez savoir où il travaillait. Comme on écrivait à l'époque, sur nos premiers téléphones :\n7  666  6  7  33"], ["m", "08:05", "Pourquoi 47 ?"], ["e", "12:31", "Parce que c'est là que j'ai trouvé. Regardez qui l'a ouverte avant vous."],
      ["d", "Samedi 19 décembre"], ["e", "02:09", "Il a posé un cadenas là-haut. Il n'a pas d'imagination : toujours la nuit de Julien, jour, mois, année, six chiffres. Mais à l'envers, chiffre par chiffre."]] }
  ],
  photos: [
    { s: "radio", t: "Ma fréquence, ma vie", d: "3 septembre 2026" },
    { s: "pv", t: "Le procès-verbal, archives", d: "11 décembre 2026, 10:12" },
    { s: "acte", t: "L'acte de vente du garage", d: "11 décembre 2026, 10:40" },
    { s: "fiche", t: "La fiche de prêt collée sur la boîte", d: "18 décembre 2026, 16:05", cache: 1 },
    { s: "toucheshone", t: "Le premier téléphone de ma mère. Une lettre, plusieurs appuis !", d: "15 décembre 2026" }
  ],
  coffre: "1998", coffreAide: "L'année où Julien a disparu.",
  mails: [
    { de: "Archives municipales", o: "Votre demande de consultation", d: "10 déc.", t: "Bonjour,\n\nLes boîtes 40 à 49 sont consultables sur place. Chaque boîte porte une fiche avec le nom des personnes qui l'ont empruntée.\n\nNadia Lombard, archiviste\n(fermeture entre 12 h et 14 h)" },
    { de: "Ondes Studio", o: "Fwd : rachat de l'émission", d: "17 déc.", t: "Malo,\n\nNous confirmons notre offre : 12 000 € pour le nom « Zone blanche », versés à vous seul, à condition que l'épisode Astier ne soit jamais diffusé.\n\nVotre accord a bien été reçu ce matin.\n\n(transféré par erreur à salome@)", verrou: "rasteau", vaide: "Message protégé. Mot de passe de l'équipe : le nom de notre premier invité, Paul…, voir l'agenda" },
    { de: "Montre connectée", o: "Votre sortie de dimanche", d: "20 déc., 19:20", t: "Départ du parking : 18:52\nAltitude au départ : 1 190 m\nMarches montées : 120\nHauteur moyenne d'une marche : 20 cm\n\nConnexion perdue à 19:14." }
  ],
  notes: [
    { t: "Alphabet morse", x: "A ·—    B —···   C —·—·  D —··\nE ·     F ··—·   G ——·   H ····\nI ··    J ·———   K —·—   L ·—··\nM ——    N —·     O ———   P ·——·\nQ ——·—  R ·—·    S ···   T —\nU ··—   V ···—   W ·——   X —··—\nY —·——  Z ——··" },
    { t: "Ce qui cloche", x: "Du village au col : 38 km, que des virages.\nEn plein jour, il m'a fallu 52 minutes.\nComparer avec les heures du PV." },
    { t: "Plan de l'épisode 6", x: "1. La nuit\n2. Le PV impossible\n3. L'argent\n4. Qui parle ? (47)\n5. Là-haut" }
  ],
  agenda: [["Sept.", "Épisode 1, invité : Paul Rasteau"], ["Ven. 11", "Archives, 10 h"], ["Ven. 18", "Archives, boîte 47"], ["Dim. 20", "Monter. Prendre une lampe"], ["Lun. 21", "Direct à 10 h"]],
  appels: [["06 55 01 40 17", "entrant, 2 min", "Dim. 18:05"], ["Malo", "entrant, manqué (11 fois)", "Dim. 19:30"], ["Irène Astier", "sortant, 14 min", "Sam. 17:00"], ["Archives municipales", "entrant, 1 min", "Ven. 12:20"]],
  memos: [
    { t: "Reçu à 2 h 14, sur la fréquence", d: "Mardi 15 décembre", l: [["morse", "[bips]  ·—·   ·   ·—··   ·—   ··   ···"], ["", "Salomé : Six lettres. Quelqu'un émet depuis la vallée. Je fais écouter à Malo demain."]] },
    { t: "Appel du 06 55, enregistré", d: "Dimanche 20 décembre, 18:05", l: [["", "Voix déguisée : Vous voulez savoir où est Julien ? Montez au relais ce soir. Venez seule."], ["pas", "[bruit d'atelier, un pont élévateur, une clé qui tombe]"], ["", "Salomé : Qui est à l'appareil ?"], ["", "[la ligne coupe]"]] }
  ],
  carte: { info: "La voiture est au parking du Serre, 1 190 m.", p: [[30, 78, "Village", "Altitude 610 m."], [52, 52, "Parking du Serre", "Altitude 1 190 m. Départ de plusieurs sentiers."], [72, 34, "Relais du Pendu", "Altitude 1 198 m. Ruine, sans toit."], [60, 20, "Relais de l'Aigoulet", "Altitude 1 214 m. Bunker de la radio, porte de fer."], [28, 28, "Relais des Fades", "Altitude 1 232 m. Antenne neuve, grillagée."]] },
  banque: [["19 déc.", "Lampe frontale, piles", "-31,90 €"], ["18 déc.", "Photocopies, archives", "-2,40 €"], ["11 déc.", "Essence", "-48,00 €"], ["1 déc.", "Ondes locales, piges", "+610,00 €"]],
  cercle: [
    { n: "Garage Vaugier", d: "2 décembre", s: "garagev", t: "Pneus neige en promotion. Un seul numéro, le 06 55 01 40 17, demandez Gérard.", c: ["Lulu : toujours sympa"] },
    { n: "Zone blanche", d: "18 décembre", t: "Lundi, épisode 6. On a enfin quelque chose de solide sur Julien Astier. Restez avec nous.", c: ["Malo K. : on en reparle avant de promettre…"] },
    { n: "Malo K.", d: "Dimanche 20 décembre, 18:50", t: "Montpellier sous les lumières. J'avais besoin de réfléchir.", c: ["Zoé : contente de t'avoir vu !"] }
  ],
  corbeille: { a: 5, l: [["Brouillon effacé, à Malo", "Dimanche 20 décembre, 18:48", "C'est le garagiste. La voix au téléphone, le bruit derrière. Le relais où il m'envoie n'est pas une ruine : il y a une porte, et un cadenas. S'il m'arrive un truc, demande à l'Auditeur, il a le code."]] },
  questions: [
    { q: "Une nuit, quelqu'un a envoyé un mot en morse. Lequel ?", r: ["relais"], ex: "Six lettres", ok: "RELAIS. Mais il y en a trois dans la montagne.", h: ["Il y a un enregistrement dans les mémos, et un alphabet dans les notes.", "Première lettre : ·—· , c'est un R."] },
    { q: "Où Julien travaillait-il le soir ? L'Auditeur l'a écrit à l'ancienne.", r: ["pompe", "alapompe", "lapompe"], ex: "Un mot", ok: "POMPE : 7, 666, 6, 7, 33. Julien tenait la pompe à essence du garage.", h: ["Une photo montre comment on écrivait sur les vieux téléphones.", "7 = P, 666 = trois appuis sur 6 = O."] },
    { q: "D'après son procès-verbal, à quelle vitesse moyenne le brigadier aurait-il roulé jusqu'au col ?", n: 1, r: ["152"], ex: "En km/h", ok: "38 km en 15 minutes : 152 km/h, de nuit, dans les virages. Il n'est jamais allé au col.", h: ["Le PV donne deux heures. Une note de Salomé donne la distance.", "Un quart d'heure, donc multipliez les kilomètres par quatre."] },
    { q: "Malo cachait quelque chose. Combien a-t-il accepté pour enterrer l'épisode ?", n: 1, r: ["12000"], ex: "En euros", ok: "12 000 €. C'est lâche, mais dimanche soir il était bien à Montpellier, et Zoé l'a vu.", h: ["Un mail est protégé par un mot de passe.", "Le premier invité est dans l'agenda : Paul…"] },
    { q: "Qui est l'Auditeur 47 ?", r: ["nadialombard", "nadia", "lombard", "lombardnadia"], ex: "Prénom et nom", ok: "Nadia Lombard, l'archiviste. Elle travaille à la mairie, elle avait peur. La corbeille vient d'être récupérée.", h: ["47, c'est une boîte. Salomé a photographié la fiche, dans l'album caché.", "1998 ouvre l'album. Un seul nom revient, et cette personne n'écrit qu'en pleine nuit ou entre 12 h et 14 h."] },
    { q: "Combien a coûté le garage, acheté deux mois après la disparition ?", n: 1, r: ["180000"], ex: "En francs", ok: "180 000 francs en liquide, pour un brigadier. Quelqu'un a payé son silence, ou il s'est servi.", h: ["Salomé a photographié un acte.", "Il est écrit en toutes lettres."] },
    { q: "Quel est le numéro qui a attiré Salomé là-haut ? Donnez ses quatre derniers chiffres.", n: 1, r: ["4017"], ex: "Quatre chiffres", ok: "Le même que sur la publicité du garage Vaugier. Il disait ne plus avoir le numéro de Salomé.", h: ["Regardez ses appels de dimanche.", "Ce numéro apparaît aussi ailleurs, en vitrine."] },
    { q: "Dans quel relais faut-il la chercher ?", r: ["aigoulet", "laigoulet", "relaisdelaigoulet", "relaisaigoulet"], ex: "Son nom", ok: "1 190 m plus 120 marches de 20 cm : 1 214 m. C'est l'Aigoulet.", h: ["Sa montre a tout noté.", "120 × 20 cm = 24 m de montée. Comparez avec la carte."] },
    { q: "Les secours sont devant la porte. Quel est le code du cadenas ?", n: 1, r: ["896012"], ex: "Six chiffres", ok: "21 06 98, à l'envers : 896012. Le cadenas s'ouvre.", h: ["L'Auditeur a donné la recette.", "Écrivez la date sur six chiffres, puis lisez-la de droite à gauche."] },
    { q: "Réunissez trois preuves contre Vaugier : le faux procès-verbal, l'argent, le piège.", p: [["Le procès-verbal", "Ce qui cloche", "J'ai fait la route du col"], ["acte de vente", "Un petit héritage"], ["Pneus neige", "06 55", "je n'ai d'ailleurs plus"]], ok: "Vingt-huit ans après, le dossier Astier est rouvert.", h: ["Gardez les preuves depuis le téléphone : photos, messages, appels, Cercle.", "Il faut : la photo du PV, celle de l'acte, et le numéro du garage (l'appel ou la publicité)."] }
  ],
  fin: "Salomé est assise contre la porte, en hypothermie, sa lampe encore allumée. Au fond du bunker, sous une dalle, on retrouve la mobylette de Julien.\n\nEn juin 1998, Julien avait vu le brigadier vider la caisse de la pompe avec le patron. Vaugier parle au bout de deux jours. Irène Astier enterre son fils en janvier, avec toute la vallée derrière elle.\n\nL'épisode 6 est diffusé en direct. Malo n'est pas au micro. Nadia, si, et sous son vrai nom.",
  dernier: ["Irène Astier", "Je sais maintenant. On croit que cela ne change rien. Cela change tout. Merci."]
},
{
  id: "cadiz", neuf: 1, es: 1, titre: "La copla robada", lieu: "Cádiz, España", niveau: "Expert, en espagnol", nom: "Julia Montero", tint: "#1d5f86",
  jour: "Sábado 14 de febrero", heure: "09:30", fond: "antifaz",
  resume: "La noche de la final del Carnaval, la letrista desaparece y otra agrupación canta su copla.",
  dossier: "Julia Montero, 29 años, escribe las letras de la chirigota « Los Relojeros ». Anoche, durante la gran final, la agrupación rival cantó antes que ellos una copla idéntica a la suya. Julia salió del teatro furiosa y nadie la ha vuelto a ver. Su móvil apareció en el camerino. Alguien vendió la letra. Y Julia, que no es tonta, sospechaba desde hacía días.",
  code: "7313", aideCode: "Su abuela dice: « Las vidas de un gato, los pies que se le buscan, y los que se mantiene uno cuando es cabezota. »",
  notifs: [["Maricarmen", "Niña, tu máscara está en mi casa. ¿Dónde estás tú?"], ["Teatro del Mar", "Resultado de la final aplazado"]],
  verrous: { memos: { code: "155", aide: "Clave: los años que cumple el teatro en 2026." } },
  glos: [["letrista", "autor de las letras"], ["chirigota", "grupo cómico de Carnaval"], ["bajamar / pleamar", "marea baja / marea alta"], ["capicúa", "número que se lee igual al revés"], ["candado", "cierre con llave o código"], ["bulla", "ruido, jaleo"], ["pillar", "descubrir a alguien"]],
  sms: [
    { id: "rafa", nom: "Rafa (director)", c: "#a8452c", m: [
      ["d", "Lunes 9 de febrero"], ["e", "12:00", "Julia, ¿tienes ya la copla final? La necesito para los ensayos"], ["m", "12:40", "Te la mando a ti solo. Ni una palabra a nadie"], ["e", "12:41", "Soy una tumba"],
      ["d", "Viernes 13 de febrero"], ["e", "20:10", "Hoy ganamos, lo huelo"], ["m", "22:58", "¿Dónde te has metido? Salimos en una hora"], ["e", "23:36", "En la playa, tomando el aire, que estoy de los nervios. Mira qué bonita está ahora mismo, con las barcas flotando. Vuelvo enseguida"],
      ["d", "Sábado 14 de febrero"], ["e", "08:15", "Julia, por Dios, contesta. Anoche no me moví de la playa hasta las doce"]] },
    { id: "curro", nom: "Curro ❤", c: "#2f7a5a", m: [
      ["d", "Miércoles 11 de febrero"], ["e", "19:20", "Mi grupo tiene una copla nueva. No me dejan contarte nada"], ["m", "19:25", "Ni yo a ti la mía. Bueno, un trocito sí, mira tu correo. Es una prueba de amor"], ["e", "19:26", "¿Una prueba?"], ["m", "19:27", "Jajaja una prueba, sí"],
      ["d", "Sábado 14 de febrero"], ["e", "02:40", "Te juro que cuando empezamos a cantar me quedé helado. ¡Era la tuya! El director nos la dio el martes, dijo que la había comprado"], ["e", "02:41", "Dime dónde estás"]] },
    { id: "mari", nom: "Maricarmen (modista)", c: "#8a4a7a", m: [
      ["d", "Martes 10 de febrero"], ["e", "10:30", "Tu disfraz está listo. Pásate por el taller cuando quieras"], ["m", "10:35", "¿Cuál de los dos? ¿El tuyo o el del grupo?"], ["e", "10:40", "El del grupo, hija, donde guardáis los decorados. Nunca me acuerdo del número. Sé que es capicúa, pasado el treinta y antes del cuarenta"], ["m", "10:41", "Jajaja vale"],
      ["d", "Viernes 13 de febrero"], ["e", "23:20", "Rafa me ha pedido las llaves del taller. ¿A estas horas?"], ["e", "23:21", "Le he dicho que ahora tiene candado. Se lo puso él mismo, y me canta el número: « las que se cantan, y las velas a las que estoy yo ». Este hombre está sin un duro"]] },
    { id: "anselmo", nom: "Don Anselmo (jurado)", c: "#4a4a6a", m: [
      ["d", "Jueves 12 de febrero"], ["e", "17:00", "Señorita Montero, no puedo aceptar su correo. Un jurado no lee letras antes de la final."], ["m", "17:20", "Tiene usted razón, don Anselmo. Era justo lo que quería saber"], ["e", "17:25", "Me deja usted intrigado."]] }
  ],
  photos: [
    { s: "antifaz", t: "Lista para la final", d: "13 de febrero de 2026, 19:40" },
    { s: "teatromar", t: "El Teatro del Mar, con su fecha encima de la puerta", d: "1 de febrero de 2026" },
    { s: "caleta", t: "Foto recibida de Rafa", d: "13 de febrero de 2026, 23:36" },
    { s: "caletabaja", t: "La playa a la hora de la bajamar. Barcas en la arena", d: "7 de febrero de 2026" }
  ],
  mails: [
    { de: "Julia Montero (enviado)", o: "Estribillo definitivo", d: "9 y 11 feb.", t: "Enviado por separado a cuatro personas:\nRafa, Curro, Maricarmen y don Anselmo.\n\nTexto: véase cada copia.\n\n(Nota para mí: ninguna copia es igual. La lista está bien guardada.)" },
    { de: "Puerto de Cádiz", o: "Mareas del viernes 13 de febrero", d: "12 feb.", t: "Bajamar: 11:05\nPleamar: 17:20\nBajamar: 23:31\n\nPuesta de sol: 19:03\n\nAtención: en bajamar, las barcas de la playa quedan en seco." },
    { de: "Teatro del Mar", o: "Liquidación de la taquilla, función benéfica", d: "8 feb.", t: "Entradas vendidas: 128\nPrecio: 15 € cada una\n\nEl importe completo se entregó en efectivo a su director para que lo ingresara en la cuenta del grupo." }
  ],
  notes: [
    { t: "Copla de despedida", x: "Tiene la luna un reloj parado,\nA nadie dice qué hora es.\nLlora un relojero enamorado,\nLe sobran horas, le falta un mes.\nEspera, niña, que ya ha sonado:\nRompe la noche y empieza otra vez.\n\n(Si algún día me pierdo, leed solo el principio.)" },
    { t: "Las cuatro copias", verrou: "chivato", aide: "Persona que lo cuenta todo, en siete letras. Empieza por CH", x: "Una palabra distinta en cada una, para pillar al traidor:\n\nCurro: « se fue la barquita »\nMaricarmen: « se fue la barquilla »\nRafa: « se fue la barcaza »\nDon Anselmo: « se fue el barquito »" },
    { t: "Refranes que me faltan", x: "Buscarle tres pies al gato.\nTener siete vidas (los gatos ingleses, nueve).\nMantenerse en sus trece.\nCantar las cuarenta.\nEstar a dos velas = no tener dinero." }
  ],
  agenda: [["Lun. 9", "Mandar las copias, una por una"], ["Jue. 12", "¿Ha picado alguien?"], ["Vie. 13", "FINAL. Rivales 23:00, nosotros 00:15"], ["Sáb. 14", "Decir la verdad delante de todos"]],
  appels: [["Rafa", "entrante, 1 min", "Vie. 23:33"], ["Maricarmen", "entrante, perdida", "Sáb. 00:10"], ["Curro", "entrante, perdida (8)", "Sáb."], ["Abuela", "saliente, 21 min", "Vie. 13:00"]],
  memos: [
    { t: "Ensayo, risas", d: "Miércoles 4 de febrero", l: [["", "Rafa: ¡Más bulla, que parecéis un entierro!"], ["", "Julia: Es que somos relojeros, Rafa. Vamos con retraso."]] },
    { t: "Final, desde el pasillo", d: "Viernes 13 de febrero, 23:12", l: [["corne", "[música, bombo y platillos]"], ["", "Coro rival: « …y con la marea se fue la barcaza, y el pobre relojero se quedó en la plaza… »"], ["", "Julia (en voz baja): Ya te tengo."]] },
    { t: "Sin título", d: "Viernes 13 de febrero, 23:34", l: [["", "Julia: Me ha llamado. Dice que me lo explica todo, que vaya ahora mismo."], ["", "Son las doce menos veinticinco y salgo por la puerta de artistas."], ["", "No está en la playa. En la llamada se oía la máquina de coser."], ["porte", "[una puerta]"]] }
  ],
  carte: { info: "El móvil no se ha movido del teatro.", p: [[36, 40, "Teatro del Mar", "Camerino 4."], [14, 58, "Playa de la Caleta", "Barcas. A 12 minutos del teatro."], [66, 62, "Calle del Rosario", "Talleres y almacenes, del 1 al 60."], [80, 24, "Casa de la abuela", "Domingo, comida."]] },
  banque: [["12 feb.", "Cuenta del grupo: telas", "-210,00 €"], ["9 feb.", "Cuenta del grupo: ingreso taquilla (Rafa)", "+1 380,00 €"], ["3 feb.", "Cuenta del grupo: alquiler taller", "-260,00 €"], ["1 feb.", "Cuenta del grupo: cuotas", "+300,00 €"]],
  cercle: [
    { n: "Chirigota Los Relojeros", d: "8 de febrero", t: "¡Lleno en la función benéfica! Gracias, Cádiz. Todo el dinero va para los disfraces." },
    { n: "Los del Compás (rivales)", d: "13 de febrero, 23:40", t: "¡Menuda copla! Pagada a precio de oro, pero ha valido la pena.", c: ["Curro : ¿Pagada a quién?", "(comentario borrado por el autor)"] },
    { n: "Rafa El Relojero", d: "13 de febrero, 17:25", s: "caleta", t: "Un paseo por la Caleta antes de la batalla.", c: ["Paqui : ¡Qué marea más alta!"] }
  ],
  corbeille: { a: 6, l: [["Mensaje borrado, de Rafa", "Viernes 13, 23:38", "Ven al sitio de los decorados, no al teatro. Te devuelvo lo de la taquilla y lo hablamos sin gritar."]] },
  questions: [
    { q: "¿A qué hora exacta salió Julia del teatro?", n: 1, r: ["2335", "1135"], ex: "Ejemplo: 21:15", ok: "« Las doce menos veinticinco »: las 23:35. Dos minutos después de una llamada de Rafa.", h: ["Los audios están cerrados. El teatro lleva la fecha encima de la puerta.", "2026 menos 1871. Luego escucha el último audio y pasa la hora a cifras."] },
    { q: "Julia dejó un mensaje escondido en su copla de despedida. ¿Qué palabra es?", r: ["taller", "eltaller"], ex: "Seis letras", ok: "Un acróstico: T, A, L, L, E, R.", h: ["« Leed solo el principio. »", "La primera letra de cada verso."] },
    { q: "¿Cuánto dinero de la función benéfica no llegó nunca a la cuenta del grupo?", n: 1, r: ["540"], ex: "En euros", ok: "128 × 15 = 1.920 €. Rafa ingresó 1.380 €. Faltan 540 €.", h: ["El teatro da el número de entradas y el precio.", "Compara con el ingreso del 9 de febrero en el banco."] },
    { q: "Julia tendió una trampa. ¿Qué palabra delata al traidor?", r: ["barcaza", "labarcaza"], ex: "Una palabra", ok: "« Barcaza ». Solo una de las cuatro copias la llevaba.", h: ["Escucha lo que canta el coro rival.", "« …y con la marea se fue la… »"] },
    { q: "Entonces, ¿quién vendió la copla?", r: ["rafa", "rafaelrelojero", "elrelojero"], ex: "Un nombre", ok: "Rafa, el director. Pero dice que estaba en la playa y tiene una foto.", h: ["La lista de las copias está cerrada con una palabra: quien lo cuenta todo.", "CHIVATO. Mira a quién le tocó « barcaza »."] },
    { q: "La foto de la playa no es de las 23:36. ¿A qué hora había de verdad tanta agua?", n: 1, r: ["1720", "520"], ex: "Ejemplo: 21:15", ok: "Pleamar a las 17:20. A las 23:31 las barcas estaban en seco. La coartada se hunde.", h: ["¿Las barcas flotan o están en la arena?", "El puerto publica el horario de las mareas."] },
    { q: "Hay que ir al taller del grupo. ¿Qué número de la calle del Rosario es?", n: 1, r: ["33"], ex: "Un número", ok: "El 33, que se lee igual del derecho y del revés.", h: ["Maricarmen nunca se acuerda, pero da una pista.", "Capicúa, entre 30 y 40."] },
    { q: "La puerta tiene un candado. ¿Cuál es el código?", n: 1, r: ["402"], ex: "Tres cifras", ok: "Cantar las 40 y estar a 2 velas: 402. ¡Abierto!", h: ["Rafa se lo cantó a Maricarmen con dos refranes.", "Las notas de Julia tienen los refranes completos."] },
    { q: "Reúne tres pruebas contra Rafa: la palabra, la marea y el dinero.", p: [["Final, desde el pasillo", "Las cuatro copias"], ["Mareas del viernes", "con las barcas flotando", "Foto recibida de Rafa", "Un paseo por la Caleta"], ["Liquidación de la taquilla", "ingreso taquilla", "lo de la taquilla"]], ok: "Ni una palabra más.", h: ["Guarda las pruebas desde el teléfono y elígelas aquí.", "El audio o la lista, las mareas o la foto, la taquilla o el ingreso."] }
  ],
  fin: "Julia está en el taller, encerrada entre lunas de cartón, ronca de gritar. Rafa solo quería « que se calmara » hasta que terminase la final. Debía dinero a medio Cádiz, había cogido lo de la taquilla y vendió la copla para taparlo.\n\nEl jurado anula el resultado y repite la final el domingo. Los Relojeros salen sin director. Julia canta la copla con la palabra que le da la gana.",
  dernier: ["Julia", "Hemos quedado segundos. ¡Segundos! Pero el teatro entero cantaba. Gracias, de verdad."]
},
{
  id: "milonga", neuf: 1, es: 1, titre: "Fuego en la milonga", lieu: "Buenos Aires, Argentina", niveau: "Expert, en espagnol", nom: "Tomás Iriarte", tint: "#6b1f2a",
  jour: "Domingo 20 de diciembre", heure: "10:10", fond: "disco",
  resume: "Un salón de tango arde de noche. El músico al que todos acusan se esconde, y su celular habla por él.",
  dossier: "Tomás Iriarte, 31 años, toca el bandoneón en La Paloma Gris, una milonga de barrio. El sábado a la noche, el salón se incendió. No hubo heridos. Un vecino vio salir a Tomás corriendo y la policía lo busca. El dueño, Horacio Duarte, estaba en Madrid. Tomás se escondió, pero dejó su celular a una amiga con un papelito: « Yo no fui. Leé todo. »",
  code: "7835", aideCode: "En el papelito: « El disco del abuelo: las vueltas y después el año, cortito. »",
  notifs: [["Malena", "Tomi, no salgas de donde estás"], ["Bomberos", "Informe preliminar disponible"]],
  glos: [["vesre", "decir las palabras con las sílabas al revés: tango, gotán"], ["laburo", "trabajo"], ["guita", "dinero"], ["milonga", "lugar donde se baila tango"], ["subte", "metro"], ["afanar", "robar"], ["querosén", "combustible para estufas"], ["trucho", "falso"]],
  sms: [
    { id: "malena", nom: "Malena", c: "#a83a5a", m: [
      ["d", "Viernes 18 de diciembre"], ["m", "15:00", "Che, ¿vos sabías que Horacio quiere vender La Paloma?"], ["e", "15:10", "¿Vender? ¡Si juró que lo iban a sacar con los pies para adelante!"], ["m", "15:12", "Encontré un sobre. No se lee nada, está todo al revés"],
      ["d", "Sábado 19 de diciembre"], ["m", "23:58", "Male se prendió fuego todo. Entré a sacar los bandoneones y me vieron. Van a decir que fui yo"], ["e", "23:59", "¡Rajá de ahí! ¿Adónde vas?"],
      ["d", "Domingo 20 de diciembre"], ["m", "00:20", "Subte, como si fuéramos al puerto. La cuarta después de Rosales. Ahí vive mi vieja maestra, no se lo digas a nadie"], ["e", "00:21", "Tranquilo. Borrá esto"], ["m", "00:22", "No. Si me pasa algo, que alguien sepa contar"]] },
    { id: "horacio", nom: "Horacio Duarte (dueño)", c: "#3a4a6a", m: [
      ["d", "Jueves 17 de diciembre"], ["e", "11:00", "Pibe, me voy unos días a Madrid. Te quedás a cargo. Hay que calentar el salón, compré querosén para las estufas"], ["m", "11:05", "¿Estufas en diciembre? ¡Hace treinta grados!"], ["e", "11:20", "A la noche refresca."],
      ["d", "Sábado 19 de diciembre"], ["e", "23:41", "Acá recién llego al hotel, en pleno centro de Madrid. Te mando foto. ¿Todo tranquilo por allá?"],
      ["d", "Domingo 20 de diciembre"], ["e", "01:30", "¡Me llamaron los bomberos! ¡Mi salón! Tomás, ¿qué hiciste?"]] },
    { id: "flaco", nom: "El Flaco Nievas", c: "#5a6a2a", m: [
      ["d", "Miércoles 16 de diciembre"], ["e", "20:00", "Me bajaste del show del sábado, hermano. Eso no se hace"], ["m", "20:10", "Fue Horacio, no yo"], ["e", "20:11", "Siempre es otro"],
      ["d", "Sábado 19 de diciembre"], ["e", "21:30", "Tenemos que hablar de Horacio. Por acá no, que lee todo. Venite al feca de la lleca del Rofa, a la cheno. Estoy hasta que cierren"], ["m", "21:34", "Voy"], ["e", "23:36", "¿Ves que no estoy loco? Guardá bien ese sobre"]] },
    { id: "ing", nom: "Ing. Bianchi", c: "#666", m: [
      ["d", "Martes 15 de diciembre"], ["e", "09:00", "Señor Iriarte, retiramos medidas del terreno el lunes. Por favor, deje abierto."], ["m", "09:30", "¿Qué terreno? Esto es una milonga"], ["e", "09:31", "Disculpe, número equivocado."]] }
  ],
  photos: [
    { s: "disco", t: "El disco del abuelo", d: "3 de mayo de 2026" },
    { s: "sobre", t: "El sobre, reflejado en el espejo del camarín", d: "18 de diciembre de 2026, 14:50" },
    { s: "relojmadrid", t: "Foto recibida de Horacio", d: "19 de diciembre de 2026, 23:41" },
    { s: "escala", t: "Para mis alumnos: la escala, de la 1 a la 7", d: "2 de marzo de 2026" },
    { s: "partitura", t: "Mi melodía secreta. Cuatro notas.", d: "18 de diciembre de 2026, 16:00" }
  ],
  mails: [
    { de: "Bomberos de la Ciudad", o: "Informe preliminar", d: "20 dic.", t: "Alarma automática del salón: 23:32.\n\nSegún el fabricante, ese detector, muy viejo, tarda 22 minutos en activarse desde el inicio del fuego en el depósito.\n\nOrigen: el depósito del fondo, cerrado con llave. No hay puerta forzada. Acelerante: querosén." },
    { de: "Seguros del Plata", o: "Póliza ampliada", d: "2 dic.", t: "Estimado Sr. Duarte (copia: administración La Paloma Gris):\n\nDesde el 1 de diciembre, el salón está asegurado por el triple de su valor en caso de incendio." },
    { de: "Registro de Sociedades", o: "Su consulta del 18/12", d: "19 dic.", t: "Sociedad consultada: SILENCIO S.A.\nObjeto: compra de terrenos y construcción de torres.\n\nSocios: E. Bianchi (50 %), H. D. (50 %).\n\nEl segundo socio figura además como titular del local de la calle Paloma 440.", verrou: "3615", vaide: "Correo protegido. La clave es mi melodía: cada nota, su número en la escala." },
    { de: "Aerolíneas del Sur", o: "Pasaje no utilizado", d: "18 dic.", a: 6, t: "Sr. Horacio Duarte (copia: administración):\n\nUsted no se presentó al vuelo Buenos Aires-Madrid del jueves 17 de diciembre. Puede pedir la devolución de las tasas." }
  ],
  notes: [
    { t: "Vesre para turistas", x: "tango → gotán\ncafé → feca\ncalle → lleca\nnoche → cheno\namigo → gomía\n\nSe agarran las sílabas y se dan vuelta. Los porteños lo hacemos sin pensar." },
    { t: "Horarios", x: "Llamar a Pablo en Madrid: en diciembre, allá son cuatro horas más que acá. Si lo llamo a la noche, lo despierto." },
    { t: "Quién tiene llave del depósito", x: "Horacio.\nY nadie más. Yo se la pedí tres veces." }
  ],
  agenda: [["Jue. 17", "Horacio viaja (dice)"], ["Vie. 18", "Mirar el sobre. Preguntar en el Registro"], ["Sáb. 19", "Show 20:00. Después, el Flaco"], ["Lun. 21", "Vienen a « medir el terreno »"]],
  appels: [["Horacio Duarte", "saliente, sin respuesta (5)", "Sáb. 23:55"], ["Malena", "entrante, 3 min", "Dom. 00:01"], ["Pablo (Madrid)", "saliente, 7 min", "Vie. 18:00"], ["Comisaría", "entrante, perdida", "Dom. 08:00"]],
  memos: [
    { t: "Idea para un tango", d: "Lunes 14 de diciembre", l: [["", "Tomás: « Me dijiste que volvías, y volviste, pero tarde. » Bueno. Le falta algo. Le falta todo."]] },
    { t: "Llamada de Horacio, sábado", d: "Sábado 19 de diciembre, 22:45", l: [["", "Horacio: Sí, sí, acá en Madrid, un frío bárbaro, voy para el hotel. Pero no se corta la luz, no como allá."], ["corne", "[bocina grave de un barco, muy cerca]"], ["", "Tomás: ¿Eso es un barco?"], ["", "Horacio: Es… la tele. Bueno, pibe, te dejo, cuidame el salón."]] }
  ],
  carte: { info: "Subte, línea única, sentido Puerto: Terminal Sur, Molinos, Rosales, Plaza Nueva, Correo, Lavalleja, Olivares, Puerto.", p: [[30, 56, "La Paloma Gris", "Calle Paloma 440. Salón y depósito."], [54, 40, "Café del Faro", "Abierto hasta las 23:30."], [84, 60, "Puerto", "Hoteles baratos y barcos toda la noche. A 15 minutos de la milonga."], [16, 24, "Terminal Sur", "Inicio del subte."]] },
  banque: [["19 dic. 22:15", "Café del Faro", "-6.400 $"], ["16 dic.", "Cuenta La Paloma: Ferretería Sur, querosén", "-75.000 $"], ["15 dic.", "Sueldo", "+610.000 $"], ["10 dic.", "Cuenta La Paloma: Seguros del Plata", "-240.000 $"]],
  cercle: [
    { n: "Ferretería Sur", d: "14 de diciembre", t: "Querosén a 1.250 pesos el litro. ¡Llevá tu bidón!", c: ["Doña Rosa : ¿Quién compra querosén en verano?"] },
    { n: "La Paloma Gris", d: "19 de diciembre, 19:00", t: "Esta noche, última función del año. Cerramos a las 22:00, prohibido llorar." },
    { n: "Café del Faro", d: "19 de diciembre, 23:30", s: "cafe", t: "Cerramos con dos bandoneonistas discutiendo. Clásico. Se fueron recién.", c: ["El Flaco N. : ¡Discutiendo no, conversando!"] }
  ],
  corbeille: { a: 5, l: [["Mensaje borrado, de Horacio Duarte", "Sábado 19 de diciembre, 18:10", "Pibe, esta noche andate temprano y dejá todo apagado. Haceme caso por una vez."]] },
  questions: [
    { q: "El Flaco lo citó en una calle, pero habló en vesre. ¿Cómo se llama la calle, bien dicha?", r: ["faro", "delfaro", "calledelfaro", "callefaro", "elfaro"], ex: "Una palabra", ok: "« Rofa »: Faro. En el café del Faro estuvieron los dos hasta las 23:30.", h: ["Tomás tiene una nota para turistas.", "Dale vuelta a las sílabas: ro-fa."] },
    { q: "¿A qué hora empezó realmente el fuego?", n: 1, r: ["2310", "1110"], ex: "Ejemplo: 21:15", ok: "La alarma sonó a las 23:32, con 22 minutos de retraso: 23:10. A esa hora, Tomás estaba en el café.", h: ["Los bomberos dan la hora de la alarma, no la del fuego.", "Restale lo que tarda el detector."] },
    { q: "Horacio mandó una foto « desde Madrid ». Cuando acá eran las 23:40, ¿qué hora tenía que marcar aquel reloj?", n: 1, r: ["0340", "340"], ex: "Ejemplo: 21:15", ok: "Las 03:40. Pero el reloj de la foto marca las doce menos veinte: Horacio nunca salió de Buenos Aires.", h: ["Tomás tiene un amigo en Madrid y anotó la diferencia.", "Cuatro horas más. Pasada la medianoche."] },
    { q: "¿Cuántos litros de querosén compró Horacio, en pleno verano?", n: 1, r: ["60"], ex: "Un número", ok: "75.000 pesos a 1.250 el litro: 60 litros.", h: ["El banco dice cuánto gastó y dónde.", "La ferretería publicó el precio. Dividí."] },
    { q: "¿Qué empresa aparece en el sobre del espejo?", r: ["silencio", "silenciosa"], ex: "Una palabra", ok: "SILENCIO S.A. Tomás ya había preguntado por ella en el Registro.", h: ["Es una foto en un espejo.", "Leelo de derecha a izquierda."] },
    { q: "El Registro da las iniciales de un socio. ¿Quién es?", r: ["horacioduarte", "horacio", "duarte", "duartehoracio"], ex: "Nombre y apellido", ok: "Horacio Duarte se vendía el terreno a sí mismo. Y acaba de llegar un correo de la aerolínea.", h: ["El correo está protegido por una melodía. Compará la partitura con la escala.", "Mi, la, do, sol: 3615."] },
    { q: "Horacio tampoco estaba lejos. En la llamada se oye algo. ¿En qué lugar del mapa se escondía?", r: ["puerto", "elpuerto", "enelpuerto"], ex: "Una palabra", ok: "La bocina de un barco, muy cerca. En Madrid no hay mar.", h: ["Escuchá el audio del sábado.", "¿Qué suena detrás? Buscalo en Lugares."] },
    { q: "Hay que avisar a Tomás de que está a salvo. ¿En qué estación de subte vive su maestra?", r: ["olivares"], ex: "Un nombre", ok: "Olivares, la cuarta después de Rosales en sentido Puerto.", h: ["Se lo contó a Malena esa noche.", "Las estaciones están en Lugares. Empezá a contar después de Rosales."] },
    { q: "Reuní tres pruebas contra Horacio: el motivo, la mentira de Madrid y el combustible.", p: [["consulta del 18/12", "Póliza ampliada", "El sobre"], ["Pasaje no utilizado", "Foto recibida de Horacio", "Llamada de Horacio", "recién llego al hotel"], ["querosén", "Informe preliminar", "llave del depósito"]], ok: "Con esto alcanza y sobra.", h: ["Guardá las pruebas desde el celular y elegilas acá.", "La póliza o el Registro, el pasaje o la foto, el querosén o el informe."] }
  ],
  fin: "La policía encuentra a Horacio Duarte en un hotel del puerto, con la valija llena de ropa de invierno que nunca usó. El seguro, el terreno, la torre de veinte pisos: estaba todo firmado antes de prender el primer fósforo.\n\nTomás vuelve al barrio con los dos bandoneones que salvó. En Nochebuena, La Paloma Gris abre en la vereda, entre las cenizas, con sillas prestadas. Baila hasta el comisario.",
  dernier: ["Tomás", "Le encontré el final al tango. Se llama « Cuatro después de Rosales ». Está dedicado a vos."]
});
