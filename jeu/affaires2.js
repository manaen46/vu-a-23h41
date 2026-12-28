/* Trois affaires de plus. Même format que affaires.js. */
AFFAIRES.push(
{
  id: "numero", titre: "Le bon numéro", lieu: "Saint-Aubert, Nord", niveau: "Facile", nom: "Odette Marchand", tint: "#7a4a6a",
  jour: "Lundi 30 novembre", heure: "14:20", fond: "mariage",
  resume: "Odette joue les mêmes numéros depuis trente ans. Le jour où ils sortent, son ticket s'évapore.",
  dossier: "Odette Marchand, 78 ans, se remet d'une hanche cassée. Sa petite-fille Rose est formelle : les numéros de mamie sont sortis le 18 novembre. Or quelqu'un d'autre a touché le gros lot. Odette vous prête son téléphone et vous demande de « ne fâcher personne ». Ça va être difficile.",
  code: "1971", aideCode: "Elle dit que c'est écrit sous son nez depuis toujours.",
  notifs: [["Rose", "Mamie t'as retrouvé le ticket ??"], ["Sandra", "Je passe à 16 h pour les piqûres"]],
  sms: [
    { id: "rose", nom: "Rose", c: "#c4557a", m: [
      ["d", "Mercredi 18 novembre"],
      ["e", "21:02", "MAMIE. Tes numéros. TES NUMÉROS SONT SORTIS"],
      ["m", "21:30", "Ma chérie je regardais mon film. Je verrai demain avec René"],
      ["d", "Jeudi 19 novembre"],
      ["e", "12:15", "Alors ???"],
      ["m", "12:40", "René dit que c'est perdu. J'ai dû mal recopier. Ce n'est pas grave"],
      ["e", "12:41", "Mamie tu joues les mêmes depuis 30 ans. Tu n'as PAS mal recopié"]] },
    { id: "rene", nom: "René, tabac Le Narval", c: "#2f5f7a", m: [
      ["d", "Lundi 16 novembre"],
      ["e", "09:30", "Votre ticket habituel est prêt madame Odette"],
      ["m", "09:45", "Merci René, j'arrive avec Fabrice"],
      ["d", "Jeudi 19 novembre"],
      ["e", "10:40", "Bien rentrée ? Désolé pour le ticket, rien cette fois. Je l'ai jeté pour vous, ça évite d'encombrer."],
      ["m", "10:52", "Vous êtes gentil"]] },
    { id: "fabrice", nom: "Fabrice (neveu)", c: "#8a6a2c", m: [
      ["d", "Mardi 3 novembre"],
      ["e", "18:20", "Tata, tu pourrais me dépanner de 300 ? La banque me lâche plus"],
      ["m", "18:40", "Passe demain, il y a aussi de la soupe"],
      ["d", "Jeudi 19 novembre"],
      ["e", "09:50", "Je te dépose au tabac et je file, j'ai un rendez-vous pour la caravane"],
      ["d", "Mercredi 25 novembre"],
      ["e", "17:12", "Tata regarde la voiture !!! Je t'emmène à la mer dimanche"],
      ["d", "Jeudi 26 novembre"],
      ["e", "19:03", "Au fait, la caravane est partie à 9 500 €. Je t'ai remis tes 300 dans la boîte à biscuits"]] },
    { id: "sandra", nom: "Sandra (aide à domicile)", c: "#4f7a4a", m: [
      ["d", "Vendredi 20 novembre"],
      ["e", "17:05", "J'ai pris quelque chose dans votre tiroir, ne vous inquiétez pas, je vous expliquerai"],
      ["m", "17:30", "Quoi donc ?"],
      ["e", "17:31", "Surprise !"],
      ["d", "Samedi 28 novembre"],
      ["e", "11:00", "Bon, je ne sais pas mentir : c'est la montre de Marcel. L'horloger l'a réparée, elle marche !"]] },
    { id: "lenoir", nom: "M. Lenoir (3e étage)", c: "#555", m: [
      ["d", "Mardi 24 novembre"],
      ["e", "08:15", "Chère voisine, le tabac est fermé, je n'ai pas votre journal. J'ai pourtant croisé René à la gare, en costume, qui montait dans le train de Paris."],
      ["m", "08:40", "En costume ? René ?"],
      ["e", "08:42", "Et avec une cravate. Je m'interroge."]] }
  ],
  photos: [
    { s: "mariage", t: "Marcel et moi", d: "photo d'une photo" },
    { s: "ticket", t: "Je le montre à Rose, elle collectionne", d: "16 novembre 2026, 10:05" },
    { s: "matricule", t: "Le badge de Marcel, à la filature", d: "2 août 2026" },
    { s: "voiture", t: "Reçue de Fabrice", d: "25 novembre 2026, 17:12" }
  ],
  mails: [
    { de: "Loterie du Nord", o: "Résultats du mercredi 18 novembre", d: "18 nov.", t: "Numéros gagnants :\n\n4 - 11 - 19 - 27 - 38\n\n5 bons numéros : 412 000 € (1 gagnant)\n4 bons numéros : 900 €\n3 bons numéros : 20 €" },
    { de: "Loterie du Nord", o: "Re : question de Rose M. sur le ticket gagnant", d: "30 nov.", a: 4, t: "Bonjour,\n\nLe reçu gagnant porte le numéro 0718-4452. Il a été validé une première fois le jeudi 19 novembre à 10:22, sur la borne du tabac Le Narval.\n\nLe gain a été remis le mardi 24 novembre à notre centre de paiement de Paris, à un homme d'une cinquantaine d'années." },
    { de: "Pharmacie Centrale", o: "Votre commande est prête", d: "27 nov.", t: "Madame Marchand, votre commande vous attend au comptoir." }
  ],
  notes: [
    { t: "Mes numéros", x: "4 : Rose\n11 : l'armistice, papa\n19 : l'étage de notre premier appartement\n27 : Marcel\n38 : ma pointure (ça a fait rire Marcel)" },
    { t: "Liste", x: "poireaux\npiles pour la radio\ntimbres\nun petit quelque chose pour Sandra" },
    { t: "Ne pas montrer à Rose", verrou: "5208", aide: "Le matricule de Marcel", x: "Tickets que René m'a dits perdants, et qui étaient gagnants. J'ai vérifié dans le journal.\n\n3 mars : 60 €\n9 juin : 85 €\n1er septembre : 140 €\n\nJe n'ai rien dit. Il avait l'air si fatigué. Mais je garde les numéros des reçus en photo, maintenant." }
  ],
  agenda: [["Lun. 16", "Ticket chez René"], ["Mer. 18", "Tirage 20:50. Film à 21 h"], ["Jeu. 19", "Vérifier le ticket. Fabrice me conduit"], ["Dim. 22", "Chute dans l'escalier (ajouté par Rose)"], ["Dim. 29", "La mer !"]],
  appels: [["Rose", "entrant, 12 min", "Lun. 13:50"], ["Hôpital", "entrant, 3 min", "Mar. 24"], ["Tabac Le Narval", "sortant, sans réponse", "Mar. 24, 10:30"], ["Fabrice", "entrant, 5 min", "Mer. 25"]],
  memos: [{ t: "Rose m'apprend à enregistrer", d: "Dimanche 15 novembre", l: [["", "Rose : Vas-y mamie, dis tes numéros."], ["", "Odette : Quatre, onze, dix-neuf, vingt-sept, trente-huit. Trente ans que je les dis, ils finiront par m'entendre."], ["", "Rose : Et si tu gagnes ?"], ["", "Odette : Je t'achète un vrai piano. Et à René, un manteau."]] }],
  carte: { info: "Déplacements du jeudi 19 novembre.", p: [[28, 40, "Chez Odette", "Départ 10:02, retour 10:36."], [56, 58, "Tabac Le Narval", "10:11 à 10:27."], [80, 30, "Gare de Saint-Aubert", "Pas de visite."], [66, 82, "Horloger Baert", "Pas de visite."]] },
  banque: [["26 nov.", "Pharmacie Centrale", "-14,20 €"], ["16 nov.", "Tabac Le Narval", "-5,00 €"], ["4 nov.", "Retrait (Fabrice)", "-300,00 €"], ["1 nov.", "Pension", "+1 140,00 €"]],
  cercle: [
    { n: "Tabac Le Narval", d: "23 novembre", s: "narval", t: "Fermé demain mardi 24 toute la journée, pour inventaire. Merci de votre compréhension.", c: ["M. Lenoir : Un inventaire en cravate ?"] },
    { n: "Fabrice M.", d: "25 novembre", s: "voiture", t: "Nouvelle voiture, nouvelle vie !", c: ["Kiki : t'as gagné au loto ou quoi", "Fabrice M. : haha presque"] },
    { n: "Martine C. (Le Narval)", d: "27 novembre", t: "Trois semaines aux Antilles en janvier ! Mon René est devenu fou, je ne sais pas ce qui lui prend." }
  ],
  corbeille: { a: 6, l: [["Brouillon effacé, pour René", "Jeudi 19 novembre, 11:05", "René, êtes-vous bien sûr ? Vous avez rougi. Non, laissez, je suis une vieille bête."]] },
  questions: [
    { q: "Comparez le ticket d'Odette et le tirage. Combien de bons numéros avait-elle ?", n: 1, r: ["5"], ex: "Un chiffre", ok: "Les cinq. Odette a gagné 412 000 €.", h: ["Le ticket est dans les photos, le tirage dans les mails.", "Comparez-les un par un : 4, 11, 19, 27, 38."] },
    { q: "Qui a eu le ticket en main en dernier ?", o: ["Fabrice", "Sandra", "René", "M. Lenoir"], r: 2, ok: "Il dit l'avoir jeté. Ça ne prouve pas encore qu'il ment.", h: ["Odette l'a fait vérifier jeudi 19.", "« Je l'ai jeté pour vous. »"] },
    { q: "Qu'a pris Sandra dans le tiroir ?", o: ["Le ticket", "De l'argent", "La montre de Marcel", "Les clés du tabac"], r: 2, ok: "Une surprise. Sandra est hors de cause, et c'est quelqu'un de bien.", h: ["Elle a fini par l'avouer.", "Message du 28 novembre."] },
    { q: "Comment Fabrice a-t-il payé sa voiture ?", o: ["Avec le gros lot", "En vendant sa caravane", "Avec les économies d'Odette", "On ne sait pas"], r: 1, ok: "9 500 €, et il a même remboursé sa tante. La loterie vient de répondre à Rose, regardez les mails.", h: ["Il avait un rendez-vous le 19.", "Lisez son message du 26 novembre."] },
    { q: "À quelle heure le ticket gagnant a-t-il été validé pour la première fois ?", n: 1, r: ["1022"], ex: "Exemple : 21:15", ok: "10:22, sur la borne du Narval. René a vu le résultat dix-huit minutes avant d'écrire « rien cette fois ».", h: ["Un nouveau mail est arrivé.", "La loterie donne l'heure exacte."] },
    { q: "Le mardi 24, le tabac est fermé « pour inventaire ». Où était René ?", o: ["Dans sa réserve", "Aux Antilles", "Au centre de paiement, à Paris", "À l'hôpital, avec Odette"], r: 2, ok: "Costume, cravate, train de Paris, le jour où le gain est remis.", h: ["Quelqu'un l'a croisé.", "Comparez le message de M. Lenoir et la date de remise du gain."] },
    { q: "Ce n'était pas la première fois. Combien René avait-il déjà pris à Odette avant ce ticket ?", n: 1, r: ["285"], ex: "En euros", ok: "285 € en trois fois. Et Odette le savait.", h: ["Elle a une note qu'elle ne veut pas montrer à Rose.", "Le matricule de Marcel est sur une photo : 5208. Faites l'addition."] },
    { q: "Quelles sont les trois preuves contre René ?", o: ["La borne de son tabac a lu le ticket gagnant à 10:22", "Fabrice a des dettes", "Il a écrit « rien cette fois » après l'avoir scanné", "Sandra a ouvert un tiroir", "Il était dans le train de Paris le jour du paiement", "Odette a de l'affection pour lui"], r: [0, 2, 4], ok: "Cette fois, il va falloir fâcher quelqu'un.", h: ["Une borne, un message, un train.", "Écartez les soupçons déjà levés."] }
  ],
  fin: "René rend l'argent avant même l'arrivée des gendarmes. Il pleure dans son arrière-boutique, les billets d'avion à la main. Il risque gros : tromper un joueur sur son ticket est un délit.\n\nOdette achète un vrai piano à Rose. Elle demande des nouvelles de René, et fait envoyer un manteau à Martine, qui n'était au courant de rien.",
  dernier: ["Odette", "Merci mon petit. J'ai changé de tabac. J'ai gardé mes numéros."]
},
{
  id: "tablier", titre: "Le dernier tablier", lieu: "Studios de Gerland, Lyon", niveau: "Moyen", nom: "Gaspard Meunier", tint: "#8a4b1f",
  jour: "Samedi 5 décembre", heure: "23:15", fond: "cuisine",
  resume: "Finale en direct d'un concours de cuisine. Le favori goûte sa sauce et s'effondre.",
  dossier: "Gaspard Meunier, 29 ans, finaliste du « Dernier Tablier », s'est effondré à 20:40 devant deux millions de personnes. Il est gravement allergique à la noisette. On a trouvé de l'huile de noisette dans sa bouteille de sésame. Il est en réanimation, son état est stable. Quatre personnes l'approchaient : sa rivale, son commis, la productrice et son frère.",
  code: "5812", aideCode: "Sa rivale plaisante : « C'est sûrement son magret : la température, puis le repos. »",
  notifs: [["Mémo cuisine", "Magret : 58 °C à cœur, repos 12 min"], ["Basile", "Je suis à l'hôpital, ils me laissent pas entrer"]],
  sms: [
    { id: "ophelie", nom: "Ophélie Grangier (finaliste)", c: "#b0483f", m: [
      ["d", "Jeudi 3 décembre"],
      ["e", "11:20", "J'ai viré toutes les noisettes de mon menu. Je veux te battre, pas t'enterrer"],
      ["m", "11:24", "Trop aimable. Tu vas perdre quand même"],
      ["e", "11:25", "Dans tes rêves Meunier"],
      ["d", "Samedi 5 décembre"],
      ["e", "17:58", "Je pars au maquillage pour DEUX HEURES. Ils me détestent"],
      ["e", "22:40", "Ils m'ont donné le trophée. Je l'ai laissé dans un placard. Réveille-toi"]] },
    { id: "titouan", nom: "Titouan (mon commis)", c: "#3f6f8f", m: [
      ["d", "Dimanche 29 novembre"],
      ["e", "14:00", "Chef, pour le poste de second au resto, on signe quand ?"],
      ["m", "18:30", "Titouan je suis désolé. Basile a pris quelqu'un d'autre. J'aurais dû te le dire avant"],
      ["e", "18:31", "Ah."],
      ["e", "18:52", "Ok chef. À samedi"],
      ["d", "Samedi 5 décembre"],
      ["m", "17:40", "Tu vérifies que tout est rangé comme sur ma photo ?"],
      ["e", "17:41", "Oui chef"],
      ["e", "21:30", "Dis-moi que tu respires. Je savais pas. Je te jure que je savais pas"],
      ["e", "22:55", "Si on te demande, à 19 h j'ai prêté mon badge à ton frère. Il voulait voir le plateau", { a: 3 }]] },
    { id: "delphine", nom: "Delphine Carré (production)", c: "#6b4f8a", m: [
      ["d", "Lundi 30 novembre"],
      ["e", "10:15", "Gaspard, bien reçu votre fiche médicale. Pour l'antenne, on pourrait en parler ? Un candidat allergique, c'est une histoire forte"],
      ["m", "10:40", "Non. Je ne veux pas que ça se sache. Personne dans l'équipe, s'il vous plaît"],
      ["e", "10:41", "Dommage. Mais entendu"],
      ["d", "Samedi 5 décembre"],
      ["e", "21:10", "Le direct a été coupé. Record d'audience, et je n'ai jamais eu aussi honte de regarder un chiffre"]] },
    { id: "basile", nom: "Basile (mon frère)", c: "#56704a", m: [
      ["d", "Samedi 5 décembre"],
      ["e", "17:20", "Je monte dans le train à Dijon. Tu vas tout casser"],
      ["e", "18:35", "Arrêté en pleine voie. Un sanglier. Je te jure"],
      ["m", "18:50", "T'inquiète, l'important c'est 20 h 30"],
      ["e", "19:51", "Enfin arrivé à Lyon, je saute dans un taxi"],
      ["e", "21:02", "Gaspard réponds"]] }
  ],
  photos: [
    { s: "cuisine", t: "Le plateau, vide. J'adore ce silence.", d: "3 décembre 2026, 09:10" },
    { s: "etagere1", t: "Ma mise en place. Ne touchez à RIEN.", d: "5 décembre 2026, 18:05" },
    { s: "equipe", t: "Mon commis et moi, badges autour du cou", d: "28 novembre 2026, 16:20" },
    { s: "brioche", t: "La fiche de la brioche de mamie", d: "1 novembre 2026, 10:00" }
  ],
  mails: [
    { de: "Sécurité du studio", o: "Badges, zone plateau, samedi 5", d: "5 déc.", t: "Passages entre 18:05 et 20:10 :\n\nBadge 03 : 18:30 à 18:40, avec deux techniciens\nBadge 14 : 19:12 à 19:20, seul\nBadge 21 (ménage) : 19:35 à 19:45, avec un agent\n\nOuverture au public : 20:15." },
    { de: "Rail Bourgogne", o: "Excuses pour votre retard", d: "5 déc.", t: "Monsieur Basile Meunier (copie : Gaspard Meunier, payeur),\n\nVotre train de 17:24 au départ de Dijon est arrivé à Lyon à 19:49, avec 41 minutes de retard. Vous avez droit à un bon d'achat." },
    { de: "Production", o: "Fiche des équipes", d: "20 nov.", t: "Badge 03 : D. Carré\nBadge 11 : O. Grangier\nBadge 12 : G. Meunier\nBadge 14 : voir photo d'équipe, attribué le 28/11" }
  ],
  notes: [
    { t: "Menu de la finale", x: "1. Œuf fumé, bouillon d'oignon brûlé\n2. Magret, sauce sésame noir\n3. La brioche de mamie, enfin" },
    { t: "Confiance", verrou: "16535", aide: "Brioche de mamie : les degrés et les minutes, collés", x: "Ceux qui savent, pour la noisette :\n- Basile (évidemment)\n- Delphine, la fiche médicale\n- Ophélie, elle a vu ma trousse d'urgence\n\nC'est tout. Je ne l'ai pas dit au reste de l'équipe. Je ne voulais pas qu'on me traite comme un verre fêlé." }
  ],
  agenda: [["Sam. 28", "Demi-finale, photo d'équipe"], ["Dim. 29", "Le dire à Titouan (repoussé trois fois)"], ["Sam. 5", "FINALE. Mise en place 18 h, direct 20:30"], ["Lun. 7", "Dormir"]],
  appels: [["Basile", "entrant, manqué (6 fois)", "Sam. 21:05"], ["Titouan", "entrant, manqué", "Sam. 21:28"], ["Ophélie", "entrant, manqué", "Sam. 21:33"]],
  memos: [{ t: "Répétition du discours", d: "Vendredi 4 décembre", l: [["", "Gaspard : « Je remercie mon frère, ma grand-mère… et Titouan, sans qui… »"], ["", "« …sans qui la sauce sésame n'existerait pas. C'est la sienne, en fait. » Voilà. Il faut que je le dise. Demain, en direct, je le dis."]] }],
  carte: { info: "Dernière position : studios de Gerland, 20:47.", p: [[40, 50, "Studio", "17:30 à 20:47."], [74, 28, "Gare", "Pas de visite aujourd'hui."], [22, 76, "Restaurant Meunier Frères", "Vendredi 4, toute la journée."], [68, 74, "Hôpital", "21:06. Le téléphone n'a pas suivi."]] },
  banque: [["5 déc.", "Billet de train B. Meunier", "-34,00 €"], ["4 déc.", "Marché, truffes", "-112,00 €"], ["1 déc.", "Prêt restaurant", "-1 480,00 €"], ["30 nov.", "Pharmacie, stylo d'urgence", "-0,00 €"]],
  cercle: [
    { n: "Le Dernier Tablier", d: "Samedi, 20:10", s: "etagere2", t: "Vingt minutes avant le direct ! Voici le plan de travail de Gaspard.", c: ["Lili : trop bien rangé, j'ai peur", "Marc : #TeamGaspard"] },
    { n: "Ophélie G.", d: "Samedi, 19:15", t: "Une heure que je suis dans ce fauteuil. Il y a trois personnes sur mes sourcils. Envoyez de l'aide." },
    { n: "Titouan LB", d: "1 décembre", t: "Parfois les gens te doivent plus qu'ils ne le croient.", c: ["Zoé : tout va bien ??", "(sans réponse)"] }
  ],
  corbeille: { a: 5, l: [["Message retiré par l'expéditeur, Titouan", "Vendredi 4 décembre, 23:12", "[capture d'écran] Paris Vainqueur. Mise : 2 000 €. Gagnante : O. Grangier. Cote : 4. Statut : validé"], ["Message, Titouan", "Vendredi 4 décembre, 23:13", "Oups pardon chef, mauvaise conversation"]] },
  questions: [
    { q: "Entre 18:05 et 20:10, quelque chose a changé sur l'étagère. Quoi ?", o: ["Une bouteille a disparu", "Le bouchon du sésame n'est plus de la même couleur", "Le sel et le sucre sont inversés", "Rien"], r: 1, ok: "Bouchon vert, puis bouchon rouge. La bouteille a été échangée.", h: ["Une photo est dans le téléphone, l'autre sur Cercle.", "Regardez les bouchons."] },
    { q: "À quelle heure quelqu'un est-il entré seul sur le plateau ?", n: 1, r: ["1912"], ex: "Exemple : 21:15", ok: "19:12, badge 14. Huit minutes, sans témoin.", h: ["La sécurité garde une trace de chaque passage.", "Un seul badge est passé sans personne d'autre."] },
    { q: "À qui est le badge 14 ?", o: ["Delphine", "Ophélie", "Titouan", "Basile"], r: 2, ok: "On le voit sur la photo d'équipe. Titouan vient justement d'écrire.", h: ["Le mail de production renvoie à une photo.", "Photo du 28 novembre."] },
    { q: "Titouan dit avoir prêté son badge à Basile à 19 h. Pourquoi est-ce impossible ?", o: ["Basile était au maquillage", "Basile était encore dans le train", "Basile était dans le public", "Basile a son propre badge"], r: 1, ok: "Train arrivé à 19:49. Titouan ment.", h: ["Où était Basile à 19 h ?", "Rail Bourgogne s'excuse pour quelque chose."] },
    { q: "Parmi les quatre, qui ignorait que Gaspard est allergique à la noisette ?", o: ["Basile", "Ophélie", "Delphine", "Titouan"], r: 3, ok: "Gaspard ne lui avait rien dit. Ça change tout. Un message retiré vient d'être récupéré.", h: ["Une note est verrouillée. La fiche de la brioche donne le code.", "165 degrés, 35 minutes : 16535."] },
    { q: "Si Ophélie gagnait, combien Titouan touchait-il ?", n: 1, r: ["8000"], ex: "En euros", ok: "2 000 € à 4 contre 1 : 8 000 €. Il a parié contre son propre chef.", h: ["Ouvrez la corbeille.", "La mise, multipliée par la cote."] },
    { q: "Alors, que voulait vraiment Titouan ?", o: ["Tuer Gaspard", "Gâcher sa sauce pour le faire perdre", "Faire accuser Ophélie", "Faire de l'audience"], r: 1, ok: "Une sauce ratée, une vengeance, un pari. Il ne savait pas qu'elle pouvait tuer.", h: ["Relisez ce qu'il écrit à 21:30.", "« Je savais pas. » Savait pas quoi ?"] },
    { q: "Quelles sont les trois preuves contre Titouan ?", o: ["Son badge, seul sur le plateau à 19:12", "Delphine voulait parler de l'allergie", "Son mensonge sur Basile", "Ophélie a gagné le trophée", "Son pari sur la victoire d'Ophélie", "Le prêt du restaurant"], r: [0, 2, 4], ok: "Reste à le lui faire dire.", h: ["Un passage, un mensonge, un mobile.", "Qui profite de quoi ?"] }
  ],
  fin: "Titouan se dénonce avant qu'on frappe à sa porte. Il voulait que la sauce soit ratée, la sauce qu'il avait inventée et que Gaspard présentait comme la sienne.\n\nGaspard se réveille le dimanche. Il écoute, longtemps. Puis il demande qu'on passe au juge le mémo du 4 décembre, celui où il s'entraîne à dire merci. Ça n'efface rien, mais les deux avaient quelque chose à avouer.\n\nLa finale sera rejouée en mars. Ophélie a insisté.",
  dernier: ["Ophélie", "Il a mangé une compote et il l'a trouvée « mal assaisonnée ». Il est guéri."]
},
{
  id: "lienzo", titre: "La carte d'Oaxaca", lieu: "Oaxaca, Mexique", niveau: "Difficile", nom: "Mateo Salazar", tint: "#b5561f",
  jour: "Domingo 1 de noviembre", heure: "10:30", fond: "village",
  resume: "Une carte vieille de quatre siècles a disparu, l'archiviste aussi. Une lettre signée de sa main réclame une rançon.",
  dossier: "Mateo Salazar, 27 ans, veille sur le lienzo de San Miguel, une carte peinte sur tissu il y a quatre siècles. Dans la nuit de vendredi à samedi, sa boîte a disparu, et Mateo avec elle. Un mail de rançon est parti de son adresse. Son téléphone était sous une table de la salle 3. Sa sœur Valeria n'y croit pas une seconde. Presque tout est en espagnol : ici, la façon de parler compte autant que ce qui est dit.",
  code: "3060", aideCode: "Valeria dit : « Quince por dos, y luego el doble. »",
  notifs: [["Valeria", "Mateo, contesta. Mamá está poniendo el altar sin ti"], ["Archivo", "Sala 3 cerrada por investigación"]],
  sms: [
    { id: "valeria", nom: "Valeria", c: "#c0465a", m: [
      ["d", "Mercredi 28 octobre"],
      ["e", "20:10", "¿Me prestas para la renta? Ando bien quebrada", { tr: "Tu me prêtes pour le loyer ? Je suis complètement fauchée." }],
      ["m", "20:14", "Claro. Ustedes nomás avísenme antes, no el mero día jaja", { tr: "Bien sûr. Mais prévenez-moi avant, pas le jour même, ha ha." }],
      ["d", "Vendredi 30 octobre"],
      ["m", "22:41", "Hermana, se me quedó el celular en la chamba, te escribo desde la computadora del camión. No se preocupen, los veo el domingo", { tr: "Frangine, j'ai laissé mon portable au boulot, je t'écris depuis l'ordi du car. Ne vous inquiétez pas, on se voit dimanche." }],
      ["e", "22:50", "¿Cuál camión? ¿A dónde vas?", { tr: "Quel car ? Tu vas où ?" }]] },
    { id: "inigo", nom: "Dr. Íñigo Baroja (Salamanca)", c: "#3f5a80", m: [
      ["d", "Mardi 27 octobre"],
      ["e", "09:05", "Buenos días, Mateo. ¿A qué hora abrís la sala 3? Me he dejado allí el ordenador.", { tr: "Bonjour Mateo. À quelle heure ouvrez-vous la salle 3 ? J'y ai laissé mon ordinateur." }],
      ["m", "09:20", "A las diez, doctor. Su computadora está en mi escritorio", { tr: "À dix heures, docteur. Votre ordinateur est sur mon bureau." }],
      ["e", "09:21", "Vale, estupendo. Gracias.", { tr: "D'accord, super. Merci." }],
      ["d", "Samedi 31 octobre"],
      ["e", "11:30", "Qué disgusto lo del lienzo. Yo me vuelvo a Madrid el domingo, mi vuelo sale a las siete menos cinco de la tarde. Si puedo ayudar, decidme.", { tr: "Quelle triste affaire, ce lienzo. Je rentre à Madrid dimanche, mon vol part [heure à trouver dans le texte espagnol]. Si je peux aider, dites-moi." }]] },
    { id: "sofia", nom: "Sofía Quiroga (Buenos Aires)", c: "#4a8a80", m: [
      ["d", "Jeudi 29 octobre"],
      ["e", "17:44", "Che Mateo, ¿vos viste lo que pagan por estos lienzos afuera? Es una locura", { tr: "Dis Mateo, tu as vu ce que paient les gens pour ces toiles à l'étranger ? C'est de la folie." }],
      ["m", "17:50", "Ni me digas", { tr: "M'en parle pas." }],
      ["e", "17:51", "Tendrías que guardarlo mejor, acá entra cualquiera", { tr: "Tu devrais mieux le ranger, ici n'importe qui entre." }],
      ["d", "Samedi 31 octobre"],
      ["e", "09:15", "Decime que no fuiste vos. Llamame al celular", { tr: "Dis-moi que ce n'est pas toi. Appelle-moi sur mon portable." }]] },
    { id: "remedios", nom: "Tía Remedios", c: "#8a5a2c", m: [
      ["d", "Vendredi 30 octobre"],
      ["m", "21:58", "Tía, ¿hay lugar en su casa esta noche?", { tr: "Tata, il y a de la place chez toi ce soir ?" }],
      ["e", "22:01", "Siempre, mijo. Y mole también", { tr: "Toujours, mon petit. Et du mole aussi." }],
      ["d", "Samedi 31 octobre"],
      ["e", "07:30", "El chamaco ya desayunó. No suelta su tubo ni para comer. Aviso por si alguien se preocupa", { tr: "Le gamin a pris son petit déjeuner. Il ne lâche pas son tube, même pour manger. Je préviens au cas où quelqu'un s'inquiète.", a: 6 }]] }
  ],
  photos: [
    { s: "village", t: "El pueblo de mi tía", d: "2 novembre 2025" },
    { s: "lienzo", t: "El lienzo de San Miguel. Mi responsabilidad.", d: "14 septembre 2026, 11:00" },
    { s: "altar", t: "El altar de la casa", d: "1 novembre 2025, 19:00" },
    { s: "papel", t: "Se cayó del libro del doctor. ¿¿Qué es esto??", d: "29 octobre 2026, 18:22" }
  ],
  mails: [
    { de: "Mateo Salazar (envoyé)", o: "El lienzo", d: "31 oct., 00:15", t: "Tengo el lienzo. No llaméis a la policía o lo quemo.\n\nDejad 200.000 pesos donde os diga. Os escribiré al móvil el lunes. No intentéis rastrear este ordenador.\n\nMateo", tr: "J'ai le lienzo. N'appelez pas la police ou je le brûle.\n\nLaissez 200 000 pesos là où je vous dirai. Je vous écrirai sur le portable lundi. N'essayez pas de tracer cet ordinateur.\n\nMateo" },
    { de: "Don Chucho (velador)", o: "Entradas a la sala 3, viernes 30", d: "31 oct.", t: "Joven, aquí la hoja de la noche:\n\nS. Quiroga: 21:15 a 21:50\nM. Salazar: 22:05 a 22:30\nÍ. Baroja: 23:40 a 00:25\n\nDisculpe la letra, me quedé dormido un ratito.", tr: "Jeune homme, voici la feuille de la nuit :\n\nS. Quiroga : 21:15 à 21:50\nM. Salazar : 22:05 à 22:30\nÍ. Baroja : 23:40 à 00:25\n\nExcusez l'écriture, je me suis endormi un petit moment." },
    { de: "Comunidad de San Miguel del Viento", o: "Nuestro lienzo", d: "12 oct.", t: "Estimado Mateo:\n\nEl lienzo es del pueblo. Lo prestamos al archivo para cuidarlo. Si un día corre peligro, tráigalo a casa. La campana de la iglesia toca a las seis, siempre hay alguien.", tr: "Cher Mateo,\n\nLe lienzo appartient au village. Nous l'avons prêté à l'archive pour qu'elle en prenne soin. Si un jour il est en danger, ramenez-le à la maison. La cloche de l'église sonne à six heures, il y a toujours quelqu'un." }
  ],
  notes: [
    { t: "Pendientes", x: "comprar cempasúchil (fleurs du Jour des morts)\nterminar la copia para la exposición\npagar el celular" },
    { t: "Palabras del doctor", x: "Me da risa cómo habla: vale, móvil, ordenador, vosotros…\nAcá decimos: sale, celular, computadora, ustedes.\nSofía dice vos y che.\nTres países, un solo idioma. Más o menos." },
    { t: "Por si acaso", verrou: "74", aide: "Mi altar: velas, luego panes (bougies, puis pains)", x: "La caja de la sala 3 tiene la COPIA que pinté para la exposición.\nNadie lo sabe.\n\nEl original se va conmigo, donde la campana toca a las seis.\n\n(Traduction : la boîte de la salle 3 contient la copie que j'ai peinte pour l'exposition. Personne ne le sait. L'original part avec moi, là où la cloche sonne à six heures.)" }
  ],
  agenda: [["Jue. 29", "Café con Sofía"], ["Vie. 30", "¡Hoy! Antes de que cierre la terminal"], ["Dom. 1", "Día de Muertos, en familia"], ["Lun. 2", "Hablar con la policía, con pruebas"]],
  appels: [["Valeria", "entrant, manqué (9 fois)", "Sam."], ["Tía Remedios", "sortant, 2 min", "Ven. 21:55"], ["Sofía", "entrant, manqué", "Sam. 09:16"]],
  memos: [{ t: "Clase de náhuatl", d: "Mardi 20 octobre", l: [["", "« Amatl » : papier. « Tlapalli » : couleur. Une carte, c'est du papier et de la couleur. Et des gens qui y croient."]] },
    { t: "Recuerdo del pueblo", d: "2 novembre 2025, 18:00", l: [["cloche", "[une cloche grave sonne six coups]"], ["", "Tía Remedios : ¡Las seis! A cenar, chamaco. [Six heures ! À table, gamin.]"], ["", "Mateo : Un día el lienzo va a regresar aquí, tía. [Un jour, le lienzo reviendra ici.]"]] }],
  carte: { info: "Le téléphone est resté salle 3 depuis vendredi 22:30.", p: [[34, 58, "Archivo, sala 3", "Vendredi, 22:05 à 22:30, puis immobile."], [56, 74, "Terminal de autobuses", "À 10 minutes à pied de l'archive."], [78, 24, "San Miguel del Viento", "Village de la tante. Église, une cloche."], [18, 26, "Aeropuerto", "Vols pour Mexico et Madrid."]] },
  banque: [["30 oct. 21:59", "Autobús a San Miguel del Viento (en ligne)", "-65,00 $"], ["29 oct.", "Préstamo a Valeria", "-2 000,00 $"], ["26 oct.", "Pinturas y tela", "-480,00 $"], ["15 oct.", "Sueldo", "+9 200,00 $"]],
  cercle: [
    { n: "Archivo de Oaxaca", d: "26 octobre", s: "lienzo", t: "¡Pronto, gran exposición! El lienzo de San Miguel como nunca lo has visto.", tr: "Bientôt, grande exposition ! Le lienzo de San Miguel comme vous ne l'avez jamais vu." },
    { n: "Sofía Q.", d: "30 octobre, 22:20", t: "Noche de mezcal con los colegas. Hasta el amanecer, che.", tr: "Soirée mezcal avec les collègues. Jusqu'à l'aube.", c: ["Paco : aquí estamos todos, de 22 a 4 (on est tous là, de 22 h à 4 h)"] },
    { n: "Valeria S.", d: "31 octobre", t: "Mi hermano no es ningún ladrón. Mi hermano plancha hasta los calcetines.", tr: "Mon frère n'est pas un voleur. Mon frère repasse même ses chaussettes." }
  ],
  corbeille: { a: 4, l: [["Borrador effacé", "Vendredi 30 octobre, 21:50", "Sofía, si le digo al doctor que ya sé lo del comprador, se va del país. Mejor que se lleve la caja. (Sofía, si je dis au docteur que je suis au courant pour l'acheteur, il quittera le pays. Mieux vaut qu'il emporte la boîte.)"]] },
  questions: [
    { q: "Relisez le mail de rançon. Que trahit la façon d'écrire ?", o: ["Quelqu'un du Mexique, comme Mateo", "Quelqu'un d'Espagne", "Quelqu'un d'Argentine", "Un traducteur automatique"], r: 1, ok: "« Llaméis », « os », « móvil », « ordenador » : l'espagnol d'Espagne. Mateo écrit « ustedes », « celular », « computadora ».", h: ["Comparez avec les messages de Mateo à sa sœur.", "Mateo a une note sur les façons de parler de chacun."] },
    { q: "Qui parle comme ça ?", o: ["Sofía", "Íñigo Baroja", "Don Chucho", "Valeria"], r: 1, ok: "« ¿A qué hora abrís ? », « vale », « el ordenador ». Mais une manière de parler ne suffit pas.", h: ["Relisez les conversations dans la langue d'origine.", "Sofía dit « vos » et « che » : c'est l'Argentine."] },
    { q: "À quelle heure Mateo a-t-il quitté la salle 3 ?", n: 1, r: ["2230"], ex: "Exemple : 21:15", ok: "22:30. Le mail de rançon est parti à 00:15. À cette heure-là, un seul nom figure sur la feuille.", h: ["Don Chucho note les entrées et les sorties.", "M. Salazar : 22:05 à…"] },
    { q: "Combien le docteur devait-il toucher pour le lienzo ?", n: 1, r: ["45000"], ex: "En euros", ok: "45 000 €, d'un acheteur privé. Mateo avait trouvé le papier. Un brouillon effacé vient de réapparaître.", h: ["Quelque chose est tombé d'un livre.", "Photo du 29 octobre."] },
    { q: "Qu'y avait-il dans la boîte volée ?", o: ["Le vrai lienzo", "Une copie peinte par Mateo", "Rien du tout", "Des fleurs"], r: 1, ok: "Une copie. Le docteur s'apprête à vendre un tissu peint en octobre.", h: ["Une note est verrouillée. Comptez sur la photo de l'altar.", "Sept bougies, quatre pains : 74."] },
    { q: "Où est Mateo ?", o: ["Au terminal de bus", "À l'aéroport", "À San Miguel del Viento", "Chez Sofía"], r: 2, ok: "Chez sa tante, là où la cloche sonne à six heures. Elle a laissé un message, d'ailleurs.", h: ["« Donde la campana toca a las seis. »", "Regardez la banque et la carte."] },
    { q: "Il faut arrêter le docteur avant son vol. À quelle heure décolle-t-il ?", n: 1, r: ["1855", "655"], ex: "Exemple : 21:15", ok: "« Las siete menos cinco de la tarde » : 18:55. Vous avez encore le temps.", h: ["Il l'a écrit, mais pas en chiffres.", "Sept heures moins cinq, le soir."] },
    { q: "Quelles sont les trois preuves contre Íñigo Baroja ?", o: ["Il était seul salle 3 quand le mail est parti", "Sofía connaît le prix des lienzos", "Le papier de l'acheteur, tombé de son livre", "Valeria a des soucis d'argent", "La rançon est écrite en espagnol d'Espagne", "Don Chucho s'est endormi"], r: [0, 2, 4], ok: "L'aéroport est prévenu.", h: ["Une heure, un papier, une langue.", "Écartez ce qui est seulement louche."] }
  ],
  fin: "À 18:10, le docteur Baroja présente son passeport. Dans sa valise, sous les chemises : une très belle copie, dont la peinture colle encore un peu.\n\nMateo sort de chez sa tante au son de la cloche. Il n'avait pas pu prévenir : son téléphone était tombé sous la table. Le lienzo restera au village, dans une vitrine toute neuve. L'archive, elle, exposera la copie, et le précisera.",
  dernier: ["Mateo", "¡Gracias! Mi mamá le puso un lugar en la mesa. Y mi tía pregunta si le gusta el mole."]
});
AFFAIRES.sort((a, b) => { const o = ["semaphore", "numero", "tablier", "abanico", "lienzo", "cimes"]; return o.indexOf(a.id) - o.indexOf(b.id) });

