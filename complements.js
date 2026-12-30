/* Le Studio · Révisions · compléments des chapitres 1, 6 et 7, calés sur les livrets et les applis de chapitre (déc. 2026).
   Chargé après comparer.js : toujours ajouté à la fin des leçons, ne pas changer l'ordre. Bonne réponse en premier. */
(function(){
const Q=(q,ok,x,y,w)=>({k:"qcm",q,c:[ok,x,y],a:0,w}),F=(s,a,w)=>({k:"tf",s,a,w}),T=(t,cats,items,w)=>({k:"sort",t,cats,items,w}),M=(q,a,alt,w)=>({k:"type",q,a,alt:[a,...alt],w});
const C={
"1-0":[Q("Une marque de steaks végétaux annonce : 70 % des Français en veulent. Tu…","croises avec une autre source","cites le chiffre, il est précis","écartes la marque, elle ment","Elle vend du végétal : elle est juge et partie."),
 T("Primaire ou secondaire ?",["Primaire","Secondaire"],[["Tu interroges 12 clients",0],["Une étude de l'INSEE",1],["Tu comptes la file d'attente",0],["Un article de presse",1]],"Primaire : je la récolte. Secondaire : elle est déjà publiée."),
 Q("Une étude parfaite, mais seul le résumé est gratuit. Il manque…","l'accessibilité","la récence","la pertinence","Fiable : pertinente, récente, complète, accessible, vérifiable.")],
"1-1":[Q("4 concurrents à suivre, 10 minutes par semaine. Tu…","crées des alertes","visites chaque site le lundi","demandes au client","Le push fait gagner du temps."),
 Q("Une veille lancée pour une ouverture en mai est…","ponctuelle","permanente","sectorielle","Ponctuelle : un projet daté. Permanente : toute l'année.")],
"1-3":[T("Constat, tendance ou recommandation ?",["Constat","Tendance","Recommandation"],[["Un café a repeint sa façade en vert",0],["9 cafés sur 12 montrent leurs coulisses",1],["Prévoyons une story coulisses",2],["6 pubs sur 9 jouent la nature",1]],"J'ai vu. Ça revient. Donc je propose."),
 Q("Les 3 concurrents parlent aux experts. La place libre ?","Les débutants","Les experts aussi","Tout le monde à la fois","Le benchmark sert à se différencier."),
 Q("Le filtre rose est viral depuis 2 semaines. Tu le mets…","en story","dans la charte","sur l'enseigne","Une mode passe, une charte reste."),
 Q("« Pourquoi cette photo ? » Tu réponds…","On partage le plat : c'est convivial","Elle est très nette","Elle plaît sur Pinterest","Ce qu'on voit, l'émotion, la valeur."),
 Q("Ta planche a 40 images. Tu en gardes…","20 au maximum","30","40, bien rangées","Un moodboard trie, il n'accumule pas."),
 M("La direction qui sort du moodboard : l'axe…","créatif",["creatif"],"Ambiance, valeurs, ton.")],
"6-0":[Q("Tu lances un vote. Quel compte t'aide le plus ?","900 abonnés, 60 réponses","12 000 abonnés, 3 réponses","5 000 abonnés, 10 réponses","L'audience regarde. La communauté réagit."),
 T("Audience ou communauté ?",["Audience","Communauté"],[["Ils ont vu le post",0],["Ils commentent chaque semaine",1],["Ils votent dans tes stories",1],["Ils ont défilé devant",0]],"Audience : ceux qui regardent. Communauté : ceux qui reviennent.")],
"6-1":[Q("Ton affiche A3 devient une story. Tu fais quoi ?","Je recompose en 9:16","Je la pose entière, au milieu","Je coupe les bords","Entière, le prix devient illisible. On recompose.")],
"6-2":[Q("Tu as 2 heures par semaine. Quel rythme ?","2 posts, chaque semaine","7 posts la première semaine","1 post quand j'ai une idée","Un rythme qu'on tient."),
 Q("Le menu du midi se publie à…","11 h","12 h 30","19 h","Quand la cible peut encore choisir."),
 F("Un post programmé peut être mis en pause.",true,"On garde un œil sur l'actualité.")],
"6-3":[Q("« Commente, partage, abonne-toi et réserve ! » Tu gardes…","une seule demande","les quatre, plus courtes","les deux premières","Un post, un appel à l'action."),
 Q("Tu as offert un repas à Léo contre un post. Il écrit…","« Collaboration commerciale »","« Merci pour l'invitation »","rien, il n'est pas payé","Un cadeau est une contrepartie. La mention est obligatoire.")],
"6-4":[Q("Résultat : 3 %. Objectif : 5 %. Tu en dis quoi ?","On est sous l'objectif","C'est un bon score","On ne peut rien en dire","Un chiffre se compare à l'objectif fixé avant."),
 Q("Objectif : remplir la salle. Tu regardes d'abord…","les réservations","les j'aime","les abonnés","L'indicateur suit l'objectif."),
 M("Le chiffre qui mesure l'objectif : l'…","indicateur",["indicateurs"],"Indicateur."),
 Q("Objectif : du trafic. Tu regardes d'abord…","les clics vers le site","les j'aime","les abonnés","Le trafic, ce sont des visites.")],
"7-0":[Q("Tu veux une photo de burger. Tu appelles…","celui qui photographie des plats","celui qui a le plus d'avis","celui qui répond en premier","Des références proches du besoin."),
 Q("Pour vérifier qu'une entreprise existe :","son SIRET","son nombre d'abonnés","son logo","14 chiffres, sur l'Annuaire des entreprises."),
 Q("Qui filme et monte une vidéo ?","le vidéaste","le graphiste","le photographe","Image animée : c'est son métier.")],
"7-1":[Q("Un devis sans date de validité. Le risque ?","Le prix peut changer","La TVA double","Le fichier est refusé","Le prix n'est garanti que jusqu'à cette date."),
 F("Une photo payée pour le site peut servir en affiche.",false,"Il faut un accord écrit pour chaque usage."),
 M("L'accord écrit pour utiliser une création : la … de droits","cession",["cessions"],"Supports, lieu, durée.")],
"7-2":[Q("Un carton arrive mouillé. Tu…","l'écris sur le bon, puis tu signes","signes, puis tu appelles","refuses de signer, sans rien noter","Le problème s'écrit avant la signature."),
 Q("Tu changes la quantité par téléphone. Ensuite…","tu confirmes par écrit","tu attends la livraison","tu le notes pour toi","Par écrit, sinon c'est ta parole contre la sienne.")],
"7-3":[Q("200 € HT ou 234 € TTC : le moins cher ?","234 € TTC","200 € HT","C'est le même prix","200 € HT = 240 € TTC."),
 Q("L'événement est dans 8 jours. Tu choisis…","300 €, livré en 4 jours","240 €, livré en 12 jours","190 €, délai non précisé","Un délai non écrit n'engage personne."),
 T("HT ou TTC ?",["HT","TTC"],[["Sans la TVA",0],["Ce que tu paies vraiment",1],["Le prix taxe comprise",1],["Le prix avant la taxe",0]],"TTC = HT + TVA.")],
"7-4":[Q("Le logo touche presque le bord. Tu le places…","à 5 mm du bord","à 1 mm du bord","dans le fond perdu","La lame ne coupe pas au millimètre."),
 Q("Le fond perdu sert à…","éviter un filet blanc","protéger le papier","alléger le fichier","3 mm d'image en plus, coupés."),
 F("Pour évaluer un prestataire, le prix suffit.",false,"On note aussi la qualité, le délai et la relation."),
 Q("La police risque de changer chez l'imprimeur. Tu…","la vectorises","la mets en gras","l'écris plus grand","Vectorisée, elle devient un dessin.")]
};
UNITS.forEach(u=>u.lessons.forEach((l,i)=>{const c=C[u.id+"-"+i];if(c)l.ex=l.ex.concat(c)}));
})();
