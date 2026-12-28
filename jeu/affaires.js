/* Les trois affaires. Tout est inventé.
   Messages : ["d", jour] ou ["e"|"m", heure, texte, {tr:traduction, a:étape}]
   e = reçu, m = envoyé par la propriétaire. a = visible après N questions résolues. */
const AFFAIRES = [
{
  id: "semaphore", titre: "Le dernier bac", lieu: "Port-Aubin, Bretagne", niveau: "Facile", nom: "Maëlle Kervella", tint: "#1f5c66",
  jour: "Samedi 14 novembre", heure: "09:12", fond: "chat",
  resume: "Une apprentie journaliste n'est pas rentrée. Son téléphone a été repêché sur la cale nord, encore allumé.",
  dossier: "Maëlle Kervella, 26 ans, travaille au Courrier d'Aubin. Elle a disparu dans la nuit de vendredi à samedi. Un pêcheur a trouvé son téléphone sur la cale nord à 7 h. Sa sœur Solène vous le confie. Le temps presse : il a gelé cette nuit.",
  code: "1403", aideCode: "D'après sa sœur, son code est la date d'adoption de son chat : le jour, puis le mois.",
  notifs: [["Solène", "Moustache te cherche partout. Rappelle-moi"], ["Agenda", "14 mars : anniversaire d'adoption de Moustache (chaque année)"]],
  sms: [
    { id: "solene", nom: "Solène", c: "#c4553d", m: [
      ["d", "Mercredi 11 novembre"],
      ["e", "19:20", "Tu viens dimanche ? Maman fait le far"],
      ["m", "19:24", "oui ma Sol jviens avec Moustache"],
      ["m", "19:24", "et jaurai un truc énorme à te raconter"],
      ["e", "19:26", "Un truc de boulot ou un truc de cœur ?"],
      ["m", "19:31", "de boulot ma Sol le cœur est en travaux mdr"],
      ["d", "Vendredi 13 novembre"],
      ["m", "18:02", "ma Sol si jamais je réponds pas ce soir cest que je bosse"],
      ["e", "18:05", "Un vendredi 13. Tu cherches les ennuis"],
      ["m", "23:41", "Solène, je rentre à pied, tout va bien. Ne m'attends pas. Bien à toi."],
      ["d", "Samedi 14 novembre"],
      ["e", "00:15", "Bien à toi ???"],
      ["e", "07:48", "Maëlle un monsieur vient de m'appeler avec TON téléphone. Où es-tu"]] },
    { id: "theo", nom: "Théo", c: "#456b9a", m: [
      ["d", "Jeudi 12 novembre"],
      ["e", "21:03", "On peut se parler ? Vraiment parler"],
      ["m", "21:40", "théo on a rompu en août"],
      ["e", "21:41", "Il y a quelque chose que tu dois savoir et je préfère que ça vienne de moi"],
      ["d", "Vendredi 13 novembre"],
      ["e", "20:15", "Tu fais quoi ce soir ?"],
      ["e", "20:58", "Bon. Tant pis"],
      ["d", "Samedi 14 novembre"],
      ["e", "08:30", "Solène m'a appelé. Je te jure que j'étais chez moi toute la soirée, seul. Donne des nouvelles"]] },
    { id: "ines", nom: "Inès (coloc)", c: "#8a5a9c", m: [
      ["d", "Vendredi 13 novembre"],
      ["e", "17:30", "Je sors ce soir, je rentre tard"],
      ["m", "17:33", "avec qui 👀"],
      ["e", "17:50", "Des gens du boulot"],
      ["m", "17:51", "amuse toi et prends tes clés cette fois"],
      ["d", "Samedi 14 novembre"],
      ["e", "02:12", "T'es pas là ? Ton lit est pas défait"],
      ["e", "09:40", "Ok il faut que je te dise. J'étais avec Théo hier. On se voit depuis octobre. On a menti tous les deux, on avait honte, mais on t'a RIEN fait. Reviens s'il te plaît", { a: 4 }]] },
    { id: "bruno", nom: "Bruno Lagarde (réd. chef)", c: "#5b6b3a", m: [
      ["d", "Lundi 2 novembre"],
      ["e", "09:10", "Bonjour Maëlle, il me manque ton papier sur la criée. Bien à toi."],
      ["m", "09:12", "il arrive chef"],
      ["d", "Vendredi 6 novembre"],
      ["e", "18:44", "Maëlle, les clés de la rédaction sont chez moi, 8 rue des Cordiers. Passe quand tu veux. Bien à toi."],
      ["m", "18:50", "super merci"],
      ["d", "Jeudi 12 novembre"],
      ["m", "15:02", "chef jai un gros sujet je vous en parle dès que cest solide"],
      ["e", "15:20", "Je suis curieux. Sur quoi ?"],
      ["m", "15:21", "surprise"],
      ["d", "Samedi 14 novembre"],
      ["e", "08:10", "Maëlle, rentre te réchauffer, il devait faire un froid terrible là-haut cette nuit. On fera le point lundi. Bien à toi."]] },
    { id: "vigie", nom: "Vigie (numéro masqué)", c: "#4a4a4a", m: [
      ["d", "Mardi 3 novembre"],
      ["e", "22:15", "Vous êtes la journaliste ? Regardez où vont les dons des Vigies. Le nouveau canot n'a jamais été commandé."],
      ["m", "22:20", "qui êtes vous"],
      ["e", "22:21", "Quelqu'un qui a signé sans lire."],
      ["d", "Vendredi 13 novembre"],
      ["e", "12:00", "23 h 15, cale nord. J'apporte les relevés. Venez seule."],
      ["m", "12:04", "jy serai"],
      ["d", "Samedi 14 novembre"],
      ["e", "10:05", "Je suis Brieuc Le Goff, président des Vigies. C'est moi qui vous écrivais. Je l'ai quittée à 23 h 20, elle allait bien, elle téléphonait à quelqu'un en qui elle avait confiance.", { a: 5 }]] }
  ],
  photos: [
    { s: "chat", t: "Moustache fait la loge", d: "14 mars 2024" },
    { s: "bateau", t: "La Petite Ourse, le bateau de papi", d: "9 août 2026, 18:22" },
    { s: "semaphore", t: "Balade à l'ancien sémaphore avec l'équipe du journal. Quelle vue !", d: "20 septembre 2026, 17:05" },
    { s: "canot", t: "Affiche des Vigies : « 40 000 € pour un nouveau canot »", d: "4 novembre 2026, 12:31" }
  ],
  mails: [
    { de: "Les Vigies d'Aubin", o: "Merci pour votre don", d: "5 nov.", t: "Chère donatrice,\n\nVos 20 € aideront à financer notre futur canot de sauvetage. Grâce à vous, 40 000 € ont déjà été réunis.\n\nBrieuc Le Goff, président" },
    { de: "Chantier naval Morvan", o: "Re : commande du canot des Vigies ?", d: "9 nov.", t: "Bonjour,\n\nNous n'avons reçu aucune commande de l'association Les Vigies. Le devis de l'an dernier est resté sans réponse.\n\nCordialement,\nLe chantier Morvan" },
    { de: "Registre des sociétés", o: "Votre recherche : BL Conseil", d: "12 nov.", t: "Résultat gratuit (partiel)\n\nDénomination : BL Conseil\nCréation : janvier 2026\nSiège : 8, rue des Cordiers, Port-Aubin\nGérant : B. L******\n\nPour afficher le nom complet, passez à la version payante." }
  ],
  notes: [
    { t: "Courses", x: "croquettes Moustache\ncafé\npiles pour l'enregistreur\nun vrai manteau d'hiver" },
    { t: "Pistes article", x: "- les Vigies : 40 000 € de dons, pas de canot\n- trésorier ? poste « tenu par un bénévole discret »\n- BL Conseil. BL comme Brieuc Le Goff ??\n- demander à Bruno, il connaît tout le monde ici" },
    { t: "Relevés des Vigies", verrou: "4417", aide: "Pour m'en souvenir : le numéro peint sur la coque de papi", x: "Virements de l'association vers BL Conseil :\n\n12 février : 4 800 €\n30 mai : 6 200 €\n21 septembre : 7 500 €\n\nMotif à chaque fois : « étude canot ». Aucune étude n'existe." }
  ],
  agenda: [["Mer. 11", "Bouclage du Courrier, 17 h"], ["Ven. 13", "23 h 15 : V., cale nord. Prendre l'enregistreur"], ["Dim. 15", "Far chez maman"], ["Lun. 16", "Proposer l'article à Bruno"]],
  appels: [["Solène", "entrant, manqué", "Sam. 07:46"], ["Inès (coloc)", "entrant, manqué", "Sam. 02:14"], ["Taxi Aubin", "sortant, 1 min", "Ven. 22:41"], ["Théo", "entrant, refusé", "Ven. 20:57"]],
  memos: [
    { t: "Idée de titre", d: "Jeudi 12, 23:50", l: [["", "« Les Vigies prennent l'eau »… non. « Le canot fantôme ». Oui ! Le canot fantôme."]] },
    { t: "Enregistrement 27", d: "Vendredi 13, 23:36", l: [
      ["pas", "[pas dans un escalier métallique]"], ["", "Maëlle : Pourquoi ici ? On pouvait se voir au journal."],
      ["corne", "[corne de brume : deux coups longs, tout près]"], ["", "Voix d'homme, étouffée : Donne-moi les relevés. Tu ne sais pas ce que tu fais."],
      ["", "Maëlle : Attendez… c'est vous ? BL, c'est vous ?"], ["porte", "[une porte lourde claque, un verrou]"], ["corne", "[corne de brume : deux coups longs]"], ["", "Fin de l'enregistrement."]] }
  ],
  carte: { info: "Localisation coupée vendredi à 23:31.", p: [
    [24, 66, "Cale nord", "Vendredi 23:04 à 23:22. Cloche de quai."], [78, 22, "Phare de la Teigne", "Corne de brume : un coup long toutes les 30 secondes."],
    [55, 34, "Ancien sémaphore", "Fermé au public. Escalier de fer. Corne de brume : deux coups longs."], [38, 82, "Fort d'Aubin", "Aucun signal sonore."], [16, 42, "Bar Le Cabestan", "Karaoké le vendredi."]] },
  banque: [["13 nov. 23:03", "Taxi Aubin, vers la cale nord", "-11,40 €"], ["12 nov.", "Registre des sociétés", "0,00 €"], ["12 nov.", "Animalerie du Port", "-23,90 €"], ["5 nov.", "Don Les Vigies d'Aubin", "-20,00 €"], ["1 nov.", "Loyer (moitié)", "-310,00 €"]],
  cercle: [
    { n: "Bar Le Cabestan", d: "Vendredi, 23:28", s: "karaoke", t: "Soirée karaoké ! Bravo à notre duo du soir.", c: ["Kévin : c'est pas Théo à gauche avec le bonnet jaune ??", "Lola : et la fille en rouge c'est pas la coloc de Maëlle…"] },
    { n: "Le Courrier d'Aubin", d: "Vendredi, 18:00", t: "Brouillard très dense attendu cette nuit sur toute la côte. Les cornes de brume fonctionneront jusqu'au matin." },
    { n: "Les Vigies d'Aubin", d: "4 novembre", s: "canot", t: "Plus que quelques euros et notre canot prendra la mer !", c: ["Maëlle K. : à quel chantier est-il commandé ?", "(commentaire resté sans réponse)"] }
  ],
  corbeille: { a: 6, l: [["Appel sortant effacé", "Vendredi 23:22", "Bruno Lagarde, 3 minutes"], ["Message effacé, de Bruno Lagarde", "Vendredi 23:26", "N'en parle à personne ce soir. Rejoins-moi là-haut, là où on avait fait la photo d'équipe. On publie tout demain. Bien à toi."]] },
  questions: [
    { q: "Sur quoi Maëlle enquêtait-elle ?", o: ["Les dons détournés d'une association de sauvetage", "Un trafic de poissons à la criée", "La vente de l'ancien sémaphore"], r: 0, ok: "40 000 € récoltés par les Vigies, et aucun canot commandé.", h: ["Ses notes parlent d'un article en cours.", "Lisez le mail du chantier naval Morvan."] },
    { q: "À quelle heure est parti le tout dernier message envoyé depuis ce téléphone ?", n: 1, r: ["2341"], ex: "Exemple : 21:15", ok: "23:41, à sa sœur. Cinq minutes après son dernier enregistrement vocal.", h: ["Cherchez dans ses conversations de vendredi soir.", "C'est un message à Solène."] },
    { q: "Qu'est-ce qui rend ce dernier message suspect ?", o: ["Il a été envoyé d'un autre téléphone", "Il n'est pas écrit comme elle écrit", "Solène n'a jamais répondu"], r: 1, ok: "« Solène » au lieu de « ma Sol », une ponctuation parfaite… Quelqu'un d'autre tenait le téléphone.", h: ["Comparez avec ses autres messages à Solène.", "Comment appelle-t-elle sa sœur d'habitude ?"] },
    { q: "Théo jure qu'il était chez lui, seul. Où était-il à 23:28 ?", o: ["Sur la cale nord", "Au Cabestan, avec Inès", "Au journal", "Vraiment chez lui"], r: 1, ok: "Il a menti pour cacher son histoire avec Inès. C'est moche, mais il est hors de cause.", h: ["Quelqu'un a pu le photographier.", "Ouvrez l'appli Cercle et lisez les commentaires."] },
    { q: "Combien d'argent a été viré à BL Conseil, au total ?", n: 1, r: ["18500"], ex: "En euros", ok: "18 500 € partis en trois fois, pour une étude qui n'existe pas.", h: ["Une note est verrouillée. Le code est sur une photo.", "Le bateau de papi, la Petite Ourse, porte le numéro 4417. Additionnez les trois virements."] },
    { q: "Qui se cache derrière BL Conseil ?", o: ["Brieuc Le Goff, président des Vigies", "Bruno Lagarde, son rédacteur en chef", "Théo", "Le chantier Morvan"], r: 1, ok: "Même adresse : 8, rue des Cordiers. Le labo vient de récupérer des éléments effacés, regardez la corbeille.", h: ["Deux suspects ont les initiales B. L. Il faut autre chose que des initiales.", "Le registre donne l'adresse du siège. Qui d'autre l'a donnée dans un message ?"] },
    { q: "Où faut-il envoyer les secours ?", o: ["Au phare de la Teigne", "Au fort d'Aubin", "À l'ancien sémaphore", "Sur la cale nord"], r: 2, ok: "Deux coups longs, un escalier de fer, une photo d'équipe : c'est le sémaphore.", h: ["Écoutez l'enregistrement 27, surtout les bruits de fond.", "Comparez la corne de brume avec les lieux de la carte."] },
    { q: "Les gendarmes partent au sémaphore. Quelles sont les trois preuves contre Bruno ?", o: ["Le siège de BL Conseil est à son adresse", "Théo a menti sur sa soirée", "Le faux message finit par « Bien à toi », comme les siens", "Brieuc Le Goff a gardé l'anonymat", "Il savait qu'elle était « là-haut » avant tout le monde", "Il a demandé un article sur la criée"], r: [0, 2, 4], ok: "Le dossier est solide.", h: ["Une preuve d'argent, une preuve d'écriture, une preuve de lieu.", "Relisez ses messages du 6 et du 14 novembre."] }
  ],
  fin: "Les secours forcent la porte du sémaphore à 11 h 20. Maëlle est là, gelée, furieuse et vivante. Bruno Lagarde, trésorier discret des Vigies depuis dix ans, voulait seulement « gagner du temps ». Il avoue le soir même.\n\nLundi, le Courrier d'Aubin paraît sans rédacteur en chef. À la une : « Le canot fantôme », par Maëlle Kervella.",
  dernier: ["Maëlle", "cest moi jai un nouveau tel. ma Sol dit que je vous dois un far entier. merci"]
},
{
  id: "abanico", titre: "L'éventail de Séville", lieu: "Séville, Espagne", niveau: "Moyen", nom: "Clara Belmont", tint: "#a83a2c",
  jour: "Viernes 23 de octubre", heure: "11:05", fond: "theatre",
  resume: "Un éventail ancien disparaît le soir de la première. La stagiaire française est retrouvée en bas de l'escalier.",
  dossier: "Clara Belmont, 22 ans, fait son Erasmus à Séville et son stage au Teatro de la Luna. Jeudi soir, l'éventail d'une grande danseuse, assuré 60 000 €, a disparu pendant la première. Clara a été retrouvée inconsciente dans l'escalier des coulisses. La police la soupçonne du vol. Une partie du téléphone est en espagnol : touchez « Traduire » si besoin.",
  code: "2727", aideCode: "Son amie Lucía dit : « El número del teatro, dos veces. »",
  notifs: [["Teatro de la Luna", "Calle del Azahar, 27. Ensayo general a las 19:00"], ["Hugo", "Clara réponds, je suis mort d'inquiétude"]],
  sms: [
    { id: "lucia", nom: "Lucía", c: "#c98a1b", m: [
      ["d", "Mardi 20 octobre"],
      ["e", "16:10", "¡Tía! ¿Has terminado el inventario?", { tr: "Meuf ! Tu as fini l'inventaire ?" }],
      ["m", "16:12", "Casi. Hay algo raro con el abanico", { tr: "Presque. Il y a un truc bizarre avec l'éventail." }],
      ["e", "16:13", "¿Raro cómo?", { tr: "Bizarre comment ?" }],
      ["m", "16:15", "Te lo cuento cuando esté segura. He escondido unas fotos", { tr: "Je te raconte quand je serai sûre. J'ai caché des photos." }],
      ["e", "16:16", "Ponles una clave fácil: la hora de la función, al revés", { tr: "Mets-leur un code facile : l'heure du spectacle, à l'envers." }],
      ["m", "16:17", "Jajaja vale, hecho", { tr: "Ha ha, d'accord, c'est fait." }],
      ["d", "Jeudi 22 octobre"],
      ["e", "20:50", "Cuidado, que viene doña Mercedes. Se la oye llegar con el bastón desde la otra punta del pasillo", { tr: "Attention, doña Mercedes arrive. On l'entend venir avec sa canne depuis l'autre bout du couloir." }],
      ["m", "20:51", "Toc toc toc 😅"],
      ["e", "23:30", "Clara, ¿dónde estás? Te hemos buscado para el brindis", { tr: "Clara, tu es où ? On t'a cherchée pour trinquer." }]] },
    { id: "alvaro", nom: "Álvaro (regidor)", c: "#3b6e57", m: [
      ["d", "Lundi 19 octobre"],
      ["m", "10:02", "Hola Álvaro, ¿el abanico ha salido del teatro este mes?", { tr: "Bonjour Álvaro, l'éventail est-il sorti du théâtre ce mois-ci ?" }],
      ["e", "10:20", "Sí. Doña Mercedes se lo llevó el lunes 12 para restaurarlo y lo devolvió el viernes 16.", { tr: "Oui. Doña Mercedes l'a emporté le lundi 12 pour le faire restaurer et l'a rendu le vendredi 16." }],
      ["m", "10:21", "¿Y quién lo restauró?", { tr: "Et qui l'a restauré ?" }],
      ["e", "10:25", "Ni idea. No he visto ninguna factura.", { tr: "Aucune idée. Je n'ai vu aucune facture." }]] },
    { id: "mercedes", nom: "Doña Mercedes Vidal", c: "#6d3047", m: [
      ["d", "Mercredi 21 octobre"],
      ["m", "09:30", "Buenos días. ¿Tiene usted la factura de la restauración del abanico, para el inventario?", { tr: "Bonjour. Avez-vous la facture de la restauration de l'éventail, pour l'inventaire ?" }],
      ["e", "11:48", "¿Qué restauración? Ese abanico no ha salido nunca de la vitrina. Ocúpese de sus cajas, señorita.", { tr: "Quelle restauration ? Cet éventail n'est jamais sorti de la vitrine. Occupez-vous de vos cartons, mademoiselle." }]] },
    { id: "marcos", nom: "Marcos Vega (luces)", c: "#35618f", m: [
      ["d", "Jeudi 22 octobre"],
      ["e", "18:02", "Clara, ¿me prestas veinte euros hasta el lunes?", { tr: "Clara, tu me prêtes vingt euros jusqu'à lundi ?" }],
      ["m", "18:05", "¿Otra vez, Marcos?", { tr: "Encore, Marcos ?" }],
      ["e", "18:06", "Es que estoy sin blanca. Esta noche no me muevo de la cabina, te invito mañana", { tr: "C'est que je suis fauché. Ce soir je ne bouge pas de la régie, je t'invite demain." }]] },
    { id: "hugo", nom: "Hugo", c: "#56688a", m: [
      ["d", "Jeudi 22 octobre"],
      ["e", "19:12", "Encore une soirée au théâtre. Tu es sûre que tu rentres à Noël ?"],
      ["m", "19:20", "Hugo, c'est la première. Je t'appelle demain, promis"],
      ["e", "19:21", "Ce théâtre, je vais finir par le détester"],
      ["e", "22:50", "Je suis à la gare de Nantes, j'en ai marre, je viens te voir ce week-end"]] }
  ],
  photos: [
    { s: "eventail16", t: "Inventaire n° 31. Abanico, 1888. Nácar y seda", d: "5 octobre 2026, 11:20" },
    { s: "theatre", t: "Mi teatro", d: "9 octobre 2026, 20:15" },
    { s: "eventail14", t: "Inventaire n° 31, contrôle avant la première", d: "20 octobre 2026, 15:48" },
    { s: "vitrine", t: "Anticuario Soto, calle Feria. Je n'y crois pas.", d: "17 octobre 2026, 12:40", cache: 1 },
    { s: "recu", t: "Le reçu posé sur son comptoir", d: "17 octobre 2026, 12:43", cache: 1 }
  ],
  coffre: "0312", coffreAide: "Lucía m'a donné l'idée du code.",
  mails: [
    { de: "Seguros Giralda", o: "Póliza del abanico", d: "14 oct.", t: "Estimada señora Vidal (copia: inventario):\n\nLe confirmamos que, desde el 14 de octubre, el abanico queda asegurado en 60.000 € en caso de robo.", tr: "Chère madame Vidal (copie : inventaire),\n\nNous vous confirmons que, depuis le 14 octobre, l'éventail est assuré 60 000 € en cas de vol." },
    { de: "Teatro de la Luna", o: "Programa del jueves 22", d: "18 oct.", t: "19:00 Ensayo general\n21:30 Función\n22:45 Saludos y foto de toda la compañía\n23:15 Brindis en el patio", tr: "19 h : répétition générale\n21 h 30 : spectacle\n22 h 45 : saluts et photo de toute la troupe\n23 h 15 : on trinque dans la cour" },
    { de: "Université de Nantes", o: "Votre rapport de stage", d: "12 oct.", t: "Bonjour Clara,\n\nVotre rapport est à rendre pour le 15 janvier. Profitez bien de Séville.\n\nLe bureau des stages" }
  ],
  notes: [
    { t: "Vocabulario del día", x: "abanico = éventail\nvarilla = branche d'un éventail\nregidor = régisseur\nestar sin blanca = être fauché\nvendedor / vendedora = vendeur / vendeuse" },
    { t: "À vérifier", x: "Compter les varillas sur mes deux photos.\nPas pareil ou je deviens folle ?\nRepasser chez l'antiquaire samedi." }
  ],
  agenda: [["Lun. 5", "Début de l'inventaire"], ["Du 12 au 16", "Théâtre fermé au public"], ["Sam. 17", "Balade calle Feria"], ["Jeu. 22", "Première ! 21:30"], ["Ven. 23", "Montrer les photos à la police"]],
  appels: [["Hugo", "entrant, manqué", "Ven. 00:20"], ["Lucía", "entrant, manqué", "Jeu. 23:32"], ["Anticuario Soto", "sortant, 4 min", "Mer. 17:10"]],
  memos: [
    { t: "Accent andalou, essai 4", d: "Dimanche 18, 21:00", l: [["", "« Grasia, mi arma. » Bon. Lucía va encore rire de moi."]] },
    { t: "Sans titre", d: "Jeudi 22, début 22:44, durée 3:12", l: [
      ["", "0:04  Clara (à voix basse) : J'enregistre, au cas où."], ["canne", "1:30  [toc… toc… toc… quelque chose frappe le sol, à chaque pas]"],
      ["", "1:52  Clara : Sé que el abanico es una copia. [Je sais que l'éventail est une copie.]"], ["", "2:20  Voix chuchotée : Dame el teléfono, niña. [Donne-moi le téléphone, petite.]"],
      ["canne", "2:41  [toc… toc…]"], ["porte", "3:00  [bousculade, chute dans l'escalier]"], ["", "3:12  Fin de l'enregistrement."]] }
  ],
  carte: { info: "Dernière position : Teatro de la Luna, jeudi 22:47.", p: [[30, 60, "Teatro de la Luna", "Calle del Azahar, 27. Jeudi, 18:40 à 22:47."], [62, 28, "Anticuario Soto", "Calle Feria. Visite le samedi 17, 12:31 à 12:55."], [76, 70, "Colocation", "Nuit du 21 au 22."], [18, 24, "Faculté de lettres", "Mercredi 21, 14:00 à 16:00."]] },
  banque: [["22 oct.", "Bizum a Marcos Vega", "-20,00 €"], ["17 oct.", "Café Feria", "-3,20 €"], ["12 oct.", "Bourse Erasmus", "+450,00 €"], ["5 oct.", "Alquiler (loyer)", "-280,00 €"]],
  cercle: [
    { n: "Teatro de la Luna", d: "Jeudi, 22:47", s: "saluts", t: "¡Gracias, Sevilla! Toda la compañía en el escenario.", tr: "Merci, Séville ! Toute la troupe sur scène.", c: ["Lucía O. : ¡Qué noche! Álvaro a mi lado y Marcos en la cabina, dándonos luz (Quelle soirée ! Álvaro à côté de moi, et Marcos en régie qui nous éclaire)", "Pilar R. : ¿Y la directora? Falta doña Mercedes en la foto (Et la directrice ? Il manque doña Mercedes sur la photo)"] },
    { n: "Diario del Sur", d: "10 octobre", t: "El Teatro de la Luna, al borde del cierre: debe 90.000 € al banco.", tr: "Le Teatro de la Luna au bord de la fermeture : il doit 90 000 € à la banque." },
    { n: "Clara B.", d: "5 octobre", s: "theatre", t: "Premier jour de stage. Je suis déjà amoureuse de cet endroit.", c: ["Hugo : du théâtre, j'espère"] }
  ],
  corbeille: { a: 5, l: [["Brouillon effacé", "Jeudi 22:41", "Lucía, voy a hablar con ella ahora, en la escalera. Si me pasa algo, mira mis fotos. (Lucía, je vais lui parler maintenant, dans l'escalier. S'il m'arrive quelque chose, regarde mes photos.)"]] },
  questions: [
    { q: "Comparez les deux photos d'inventaire de l'éventail. Combien de branches a-t-il perdu ?", n: 1, r: ["2"], ex: "Un chiffre", ok: "16 branches le 5 octobre, 14 le 20. Un éventail ne perd pas ses branches tout seul.", h: ["Ouvrez les deux photos en grand et comptez les branches dorées.", "Il y en a 16 sur la première."] },
    { q: "Que faut-il en conclure ?", o: ["L'éventail a été abîmé pendant une répétition", "Le 20 octobre, ce n'était déjà plus le vrai", "Clara s'est trompée d'objet"], r: 1, ok: "La police cherche un vol le 22. Mais l'original avait disparu bien avant : on a volé une copie.", h: ["Même numéro d'inventaire, objet différent.", "Dans la note « À vérifier », Clara avait un doute."] },
    { q: "Qui a sorti l'éventail du théâtre au mois d'octobre ?", o: ["Álvaro, le régisseur", "Marcos, l'éclairagiste", "Doña Mercedes, la directrice", "Clara"], r: 2, ok: "Sortie le lundi 12, retour le vendredi 16. Pourtant elle écrit qu'il n'a « jamais » quitté la vitrine.", h: ["Clara a posé la question à quelqu'un.", "Lisez la conversation avec Álvaro."] },
    { q: "À quel prix le vrai éventail a-t-il été vendu ?", n: 1, r: ["38000"], ex: "En euros", ok: "38 000 € chez l'antiquaire Soto. Le reçu porte des initiales : M. V.", h: ["Des photos sont cachées derrière un code. Lucía explique lequel.", "Le spectacle est à 21:30. À l'envers, chiffre par chiffre : 0312."] },
    { q: "M. V. : deux personnes ont ces initiales. Quel détail du reçu désigne la bonne ?", o: ["Le prix : Marcos est fauché", "Le mot « vendedora » : c'est une femme", "La date : Marcos ne travaillait pas"], r: 1, ok: "« Vendedora », au féminin. Marcos Vega est écarté, il reste Mercedes Vidal.", h: ["Regardez l'espagnol de près.", "Le vocabulaire de Clara, dans ses notes, donne la réponse."] },
    { q: "À quelle heure Clara est-elle tombée ?", n: 1, r: ["2247"], ex: "Exemple : 21:15", ok: "L'enregistrement commence à 22:44, la chute est à 3 minutes : 22:47.", h: ["Il y a un mémo vocal de jeudi soir.", "Heure de début, plus trois minutes."] },
    { q: "À 22:47 pile, toute la troupe est prise en photo sur scène. Qui manque ?", o: ["Lucía", "Álvaro", "Doña Mercedes", "Personne"], r: 2, ok: "Lucía et Álvaro saluent, Marcos est en régie. La directrice n'a pas d'alibi.", h: ["Le théâtre a publié la photo.", "Appli Cercle : lisez les commentaires."] },
    { q: "Vous allez innocenter Clara. Quelles sont les trois preuves contre doña Mercedes ?", o: ["Hugo déteste ce théâtre", "La canne qu'on entend sur l'enregistrement", "Le reçu au nom d'une vendeuse, M. V.", "Marcos emprunte de l'argent", "Son absence sur la photo de 22:47", "L'appel de Clara à l'antiquaire"], r: [1, 2, 4], ok: "Tout s'emboîte.", h: ["Un son, un papier, une absence.", "« On l'entend venir depuis l'autre bout du couloir. »"] }
  ],
  fin: "Criblée de dettes, doña Mercedes avait vendu l'éventail, posé une copie dans la vitrine, assuré l'objet, puis fait disparaître la copie le soir de la première pour toucher les 60 000 €. Clara avait tout compris, deux jours trop tôt.\n\nElle se réveille le samedi matin. Lucía est à son chevet, Hugo dort sur une chaise. L'antiquaire rend l'éventail. Il a bien seize branches.",
  dernier: ["Clara", "Me duele la cabeza, pero estoy viva. ¡Gracias! Et le vrai éventail revient en vitrine lundi."]
},
{
  id: "cimes", titre: "Chambre 9", lieu: "Valbrune, Alpes", niveau: "Difficile", nom: "Nora Delcourt", tint: "#4a5a78",
  jour: "Samedi 9 février 2019", heure: "23:59", fond: "hotel",
  resume: "Sept ans après une disparition, des ouvriers trouvent un téléphone derrière une cloison d'hôtel.",
  dossier: "Nora Delcourt, 22 ans, était serveuse à l'Hôtel des Cimes. Elle a disparu dans la nuit du 9 au 10 février 2019. Son petit ami, le pisteur Lucas Perrin, a été soupçonné pendant sept ans, sans preuve. La semaine dernière, en refaisant la chambre 9, des ouvriers ont trouvé son téléphone, emballé dans un torchon, derrière une cloison. Quelqu'un l'y avait caché.",
  code: "1847", aideCode: "Aucune note au dossier. Observez bien l'écran.",
  notifs: [["Lucas", "Nora ? C'est quoi ce message ? Réponds"], ["Météo", "Neige abondante toute la nuit. Route du col fermée"]],
  sms: [
    { id: "lucas", nom: "Lucas", c: "#2f6f8f", m: [
      ["d", "Vendredi 1er février"],
      ["e", "14:10", "Les Vasseur m'ont prêté le 4x4 pour monter le matériel au refuge. Rendu à 18 h, avec un café"],
      ["m", "14:15", "Tu as fait attention au moins ?"],
      ["e", "14:16", "Pas une rayure"],
      ["d", "Mardi 5 février"],
      ["e", "20:31", "T'es bizarre depuis dimanche. C'est moi ?"],
      ["m", "20:45", "Non. Jamais toi."],
      ["d", "Samedi 9 février"],
      ["e", "19:00", "Je suis de garde cette nuit, on se voit demain ?"],
      ["m", "23:58", "Pardonne-moi. Ne me cherche pas. Tu n'as rien fait de mal, et un jour quelqu'un le prouvera."]] },
    { id: "jeanne", nom: "Jeanne (cuisine)", c: "#a0622d", m: [
      ["d", "Lundi 7 janvier"],
      ["e", "16:00", "Bienvenue petite. Tu as la 9, la chambre sous les toits. Le radiateur tape mais il chauffe"],
      ["m", "16:03", "Merci Jeanne !"],
      ["d", "Mercredi 6 février"],
      ["e", "22:10", "Tu n'as rien mangé. Descends, il reste de la soupe et je sais garder un secret"],
      ["m", "22:12", "J'arrive"],
      ["d", "Samedi 9 février"],
      ["e", "15:30", "La pâte lèvera cette nuit. Je serai debout à 5 h, comme d'habitude."],
      ["m", "15:31", "5 h. Compris."]] },
    { id: "maxence", nom: "Maxence Vasseur", c: "#7a3b3b", m: [
      ["d", "Dimanche 3 février"],
      ["e", "11:20", "Tu étais au garage ce matin ?"],
      ["m", "11:41", "Je cherchais des ampoules"],
      ["e", "11:42", "N'y va plus. Papa ne veut pas"],
      ["d", "Vendredi 8 février"],
      ["e", "21:05", "Il paraît que tu poses des questions sur le facteur."],
      ["e", "21:06", "On devrait parler tous les deux. Demain soir, après ton service."]] },
    { id: "edouard", nom: "M. Édouard Vasseur", c: "#4d4d5c", m: [
      ["d", "Lundi 4 février"],
      ["e", "08:15", "À tout le personnel : si les gendarmes vous interrogent, le 4x4 de l'hôtel n'a pas quitté le garage samedi soir. Merci."],
      ["d", "Samedi 9 février"],
      ["e", "12:00", "Nora, prime de 500 € pour votre bon travail. Et votre discrétion."]] }
  ],
  photos: [
    { s: "hotel", t: "Premier jour aux Cimes", d: "7 janvier 2019, 15:40" },
    { s: "belvedere", t: "J'ai cru mourir. Lucas l'a fait en courant.", d: "19 janvier 2019, 11:12" },
    { s: "garage", t: "Garage de l'hôtel", d: "3 février 2019, 10:52" },
    { s: "registre", t: "Le cahier des clés, derrière l'accueil", d: "3 février 2019, 23:17" },
    { s: "journal", t: "Le Petit Alpin, à la une", d: "4 février 2019, 07:30" }
  ],
  mails: [
    { de: "Service des pistes de Valbrune", o: "Rapport de garde, nuit du 9 au 10", d: "10 fév. 2019, 06:00", t: "Envoyé automatiquement aux proches des équipes de garde.\n\nIntervention au refuge du Lac Noir, 23:20 à 01:45. Deux randonneurs évacués.\nÉquipe : L. Perrin, S. Roche, A. Collet.\nAucun blessé." },
    { de: "Banque des Alpes", o: "Alerte retraits", d: "9 fév. 2019", t: "Bonjour,\n\nNous avons remarqué plusieurs retraits inhabituels sur votre compte cette semaine. Si vous n'en êtes pas à l'origine, contactez-nous." },
    { de: "Gendarmerie de Valbrune", o: "Appel à témoins", d: "4 fév. 2019", t: "Paul Girod, 61 ans, facteur, a été renversé samedi 2 février vers 22 h 30 sur la route du col. Le conducteur a pris la fuite. Des débris de phare avant gauche ont été retrouvés sur place." }
  ],
  notes: [
    { t: "Pourboires", x: "sem. 1 : 42 €\nsem. 2 : 58 €\nsem. 3 : 61 €\nsem. 4 : 37 €" },
    { t: "Ce que je sais", x: "Paul Girod m'apportait mes lettres tous les matins. Il connaissait mon prénom.\n\nJ'ai vu la voiture. J'ai vu le cahier.\nSi je parle, qui me croira, moi, contre les Vasseur ?" },
    { t: "Si jamais", verrou: "321", aide: "Le nombre de marches du belvédère, plus le numéro de ma chambre", x: "La copie de tout est là où Jeanne fait lever le pain.\nLe téléphone reste ici. Ils peuvent me suivre avec.\n\nCar de 6 h 10. Ne prendre qu'un sac.\nNe rien dire à Lucas : ils le surveilleront, et il mentirait très mal." }
  ],
  agenda: [["Sam. 2", "Service du soir. É. V. à table avec le maire jusqu'à minuit"], ["Dim. 3", "Repos"], ["Sam. 9", "Dernier service"], ["Dim. 10", "5 h, cuisine"]],
  appels: [["Lucas", "entrant, manqué (14 fois)", "Dim. 02:10"], ["Jeanne (cuisine)", "sortant, 6 min", "Ven. 23:15"], ["Numéro à Port-Clairet", "sortant, 11 min", "Ven. 16:40"], ["Maman", "sortant, 38 min", "Jeu. 20:00"]],
  memos: [
    { t: "Pour plus tard", d: "Samedi 9 février, 23:31", l: [["", "Nora : Si quelqu'un écoute ça, c'est que la cloison est tombée."], ["", "J'ai longtemps cru qu'il fallait être courageuse pour rester. Ce soir je crois que c'est l'inverse."], ["canne", "[on frappe doucement, trois coups]"], ["", "Voix de femme, âgée : C'est l'heure de dormir, petite. Demain je te fais des tartines pour la route."], ["", "Nora (elle rit) : J'arrive."]] }
  ],
  carte: { info: "Positions du samedi 9 février 2019.", p: [[42, 48, "Hôtel des Cimes", "Toute la soirée. 22:40, puis 23:15, puis 23:58. N'a pas bougé."], [76, 20, "Refuge du Lac Noir", "Jamais visité ce jour-là. À 2 h de marche."], [58, 74, "Gare routière", "Vendredi 8, 15:20 à 15:35."], [18, 72, "Route du col", "Lieu de l'accident du 2 février."]] },
  banque: [["9 fév.", "Virement É. Vasseur, « prime »", "+500,00 €"], ["9 fév.", "Virement vers É. Vasseur, « non merci »", "-500,00 €"], ["8 fév.", "Retrait", "-340,00 €"], ["8 fév.", "Droguerie : teinture cheveux", "-9,80 €"], ["7 fév.", "Retrait", "-300,00 €"], ["6 fév.", "Retrait", "-300,00 €"], ["5 fév.", "Sac à dos 40 L", "-35,00 €"]],
  cercle: [
    { n: "Le Petit Alpin", d: "4 février 2019", s: "journal", t: "Le facteur Paul Girod est mort dimanche à l'hôpital. Valbrune est en deuil.", c: ["Jeanne A. : Il m'apportait mon courrier depuis trente ans. Honte à celui qui sait."] },
    { n: "Maxence V.", d: "2 février 2019, 20:55", t: "Grosse soirée au Yéti ce soir ! Qui descend au village ?", c: ["Tim : t'as une voiture ?", "Maxence V. : je m'en occupe"] },
    { n: "Hôtel des Cimes", d: "30 janvier 2019", s: "hotel", t: "Venez goûter le pain de Jeanne, pétri chaque nuit." }
  ],
  corbeille: { a: 5, l: [["Message effacé, de Jeanne", "Vendredi 8 février, 16:30", "Ma cousine tient une pension à Port-Clairet. Elle cherche quelqu'un et elle ne pose pas de questions. Appelle-la de ma part."], ["Mail effacé, Cars du Midi", "Vendredi 8 février, 15:34", "Réservation confirmée. Mlle Alice Morel. Dimanche 10 février, 6 h 10, de Valbrune à Port-Clairet. Aller simple, payé en espèces."]] },
  questions: [
    { q: "Une voiture abîmée dort au garage de l'hôtel. Quels sont les trois chiffres de sa plaque ?", n: 1, r: ["608"], ex: "Trois chiffres", ok: "Le 4x4 des Vasseur, phare avant gauche cassé. Comme les débris trouvés sur la route du col.", h: ["Nora a pris une photo le 3 février.", "La plaque est entre les deux phares."] },
    { q: "Qui conduisait le 4x4 quand Paul Girod a été renversé ?", o: ["Lucas Perrin", "Édouard Vasseur", "Maxence Vasseur", "Jeanne"], r: 2, ok: "Sorti à 21 h 10 par M. V. Lucas l'avait rendu la veille, Édouard dînait avec le maire.", h: ["Le cahier des clés a été photographié.", "Attention aux dates : le facteur a été renversé le samedi 2, vers 22 h 30."] },
    { q: "Dans sa note verrouillée, à quelle heure est le car que Nora veut prendre ?", n: 1, r: ["610", "0610"], ex: "Exemple : 21:15", ok: "6 h 10, avec un seul sac. Nora avait un plan.", h: ["Deux nombres à trouver : une photo, un message de Jeanne.", "312 marches, plus la chambre 9 : 321."] },
    { q: "On a accusé Lucas pendant sept ans. Où était-il à 23:58 ?", o: ["À l'hôtel, avec Nora", "Au bar Le Yéti", "Au refuge du Lac Noir, en intervention", "Sur la route du col"], r: 2, ok: "De 23:20 à 01:45, avec deux collègues. Ce mail dormait dans un téléphone derrière un mur.", h: ["Il était de garde. Il doit en rester une trace.", "Regardez les mails du 10 février."] },
    { q: "Combien Nora a-t-elle retiré en liquide cette semaine-là ?", n: 1, r: ["940"], ex: "En euros", ok: "940 € en trois jours, un sac à dos, une teinture. Et le labo vient d'ouvrir la corbeille.", h: ["Ouvrez l'appli Banque.", "Trois retraits. Le virement refusé ne compte pas."] },
    { q: "Qui a aidé Nora ?", o: ["Édouard Vasseur, avec sa prime", "Sa mère", "Jeanne, la cuisinière", "Personne"], r: 2, ok: "La soupe, le rendez-vous de 5 h, la cousine de Port-Clairet… Jeanne n'a jamais rien dit à personne.", h: ["Quelqu'un frappe à sa porte dans le mémo vocal.", "Lisez la corbeille."] },
    { q: "Sous quel nom Nora a-t-elle voyagé ?", r: ["alicemorel", "morelalice", "mllealicemorel"], ex: "Prénom et nom", ok: "Alice Morel. Un aller simple pour la mer.", h: ["Une réservation a été effacée.", "Corbeille, mail des Cars du Midi."] },
    { q: "Que s'est-il passé cette nuit-là ? Choisissez les trois faits qui le prouvent.", o: ["Elle a refusé la prime d'Édouard Vasseur", "Un aller simple réservé sous un faux nom", "Maxence voulait lui parler samedi soir", "« Des tartines pour la route », dit Jeanne à 23:31", "Le téléphone n'a pas quitté l'hôtel : elle l'y a caché exprès", "Lucas la trouvait bizarre"], r: [1, 3, 4], ok: "Nora n'a pas été tuée. Elle est partie.", h: ["Cherchez ce qui prouve un départ préparé, pas une menace.", "Un billet, une phrase, une cachette."] }
  ],
  fin: "Nora n'a jamais été une victime. Elle avait la preuve que Maxence Vasseur avait tué le facteur, et personne pour la croire. Alors elle a caché son téléphone dans le mur, et Jeanne l'a mise dans le car de 6 h 10.\n\nDerrière le four à pain, les gendarmes trouvent une clé USB dans une boîte à levure. Maxence Vasseur est mis en examen, son père aussi pour l'avoir couvert. Et Lucas Perrin reçoit une lettre d'excuses, sept ans trop tard.",
  dernier: ["Numéro inconnu, Port-Clairet", "J'ai lu le journal ce matin. Dites à Lucas que je tiens une petite boulangerie, face à la mer. Le radiateur tape, mais il chauffe. A."]
}];