const etagere = b => S(R(0, 0, 320, 240, "#e8dcc6") + R(0, 0, 320, 14, "#b08a5a") + R(0, 178, 320, 14, "#b08a5a") + R(0, 192, 320, 48, "#d3c3a5")
  + [["#c9a227", "OLIVE", "#2f2f2f"], ["#5a3a22", "SÉSAME", b], ["#8e2f2f", "VINAIGRE", "#2f2f2f"], ["#e7d9a0", "CITRON", "#d8b21f"]].map(([c, t, k], i) => { const x = 24 + i * 72; return R(x + 17, 34, 18, 30, c) + R(x + 13, 22, 26, 18, k, 3) + P(`M${x} 178v-90q0-20 18-26h16q18 6 18 26v90z`, c) + R(x + 3, 108, 46, 34, "#fff", 2) + T(x + 26, 129, 9, "#333", t) + R(x + 6, 84, 4, 90, "#fff", 2, 'opacity=".35"') }).join("")
  + [40, 110, 180, 250].map((x, i) => R(x - 20, 204, 44, 30, "#f7f2e6", 4) + T(x + 2, 223, 10, "#333", ["sel", "sucre", "poivre", "cumin"][i])).join(""), "Étagère : olive, sésame, vinaigre, citron. Bouchon du sésame " + (b === "#3f8f4a" ? "vert" : "rouge"));
