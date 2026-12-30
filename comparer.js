/* Le Studio · Révisions · comparaisons version A / version B. Marques fictives, visuels de L. Decelle.
   Chargé après vocabulaire.js : toujours ajouté à la fin des leçons, ne pas changer l'ordre. La bonne version est la première. */
(function(){
const G="#124942",K="#19191B",S="#6B6B6B",R="#B43B2C",L="#E3D9CF",M="#CFECE5",W=334;
const svg=(h,x,w=W,bg="#fff")=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="${w}" height="${h}" fill="${bg}"/>${x}</svg>`;
const t=(x,y,s,v,c=K,b=1,a="start")=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" font-family="DM Sans,Arial,sans-serif" font-weight="${b?700:400}">${v}</text>`;
const r=(x,y,w,h,c,q=0,o="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}" ${o}/>`;
const cadre=(x,y,w,h,q=6,c=L)=>r(x,y,w,h,"#fff",q,`stroke="${c}" stroke-width="1.5"`);
// recadrage dans les visuels : [largeur, hauteur, zone montrée]
const Z={cafe:[1122,1402,"300 235 510 540"],expo:[1086,1448,"170 352 800 676"],concert:[1086,1448,"0 0 1086 1448"],parfum:[1086,1448,"182 200 702 1248"],carre:[1086,1448,"60 215 960 960"]};
let n=0;const im=(f,x,y,w,h,q=6)=>{const i="cp"+(n++),[a,b,v]=Z[f];return `<clipPath id="${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}"/></clipPath><g clip-path="url(#${i})"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${v}" preserveAspectRatio="xMidYMid slice"><image href="ill/sup_${f==="carre"?"parfum":f}.jpg" width="${a}" height="${b}"/></svg></g>`};
const bt=(x,y,w,v,plein=1)=>(plein?r(x,y,w,34,G,8):"")+t(x+w/2,y+22,14,v,plein?"#fff":G,1,"middle");
const pass=b=>svg(118,im("concert",12,12,72,94)+t(98,32,16,"Écho de nuit")+t(98,52,13.5,"18 avril · 20 h · 25 €",S,0)+b);
const champ=x=>svg(96,t(14,24,14,"Ton e-mail")+cadre(14,34,306,34,8,R)+t(26,56,14,"zoe.martin@",K,0)+x);
const gg=(a,b,c)=>svg(88,t(14,22,12.5,a,S,0)+t(14,46,16.5,b,"#1A4FA0")+t(14,68,13,c,S,0));
const coche=on=>svg(104,cadre(14,12,306,34,8)+t(26,34,14,"zoe.martin@mail.fr",K,0)+r(14,62,22,22,on?G:"#fff",5,`stroke="${on?G:"#8C8782"}" stroke-width="2"`)+(on?`<path d="M19 73l4 4 8-9" fill="none" stroke="#fff" stroke-width="2.6"/>`:"")+t(46,72,13,"Je veux recevoir les offres.",K,0)+t(46,89,12,"Voir la politique de confidentialité",G));
const post=(l1,l2,l3)=>svg(150,`<circle cx="28" cy="25" r="13" fill="${M}"/>`+t(48,22,14,"lina.mange.lyon")+t(48,39,12,l1,l1[0]==="C"?K:S,0)+im("cafe",12,50,92,88)+t(116,72,13.5,l2,K,0)+t(116,92,13.5,l3,K,0)+t(116,112,13,"… voir plus",S,0));
const texte=(a,b,c)=>svg(120,`<circle cx="28" cy="25" r="13" fill="${M}"/>`+t(48,30,14,"burgerbraise")+t(14,62,14.5,a,K,0)+t(14,82,14.5,b,K,0)+t(14,104,13,c||"… voir plus",S,0));
const rep=(a,b,c)=>svg(140,t(14,24,13.5,"« 40 min d'attente hier. Déçu. »",S,0)+r(14,36,306,92,"#F3EBE3",10)+t(26,56,12.5,"Burger Braise",R)+[a,b,c].map((v,i)=>t(26,76+i*18,13.5,v,K,0)).join(""));
const devis=l=>svg(136,t(14,24,16,"Devis · Imprimerie Morel")+l.map((v,i)=>t(14,52+i*22,13.5,v[0],S,0)+t(320,52+i*22,13.5,v[1],K,1,"end")).join("")+`<path d="M14 34H320" stroke="${L}" stroke-width="1.5"/>`);
const plan=(d)=>svg(130,["L 2","M 3","M 4","J 5","V 6"].map((v,i)=>t(121+i*46,20,12,v,S,0,"middle")+`<path d="M${98+i*46} 28V122" stroke="${L}"/>`).join("")+[["Création",0,2,G],["BAT validé",2,1,R],["Impression",d,2,"#E0876A"]].map((v,i)=>t(12,51+i*32,13,v[0])+r(100+v[1]*46,37+i*32,v[2]*46-4,20,v[3],5)).join(""));
const tab=(h,l)=>svg(110,r(0,0,W,34,M)+[h,...l].map((c,i)=>c.map((v,j)=>t(j?[0,170,246,322][j]:12,22+i*36,13.5,v,K,i?0:1,j?"end":"start")).join("")).join("")+`<path d="M0 70H${W}" stroke="${L}"/>`);
const pub=(a,b)=>svg(112,r(0,0,W,112,"#FFE2D9")+t(16,42,20,a,R)+t(16,66,14,"Menu midi Burger Braise : 9,90 €")+t(16,94,12,b,S,0));
const pied=l=>svg(98,r(0,0,W,98,K)+t(14,26,14,"Café Moka","#fff")+l.map((v,i)=>t(14,48+i*19,12.5,v,"#E6D3CC",0)).join(""));
const story=x=>svg(270,x,150,K);
const C={
"4-5":[{q:"Quelle version appelle à l'action ?",v:[svg(118,im("cafe",12,12,94,94)+t(120,36,17,"Pause café")+t(120,62,14,"Viens goûter samedi,",K,0)+t(120,82,14,"de 10 h à 17 h.",K,0)),svg(118,im("cafe",12,12,94,94)+t(120,36,17,"Pause café")+t(120,62,14,"Un café glacé onctueux,",K,0)+t(120,82,14,"ouvert de 10 h à 17 h.",K,0))],w:"Un verbe et un rendez-vous. L'autre décrit seulement."}],
"5-0":[{q:"Quel formulaire est accessible à tous ?",v:[champ(t(14,86,13,"Il manque la fin de l'adresse.",R)),champ("")],w:"La couleur seule ne suffit pas : on ajoute un texte."}],
"5-1":[{q:"Quelle version guide mieux vers la réservation ?",v:[pass(bt(98,68,104,"Réserver")+bt(212,68,108,"Programme",0)),pass(bt(98,68,104,"Réserver")+bt(212,68,108,"Programme"))],w:"Un seul bouton plein par écran. Deux pareils : on hésite."}],
"5-2":[{q:"Quel résultat Google a le meilleur titre ?",v:[gg("burgerbraise.fr","Burger Braise : burgers grillés à Lyon","La carte, les horaires et la réservation."),gg("burgerbraise.fr","Accueil : bienvenue chez Burger Braise","La carte, les horaires et la réservation.")],w:"Marque + produit + ville. « Accueil » n'aide personne."}],
"5-3":[{q:"Quelle photo peux-tu utiliser ?",v:[svg(108,im("expo",12,12,100,84)+t(126,44,14,"Photo : Lina Morel")+t(126,66,13.5,"Licence CC BY",S,0)),svg(108,im("expo",12,12,100,84)+t(126,44,14,"Photo : Google Images")+t(126,66,13.5,"Haute définition",S,0))],w:"Un auteur et une licence. Google n'est pas un auteur."}],
"5-4":[{q:"Quel formulaire respecte le RGPD ?",v:[coche(0),coche(1)],w:"La case est vide au départ. C'est la personne qui coche."}],
"6-0":[{q:"Quel post d'influenceuse est en règle ?",v:[post("Collaboration commerciale","Ma pause du samedi","chez Café Moka !"),post("Lyon, Presqu'île","Merci Café Moka","pour l'invitation !")],w:"Le partenariat est écrit en clair, dès le début."}],
"6-1":[{q:"Quelle story est au format natif ?",g:1,v:[story(im("parfum",0,0,150,270,0)),story(r(0,0,150,270,"#E9DDD0")+im("carre",0,60,150,150,0))],w:"9:16, plein écran. L'autre est un carré posé dans une story."}],
"6-3":[{q:"Quelle première ligne accroche ?",v:[texte("Ton burger grillé en 10 minutes.","Le midi, ça change tout."),texte("Nous sommes ravis de vous","annoncer notre nouvelle offre.")],w:"Une info utile d'abord. Pas le contexte."},
{q:"Quelle réponse publier ?",v:[rep("Désolés pour cette attente.","On avait un serveur en moins.","Reviens : le dessert est pour nous."),rep("Désolés, mais le vendredi","c'est toujours comme ça.","Viens plutôt en semaine !")],w:"S'excuser, expliquer, proposer une solution."}],
"7-1":[{q:"Quel devis peux-tu signer ?",v:[devis([["500 flyers A5","95 € HT"],["Livraison","4 avril"],["Validité","30 jours"],["TVA 20 %","19 €"]]),devis([["500 flyers A5","85 € HT"],["Livraison","rapide"],["Paiement","à la commande"],["TVA 20 %","17 €"]])],w:"L'autre est moins cher, mais sans date de livraison ni validité."}],
"8-2":[{q:"Quel planning est possible ?",v:[plan(3),plan(2)],w:"On n'imprime pas avant d'avoir validé le BAT."}],
"11-3":[{q:"Quel tableau de bord sert à décider ?",v:[tab(["Indicateur","Cible","Résultat","Écart"],[["Visiteurs","180","210","+ 30"],["Inscrits","40","28","− 12"]]),tab(["Indicateur","Jour 1","Jour 2","Total"],[["Visiteurs","90","120","210"],["Inscrits","12","16","28"]])],w:"Sans cible, on ne sait pas si c'est bien."}],
"12-0":[{q:"Quelle publicité comparative est autorisée ?",v:[pub("2 € moins cher que X","Prix relevés le 3 mars 2027, même menu."),pub("Bien meilleur que X","Tout le monde le dit.")],w:"On compare un fait vérifiable, pas une opinion."}],
"12-1":[{q:"Quel pied de page est en règle ?",v:[pied(["Éditeur : SARL Moka, 12 rue Nationale","Hébergeur : WordPress.com","contact@cafemoka.fr"]),pied(["12 rue Nationale · 7 h à 19 h","Instagram · Facebook","contact@cafemoka.fr"])],w:"Éditeur, hébergeur, contact."}]
};
UNITS.forEach(u=>u.lessons.forEach((l,i)=>{const c=C[u.id+"-"+i];if(c)l.ex=l.ex.concat(c.map(e=>({k:"pick",a:0,...(e.g?{}:{ab:1}),...e})))}));
})();
