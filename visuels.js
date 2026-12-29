/* Exercices visuels : dessins originaux autour de Burger Braise (marque fictive du cours). Ajoutés à la fin des leçons. */
(function(){
const R="#C8402B",G="#1F5A45",C="#FFF4E6",Y="#F0B44C",K="#19191B",V="#7B3FA0",W="#fff",GR="#D9CFC5";
const F='font-family="Fraunces,Georgia,serif" font-weight="700"',T='font-family="DM Sans,Arial,sans-serif" font-weight="700"';
const svg=(w,h,x,bg=C)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="${w}" height="${h}" fill="${bg}"/>${x}</svg>`;
const tx=(x,y,s,t,c=K,a="middle",f=F)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" ${f}>${t}</text>`;
const re=(x,y,w,h,c,r=0,o="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${o}/>`;
const bars=(x,y,w,n=3,c="#8C8782",g=9)=>Array.from({length:n},(_,i)=>re(x,y+i*g,i===n-1?w*.65:w,3.5,c,1.7)).join("");
const g=(x,y,s,i,sy)=>`<g transform="translate(${x} ${y}) scale(${s} ${sy||s})">${i}</g>`;
const BUR=`<path d="M-50 -8C-50 -42 -24 -52 0 -52S50 -42 50 -8Z" fill="#D98B3A"/><g fill="#FFE7BF"><ellipse cx="-20" cy="-34" rx="4" ry="2.300"/><ellipse cx="4" cy="-41" rx="4" ry="2.300"/><ellipse cx="25" cy="-31" rx="4" ry="2.300"/><ellipse cx="-4" cy="-25" rx="4" ry="2.300"/></g><path d="M-55 -7Q-45 8 -35 -1Q-24 9 -13 -1Q-2 9 9 -1Q20 9 31 -1Q43 8 55 -7Z" fill="#6FA35A"/><rect x="-50" y="-1" width="100" height="9" rx="4" fill="#D5472F"/><path d="M-52 7H52L36 19L22 9L4 21L-14 9Z" fill="${Y}"/><rect x="-52" y="9" width="104" height="17" rx="8" fill="#6B3420"/><path d="M-52 7H52L38 17L24 9L6 19L-12 9Z" fill="${Y}"/><path d="M-50 28H50V34Q50 46 36 46H-36Q-50 46 -50 34Z" fill="#D98B3A"/>`;
const bur=(x,y,s)=>g(x,y,s,BUR);
const FL='M0 -26C6 -14 17 -9 17 6C17 18 9 25 0 25S-17 18 -17 6C-17 -2 -11 -6 -9 -13C-5 -9 -3 -8 -3 -4C1 -9 2 -17 0 -26Z';
const fl=(x,y,s,c=R)=>g(x,y,s,`<path d="${FL}" fill="${c}"/><path d="M0 2C4 7 8 10 8 15C8 21 4 24 0 24S-8 21 -8 15C-8 10 -3 8 0 2Z" fill="${c===Y?R:Y}"/>`);
const nom=(x,y,s,c=K,a="middle")=>tx(x,y,s,"Burger Braise",c,a);
const LOGO=(c1,c2)=>`<path d="${FL}" fill="${c1}" transform="translate(-52 0) scale(.72)"/>`+tx(-34,-1,17,"Burger",c2,"start")+tx(-34,16,17,"Braise",c2,"start");
const logo=(x,y,s,c1=R,c2=K,sy)=>g(x,y,s,LOGO(c1,c2),sy);
const pas=(x,y,a,b)=>re(x,y,34,10,R)+re(x+36,y,34,10,G)+re(x+72,y,34,10,Y);

// ---- affiches ----
const aBurger=svg(240,320,re(0,0,240,44,R)+tx(120,28,13,"Le midi, ça braise.",W)+bur(120,170,1.95)+bars(24,276,86,3)+logo(196,287,.62),"#FFE2C4");
const aDeux=svg(240,320,re(0,0,240,320,Y)+bur(66,110,1.02)+bur(174,110,1.02)+tx(120,206,31,"NOUVEAU",R)+tx(120,244,31,"-20 %",G)+tx(120,282,31,"OUVERT",V));
const aUn=svg(240,320,bur(120,140,1.85)+tx(120,268,21,"Croque le feu",W)+tx(120,294,10,"Jeudi, place du Marché",W,"middle",T),G);
const aAir=svg(240,320,tx(24,56,25,"Croque",R,"start")+tx(24,84,25,"le feu",R,"start")+bur(120,184,1.3)+tx(24,288,11,"Menu midi 9,90 €",K,"start",T)+logo(196,284,.6));
const aPlein=svg(240,320,re(0,0,240,320,"#FFE2C4")+tx(120,24,19,"Croque le feu !!!",R)+bur(56,74,.85)+bur(176,82,.95)+tx(66,142,14,"Menu midi 9,90 €",G)+tx(182,152,13,"Ouvert 7j/7",V)+bur(188,204,.8)+bars(8,166,118,7,K,8)+tx(62,238,15,"Livraison",R)+bur(52,276,.7)+tx(162,262,16,"NOUVEAU",G)+bars(108,274,124,5,K,8));
const aAligne=svg(240,320,re(28,30,150,16,R,2)+re(28,52,110,16,R,2)+re(28,90,184,120,"#FFE2C4",4)+bur(120,150,1)+bars(28,230,140,3)+re(28,272,96,24,G,4));
const aBancal=svg(240,320,re(28,30,150,16,R,2)+re(60,52,110,16,R,2)+re(14,90,184,120,"#FFE2C4",4)+bur(106,150,1)+bars(76,230,140,3)+re(44,272,96,24,G,4));
const aDecale=svg(240,320,tx(28,54,24,"Croque le feu",R,"start")+re(28,78,184,116,"#FFE2C4",4)+bur(120,137,1)+tx(41,226,14,"Menu midi 9,90 €",K,"start",T)+bars(28,246,130,2)+re(28,278,104,24,G,4)+tx(80,294,11,"Goûtez-le",W,"middle",T));
const aZ=svg(240,320,tx(20,48,19,"Croque le feu",R,"start")+logo(198,40,.55)+bur(120,160,1.35)+["26,246","150,246"].map(p=>{const[x,y]=p.split(",");return `<rect x="${x}" y="${+y+32}" width="66" height="28" rx="5" fill="none" stroke="#8C8782" stroke-width="2" stroke-dasharray="4 4"/>`}).join("")+`<rect x="8" y="84" width="60" height="28" rx="5" fill="${C}" stroke="#8C8782" stroke-width="2" stroke-dasharray="4 4"/>`);
const aCTA=svg(240,320,tx(120,46,25,"Croque le feu",R)+bur(120,136,1.35)+tx(120,226,12,"Grillé à la flamme, devant vous",K,"middle",T)+re(22,242,196,34,R,6)+tx(120,264,12,"Venez goûter jeudi à midi !",W,"middle",T)+tx(120,304,7,"Pour votre santé, bougez plus. mangerbouger.fr","#6B6B6B","middle",T));
const aSlogan=svg(240,320,logo(120,40,.95)+bur(120,144,1.35)+tx(120,232,27,"Croque le feu",R)+tx(120,262,11,"Menu midi 9,90 €",K,"middle",T)+tx(120,290,9,"12 rue Nationale · 11 h 30 à 14 h","#6B6B6B","middle",T));
const tGros=svg(240,200,tx(120,88,50,"Croque",W)+tx(120,140,50,"le feu",W),G);
const tPale=svg(240,200,tx(120,88,50,"Croque","#3F8268")+tx(120,140,50,"le feu","#3F8268"),G);
const tFin=svg(240,200,tx(120,86,12.5,"CROQUE LE FEU CE MIDI CHEZ",W,"middle",T)+tx(120,106,12.5,"BURGER BRAISE À VILLEFRANCHE",W,"middle",T),G);
const resto=(x,y,s)=>g(x,y,s,re(-70,-40,140,80,"#EBD3BA",3)+re(-76,-54,152,20,R,3)+tx(0,-39,11,"Burger Braise",W)+re(-56,-20,42,30,"#BFDCD4",2)+re(14,-20,42,30,"#BFDCD4",2)+re(-10,-8,20,48,G,2));
const cGros=svg(240,200,bur(120,108,2.35),"#F6D2A8");
const cMid=svg(240,200,re(0,140,240,60,"#CDBFAF")+`<ellipse cx="120" cy="158" rx="78" ry="13" fill="#fff"/>`+bur(120,122,.78),"#CFE4EC");
const cLoin=svg(240,200,re(0,0,240,130,"#CFE4EC")+re(0,130,240,70,"#CDBFAF")+resto(120,104,1.05)+bur(196,166,.18));
const photo=svg(320,220,re(0,0,320,220,"#E9C79E")+bur(222,112,1.35)+[[180,194,9],[206,202,7],[236,196,9],[264,203,7],[288,194,9]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="#6FA35A"/><circle cx="${a[0]+11}" cy="${a[1]-7}" r="5" fill="${R}"/>`).join("")+[[176,26],[210,18],[246,28],[284,20]].map(a=>`<path d="M${a[0]} ${a[1]}q8 -9 16 0t16 0" fill="none" stroke="#B98652" stroke-width="4"/>`).join(""));
const fond=svg(320,240,re(20,16,280,208,"#EFA08A")+re(38,34,244,172,W)+`<rect x="38" y="34" width="244" height="172" fill="none" stroke="${K}" stroke-width="2" stroke-dasharray="7 5"/>`+re(66,62,188,116,"#CFECE5")+bur(160,120,.85)+tx(160,52,9,"trait de coupe",K,"middle",T),"#F3EBE3");
// ---- logos ----
const l1=svg(200,150,nom(100,82,25,R),W),l2=svg(200,150,fl(100,76,1.9),W),l3=svg(200,150,logo(104,74,1.45),W);
const pro=(d)=>svg(240,170,logo(124,72,1.05)+tx(120,72+28+d,11,"Menu midi 9,90 €",K,"middle",T)+(d<20?tx(120,40,10,"Ouvert 7j/7",G,"middle",T):tx(120,20,10,"Ouvert 7j/7",G,"middle",T)));
const pOui=pro(52),pNon=pro(4);
const flyer=(c1,c2,sy)=>svg(240,300,re(0,0,240,300,C)+tx(120,24,9,"La charte :","#6B6B6B","middle",T)+pas(67,32)+`<path d="M16 54H224" stroke="${GR}" stroke-width="2"/>`+tx(120,92,25,"Croque le feu",c1)+bur(120,162,1.15)+re(40,226,160,26,c2,5)+tx(120,243,11,"Menu midi 9,90 €",W,"middle",T)+logo(124,274,.85,c1,K,sy?.85*sy:0));
const fTeinte=svg(240,340,tx(120,22,9,"La charte :","#6B6B6B","middle",T)+pas(67,30)+`<path d="M16 52H224" stroke="${GR}" stroke-width="2"/>`+tx(120,88,25,"Croque le feu",R)+bur(120,160,1.15)+re(40,226,160,28,"#2E8C96",5)+tx(120,244,11,"Menu midi 9,90 €",W,"middle",T)+logo(124,300,.9));
const vec=svg(200,170,`<g transform="translate(100 92) scale(2.900)"><path d="${FL}" fill="${R}"/></g>`);
const pix=(()=>{const rows=["....1.....","....11....","...111....","..11111...",".1111111..",".11111111.",".11111111.","..111111..","...1111..."];return svg(200,170,rows.map((r,y)=>[...r].map((c,x)=>c==="1"?re(24+x*15.5,16+y*15.5,15.7,15.7,(x+y)%3?R:"#D9644F"):"").join("")).join(""))})();
// ---- documents ----
const art=(d,a)=>svg(220,190,re(14,12,192,166,W,6)+re(26,24,80,52,"#CFECE5",4)+re(114,26,80,9,K,2)+re(114,41,62,9,K,2)+tx(114,68,11,d,R,"start",T)+tx(26,96,11,a,G,"start",T)+bars(26,108,168,7,"#CFC6BD",9.5),"#F3EBE3");
const mood=svg(220,190,re(12,12,80,74,R,3)+re(98,12,110,46,Y,3)+bur(52,54,.6)+fl(126,36,.7)+re(98,64,52,60,G,3)+re(156,64,52,60,"#EBD3BA",3)+re(12,92,80,86,"#6B3420",3)+tx(182,102,26,"Aa",K)+[R,G,Y,"#EBD3BA"].map((c,i)=>`<circle cx="${112+i*27}" cy="154" r="11" fill="${c}" stroke="#fff" stroke-width="2"/>`).join(""));
const tab=(rows,w=320,h0=30,cw=[120,66,66,68])=>{let y=0,o="";rows.forEach((r,i)=>{let x=0;r.forEach((c,j)=>{o+=`<rect x="${x}" y="${y}" width="${cw[j]}" height="${h0}" fill="${i?W:"#CFECE5"}" stroke="${GR}"/>`+tx(j&&i?x+cw[j]-7:x+7,y+h0/2+4,11,c,K,j&&i?"end":"start",T);x+=cw[j]});y+=h0});return svg(w,y,o,W)};
const g3=a=>svg(220,190,`<g transform="translate(46 8) scale(.545)">${a.replace(/^<svg[^>]*>|<\/svg>$/g,"")}</g>`,"#F3EBE3");
const planche=svg(220,190,logo(66,50,.95)+re(118,18,88,60,G,3)+logo(166,52,.72,Y,W)+re(14,96,88,78,K,3)+logo(60,138,.72,W,W)+re(118,96,88,78,R,3)+logo(166,138,.72,W,W),W);
const tPrix=svg(220,190,re(12,12,196,166,W,4)+["Pain|0,40 €","Steak|1,60 €","Fromage|0,35 €","Salade|0,20 €"].map((l,i)=>{const[a,b]=l.split("|");return tx(26,44+i*36,14,a,K,"start",T)+tx(194,44+i*36,14,b,K,"end",T)+`<path d="M22 ${56+i*36}H198" stroke="${GR}"/>`}).join(""),"#F3EBE3");
const brief=svg(300,264,re(14,10,272,244,W,8)+tx(30,38,17,"Brief client",R,"start")+[["Client","Burger Braise"],["Cible","Actifs, 20 à 35 ans"],["Objectif","Plus de menus en février"],["Budget","1 500 €"],["Délai","28 février"]].map((l,i)=>re(26,50+i*40,248,33,"#FAF4EE",5)+tx(36,71+i*40,12,l[0],G,"start",T)+tx(104,71+i*40,12,l[1],K,"start",T)).join(""),"#F3EBE3");
const xls=tab([["Poste","Qté","Prix","Coût"],["Flyers","500","0,12","=B2*C2"],["Affiches","20","4,50","=B3*C3"],["Badges","80","0,90","72"],["Tables","6","15","=B5*C5"]]);
const bud=tab([["Poste","Prévu","Réalisé"],["Salle","950 €","1 045 €"],["Traiteur","1 200 €","1 260 €"],["Impression","400 €","480 €"],["Sono","300 €","285 €"]],320,32,[140,90,90]);
// vrais supports fournis par L. Decelle : zones en % de l'image
const sup=(n,alt)=>`<img src="ill/sup_${n}.jpg" alt="${alt}">`,zp=(W,H,l)=>l.map(([t,x,y,w,h,ok])=>({l:t,x:x*W/100,y:y*H/100,w:w*W/100,h:h*H/100,ok:!!ok}));
const z=(l,x,y,w,h,ok)=>({l,x,y,w,h,ok:!!ok});
const lig=(n,y,h,a,w=320)=>Array.from({length:n},(_,i)=>z(a[i][0],0,y+i*h,w,h,a[i][1]));

const V_={
"1-0":[{k:"pick",g:1,q:"Veille tendances 2026 : quel article tu gardes ?",v:[art("12 déc. 2026","Par Lina Morel, journaliste"),art("3 mars 2019","Par Hugo Petit, journaliste"),art("10 déc. 2026","Par Admin")],a:0,w:"Récent et signé. Les autres : trop vieux, ou auteur inconnu."}],
"1-3":[{k:"pick",q:"Lequel est un moodboard ?",g:1,v:[mood,g3(aAir),planche],a:0,w:"Couleurs, matières, typo : il montre une ambiance."}],
"2-0":[{k:"spot",q:"Quelle ligne faut-il préciser avec le client ?",svg:brief,s:[300,264],z:["Client","Cible","Objectif","Budget","Délai"].map((t,i)=>z(t,26,50+i*40,248,33,i===2)),w:"Il y a une date, mais pas de chiffre : combien de menus ?"}],
"2-3":[{k:"spot",q:"Touche le slogan.",svg:aSlogan,s:[240,320],z:[z("Logo",56,12,128,54),z("Burger",50,72,140,126),z("Slogan",22,206,196,36,1),z("Offre",50,246,140,24),z("Adresse",40,274,160,26)],w:"Court et facile à retenir."}],
"3-0":[{k:"pick",g:1,q:"Quel logo est combiné ?",v:[l1,l2,l3],a:2,w:"Un symbole et un nom, ensemble."}],
"3-1":[{k:"pick",q:"Quel logo a sa zone de protection ?",v:[pOui,pNon],a:0,w:"Du vide tout autour. Rien ne colle au logo."}],
"3-2":[{k:"spot",q:"Touche la faute de charte.",svg:fTeinte,s:[240,340],z:[z("Slogan",26,64,188,34),z("Burger",54,100,132,116),z("Le bouton",38,222,164,36,1),z("Le logo",60,272,120,54)],w:"Ce bleu-vert n'est pas dans la charte. Le vert de la marque est plus foncé."},
{k:"pick",q:"Quel flyer respecte la charte ?",v:[flyer(R,G),flyer(R,G,.72)],a:0,w:"Sur l'autre, le logo est écrasé. On ne le déforme jamais."}],
"3-3":[{k:"pick",q:"On agrandit le logo. Lequel est vectoriel ?",v:[vec,pix],a:0,w:"Des tracés, donc net à toutes les tailles."}],
"4-0":[{k:"spot",q:"Touche le point d'entrée.",svg:sup("concert","Affiche du concert Écho de nuit"),s:[1086,1448],z:zp(1086,1448,[["Le titre",3,1,94,47,1],["La photo",0,49,100,35],["Les informations",3,85,50,13],["L'emblème",80,89,18,10]]),w:"Le titre : le plus gros, le plus contrasté."},
 {k:"pick",q:"Quelle affiche a un seul point d'entrée ?",v:[aUn,aDeux],a:0,w:"À côté, tout crie en même temps : l'œil hésite."}],
"4-1":[{k:"spot",q:"Lecture en Z : où va l'appel à l'action ?",svg:aZ,s:[240,320],z:[z("À gauche",8,84,60,28),z("En bas à gauche",26,278,66,28),z("En bas à droite",150,278,66,28,1)],w:"L'œil finit en bas à droite."}],
"4-2":[{k:"spot",q:"Touche l'élément mal aligné.",svg:aDecale,s:[240,320],z:[z("Accroche",20,30,190,34),z("Image",28,78,184,116),z("Offre",30,208,150,26,1),z("Bouton",28,278,104,24)],w:"Tout part du même bord, sauf l'offre."},
 {k:"pick",q:"Quelle affiche respire ?",v:[aAir,aPlein],a:0,w:"Les blancs guident l'œil."}],
"4-3":[{k:"pick",q:"Quel titre se lit à 3 mètres ?",g:1,v:[tGros,tPale,tFin],a:0,w:"Grand, court, contrasté."}],
"4-4":[{k:"pick",q:"Quel cadrage donne faim ?",g:1,v:[cGros,cMid,cLoin],a:0,w:"Gros plan : on ne voit que le produit."},
 {k:"spot",q:"Où poser le texte ?",svg:photo,s:[320,220],z:[z("Zone calme",10,24,136,172,1),z("Sur le burger",152,40,142,132),z("Sur la salade",166,178,142,38)],w:"Une zone calme : le texte reste lisible."}],
"4-5":[{k:"spot",q:"Touche l'appel à l'action.",svg:sup("cafe","Affiche Pause café du Café Moka"),s:[1122,1402],z:zp(1122,1402,[["L'accroche",8,3,86,14],["Le produit",31,18,37,38],["La date",12,61.5,76,13.5],["L'appel à l'action",17,76,66,10,1],["La marque",35,87,30,11]]),w:"« Réserve ta place » : un verbe, un bouton visible."}],
"4-7":[{k:"spot",q:"Touche le fond perdu.",svg:fond,s:[320,240],z:[z("Fond perdu",20,16,280,208,1),z("Entre la coupe et le contenu",38,34,244,172),z("Zone de contenu",66,62,188,116)],w:"3 mm autour, coupés au massicot."}],
"4-8":[{k:"spot",q:"Que voit-on en premier ?",svg:sup("parfum","Publicité du parfum Atelier Sillage"),s:[1086,1448],z:zp(1086,1448,[["L'accroche",7,4,86,8],["Le flacon",20,15,58,66,1],["Le descriptif",28,86.5,42,7],["La marque",76,90.5,23,7.5]]),w:"Le flacon : grand, au centre, dans la lumière."}],
"9-2":[{k:"spot",q:"Touche la cellule à corriger.",svg:xls,s:[320,150],z:[z("D2",252,30,68,30),z("D3",252,60,68,30),z("D4",252,90,68,30,1),z("D5",252,120,68,30)],w:"72 est tapé à la main. Il faut =B4*C4."}],
"9-5":[{k:"spot",q:"Touche le plus gros dépassement en %.",svg:bud,s:[320,160],z:lig(4,32,32,[["Salle"],["Traiteur"],["Impression",1],["Sono"]]),w:"+ 80 € sur 400 € : + 20 %. La salle : + 95 €, mais seulement + 10 %."}]
};
UNITS.forEach(u=>u.lessons.forEach((l,i)=>{const v=V_[u.id+"-"+i];if(v)l.ex=l.ex.concat(v)}));
})();