Object.assign(SCENES, {
  mariage: () => S(R(0, 0, 320, 240, "#8f7a5c") + R(50, 8, 220, 224, "#c9a86a", 3) + R(62, 20, 196, 200, "#efe3c8") + R(62, 150, 196, 40, "#bba883") + perso(128, 190, 140, "#4a4236", "#dcc4a0", "#3a3128") + perso(190, 190, 130, "#fbf6ea", "#e6cfae", "#6a563e") + P("M173 92q17-26 34 0l12 98q-14-10-16-60q-14-10-26 0z", "#fff", 'opacity=".8"') + C(168, 156, 10, "#fff") + C(160, 160, 7, "#e9d8d0") + T(160, 210, 13, "#5a4630", "Odette et Marcel, 1971"), "Photo de mariage encadrée : Odette et Marcel, 1971"),
  ticket: () => S(R(0, 0, 320, 240, "#7a5a3c") + `<g transform="rotate(-2 160 120)">` + R(56, 14, 208, 212, "#fffaf0", 4) + R(56, 14, 208, 40, "#2f6f8f", 4) + T(160, 40, 17, "#fff", "LOTERIE DU NORD") + T(160, 76, 12, "#444", "Tirage du mercredi 18 novembre") + [4, 11, 19, 27, 38].map((n, i) => C(84 + i * 38, 112, 16, "#f0c541") + T(84 + i * 38, 118, 15, "#333", n)).join("") + T(160, 156, 12, "#444", "Tabac Le Narval") + T(160, 176, 14, "#444", "Reçu n° 0718-4452") + Array.from({ length: 34 }, (_, i) => R(76 + i * 5, 188, i % 3 ? 2 : 3.500, 26, "#333")).join("") + "</g>", "Ticket : 4, 11, 19, 27, 38. Reçu 0718-4452"),
  matricule: () => S(R(0, 0, 320, 240, "#a58a6a") + R(70, 40, 180, 160, "#e9e0c9", 12) + R(144, 28, 32, 22, "#8c8c88", 5) + R(90, 74, 56, 70, "#b9ac8f") + perso(118, 144, 84, "#4a5a70", "#dcc4a0", "#4a3a2a") + T(196, 92, 13, "#4a3a2a", "Filature") + T(196, 108, 13, "#4a3a2a", "Desmet") + T(196, 134, 13, "#4a3a2a", "Marcel M.") + T(160, 180, 20, "#8e2f2f", "Matricule 5208"), "Badge de la filature Desmet, Marcel M., matricule 5208"),
  voiture: () => S(R(0, 0, 320, 240, "#bcd3dc") + R(0, 160, 320, 80, "#8b8f8c") + R(10, 60, 90, 100, "#b5684a") + P("M4 62h102l-50-34z", "#7a3b2c") + P("M52 164q0-28 30-30l34-34h86l38 34q34 2 38 30z", "#d2462f") + P("M122 108h36v26h-60zM166 108h32l28 26h-60z", "#dcecf0") + C(100, 166, 20, "#222") + C(100, 166, 9, "#bbb") + C(232, 166, 20, "#222") + C(232, 166, 9, "#bbb") + R(268, 144, 10, 8, "#fbe9b0"), "Une petite voiture rouge toute neuve"),
  narval: () => S(R(0, 0, 320, 240, "#cfc3ae") + R(30, 40, 260, 180, "#2f5f7a") + R(30, 40, 260, 40, "#1f4358") + T(160, 67, 20, "#f0d98a", "TABAC LE NARVAL") + R(46, 96, 120, 96, "#f4e3b4") + R(190, 96, 76, 124, "#1f4358") + R(198, 104, 60, 70, "#f4e3b4") + R(204, 118, 48, 34, "#fff") + T(228, 133, 9, "#a8322a", "FERMÉ") + T(228, 146, 8, "#333", "inventaire") + P("M70 170q30-40 70-10q-20 26-70 10zM136 158l30-22l-26 28z", "#4b7f97") + R(0, 220, 320, 20, "#8b8272"), "Le tabac Le Narval, fermé pour inventaire"),
  cuisine: () => S(R(0, 0, 320, 240, "#5a3018") + P("M70 0L20 170h110zM250 0l-60 170h120z", "#8f552a") + R(40, 20, 240, 50, "#e9b44a", 6) + T(160, 52, 19, "#5a2410", "LE DERNIER TABLIER") + R(20, 140, 124, 76, "#d9cdb8") + R(176, 140, 124, 76, "#d9cdb8") + R(14, 132, 136, 12, "#f4ecdc") + R(170, 132, 136, 12, "#f4ecdc") + R(50, 108, 50, 24, "#a7adb0", 4) + R(100, 114, 26, 5, "#444") + R(210, 104, 40, 28, "#b0483f", 4) + R(0, 216, 320, 24, "#3a1d0e"), "Plateau de télévision avec deux plans de travail"),
  etagere1: () => etagere("#3f8f4a"), etagere2: () => etagere("#c8322a"),
  equipe: () => S(R(0, 0, 320, 240, "#d8b98a") + R(0, 180, 320, 60, "#a97f4e") + R(20, 30, 70, 50, "#b7bfc2", 4) + R(236, 24, 60, 70, "#b7bfc2", 4) + perso(108, 232, 190, "#f7f4ec") + perso(214, 232, 176, "#f7f4ec", "#e8bf9a", "#a2602a") + R(94, 150, 28, 22, "#2f6f8f", 2) + T(108, 166, 14, "#fff", "12") + R(200, 150, 28, 22, "#2f6f8f", 2) + T(214, 166, 14, "#fff", "14") + T(108, 206, 13, "#6a4a2a", "Gaspard") + T(214, 206, 13, "#6a4a2a", "Titouan"), "Gaspard porte le badge 12, Titouan le badge 14"),
  brioche: () => S(R(0, 0, 320, 240, "#a9743f") + `<g transform="rotate(-2 160 120)">` + R(30, 20, 260, 200, "#fbf3df", 3) + T(160, 50, 18, "#8e3b30", "Brioche de mamie") + T(100, 82, 13, "#444", "500 g de farine") + T(100, 104, 13, "#444", "6 œufs, 250 g beurre") + T(100, 126, 13, "#444", "Une nuit au frais") + T(160, 198, 18, "#22406d", "165 degrés, 35 minutes") + P("M196 160q-14-44 20-52q-4-24 18-24t18 24q32 8 18 52z", "#c9822f") + P("M206 122q20-12 40 0", "#e8b25a") + "</g>", "Fiche : 165 degrés, 35 minutes"),
  village: () => S(R(0, 0, 320, 240, "#f2a65a") + C(70, 60, 24, "#fbe3a0") + P("M0 140l70-50l60 34l80-64l110 70v110H0z", "#a8583a") + P("M0 180q160-50 320 0v60H0z", "#6f7a3a") + R(176, 90, 50, 90, "#f7ecd6") + R(182, 60, 20, 40, "#f7ecd6") + P("M178 62l14-22l14 22z", "#c0465a") + P("M186 88v-12a6 6 0 0 1 12 0v12z", "#5a3018") + C(192, 82, 5, "#d9a832") + P("M192 180v-26a10 10 0 0 1 20 0v26z", "#5a3018") + R(80, 140, 50, 40, "#4b8a97") + R(132, 146, 40, 34, "#d9698a") + R(232, 142, 48, 38, "#e9c04a") + R(96, 156, 14, 24, "#5a3018") + R(146, 160, 12, 20, "#5a3018") + R(250, 156, 14, 24, "#5a3018"), "Un village de montagne aux maisons colorées, une église avec une cloche"),
  lienzo: () => S(R(0, 0, 320, 240, "#6a4a34") + P("M24 20l136 4l138-5l-3 104l4 98l-138-3l-136 4l4-100z", "#e8d3a2") + L("M50 200q40-60 90-50t60-60t80-40", "#4b7f86", 7) + L("M60 60l60 40l-10 60M120 100l90 20l50 70", "#a8452c", 2, 'stroke-dasharray="3 6"') + [[56, 52], [118, 96], [108, 166], [212, 118], [262, 186], [250, 62]].map(([x, y], i) => R(x - 11, y - 6, 22, 14, "#c0562f") + P(`M${x - 15} ${y - 6}h30l-15-13z`, "#7a2f1c") + R(x - 3, y, 6, 8, "#e8d3a2")).join("") + P("M160 60l20-28l20 28zM166 200l16-22l16 22z", "#6f7a3a") + C(160, 40, 0, "#000"), "Le lienzo, une carte ancienne peinte sur tissu"),
  altar: () => S(R(0, 0, 320, 240, "#5b2a4a") + P("M40 200V90a120 80 0 0 1 240 0v110h-16V92a104 66 0 0 0-208 0v108z", "#f08a24") + Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (1 + i / 12); return C(160 + 112 * Math.cos(a), 92 + 73 * Math.sin(a), 9, i % 2 ? "#f6b42c" : "#e96a1e") }).join("") + R(70, 120, 180, 40, "#c0465a") + R(50, 160, 220, 50, "#d9698a") + R(136, 68, 48, 52, "#e9c04a", 3) + R(142, 74, 36, 40, "#efe3c8") + perso(160, 114, 40, "#4a4236") + [84, 106, 200, 218, 236, 66, 254].map((x, i) => { const y = i < 5 ? 120 : 160; return R(x - 4, y - 24, 8, 24, "#fbf3df") + P(`M${x} ${y - 38}q6 8 0 13q-6-5 0-13z`, "#ffd84a") }).join("") + [96, 134, 186, 224].map(x => P(`M${x - 15} 160a15 13 0 0 1 30 0z`, "#b8742c") + C(x, 147, 4, "#d99a4a")).join("") + R(0, 210, 320, 30, "#3a1830"), "Un autel du Jour des morts, avec bougies et pains"),
  papel: () => S(R(0, 0, 320, 240, "#4a5a50") + P("M30 40l250-10v160l-250 16z", "#6d3047") + `<g transform="rotate(3 160 120)">` + R(60, 46, 200, 146, "#fbf6e8") + T(160, 80, 15, "#22406d", "Lienzo S. Miguel") + T(160, 106, 13, "#22406d", "Comprador: Zúrich") + T(160, 142, 26, "#a8322a", "45.000 €") + T(160, 172, 13, "#22406d", "Lo saco el viernes. Í. B.") + "</g>", "Papier : Lienzo S. Miguel. Comprador Zúrich. 45 000 euros. Je le sors vendredi. Í. B.")
});
