/* Le Studio · Révisions · 20 minutes maximum par chapitre.
   1. Chaque question garde pour toujours son numéro d'origine (chapitre-leçon-rang) : les progrès des élèves en dépendent.
   2. Les chapitres 4 et 9 passent de 9 à 6 étapes, en réunissant les leçons proches. Aucune question n'est supprimée. */
(function(){
UNITS.forEach(u=>u.lessons.forEach((l,i)=>l.ex.forEach((e,j)=>{e.id=`${u.id}-${i}-${j}`;e.src=i})));
const G=window.GROUPES={
4:[["Point d'entrée, Z ou F",0,1],["Les 4 principes",2],["Typo, couleur, image",3,4],["Accroche et appel à l'action",5],["Mentions et fichier",6,7],["",8]],
9:[["Prévu, réalisé, marge",0,1],["Les formules Excel",2,7],["Hausse ou remise",3],["Calculer et lire les écarts",4,5],["Ajuster sans dénaturer",6],["",8]]};
Object.keys(G).forEach(id=>{const u=UNITS.find(x=>x.id===+id),A=u.lessons;
  u.lessons=G[id].map(([t,...n])=>n.length>1?{t,ex:n.flatMap(i=>A[i].ex)}:t?{...A[n[0]],t}:A[n[0]])});
/* anciennes étapes finies (numéros) -> nouvelles étapes finies : une étape réunie compte si ses deux moitiés étaient faites */
window.NOUVELLES=(id,faite)=>G[id].map(([t,...n])=>n.every(faite));
})();
