// Contenu des unités · Le Studio · Révisions Bloc 2
// Types : qcm {q,c,a,w} · tf {s,a,w} · pairs {t,p:[[a,b]]} (paires uniques) · sort {t,cats:[...],items:[[texte,indexCat]],w}
//         order {t,items:[ordre juste]} · type {q,a,alt,w}
window.UNITS = [
/* ================= 1re ANNÉE ================= */
{ id:1, year:1, title:"Veille créative et moodboard", sub:"Sources, push et pull, démarche", open:true, lessons:[
 { t:"Les bonnes sources", ex:[
  {k:"qcm", q:"Quelle source entre dans une veille sérieuse ?", c:["Un post très partagé","Un article signé et daté","Un article sans date"], a:1, w:"Une source se garde si elle est datée, signée et vérifiable."},
  {k:"sort", t:"On garde ou on rejette ?", cats:["On garde","On rejette"], items:[["Rapport INSEE 2025",0],["Article de blog sans auteur",1],["Capture datée d'un post concurrent",0],["Conférence de 2011",1],["Enquête menée par l'agence",0],["Infographie très partagée, sans source",1]], w:"Datée, signée, vérifiable : on garde. Sinon, on rejette."},
  {k:"tf", s:"Une capture datée d'un post d'un concurrent est une source acceptable.", a:true, w:"Datée et vérifiable : elle entre."},
  {k:"qcm", q:"Pourquoi rejeter une conférence de 2011 pour une veille tendances ?", c:["Trop ancienne","Pas assez chiffrée","Pas signée"], a:0, w:"Une tendance se lit sur des sources récentes."},
  {k:"type", q:"Les trois qualités d'une source : datée, vérifiable et…", a:"signée", alt:["signee","signée","signé"], w:"On sait qui parle."},
  {k:"qcm", q:"Un chiffre cité « de mémoire » par un collègue…", c:["se garde si le collègue est expert","se vérifie d'abord","se note comme une source"], a:1, w:"On retrouve la source, sinon on le laisse."}
 ]},
 { t:"Push ou pull", ex:[
  {k:"qcm", q:"En mode push…", c:["je vais chercher l'information","l'information vient à moi","je paie l'information"], a:1, w:"Push : alertes, newsletters, flux RSS."},
  {k:"sort", t:"Classe chaque outil", cats:["Push","Pull"], items:[["Alerte Google",0],["Site de l'INSEE",1],["Newsletter",0],["Behance",1],["Flux RSS",0],["Pinterest",1]], w:"Push : ça arrive tout seul. Pull : je vais le chercher."},
  {k:"type", q:"Je consulte Behance quand j'en ai besoin : veille en mode…", a:"pull", alt:["pull"], w:"Pull."},
  {k:"type", q:"Une alerte Google m'envoie un mail dès qu'un article sort : mode…", a:"push", alt:["push"], w:"Push."},
  {k:"tf", s:"Une newsletter suffit pour une bonne veille.", a:false, w:"On combine push et pull : les alertes et la recherche."},
  {k:"qcm", q:"Avantage du push :", c:["je choisis le moment","je ne rate rien","c'est plus fiable"], a:1, w:"L'info arrive dès qu'elle sort."}
 ]},
 { t:"La démarche", ex:[
  {k:"order", t:"Remets la démarche de veille dans l'ordre", items:["Identifier le besoin","Choisir les sources","Collecter","Trier et stocker","Analyser","Synthétiser","Diffuser"]},
  {k:"qcm", q:"Première étape d'une veille :", c:["Collecter des articles","Identifier le besoin","Diffuser la synthèse"], a:1, w:"On sait ce qu'on cherche avant de chercher."},
  {k:"tf", s:"Trier et stocker vient avant analyser.", a:true, w:"On ne peut analyser que ce qui est trié."},
  {k:"qcm", q:"Dernière étape :", c:["Analyser","Synthétiser","Diffuser"], a:2, w:"La veille sert aux autres : on la diffuse."},
  {k:"type", q:"Après avoir analysé, on résume l'essentiel : on…", a:"synthétise", alt:["synthetise","synthétise","synthetiser","synthétiser"], w:"Synthétiser, puis diffuser."},
  {k:"order", t:"Les trois dernières étapes", items:["Analyser","Synthétiser","Diffuser"]}
 ]},
 { t:"Types de veille et tendances", ex:[
  {k:"pairs", t:"Six types de veille", p:[["Tendances","ce qui monte dans la société"],["Créative","idées et campagnes"],["Concurrentielle","les concurrents"],["Sectorielle","le marché"],["Technologique","outils et techniques"],["Comportementale","les usages des publics"]]},
  {k:"qcm", q:"« 3 fast-foods sur 4 utilisent le vert depuis six mois ». C'est…", c:["une rumeur","une tendance","une mode d'un seul concurrent"], a:1, w:"Tendance = régularité observée sur plusieurs sources."},
  {k:"type", q:"Observer ce que font les autres marques du même marché : veille…", a:"concurrentielle", alt:["concurrentielle","concurentielle"], w:"Veille concurrentielle."},
  {k:"sort", t:"Quel type de veille ?", cats:["Concurrentielle","Créative","Technologique"], items:[["Les nouveaux prix du Burger King d'en face",0],["Une campagne d'affichage primée à Cannes",1],["Une nouvelle fonction de Canva",2],["Le menu de Noël d'un concurrent",0],["Un outil d'IA pour générer des visuels",2]], w:"Concurrents, idées, outils."},
  {k:"qcm", q:"Un moodboard sert à…", c:["montrer une ambiance","présenter la maquette finale","comparer les concurrents"], a:0, w:"Le moodboard pose l'ambiance avant de créer."},
  {k:"tf", s:"Une tendance se repère sur une seule source si elle est récente.", a:false, w:"Plusieurs sources, sur la durée."}
 ]},
 { t:"Bilan de l'unité", mix:true, ex:[
  {k:"qcm", q:"Laquelle est une mauvaise source ?", c:["Enquête menée par l'agence","Capture datée d'un post concurrent","Image Pinterest sans source"], a:2, w:"Sans source, pas de veille."},
  {k:"sort", t:"Push ou pull ?", cats:["Push","Pull"], items:[["Newsletter",0],["Site INSEE",1],["Alerte Google",0],["Behance",1]], w:"Push : ça vient à moi."},
  {k:"order", t:"Les 4 premières étapes de la veille", items:["Identifier le besoin","Choisir les sources","Collecter","Trier et stocker"]},
  {k:"qcm", q:"Une tendance se reconnaît à…", c:["sa régularité","son originalité","sa date très récente"], a:0, w:"Plusieurs sources, sur la durée."},
  {k:"type", q:"Les idées et campagnes des autres : veille…", a:"créative", alt:["creative","créative"], w:"Veille créative."},
  {k:"tf", s:"La veille est finie quand on a synthétisé.", a:false, w:"Il reste à diffuser."}
 ]}
]},
{ id:2, year:1, title:"Brief, persona et réponse créative", sub:"Objectif, insight, copy strategy", open:true, lessons:[
 { t:"Lire un brief", ex:[
  {k:"pairs", t:"Les éléments d'un brief", p:[["Contexte","qui est le client"],["Objectif","chiffré et daté"],["Cible","à qui on parle"],["Budget","combien"],["Délai","pour quand"]]},
  {k:"qcm", q:"Le client ne dit pas combien il peut dépenser. Il manque…", c:["La cible","Le budget","Le contexte"], a:1, w:"Sans budget, pas de plan réaliste."},
  {k:"qcm", q:"La cible de Burger Braise :", c:["les familles le dimanche","les jeunes actifs","les touristes"], a:1, w:"Pause courte, envie de bien manger."},
  {k:"tf", s:"Un brief avec client, cible et délai est complet.", a:false, w:"Il manque l'objectif et le budget."},
  {k:"type", q:"Le document que le client donne à l'agence pour lancer le travail :", a:"brief", alt:["brief","le brief"], w:"Le brief."},
  {k:"qcm", q:"Quand un brief est incomplet, on…", c:["devine ce qui manque","questionne le client","refuse le projet"], a:1, w:"On reformule et on complète avec le client."}
 ]},
 { t:"Un objectif mesurable", ex:[
  {k:"sort", t:"Mesurable ou vague ?", cats:["Mesurable","Vague"], items:[["300 menus vendus avant le 28 février",0],["Doubler les ventes",1],["+ 500 abonnés Instagram d'ici juin",0],["Plus de réservations en mars",1],["20 réservations le soir du lancement",0],["Améliorer l'image",1]], w:"Mesurable = un chiffre et une date."},
  {k:"type", q:"Un objectif est mesurable s'il a un chiffre et une…", a:"date", alt:["date","échéance","echeance","deadline"], w:"Chiffre + date."},
  {k:"tf", s:"Un bon objectif commence par un verbe d'action.", a:true, w:"Vendre, recruter, faire venir…"},
  {k:"qcm", q:"Objectif mesurable :", c:["Vendre beaucoup plus de menus en février","300 menus vendus en février","Devenir le n° 1 du quartier"], a:1, w:"Un chiffre et une date."},
  {k:"type", q:"La phrase vraie que se dit la cible : « J'ai 20 minutes pour déjeuner et je veux manger bien ». C'est un…", a:"insight", alt:["insight","un insight"], w:"L'insight est le point de départ du message."},
  {k:"qcm", q:"L'insight, c'est…", c:["ce que la marque pense de sa cible","une vérité vécue par la cible","une donnée chiffrée sur la cible"], a:1, w:"Ce que la cible pense vraiment."}
 ]},
 { t:"La copy strategy", ex:[
  {k:"pairs", t:"Copy strategy de Burger Braise", p:[["Promesse","burgers grillés à la flamme en moins de 10 min"],["Preuve","gril visible, chrono au comptoir"],["Bénéfice","je mange bien sans sacrifier ma pause"],["Ton","direct, chaleureux, frondeur"]]},
  {k:"qcm", q:"La preuve, c'est…", c:["ce que la marque promet","ce qui la rend crédible","le style de la pub"], a:1, w:"La preuve justifie la promesse."},
  {k:"tf", s:"Le bénéfice se décrit du point de vue du client.", a:true, w:"« Je mange bien sans sacrifier ma pause. »"},
  {k:"type", q:"L'élément de la copy strategy qui définit la manière de parler :", a:"ton", alt:["ton","le ton"], w:"Le ton."},
  {k:"sort", t:"Promesse, preuve ou bénéfice ?", cats:["Promesse","Preuve","Bénéfice"], items:[["Grillé à la flamme en moins de 10 minutes",0],["Le gril est visible depuis la salle",1],["Je profite de ma pause",2],["Chrono affiché au comptoir",1],["Un vrai déjeuner, vite",0]], w:"Promesse = ce qu'on dit. Preuve = ce qui le montre. Bénéfice = ce que j'y gagne."},
  {k:"qcm", q:"Pourquoi le vert pour Burger Braise ?", c:["il donne faim, comme le rouge et le jaune","il dit « frais » et se distingue","il fait premium"], a:1, w:"Une couleur se justifie par la cible et la concurrence."}
 ]},
 { t:"Message ou slogan", ex:[
  {k:"sort", t:"Message ou slogan ?", cats:["Message","Slogan"], items:[["Le feu, sans attendre",1],["Bien manger en 20 minutes",0],["Croque le feu",1],["Un vrai déjeuner qui tient dans une pause",0],["Braise-moi ça.",1],["Des burgers grillés à la flamme pour les jeunes actifs pressés",0]], w:"Le message dit quoi à qui ; le slogan le condense en quelques mots."},
  {k:"qcm", q:"« Croque le feu » est…", c:["un message","un slogan","un insight"], a:1, w:"Court, mémorisable : slogan."},
  {k:"tf", s:"Un message peut être plus long qu'un slogan.", a:true, w:"Slogan : quelques mots."},
  {k:"qcm", q:"Le slogan découle…", c:["de l'offre","du message","du logo"], a:1, w:"Insight → message → slogan."},
  {k:"type", q:"La formule courte et mémorisable qui signe la marque :", a:"slogan", alt:["slogan","le slogan"], w:"Slogan."},
  {k:"qcm", q:"Lequel est un message ?", c:["Braise-moi ça, ce midi, et plus vite que ça !","Les actifs pressés mangent bien en 20 minutes","Le feu, sans attendre"], a:1, w:"Il dit quoi, et à qui."}
 ]},
 { t:"Bilan de l'unité", mix:true, ex:[
  {k:"qcm", q:"Objectif mesurable :", c:["Attirer 2 fois plus de clients","300 menus avant mars","Vendre plus de menus avant mars"], a:1, w:"Chiffre + date."},
  {k:"type", q:"Ce qui rend la promesse crédible :", a:"preuve", alt:["preuve","la preuve"], w:"La preuve."},
  {k:"sort", t:"Message ou slogan ?", cats:["Message","Slogan"], items:[["Le feu, sans attendre",1],["Bien manger en 20 minutes",0],["Braise-moi ça.",1]], w:"Court = slogan."},
  {k:"qcm", q:"L'insight, c'est…", c:["l'idée de la campagne","une vérité vécue par la cible","le besoin du client, écrit dans le brief"], a:1, w:"Ce que la cible pense vraiment."},
  {k:"tf", s:"« Faire connaître la marque en juin » est un objectif mesurable.", a:false, w:"Une date, mais aucun chiffre."},
  {k:"qcm", q:"Rappel veille : une alerte Google, c'est du…", c:["push","pull"], a:0, w:"L'info vient à moi : push."}
 ]}
]},
{ id:3, year:1, title:"Identité visuelle et charte graphique", sub:"Logo, charte, fichiers", open:true, lessons:[
 { t:"Les types de logo", ex:[
  {k:"sort", t:"Quel type de logo ?", cats:["Logotype","Symbole","Combiné"], items:[["BRAISE en lettres seules",0],["Une flamme seule",1],["Flamme + le nom Burger Braise",2],["soléa en lettres",0],["Un losange seul",1],["NORDIK avec son pictogramme",2]], w:"Logotype = lettres. Symbole = signe seul. Combiné = les deux."},
  {k:"qcm", q:"Un logo combiné, c'est…", c:["un texte seul, bien dessiné","un symbole seul","un symbole et un nom"], a:2, w:"Les deux ensemble."},
  {k:"qcm", q:"Un logotype, c'est…", c:["le nom seul, dessiné","un symbole avec un nom","un symbole sans texte"], a:0, w:"Logotype = lettres."},
  {k:"type", q:"Un logo fait d'un signe seul, sans texte :", a:"symbole", alt:["symbole","un symbole","pictogramme"], w:"Symbole."},
  {k:"tf", s:"Une marque connue peut utiliser son symbole seul.", a:true, w:"Quand le symbole est reconnu, le nom devient facultatif."},
  {k:"qcm", q:"Pour une jeune marque inconnue, on conseille plutôt…", c:["le symbole seul","le combiné","les initiales seules"], a:1, w:"Le nom doit s'apprendre."}
 ]},
 { t:"Tester le logo", ex:[
  {k:"qcm", q:"Les tests d'un bon logo :", c:["en petit et en noir","en grand et en couleur","sur écran et sur mobile"], a:0, w:"Il doit tenir partout."},
  {k:"tf", s:"Un logo lisible en couleur l'est forcément en noir.", a:false, w:"On fait toujours le test du noir et blanc."},
  {k:"type", q:"L'espace vide obligatoire autour du logo s'appelle la zone de…", a:"protection", alt:["protection","zone de protection"], w:"Rien ne colle au logo."},
  {k:"sort", t:"Bon test ou fausse bonne idée ?", cats:["Bon test","Fausse bonne idée"], items:[["Le réduire à 2 cm",0],["Le passer en noir et blanc",0],["Demander s'il plaît",1],["Le poser sur fond foncé",0],["Le regarder en très grand sur écran",1]], w:"Petit, N&B, fond clair, fond foncé."},
  {k:"qcm", q:"Un logo illisible à 2 cm…", c:["peut servir en grand format","est à retravailler","doit juste être plus foncé"], a:1, w:"Il doit tenir en petit."},
  {k:"tf", s:"La zone de protection est proportionnelle à la taille du logo.", a:true, w:"Elle se définit par rapport à un élément du logo."}
 ]},
 { t:"Respecter la charte", ex:[
  {k:"sort", t:"Sur le flyer Burger Braise : faute ou correct ?", cats:["Faute","Correct"], items:[["Titre dans une 3e police",0],["Logo élargi pour remplir la ligne",0],["Bouton d'appel à l'action dans la couleur de la charte",1],["Logo en violet pour Halloween",0],["Texte courant dans la police de la charte",1],["Prix collé au logo",0]], w:"Quatre fautes : police, étirement, couleur, zone de protection."},
  {k:"qcm", q:"Le logo étiré sur un flyer, c'est…", c:["permis si on garde les couleurs","une faute","permis sur un petit format"], a:1, w:"On ne déforme jamais un logo."},
  {k:"tf", s:"Pour Noël, on peut passer le logo en doré.", a:false, w:"Seulement si la charte le prévoit."},
  {k:"qcm", q:"La charte graphique fixe…", c:["le texte des publicités","les usages du logo","le planning de publication"], a:1, w:"Les règles d'usage de l'identité."},
  {k:"type", q:"Le document qui fixe les règles d'usage du logo, des couleurs et des polices : la charte…", a:"graphique", alt:["graphique"], w:"La charte graphique."},
  {k:"qcm", q:"Protéger un logo, c'est le déposer à…", c:["la CNIL","l'INPI","l'ARPP"], a:1, w:"INPI, par classes de produits."},
  {k:"tf", s:"Un dépôt INPI dure 10 ans, renouvelable.", a:true, w:"10 ans, puis on renouvelle."}
 ]},
 { t:"Les fichiers", ex:[
  {k:"sort", t:"Écran ou imprimeur ?", cats:["Écran","Imprimeur"], items:[["RVB",0],["CMJN",1],["Code HEX",0],["PDF haute définition",1],["PNG",0],["300 ppp",1]], w:"RVB / HEX / PNG pour l'écran. CMJN / PDF / 300 ppp pour l'imprimeur."},
  {k:"sort", t:"Vectoriel ou matriciel ?", cats:["Vectoriel","Matriciel"], items:[["Des tracés",0],["Des pixels",1],["S'agrandit sans perte",0],["Une photo",1],["Fichier .ai ou .svg",0],["Fichier .jpg",1]], w:"Vectoriel = tracés. Matriciel = pixels."},
  {k:"type", q:"Le mode couleur pour l'imprimeur :", a:"cmjn", alt:["cmjn","cmyk"], w:"CMJN pour le print, RVB pour l'écran."},
  {k:"qcm", q:"Un logo doit être livré en…", c:["JPEG haute définition","vectoriel","PNG transparent"], a:1, w:"Le vectoriel s'agrandit sans perte."},
  {k:"tf", s:"Un fichier export est modifiable comme la source.", a:false, w:"L'export est figé ; la source se modifie."},
  {k:"type", q:"Le fichier qu'on peut encore modifier s'appelle le fichier…", a:"source", alt:["source","le fichier source"], w:"Source = modifiable. Export = figé."}
 ]},
 { t:"Bilan de l'unité", mix:true, ex:[
  {k:"qcm", q:"Flamme + nom Burger Braise :", c:["logotype","symbole","combiné"], a:2, w:"Combiné."},
  {k:"type", q:"Image en tracés, agrandissable sans perte :", a:"vectoriel", alt:["vectoriel","vectorielle","vecteur"], w:"Vectoriel."},
  {k:"sort", t:"Écran ou imprimeur ?", cats:["Écran","Imprimeur"], items:[["RVB",0],["CMJN",1],["HEX",0],["PDF HD",1]], w:"CMJN = imprimeur."},
  {k:"tf", s:"À 1 mm du bord, un logo bien lisible est bien placé.", a:false, w:"Lisible ne suffit pas : il lui faut du vide autour."},
  {k:"qcm", q:"Rappel brief : l'objectif « 300 menus avant le 28 février » est…", c:["mesurable","vague"], a:0, w:"Chiffre + date."},
  {k:"qcm", q:"Rappel veille : la première étape ?", c:["Collecter des articles","Identifier le besoin","Diffuser la synthèse"], a:1, w:"Le besoin d'abord."}
 ]}
]},
{ id:4, year:1, title:"Mise en page et rédactionnel print", sub:"Affiche, menu, flyer", open:true, lessons:[
 { t:"Le point d'entrée", ex:[
  {k:"qcm", q:"Le point d'entrée d'une affiche, c'est…", c:["le logo de la marque","l'élément vu en premier","le texte en haut à gauche"], a:1, w:"Un seul élément attire l'œil en premier."},
  {k:"order", t:"Les 3 niveaux de lecture, dans l'ordre", items:["L'accroche","L'offre","Les détails"]},
  {k:"tf", s:"Deux titres de même taille aident à voir les deux.", a:false, w:"Un seul point d'entrée, sinon l'œil hésite."},
  {k:"type", q:"Organiser la page en blocs, à la main, avant Canva : faire un…", a:"zoning", alt:["zoning","le zoning"], w:"Le zoning se fait au crayon, avant l'outil."},
  {k:"qcm", q:"Le test du zoning :", c:["le montrer à un camarade","le refaire à l'ordinateur","vérifier les couleurs"], a:0, w:"Si le camarade voit autre chose en premier, le point d'entrée est raté."},
  {k:"sort", t:"Quel niveau de lecture ?", cats:["Accroche","Offre","Détails"], items:[["Faim de feu ?",0],["Menu burger + frites 9,90 €",1],["Horaires et adresse",2],["Croque le feu",0],["Mentions légales",2]], w:"Accroche, puis offre, puis détails."},
  {k:"qcm", q:"Sur une affiche, l'offre vient…", c:["avant l'accroche","après l'accroche","tout à la fin, en dernier"], a:1, w:"Accroche, offre, détails."}
 ]},
 { t:"Parcours en Z ou en F", ex:[
  {k:"qcm", q:"Une affiche avec peu de texte se lit en…", c:["F","Z","L"], a:1, w:"Parcours en Z : l'œil finit en bas à droite."},
  {k:"qcm", q:"Un menu dense se lit en…", c:["Z","F","spirale"], a:1, w:"Parcours en F : titres et débuts de lignes."},
  {k:"sort", t:"Z ou F ?", cats:["Parcours en Z","Parcours en F"], items:[["Affiche de lancement",0],["Menu du restaurant",1],["Page de résultats Google",1],["Flyer avec une grande photo",0],["Article de journal",1],["Panneau 4×3 en ville",0]], w:"Peu de texte = Z. Support dense = F."},
  {k:"type", q:"Dans un parcours en Z, l'appel à l'action se place en bas à…", a:"droite", alt:["droite","a droite","à droite"], w:"L'œil finit en bas à droite."},
  {k:"tf", s:"Dans un parcours en F, les débuts de lignes portent l'information.", a:true, w:"On lit les titres et les débuts de lignes."},
  {k:"qcm", q:"Sur un menu en F, le plat à pousser se place…", c:["en début de ligne","au centre de la page","en bas à droite"], a:0, w:"Les débuts de lignes sont lus."}
 ]},
 { t:"Les 4 principes", ex:[
  {k:"pairs", t:"Les 4 principes de mise en page", p:[["Contraste","faire ressortir"],["Proximité","regrouper ce qui va ensemble"],["Alignement","une grille invisible"],["Espaces blancs","laisser respirer"]]},
  {k:"sort", t:"Quel principe est en jeu ?", cats:["Contraste","Proximité","Alignement","Espaces blancs"], items:[["Gros titre, petit texte",0],["Le prix collé à son plat",1],["Tout sur les mêmes bords",2],["Des marges autour du titre",3],["Les horaires loin de l'adresse : raté",1],["Un bloc décalé de 3 mm : raté",2]], w:"Contraste, proximité, alignement, blanc."},
  {k:"tf", s:"Un grand vide sur une affiche, c'est de la place perdue.", a:false, w:"Les espaces blancs guident l'œil."},
  {k:"type", q:"Faire ressortir un élément par la taille ou la couleur : principe de…", a:"contraste", alt:["contraste"], w:"Contraste."},
  {k:"qcm", img:["sup_expo","Affiche de l'exposition Regards sur la ville"], q:"Titre, photo, infos : quel principe les relie ?", c:["l'alignement","le contraste","le centrage"], a:0, w:"Tout part du même bord gauche."},
  {k:"tf", s:"L'alignement se voit surtout quand il manque.", a:true, w:"Un élément décalé saute aux yeux."}
 ]},
 { t:"Typo et couleur", ex:[
  {k:"qcm", q:"Le titre d'une affiche doit se lire à…", c:["30 cm","1 mètre","3 mètres"], a:2, w:"Grand, contrasté, pas tout en capitales."},
  {k:"tf", s:"Un titre tout en capitales se lit mieux de loin.", a:false, w:"Les capitales ralentissent la lecture."},
  {k:"qcm", q:"Combien de typographies sur un support ?", c:["Deux maximum","Trois maximum","Autant que de blocs"], a:0, w:"Deux, celles de la charte."},
  {k:"qcm", q:"Pour créer des niveaux de texte, on joue sur…", c:["une police par niveau","la taille et le gras","une couleur par niveau"], a:1, w:"Jamais une nouvelle police."},
  {k:"sort", t:"Ce que dit la couleur pour un fast-food", cats:["Appétit","Frais","Premium"], items:[["Rouge",0],["Vert",1],["Noir",2],["Orange",0],["Vert d'eau",1]], w:"Rouge : appétit. Vert : frais. Noir : premium."},
  {k:"type", q:"La couleur d'un support doit être celle de la…", a:"charte", alt:["charte","charte graphique","marque"], w:"Et justifiée par ce qu'elle évoque pour la cible."},
  {k:"type", q:"Pour faire ressortir un mot, on épaissit ses lettres : on le met en…", a:"gras", w:"Le gras crée un niveau, sans nouvelle police."}
 ]},
 { t:"L'image et le cadrage", ex:[
  {k:"qcm", q:"Le plan qui donne faim :", c:["le plan d'ensemble","le plan rapproché","le gros plan"], a:2, w:"Gros plan = produit. Plan d'ensemble = le lieu."},
  {k:"sort", t:"Quel cadrage pour quoi ?", cats:["Gros plan","Plan d'ensemble"], items:[["Le fromage qui coule sur le burger",0],["La terrasse pleine un soir d'été",1],["Les grains de sel sur les frites",0],["La façade et l'enseigne",1]], w:"Gros plan : le produit. Ensemble : le lieu."},
  {k:"tf", s:"Du texte clair sur une photo chargée reste lisible si la police est grande.", a:false, w:"Pas de texte sur photo chargée, pas de clair sur clair."},
  {k:"qcm", q:"Le plan d'ensemble montre…", c:["le produit","le lieu","le logo"], a:1, w:"Le lieu, l'ambiance."},
  {k:"qcm", q:"Pour poser du texte sur une photo, on choisit…", c:["une zone calme","le centre de la photo","la zone la plus colorée"], a:0, w:"Une zone calme, ou un aplat."},
  {k:"type", q:"Entre le gros plan et le plan d'ensemble : le plan…", a:"rapproché", alt:["rapproche","rapproché","moyen"], w:"Plan rapproché."}
 ]},
 { t:"Accroche et appel à l'action", ex:[
  {k:"qcm", q:"Une accroche fait au maximum…", c:["3 mots","8 mots","15 mots"], a:1, w:"8 mots max."},
  {k:"sort", t:"Quel type d'accroche ?", cats:["Question","Chiffre","Impératif","Promesse","Jeu de mots"], items:[["Faim de feu ?",0],["2 steaks, 0 regret",1],["Croque le feu",2],["Le feu, sans attendre",3],["On a la flamme",4]], w:"Cinq types : question, chiffre, impératif, promesse, jeu de mots."},
  {k:"qcm", q:"Un appel à l'action contient…", c:["un verbe d'action","un jeu de mots","un prix"], a:0, w:"« Venez goûter… jeudi, place du Marché. »"},
  {k:"order", t:"L'ordre du message sur l'affiche", items:["Accroche","Argument, la preuve","Offre et infos pratiques","Appel à l'action","Logo et mentions légales"]},
  {k:"type", q:"« Venez goûter le nouveau burger jeudi, place du Marché » est un appel à l'…", a:"action", alt:["action","appel à l'action"], w:"Verbe + lieu + date."},
  {k:"tf", s:"Une affiche peut porter deux messages différents si elle est grande.", a:false, w:"Un seul message par affiche, dans l'ordre : accroche, preuve, offre, appel à l'action."},
  {k:"qcm", q:"Avant d'envoyer, on relit…", c:["tout, mentions comprises","les titres et le prix","l'orthographe seulement"], a:0, w:"Une info fausse coûte cher."}
 ]},
 { t:"Les mentions légales", ex:[
  {k:"sort", t:"Quelle mention pour quel support ?", cats:["Flyer / tract","Pub alimentaire","Alcool","Promotion"], items:[["Ne pas jeter sur la voie publique",0],["Mention santé + mangerbouger.fr",1],["L'abus d'alcool est dangereux pour la santé",2],["Offre valable du… au…, dans la limite des stocks",3]], w:"Chaque support a sa mention."},
  {k:"type", q:"Sur un flyer, la mention d'usage est « Ne pas jeter sur la voie… »", a:"publique", alt:["publique"], w:"À mettre sur chaque tract distribué."},
  {k:"tf", s:"Une pub pour un burger doit porter la mention santé mangerbouger.fr.", a:true, w:"Obligatoire pour les produits transformés."},
  {k:"qcm", q:"« Photo non contractuelle » accompagne…", c:["les visuels","le prix","les horaires"], a:0, w:"Avec le crédit photo ©."},
  {k:"tf", s:"Si on imprime soi-même, on écrit « Imprimé par nos soins ».", a:true, w:"Et l'annonceur doit être identifié sur le flyer."},
  {k:"qcm", q:"La loi qui encadre la publicité pour l'alcool :", c:["loi Évin","loi Hadopi","loi Toubon"], a:0, w:"Loi Évin."}
 ]},
 { t:"Finaliser le fichier", ex:[
  {k:"qcm", q:"Le fond perdu, c'est…", c:["3 mm coupés au massicot","une marge blanche de 3 mm","la zone sans texte"], a:0, w:"Sans fond perdu, un liseré blanc."},
  {k:"type", q:"Résolution pour imprimer, à la taille réelle : … ppp", a:"300", alt:["300","300 ppp","300ppp","300 dpi"], w:"300 ppp print, 72 ppp écran."},
  {k:"sort", t:"Imprimeur ou écran ?", cats:["Imprimeur","Écran"], items:[["PDF CMJN",0],["PNG RVB",1],["300 ppp",0],["72 ppp",1],["Fond perdu 3 mm",0]], w:"Le print a ses règles."},
  {k:"tf", s:"Une image nette à l'écran sera nette en A3.", a:false, w:"800 px sortent flous en A3."},
  {k:"qcm", q:"Les textes se placent à au moins…", c:["5 mm du bord","3 mm du bord","1 mm du bord"], a:0, w:"Zone de sécurité : 5 mm."},
  {k:"qcm", q:"Nom de fichier correct :", c:["affiche_finale_V2_ok.pdf","NOM_affiche_A3.pdf","affiche_A3.pdf"], a:1, w:"Nom clair, format, version."},
  {k:"qcm", q:"Il te faut 500 flyers. Le choix le plus écologique :", c:["2 000 flyers recyclés","500 flyers recyclés","500 flyers pelliculés"], a:1, w:"Le bon nombre, sur papier recyclé."}
 ]},
 { t:"Bilan de l'unité", mix:true, ex:[
  {k:"order", t:"Les 3 niveaux de lecture", items:["Accroche","Offre","Détails"]},
  {k:"sort", t:"Quel principe ?", cats:["Contraste","Proximité","Alignement","Espaces blancs"], items:[["Gros titre, petit texte",0],["Le prix collé à son plat",1],["Tout sur les mêmes bords",2],["Du vide autour du titre",3]], w:"Les 4 principes."},
  {k:"type", q:"3 mm d'image en plus, coupés au massicot : le fond…", a:"perdu", alt:["perdu"], w:"Fond perdu."},
  {k:"qcm", q:"Une affiche se lit en…", c:["Z","F"], a:0, w:"Peu de texte : Z."},
  {k:"qcm", q:"Rappel ch. 3 : le mode couleur pour l'imprimeur ?", c:["RVB","CMJN","HEX"], a:1, w:"CMJN."},
  {k:"qcm", q:"Rappel ch. 2 : la preuve dans la copy strategy ?", c:["gril visible en salle","burgers grillés à la flamme","direct, chaleureux"], a:0, w:"Ce qui rend la promesse crédible."},
  {k:"sort", t:"Rappel ch. 1 : push ou pull ?", cats:["Push","Pull"], items:[["Flux RSS",0],["Pinterest",1],["Newsletter",0]], w:"Push : ça arrive tout seul."},
  {k:"tf", s:"Une pub pour des chips doit porter la mention santé.", a:true, w:"Produit transformé : mangerbouger.fr."}
 ]}
]},
{ id:5, year:1, title:"Création web, UX-UI et droits numériques", sub:"", open:false, lessons:[] },
{ id:6, year:1, title:"Réseaux sociaux, ligne éditoriale et diffusion", sub:"", open:false, lessons:[] },
{ id:7, year:1, title:"Prestataires, cahier des charges et achats", sub:"", open:false, lessons:[] },
/* ================= 2e ANNÉE ================= */
{ id:8, year:2, title:"Démarche créative et conduite de projet", sub:"Tâches, jalons, rétroplanning", open:false, lessons:[] },
{ id:9, year:2, title:"Coordonner et budgéter une opération", sub:"Le budget sur Excel", open:true, lessons:[
 { t:"Global ou opérationnel", ex:[
  {k:"qcm", q:"Le budget global, c'est…", c:["la répartition par postes","l'enveloppe totale","le total des factures"], a:1, w:"Global = l'enveloppe. Opérationnel = la répartition."},
  {k:"sort", t:"Global ou opérationnel ?", cats:["Budget global","Budget opérationnel"], items:[["12 000 € pour tout l'événement",0],["Lieu : 2 600 €",1],["Traiteur : 350 × 7,20 €",1],["L'enveloppe votée par la direction",0],["Paid media : 1 800 €",1]], w:"Global = le total. Opérationnel = poste par poste."},
  {k:"qcm", q:"Lesquels sont des postes de dépense ?", c:["Lieu, technique, supports","Cible, lieu, objectif","Devis, facture, marge"], a:0, w:"Les postes d'un budget événementiel."},
  {k:"tf", s:"Un poste oublié est un dépassement annoncé.", a:true, w:"On liste tout, même les petites lignes."},
  {k:"type", q:"La répartition concrète de l'enveloppe, poste par poste : le budget…", a:"opérationnel", alt:["operationnel","opérationnel"], w:"Opérationnel."},
  {k:"qcm", q:"Quand suit-on le budget ?", c:["à la fin du projet","pendant tout le projet","au moment du devis seulement"], a:1, w:"Le budget est un outil de pilotage."}
 ]},
 { t:"Prévu, réalisé, marge", ex:[
  {k:"sort", t:"Prévisionnel ou réalisé ?", cats:["Prévisionnel","Réalisé"], items:[["Le devis de l'imprimeur : 650 €",0],["La facture de l'imprimeur : 728 €",1],["Ce qu'on a prévu pour la déco",0],["Ce qu'on a vraiment payé au traiteur",1],["Le budget présenté au client avant l'opération",0]], w:"Prévu avant, dépensé après."},
  {k:"type", q:"La réserve pour les imprévus s'appelle la marge de…", a:"sécurité", alt:["sécurité","securite"], w:"5 à 10 % du total, dès le départ."},
  {k:"qcm", q:"La marge de sécurité représente…", c:["1 %","5 à 10 %","25 %"], a:1, w:"5 à 10 % du budget total."},
  {k:"tf", s:"La marge de sécurité se calcule à la calculatrice puis se tape dans Excel.", a:false, w:"Par formule, comme tout le reste."},
  {k:"qcm", q:"Sous-total 10 626 €, marge 5 %. La marge vaut…", c:["53,13 €","531,30 €","5 313 €"], a:1, w:"10 626 × 0,05 = 531,30 €."},
  {k:"type", q:"Avant, c'est le budget prévu. Après, c'est le budget…", a:"réalisé", alt:["réalisé","realise","dépensé","depense"], w:"Prévisionnel / réalisé."}
 ]},
 { t:"Les formules Excel", ex:[
  {k:"qcm", q:"Le coût d'une ligne, c'est…", c:["quantité × prix unitaire","prix unitaire ÷ quantité","quantité + prix"], a:0, w:"=B5*C5"},
  {k:"type", q:"Quantité en B5, prix unitaire en C5. La formule du coût en D5 :", a:"=B5*C5", alt:["=b5*c5","b5*c5","=c5*b5","c5*b5"], w:"=B5*C5, puis recopie vers le bas."},
  {k:"type", q:"Le total des coûts de D5 à D9 :", a:"=SOMME(D5:D9)", alt:["=somme(d5:d9)","somme(d5:d9)","=sum(d5:d9)"], w:"=SOMME(D5:D9)"},
  {k:"tf", s:"Toute cellule calculée doit commencer par =.", a:true, w:"Sinon ce n'est pas une formule."},
  {k:"sort", t:"Formule ou valeur tapée ?", cats:["Formule","Tapé à la main"], items:[["=B5*C5",0],["54",1],["=SOMME(D5:D9)",0],["618 €",1],["=C5-B5",0]], w:"Un résultat tapé ne se recalcule jamais."},
  {k:"qcm", q:"La poignée de recopie sert à…", c:["copier seulement le format","étendre une formule","additionner la colonne"], a:1, w:"La formule s'adapte à chaque ligne."},
  {k:"pairs", t:"Formule et usage", p:[["=B5*C5","coût d'un poste"],["=SOMME(D5:D9)","total"],["=B5*(1+C5)","hausse"],["=C5-B5","écart en €"]]}
 ]},
 { t:"Hausse ou remise", ex:[
  {k:"qcm", q:"Une hausse de 12 % sur un montant : montant ×…", c:["0,12","1,12","12"], a:1, w:"× (1 + taux)."},
  {k:"qcm", q:"Une baisse de 10 % : montant ×…", c:["1,10","0,90","0,10"], a:1, w:"× (1 − taux) = × 0,90."},
  {k:"sort", t:"Quel coefficient ?", cats:["× 1,25","× 0,90","× 1,12"], items:[["Hausse de 25 %",0],["Remise de 10 %",1],["Hausse de 12 %",2],["Tarif + 25 %",0],["− 10 % négociés",1]], w:"Hausse : 1 + taux. Baisse : 1 − taux."},
  {k:"qcm", q:"Un prix de 120 € augmente de 25 %. De combien d'euros ?", c:["25 €","30 €","150 €"], a:1, w:"120 × 0,25 = 30 €."},
  {k:"qcm", q:"178 € avec une remise de 10 % :", c:["160,20 €","168 €","195,80 €"], a:0, w:"178 × 0,90 = 160,20 €."},
  {k:"type", q:"Nouveau montant = montant × (1 + …)", a:"taux", alt:["taux","le taux","pourcentage"], w:"Le taux en décimal : 12 % = 0,12."},
  {k:"tf", s:"Taper le résultat à la main dans la cellule, c'est acceptable si le calcul est juste.", a:false, w:"Si une donnée change, rien ne se recalcule."}
 ]},
 { t:"Calculer les écarts", ex:[
  {k:"qcm", q:"Écart en € =", c:["Prévu − Réalisé","Réalisé − Prévu","Réalisé ÷ Prévu"], a:1, w:"Réalisé − Prévu : positif = dépassement."},
  {k:"qcm", q:"Écart en % =", c:["Écart € ÷ Prévu","Écart € ÷ Réalisé","Prévu ÷ Réalisé"], a:0, w:"Toujours rapporté au prévu."},
  {k:"qcm", q:"Prévu 650 €, réalisé 728 €. Écart € ?", c:["− 78 €","+ 78 €","+ 12 €"], a:1, w:"728 − 650 = + 78."},
  {k:"qcm", q:"Prévu 650 €, réalisé 728 €. Écart % ?", c:["+ 12 %","+ 7,8 %","+ 1,2 %"], a:0, w:"78 ÷ 650 = 12 %."},
  {k:"type", q:"Prévu en B5, réalisé en C5. L'écart en € en D5 :", a:"=C5-B5", alt:["=c5-b5","c5-b5"], w:"Réalisé − Prévu."},
  {k:"type", q:"L'écart % en E5, à partir de D5 et B5 :", a:"=D5/B5", alt:["=d5/b5","d5/b5"], w:"Écart € ÷ Prévu, au format %."},
  {k:"tf", s:"Le plus gros écart en euros est toujours le plus gros en pourcentage.", a:false, w:"95 € sur 950 €, c'est 10 %. 78 € sur 650 €, c'est 12 %."}
 ]},
 { t:"Lire les écarts", ex:[
  {k:"sort", t:"Dépassement ou économie ?", cats:["Dépassement","Économie"], items:[["Impression : prévu 650, réalisé 728",0],["Sponsorisation : prévu 600, réalisé 540",1],["Photo : + 95 €",0],["Signalétique : − 21 €",1],["Écart de − 5 %",1]], w:"Réalisé > prévu = dépassement."},
  {k:"tf", s:"Un écart négatif signifie une économie.", a:true, w:"Réalisé inférieur au prévu."},
  {k:"type", q:"Les postes qui concentrent le dépassement sont les postes…", a:"critiques", alt:["critiques","critique"], w:"On les traite en priorité."},
  {k:"order", t:"Le bon réflexe face à un écart", items:["Repérer l'écart","Chercher la cause","Décider de l'ajustement"]},
  {k:"qcm", q:"Avant de corriger un écart, on…", c:["le compense","l'explique","réduit les autres postes"], a:1, w:"La cause d'abord, la décision ensuite."},
  {k:"qcm", q:"Budget total : prévu 4 120 €, réalisé 4 212 €. Le dépassement global est de…", c:["+ 92 €, soit + 2,2 %","+ 92 €, soit + 9,2 %","− 92 €"], a:0, w:"92 ÷ 4 120 = 2,2 %."}
 ]},
 { t:"Ajuster sans dénaturer", ex:[
  {k:"pairs", t:"Les gestes d'ajustement", p:[["Arbitrer","garder, réduire, reporter ou supprimer"],["Réallouer","déplacer une somme vers un autre poste"],["Plan B","une alternative prête"],["Marge","absorber l'imprévu"]]},
  {k:"sort", t:"Enveloppe 8 000 € : autorisé ou interdit ?", cats:["Autorisé","Interdit"], items:[["Baisser la sponsorisation de 1 250 à 1 000 € (minimum 1 000)",0],["Supprimer la sécurité",1],["Réduire la déco de 900 à 800 € (minimum 600)",0],["Passer l'impression sous son minimum de 850 €",1],["Toucher au lieu, non négociable",1]], w:"Obligatoires et minimums ne se touchent pas."},
  {k:"qcm", q:"Le triangle coût · délai · qualité signifie que…", c:["les trois sont vraiment indépendants","toucher l'un change les autres","le coût prime toujours"], a:1, w:"Moins cher, souvent plus long ou moins bien."},
  {k:"tf", s:"Réallouer permet de dépasser l'enveloppe.", a:false, w:"On déplace, on n'ajoute pas."},
  {k:"qcm", q:"Enveloppe 8 000 €, devis 8 350 €. Il faut économiser au moins…", c:["350 €","335 €","450 €"], a:0, w:"8 350 − 8 000 = 350 €."},
  {k:"qcm", q:"Raboter 10 % sur tous les postes, c'est…", c:["un arbitrage réfléchi","une fausse bonne idée","une réallocation"], a:1, w:"On choisit où couper, pour protéger l'objectif."},
  {k:"type", q:"Une alternative prête si le délai ou le coût dérape : un plan…", a:"b", alt:["b","plan b"], w:"Plan B."}
 ]},
 { t:"TCD et fonctions", ex:[
  {k:"type", q:"TCD veut dire tableau croisé…", a:"dynamique", alt:["dynamique"], w:"Tableau croisé dynamique."},
  {k:"qcm", q:"Un TCD sert à…", c:["résumer des lignes","calculer une marge","créer une formule"], a:0, w:"Synthétiser pour repérer les dépassements."},
  {k:"qcm", q:"Pour voir le réalisé par opération dans un TCD, on met Opération en…", c:["VALEURS","LIGNES","FILTRES"], a:1, w:"Opération en LIGNES, Réalisé en VALEURS."},
  {k:"sort", t:"Quelle fonction pour quoi ?", cats:["SOMME.SI.ENS","SI","Mise en forme conditionnelle"], items:[["Additionner le réalisé d'une seule opération",0],["Afficher DÉPASSEMENT ou OK",1],["Colorer en rouge les dépassements",2],["Total du prévisionnel de la boutique",0],["Tester si réalisé > prévu",1]], w:"Additionner selon un critère, tester, colorer."},
  {k:"qcm", q:"=SI(C5>B5;\"DÉPASSEMENT\";\"OK\") affiche DÉPASSEMENT quand…", c:["le réalisé dépasse le prévu","le prévu dépasse le réalisé","les deux sont égaux"], a:0, w:"C5 réalisé > B5 prévu."},
  {k:"tf", s:"Un TCD se met à jour tout seul quand les données changent.", a:false, w:"Il faut l'actualiser (clic droit › Actualiser)."}
 ]},
 { t:"Bilan de l'unité", mix:true, ex:[
  {k:"order", t:"La chaîne du chapitre", items:["Postes listés","Budget prévu","Achats","Réalisé saisi","Écarts","Arbitrage"]},
  {k:"type", q:"Écart € = Réalisé − …", a:"prévu", alt:["prévu","prevu","prévisionnel"], w:"Réalisé − Prévu."},
  {k:"sort", t:"Quel coefficient ?", cats:["× 1,12","× 0,90"], items:[["Hausse de 12 %",0],["Remise de 10 %",1],["+ 12 % sur le devis",0]], w:"Hausse : 1 + taux."},
  {k:"qcm", q:"Marge de sécurité : quel pourcentage du total ?", c:["5 à 10 %","20 à 30 %","50 %"], a:0, w:"5 à 10 %."},
  {k:"qcm", q:"Rappel ch. 8 : un jalon, c'est…", c:["une tâche urgente","un point de validation","une réserve de temps"], a:1, w:"Le jalon marque une étape."},
  {k:"tf", s:"Rappel ch. 8 : un rétroplanning se construit à rebours depuis le jour J.", a:true, w:"On part de la fin."},
  {k:"qcm", q:"Rappel ch. 8 : dans un Gantt…", c:["tâches en lignes, temps en colonnes","temps en lignes, tâches en colonnes","budget en colonnes"], a:0, w:"Tâches à gauche, temps en haut."},
  {k:"qcm", q:"Rappel ch. 8 : si une tâche prend 2 jours de retard sans marge…", c:["rien ne change pour la suite","la suite glisse aussi","le budget baisse"], a:1, w:"Les dépendances propagent le retard."},
  {k:"type", q:"Le tableau Excel qui résume les dépenses par opération, en 3 lettres :", a:"TCD", alt:["tcd","tableau croisé dynamique","tableau croise dynamique"], w:"TCD."}
 ]}
]},
{ id:10, year:2, title:"Production et diffusion des supports", sub:"", open:false, lessons:[] },
{ id:11, year:2, title:"Jour J, KPI et bilan de campagne", sub:"", open:false, lessons:[] },
{ id:12, year:2, title:"Déontologie, conformité juridique et RSE", sub:"", open:false, lessons:[] }
];
