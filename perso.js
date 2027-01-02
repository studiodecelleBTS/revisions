/* ---------- Mon perso : la mascotte à pousse, elle grandit avec les étapes finies ----------
   Images (dossier mascotte/, toutes alignées) : <pièce>-c.webp = zone grise à colorer, <pièce>-f.webp = contour et détails.
   Pour ajouter une pièce : ses 2 images, puis une ligne dans PIECES. Une pièce gagnée reste gagnée (S.av.lk). */
const PERSO=A=>{const{$,$$,UNITS,save,toast,calme,vibre,show}=A;
const CORPS=[['Corail','#E0876A'],['Sauge','#8FA98B'],['Moutarde','#E0A93B'],['Vieux rose','#D99A9A'],['Brun','#8A5A44'],['Lilas','#A79BC4'],['Bleu','#8DB4CC'],['Sable','#EBCFAE']],
COUL=[['Blanc','#FFFFFF'],['Gris','#A9A9AD'],['Noir','#3B3B3F'],['Beige','#E3CFB4'],['Brun','#8A5A44'],['Terracotta','#B43B2C'],['Corail','#E0876A'],['Moutarde','#E0A93B'],['Menthe','#CFECE5'],['Sauge','#8FA98B'],['Vert','#124942'],['Ciel','#9CC4DE'],['Jean','#4F6F96'],['Marine','#2B3A55'],['Lilas','#A79BC4'],['Rose','#E3A1AC']],
DENIM=[11,12,13,2,1,0],
/* [image, catégorie, nom, année (0 = chapitre fini, lettre = saison), étapes finies cette année-là ou chapitre, couleur de départ] */
PIECES=[['tshirt','haut','Tee-shirt',1,0,0],
['tshirt_raye','haut','Rayé',1,0,0],
['sweat_capuche','haut','Capuche',1,0,5],
['debardeur','haut','Débardeur',1,0,11],
['tshirt_oversize','haut','Tee-shirt large',1,1,10],
['polo','haut','Polo',1,5,9],
['sweat_col_rond','haut','Sweat',1,8,7],
['chemise','haut','Chemise',1,15,11],
['pull_maille','haut','Pull torsadé',1,23,3],
['col_roule','haut','Col roulé',1,36,14],
['gilet','haut','Gilet',2,1,9],
['pantalon','bas','Pantalon',1,0,10],
['jean_droit','bas','Jean',1,0,12],
['short','bas','Short',1,0,5],
['jupe_courte','bas','Jupe',1,0,7],
['jogging','bas','Jogging',1,3,1],
['jean_large','bas','Jean large',1,12,11],
['chino','bas','Chino',1,20,3],
['jupe_longue','bas','Jupe longue',1,27,10],
['baskets','pied','Baskets',1,0,0],
['baskets_toile','pied','En toile',1,0,5],
['baskets_montantes','pied','Montantes',1,7,2],
['sandales','pied','Sandales',1,17,4],
['chaussons','pied','Chaussons',1,25,15],
['bottines','pied','Bottines',2,2,4],
['casquette','tete','Casquette',1,0,10],
['bonnet','tete','Bonnet',1,1,5],
['lunettes_rondes','yeux','Rondes',1,0,0],
['lunettes_rectangulaires','yeux','Carrées',1,11,2],
['sac_a_dos','sac','Sac à dos',1,20,5],
['ceinture','cein','Ceinture',1,31,4],
['chignon','chev','Chignon',1,0,1],
['carre_frange','chev','Carré',1,0,0],
['tresse','chev','Tresse',1,0,1],
['deux_tresses','chev','Deux tresses',1,0,2],
['queue_cheval','chev','Queue de cheval',1,0,3],
['long_lisse','chev','Long lisse',1,0,0],
['long_ondule','chev','Long ondulé',1,0,1],
['afro','chev','Afro',1,0,0],
['boucles_courtes','chev','Boucles',1,0,1],
['tresses_collees','chev','Tresses collées',1,0,0],
['locks','chev','Locks',1,0,0],
['court_degrade','chev','Dégradé',1,0,1],
['mulet','chev','Mulet',1,0,3],
['meches_rideau','chev','Mèches rideau',1,0,2],
['court_simple','chev','Court',1,0,0],
['rase','chev','Rasé',1,0,0],
['crop','chev','Frange courte',1,0,3],
['meche_cote','chev','Mèche',1,0,1],
['plaque','chev','Plaqué',1,0,0],
['pics','chev','En pics',1,0,1],
['brosse','chev','Brosse',1,0,0],
['boucles_haut','chev','Boucles hautes',1,0,1],
['bob_fausse_fourrure','tete','Bob fourrure',1,19,3],
['casquette_trucker','tete','Trucker',1,5,5],
['casquette_envers','tete','À l’envers',1,13,10],
['beret','tete','Béret',1,33,2],
['cagoule_maille','tete','Cagoule',1,28,9],
['casque_audio','tete','Casque audio',1,3,2],
['foulard_noue','tete','Foulard noué',2,7,5],
['bandana','tete','Bandana',1,2,5],
['bandeau_sport','tete','Bandeau',1,24,0],
['pince_cheveux','tete','Pince',2,26,7],
['visiere','tete','Visière',2,13,10],
['casquette_holographique','tete','Holographique',2,14,0],
['couronne','tete','Couronne',2,30,0],
['masque_sport','yeux','Masque sport',1,17,2],
['ovales_fines','yeux','Ovales',1,8,7],
['rectangulaires_epaisses','yeux','Épaisses',1,27,2],
['papillon','yeux','Papillon',1,37,15],
['aviateur','yeux','Aviateur',2,3,4],
['verres_teintes','yeux','Teintées',1,22,15],
['lunettes_strass','yeux','Strass',2,20,14],
['lunettes_futuristes','yeux','Futuristes',2,10,0],
['taches_rousseur','vis','Rousseur',1,0,4],
['moustache','vis','Moustache',1,6,0],
['barbe_courte','vis','Barbe',2,17,0],
['pansement','vis','Pansement',1,31,0],
['paillettes','vis','Paillettes',1,35,0],
['strass_sous_yeux','vis','Strass',2,24,0],
['doudoune_courte','haut','Doudoune',1,26,10],
['veste_motard','haut','Motard',1,38,2],
['veste_universitaire','haut','Universitaire',1,32,13],
['sweat_zip_oversize','haut','Zippé',1,18,14],
['veste_jean','haut','Veste en jean',1,12,12],
['blazer_oversize','haut','Blazer',2,15,13],
['trench','haut','Trench',2,6,3],
['maillot_foot_retro','haut','Maillot rétro',1,22,10],
['chemise_ouverte','haut','Chemise ouverte',1,29,5],
['doudoune_sans_manches','haut','Sans manches',2,11,7],
['veste_chromee','haut','Chromée',2,22,0],
['combinaison_travail','tenue','Combinaison',2,19,10],
['robe_pull','tenue','Robe pull',2,21,15],
['survetement','tenue','Survêtement',1,34,13],
['costume','tenue','Costume',2,29,2],
['baggy','bas','Baggy',1,21,12],
['cargo','bas','Cargo',1,10,9],
['jupe_plissee','bas','Plissée',1,30,1],
['pattes_elephant','bas','Pattes d’eph',2,12,14],
['pantalon_carreaux','bas','Carreaux',2,5,4],
['grosses_baskets','pied','Grosses baskets',1,15,1],
['baskets_retro','pied','Rétro',1,4,5],
['semelles_plateforme','pied','Plateforme',1,36,2],
['mocassins','pied','Mocassins',2,8,4],
['sabots_mousse','pied','Sabots',1,24,9],
['bottes_hautes','pied','Bottes',2,23,2],
['baskets_lumineuses','pied','Lumineuses',2,18,0],
['grosse_chaine','cou','Chaîne',1,9,0],
['collier_perles','cou','Perles',2,9,0],
['foulard','cou','Foulard',1,29,5],
['echarpe_xxl','cou','Écharpe XXL',2,4,4],
['cravate','cou','Cravate',2,27,13],
['creoles','orei','Créoles',1,14,0],
['banane_travers','sac','Banane',1,10,10],
['sac_baguette','sac','Baguette',2,16,5],
['tote_bag','sac','Tote bag',1,16,3],
['sacoche','sac','Sacoche',1,34,2],
['appareil_photo','main','Appareil photo',0,1,0],
['carnet_croquis','main','Carnet',0,2,0],
['nuancier','main','Nuancier',0,3,0],
['tablette_graphique','main','Tablette',0,4,0],
['ordinateur','main','Ordinateur',0,5,0],
['smartphone_perche','main','Smartphone',0,6,0],
['cafe_emporter','main','Café',0,7,0],
['micro_podcast','main','Micro',0,8,0],
['skate','main','Skate',0,9,0],
['clap_cinema','main','Clap',0,10,0],
['megaphone','main','Mégaphone',0,11,0],
['ailes_metalliques','dos','Ailes',2,28,0],
['planche_volante','sol','Planche volante',2,25,0],
['lunettes_coeur_rouges','yeux','Cœur','v',0,5],
['veste_coeur','haut','Veste à cœur','v',0,5],
['loup_noir_or','yeux','Loup','c',0,2],
['perruque_fluo','tete','Perruque','c',0,15],
['cagoule_lapin','tete','Lapin','p',0,14],
['oeuf_dore','main','Œuf doré','p',0,0],
['chemise_hawaienne','haut','Hawaïenne','e',0,9],
['chapeau_paille','tete','Paille','e',0,3],
['glace','main','Glace','e',0,0],
['cape_vampire','dos','Cape','h',0,2],
['seau_citrouille','main','Citrouille','h',0,0],
['masque_fantome','yeux','Fantôme','h',0,0],
['bonnet_noel','tete','Bonnet de Noël','n',0,5],
['pull_moche','haut','Pull moche','n',0,10],
['guirlande_cou','cou','Guirlande','n',0,10],
['veste_sequins','haut','Sequins','a',0,14],
['lunettes_etoiles','yeux','Étoiles','a',0,7],
['toge','tenue','Toge','x',0,13],
['chapeau_diplome','tete','Diplômé','x',0,13]],
/* couleurs fixes ; partie derrière le corps ; derrière uniquement */
NC=new Set(['ailes_metalliques','appareil_photo','baskets_lumineuses','cafe_emporter','carnet_croquis','casquette_holographique','clap_cinema','couronne','creoles','glace','grosse_chaine','lunettes_futuristes','megaphone','micro_podcast','nuancier','oeuf_dore','ordinateur','paillettes','pansement','planche_volante','seau_citrouille','skate','smartphone_perche','strass_sous_yeux','tablette_graphique','veste_chromee']),DO=new Set(['ailes_metalliques','cape_vampire','carre_frange','casque_audio','chignon','echarpe_xxl','locks','long_lisse','long_ondule','mulet','queue_cheval','sac_a_dos','tresses_collees']),DS=new Set(['ailes_metalliques']),
/* saisons : nom, début, fin (mois-jour) */
SAI={'v':['Saint-Valentin',207,221],'c':['Carnaval',210,310],'p':['Pâques',315,425],'e':['Été',601,831],'h':['Halloween',1020,1107],'n':['Noël',1201,1231],'a':['Nouvel An',1227,115],'x':['Examens',501,630]},
CHE=[['Noir','#37302F'],['Brun','#5C3A28'],['Châtain','#8F6142'],['Blond','#E6C27E'],['Roux','#BB5B2E'],['Gris','#B9B5B3'],['Platine','#F1E9DA'],['Rose','#E58FA8'],['Bleu','#4E7FB5'],['Vert','#3F8F74'],['Lilas','#A58CC9'],['Rouge','#B43B2C']],PAL=c=>c==='chev'||c==='vis'?CHE:COUL,
/* le grade du perso : nom, année, étapes finies, nom court. Une promotion = il grandit. */
NIV=[['Stagiaire',1,0,'Stagiaire'],['Assistant·e de création',1,3,'Assistant·e'],['Chargé·e de com',1,12,'Chargé·e'],['Chef·fe de projet',1,30,'Chef·fe'],['Directeur·rice de création',2,15,'Direction']],TAILLE=[.8,.88,.95,1.02,1.06],
/* matières : nom, étapes finies ; pièces déjà dans une matière ; effet vivant (p = scintille, r = reflet qui passe, g = halo) */
MAT=[['Simple',0],['Cuir',0],['Paillettes',0],['Vinyle',2],['Chrome',4],['Lumineux',6],['Holo',9]],DM={veste_motard:1,bottes_hautes:1,veste_sequins:2,lunettes_strass:2},
FX={2:'p',3:'r',4:'r',5:'g',6:'r'},AN={veste_chromee:'r',casquette_holographique:'r',lunettes_futuristes:'r',ailes_metalliques:'r',baskets_lumineuses:'g',planche_volante:'g',couronne:'p',paillettes:'p',strass_sous_yeux:'p',oeuf_dore:'p'},MC=['haut','tenue','bas','pied','tete','sac','cein'],
LIBRE=['chev','tete','yeux','vis','tenue','sac','cein','cou','orei','main','dos','sol'],P=id=>PIECES.find(p=>p[0]===id),DE=c=>PIECES.filter(p=>p[1]===c);
const neuve=y=>({m:1,c:0,k:0,w:{haut:['sweat_capuche',2],bas:['jean_droit',12],pied:['baskets',0]},y:y||1,lk:[]});
/* ?tout=1 : aperçu prof, tout est ouvert */
const TOUT=/[?&]tout=1/.test(location.search);
const S=()=>A.S,av=()=>{const a=S().av;if(a&&!a.m){S().av=neuve(a.y);save()}return S().av},fait=(u,i)=>!!S().lessons[u.id+'-'+i],
etapes=y=>((S().qz||{})[y]||0)+UNITS.filter(u=>u.year===y).reduce((n,u)=>n+u.lessons.filter((l,i)=>fait(u,i)).length,0),
an=()=>(av()&&av().y)||S().year||1,
ouvert=(y,n)=>an()===2&&y===1||etapes(y)>=n&&(y===1||an()===2),
niveau=()=>{let k=0;NIV.forEach(([,y,n],i)=>{if(ouvert(y,n))k=i});return k},
saison=k=>{const d=new Date(),j=(d.getMonth()+1)*100+d.getDate(),[,a,b]=SAI[k];return a<=b?j>=a&&j<=b:j>=a||j<=b},
dispo=p=>typeof p[3]==='string'?saison(p[3]):p[3]===0?chFini(p[4]):ouvert(p[3],p[4]),
gagnees=()=>{const s=new Set((av()&&av().lk)||[]);PIECES.forEach(p=>{if(TOUT||dispo(p))s.add(p[0])});return s},
chFini=i=>{const u=UNITS.find(x=>x.id===i);return!!u&&u.lessons.length>0&&u.lessons.every((l,k)=>fait(u,k))},
manque=p=>typeof p[3]==='string'?SAI[p[3]][0]:p[3]===0?'Chapitre '+p[4]:p[3]===2&&an()===1?'En 2e année':(k=>k+' étape'+(k>1?'s':''))(Math.max(1,p[4]-etapes(p[3])));
/* --- dessin : on colore chaque zone grise, puis on empile --- */
const mat=a=>a[2]!=null?a[2]:DM[a[0]]||0,mats=()=>MAT.map((_,i)=>i).filter(i=>TOUT||ouvert(1,MAT[i][1]));
const IM=new Map(),OUT=new Map();
const charge=n=>{if(!IM.has(n))IM.set(n,new Promise((ok,ko)=>{const i=new Image();i.onload=()=>{const b=n.replace(/-d?f$/,'');if(b!==n&&AN[b])i.fx=AN[b];ok(i)};i.onerror=()=>{IM.delete(n);ko()};i.src=(window.PERSO_RACINE||'')+'mascotte/'+n+'.webp'}));return IM.get(n)};
function teinte(n,h,s=720,m=0){const k=n+h+s+'m'+m;if(!OUT.has(k)){if(OUT.size>90)OUT.delete(OUT.keys().next().value);OUT.set(k,charge(n).then(i=>{const c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(i,0,0,s,s);const D=x.getImageData(0,0,s,s),d=D.data,C=[1,3,5].map(j=>parseInt(h.slice(j,j+2),16)/237);
 if(m){MATIERE.peint(d,C.map(c=>c*237/255),s,m);c.fx=FX[m];if(m===5)c.halo=h}else for(let j=0;j<d.length;j+=4){if(!d[j+3])continue;d[j]=Math.min(237,d[j])*C[0];d[j+1]=Math.min(237,d[j+1])*C[1];d[j+2]=Math.min(237,d[j+2])*C[2]}x.putImageData(D,0,0);return c}).catch(e=>{OUT.delete(k);throw e}))}return OUT.get(k)}
/* v = {c,k,w,n (niveau),e (expression),r (cadrage x,y,l,h sur 1024),z (largeur)} */
const SUR=['baggy','cargo','jupe_plissee','pattes_elephant','pantalon_carreaux'],OUVERT=['casque_audio','bandana','bandeau_sport','pince_cheveux','visiere'],TOTAL=['cagoule_maille','cagoule_lapin','perruque_fluo'];
/* le visage : celui du niveau, ou une expression. b/g/d = yeux fermés, à gauche, à droite */
const figure=v=>{const e=v.e||'',g=/^[bgd]$/.test(e),L=[charge('v2-visage-'+(g?e+(v.n+1):e||v.n+1))];if(v.k&&v.n&&(!e||e==='ko'||e==='g'||e==='d'))L.push(charge(e==='g'||e==='d'?'cils-'+e:'cils'));return L};
function calques(v){const L=[],w=v.w,s=v.z<=320?360:720,t=w.tete&&w.tete[0],total=TOTAL.includes(t),plein=t&&!OUVERT.includes(t),
 av1=k=>{const a=w[k];if(!a||DS.has(a[0]))return;if(!NC.has(a[0]))L.push(teinte(a[0]+'-c',PAL(k)[a[1]][1],s,MC.includes(k)||k==='yeux'&&DM[a[0]]?mat(a):0));L.push(charge(a[0]+'-f'))},
 der=k=>{const a=w[k];if(!a||!DO.has(a[0]))return;if(!NC.has(a[0]))L.push(teinte(a[0]+'-dc',PAL(k)[a[1]][1],s));L.push(charge(a[0]+'-df'))};
 der('dos');der('sac');if(!total)der('chev');der('cou');der('tete');
 L.push(teinte('corps-c',CORPS[v.c][1],s),charge('corps-f'),...figure(v));const vi=L.length;av1('vis');
 if(w.tenue){av1('tenue');av1('pied')}else{const h=w.haut&&w.haut[0]==='trench';if(h){av1('bas');av1('haut');av1('pied')}else if(w.bas&&SUR.includes(w.bas[0])){av1('pied');av1('bas');av1('haut')}else{av1('bas');av1('pied');av1('haut')}av1('cein')}
 av1('sol');av1('dos');av1('sac');av1('cou');if(!total)av1('chev');av1('orei');if(!plein&&!v.np)L.push(charge('v2-pousse-'+(v.n+1)));av1('yeux');av1('tete');av1('main');if(v.e==='honte')L.push(teinte('v2-mains-c',CORPS[v.c][1],s),charge('v2-mains-f'));return Promise.all(L).then(a=>{a.vi=vi;a.vn=figure(v).length;return a})}
/* remplit tous les <canvas data-pp='…'> d'un bloc */
const pose=(k,v,z)=>{const[x,y]=v.r,T=v.r[3]>700?TAILLE[v.n]:1;k.imageSmoothingQuality='high';k.scale(z,z);k.translate(-x,-y);k.translate(523,921);k.scale(T,T);k.translate(-523,-921)};
const etale=(k,i,z)=>{if(i.halo){k.save();k.shadowColor=i.halo;k.shadowBlur=46*z;k.drawImage(i,0,0,1024,1024);k.restore()}k.drawImage(i,0,0,1024,1024)};
/* changer de tête sans tout redessiner : dessous, visage, dessus */
async function mine(c,e){const v=c.V,L=c.L;if(!v||!L||v.e)return;c.E=e;let f;try{f=await Promise.all(figure({...v,e}))}catch(x){return}if(c.E!==e||c.L!==L)return;const z=v.z/v.r[2];
 if(!c.B){const bout=(a,b)=>{const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const k=o.getContext('2d');pose(k,v,z);L.slice(a,b).forEach(i=>etale(k,i,z));return o};c.B=[bout(0,L.vi-L.vn),bout(L.vi)]}
 const k=c.getContext('2d');k.setTransform(1,0,0,1,0,0);k.clearRect(0,0,c.width,c.height);k.drawImage(c.B[0],0,0);k.save();pose(k,v,z);f.forEach(i=>k.drawImage(i,0,0,1024,1024));k.restore();k.drawImage(c.B[1],0,0)}
function peins(R){return Promise.all([...R.querySelectorAll('canvas[data-pp]')].map(async c=>{const t=c.dataset.pp;try{const v=JSON.parse(t),L=await calques(v);if(c.dataset.pp!==t)return;const[,,l,h]=v.r,z=v.z/l;c.width=v.z;c.height=Math.round(h*z);const k=c.getContext('2d');pose(k,v,z);
 L.forEach(i=>etale(k,i,z));c.classList.add('la');c.V=v;c.L=L;c.B=null;if(v.l&&!calme()){vivant(c,v,L);flammes(c);const w=v.w;c.parentNode.classList.toggle('pla',!!(w.sol&&w.sol[0]==='planche_volante'||w.dos&&w.dos[0]==='ailes_metalliques'))}}catch(e){}}))}
/* scintillements, reflets, halo : posés sur la partie visible du vêtement */
function vivant(c,v,L){const B=c.parentNode;if(!B||!B.classList.contains('tl'))return;B.querySelectorAll('.fx').forEach(x=>x.remove());if(!L.some(i=>i.fx))return;const l=300,z=l/v.r[2],h=Math.round(v.r[3]*z),K={},nv=()=>{const a=document.createElement('canvas');a.width=l;a.height=h;return a};
 L.forEach((i,n)=>{if(!i.fx)return;const a=nv(),k=a.getContext('2d');pose(k,v,z);k.drawImage(i,0,0,1024,1024);k.globalCompositeOperation='destination-out';L.slice(n+1).forEach(o=>k.drawImage(o,0,0,1024,1024));K[i.fx]=K[i.fx]||nv();K[i.fx].getContext('2d').drawImage(a,0,0)});
 const add=(h)=>B.insertAdjacentHTML('beforeend',h);
 if(K.r){const u=`url(${K.r.toDataURL()})`;add(`<i class="fx ref" style="-webkit-mask-image:${u};mask-image:${u}"><i></i></i>`)}
 if(K.g)add(`<img class="fx hal" alt="" src="${K.g.toDataURL()}">`);
 [['p',13],['r',4]].forEach(([f,n])=>{if(!K[f])return;const d=K[f].getContext('2d').getImageData(0,0,l,h).data,P=[];for(let e=0;e<900&&P.length<n;e++){const x=Math.random()*l|0,y=Math.random()*h|0;if(d[(y*l+x)*4+3]>200&&P.every(q=>Math.hypot(q[0]-x,q[1]-y)>15))P.push([x,y])}
  add(P.map(([x,y],i)=>`<i class="fx ecla" style="left:${(x/l*100).toFixed(1)}%;top:${(y/h*100).toFixed(1)}%;--t:${(6+Math.random()*9).toFixed(1)}px;animation-delay:${(-Math.random()*2.6).toFixed(2)}s;animation-duration:${(1.5+Math.random()*1.6).toFixed(2)}s"></i>`).join(''))})}
/* une gerbe d'éclats autour de lui */
const gerbe=(B,n=16)=>{if(!B||calme())return;const g=document.createElement('span');g.className='gerbe';g.innerHTML=Array.from({length:n},(_,i)=>{const a=i/n*6.283+Math.random()*.3,d=90+Math.random()*70;return`<i style="--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d*.9).toFixed(0)}px;--t:${(9+Math.random()*13).toFixed(0)}px;--k:${['#FFFFFF','#FFCB8A','#E0876A','#D9A43B'][i%4]};animation-delay:${(Math.random()*.1).toFixed(2)}s"></i>`}).join('');B.appendChild(g);setTimeout(()=>g.remove(),1100)};
const PLEIN=[103,-44,840,1016],ETROIT=[233,-44,580,1016],TETE=[200,40,646,540],CADRE={chev:[190,90,666,690],tete:[200,20,646,480],yeux:[290,290,466,200],vis:[300,310,446,280],haut:[252,500,542,300],tenue:[252,500,542,440],bas:[310,690,426,250],cein:[330,640,386,170],pied:[310,728,426,216],cou:[250,490,546,320],orei:[230,400,592,240],sac:[260,500,570,380],main:[470,480,430,430],dos:[110,360,830,580],sol:[200,690,650,290]};
const toile=(o={})=>{const a=av()||neuve(),v={c:a.c,k:a.k,np:a.np,w:a.w,n:niveau(),r:PLEIN,z:620,...o};const c=`<canvas data-pp='${JSON.stringify(v)}'></canvas>`;return v.l?`<span class="tl">${c}</span>`:c},
scene=(c='',o)=>`<div class="bul ${c} nv${(o&&o.n!=null?o.n:niveau())+1}"><i class="ray"></i><div class="pp">${toile({...(c==='vit'?{l:1}:{}),...o})}</div></div>`;
/* --- la prochaine récompense --- */
/* --- l'accueil : en grand --- */
const FOND=['#FFE2D9','#FFE2D9','#CFECE5','#CFECE5','#FBE3B5'],fond=()=>FOND[niveau()];
/* l'accueil : la mascotte en entier. Les chapitres : en gros plan, avec l'objet du chapitre. */
const OBJ=['loupe','cible','nuancier','affiche','ordi','tel','papiers','idee','budget','camera','megaphone','balance'];
/* une couleur par chapitre : clair, foncé */
const TON=[['#FFE2D9','#FBCDBF'],['#CFECE5','#B2DDD3'],['#FBE3B5','#F5D08A'],['#F8D3C5','#EFB5A1'],['#DCE6D3','#C2D3B5'],['#FFE2D9','#F9C6BC'],['#E6DCEC','#D0C0DB'],['#CFECE5','#B2DDD3'],['#FBE3B5','#F5D08A'],['#F8D3C5','#EFB5A1'],['#D5E5EE','#B6D1DF'],['#DCE6D3','#C2D3B5']],teinte1=ch=>TON[ch-1][0];
const finis=()=>UNITS.filter(u=>u.lessons.length&&u.lessons.every((l,i)=>fait(u,i))).map(u=>u.id),NOMO=['La loupe','La cible','Le nuancier','L’affiche','L’ordinateur','Le téléphone','Les imprimés','L’ampoule','La tirelire','La caméra','Le mégaphone','La balance'];
/* à l'ouverture de l'appli, il saute sur l'accueil quand le rideau se lève (une seule fois) */
let venu=false;const arrive=()=>{if(venu)return'';venu=true;const o=document.getElementById('ouv');if(!o||!o.classList.contains('va')||calme())return'';const t=setInterval(()=>{if(o.isConnected&&!o.classList.contains('fin'))return;clearInterval(t);const b=$('#cov .apo');if(!b)return;b.classList.add('go');setTimeout(()=>{const c=$('#cov .apo');gerbe(c,20);vibre(12)},620);setTimeout(()=>b.classList.remove('arr','go'),1500)},40);return'arr'};
const couv=()=>`<div class="ach nv${niveau()+1} sa-${quelle()}"><i class="ray"></i><i class="sol"></i>${temps()}<i class="omb"></i><button class="apo ${arrive()}" aria-label="Mon perso">${toile({z:820,l:1})}</button>${av()?`<button class="ahab"><svg viewBox="0 0 24 24"><path d="M12 8.500V7.300c1.500-.3 2.300-1.300 2.300-2.500A2.300 2.300 0 0 0 9.700 4.600M12 8.500L3 15.200c-1.300 1-.7 2.800.9 2.800h16.200c1.600 0 2.200-1.800.9-2.800z"/></svg>L’habiller</button>`:''}</div>`;
function scn(ch){const u=UNITS.find(x=>x.id===ch),n=u.lessons.length,f=u.lessons.filter((l,i)=>fait(u,i)).length,r=n-f;return`<div class="scn" style="background:${TON[ch-1][0]}"><i class="rd" style="background:${TON[ch-1][1]}"></i><img class="sob" src="perso/o-${OBJ[ch-1]}.webp" alt=""><div class="sbu" style="--h:${[490,470,430,375,352][niveau()]}px;--b:${[-84,-90,-94,-88,-86][niveau()]}px">${toile({z:820,e:r?'':'ok'})}</div><p class="sdi">${!r?'Bravo !':!f?'On y va ?':r===1?'Plus qu’une !':`Encore ${r} !`}</p></div>`}
const carte=()=>av()?'':'<button class="anv neuf"><b>Crée ton perso</b><em class="pill">C’est parti</em><small>Il grandit à chaque étape.</small></button>';
/* --- les autres pages : sa tête en haut, un mot dans le chapitre, sa réaction aux réponses --- */
const tete=e=>toile({r:TETE,z:260,e});
function tetes(){$$('[data-tetp]').forEach(b=>{b.hidden=!av();if(av()){b.innerHTML=tete();peins(b);b.onclick=()=>ouvre()}})}
const pion=()=>av()?toile({r:[143,-44,760,1016],z:300}):'';
/* juste : clin d'œil ; 3 d'affilée : il saute de joie ; faux : il se cache les yeux, puis regarde */
const reagit=(ok,serie=0)=>{if(!av())return'';const f=ok&&serie>=3;if(!calme())setTimeout(()=>{const d=$('.prea');if(!d)return;if(f)gerbe(d,14);else if(!ok){const c=d.querySelector('canvas');if(!c)return;d.classList.add('ote');c.dataset.pp=JSON.stringify({...JSON.parse(c.dataset.pp),e:'ko'});peins(d)}},ok?420:1250);return`<div class="prea ${ok?'oui':'non'} ${f?'fou':''}">${tete(ok?f?'joie':'ok':calme()?'ko':'honte')}</div>`};
/* --- la page --- */
let ong='haut',neuf=false,retour='';
const ONG=[['lim','Limité'],['corps','Moi'],['chev','Cheveux'],['tete','Tête'],['haut','Hauts'],['bas','Bas'],['pied','Pieds'],['plus','Plus']],DANS={chev:[['chev','']],tete:[['tete','Chapeau'],['yeux','Lunettes'],['vis','Visage'],['orei','Oreilles']],haut:[['haut',''],['tenue','Tenue entière']],bas:[['bas',''],['cein','Ceinture']],pied:[['pied',''],['sol','Sous les pieds']],plus:[['main','Dans la main'],['sac','Sac'],['cou','Autour du cou'],['dos','Dans le dos']]};
function ouvre(o){neuf=!av();if(neuf){S().av=neuve(S().year);S().av.tmp=1}ong=o||(neuf?'corps':encours().length?'lim':'haut');retour=[...$$('#app>.screen.on')].map(x=>x.id.slice(2))[0];if(!neuf){const l=[...gagnees()];if(l.length!==(av().lk||[]).length){av().lk=l;save()}}rend();show('av')}
const past=(at,L,on)=>`<div class="pco">${L.map(([i,c])=>`<button ${at}="${i}" class="${on===i?'on':''}" aria-pressed="${on===i}" aria-label="${c[0]}" style="background:${c[1]}"></button>`).join('')}</div>`;
/* éditions limitées : la saison en cours, puis les suivantes dans l'ordre */
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],jour=n=>(n%100===1?'1er':n%100)+' '+MOIS[(n/100|0)-1],encours=()=>Object.keys(SAI).filter(saison),
RARE=['veste_chromee','casquette_holographique','baskets_lumineuses','couronne','ailes_metalliques','planche_volante','lunettes_futuristes','lunettes_strass','strass_sous_yeux'];
function limite(){const d=new Date(),j=(d.getMonth()+1)*100+d.getDate(),E=encours(),F=Object.keys(SAI).filter(k=>!E.includes(k)).sort((a,b)=>(SAI[a][1]-j+1300)%1300-(SAI[b][1]-j+1300)%1300),bloc=(k,s)=>`<h3 class="lh">${SAI[k][0]}<small>${s}</small></h3><div class="pra lim ${E.includes(k)?'vif':''}">${PIECES.filter(p=>p[3]===k).map(vign).join('')}</div>`;
 return E.map(k=>bloc(k,'jusqu’au '+jour(SAI[k][2]))).join('')+`<h3 class="lh">Pièces rares</h3><div class="pra lim">${RARE.map(P).map(vign).join('')}</div>`+F.map(k=>bloc(k,'dès le '+jour(SAI[k][1]))).join('')}
const OTE={haut:['sac','cou','tenue','main','chev'],tenue:['sac','cou','main','chev'],cein:['sac','tenue','main'],bas:['tenue','main','sac'],pied:['sol','main'],yeux:['tete','chev'],vis:['tete','yeux'],chev:['tete','main','sac','dos'],tete:['yeux'],cou:['sac','main','chev'],sac:['main','chev','cou'],main:['sac','chev'],orei:['tete'],dos:['chev','sac'],sol:['main']},seul=(c,x)=>{const z={...av().w,[c]:x};(OTE[c]||[]).forEach(k=>delete z[k]);return z};
const vign=p=>{const c=p[1],a=av(),w=a.w[c],o=gagnees().has(p[0]),on=w&&w[0]===p[0],s=typeof p[3]==='string';return`<button data-i="${p[0]}" ${o?'':'disabled'} class="${on?'on':''}" aria-pressed="${!!on}"><span>${toile({w:seul(c,on?w:[p[0],p[5]]),r:CADRE[c],z:300})}</span><b>${p[2]}</b>${o||ong==='lim'&&s?'':`<small>${manque(p)}</small>`}</button>`};
/* la matière du vêtement porté */
function matiere(c){const w=av().w[c];if(!w||NC.has(w[0])||!MC.includes(c))return'';const M=mats(),m=mat(w);return`<div class="pma" role="group" aria-label="Matière">${MAT.map(([n,e],i)=>`<button data-t-${c}="${i}" ${M.includes(i)?'':'disabled'} class="${m===i?'on':''}" aria-pressed="${m===i}"><span>${toile({w:seul(c,[w[0],w[1],i]),r:CADRE[c],z:200})}</span><b>${n}</b>${M.includes(i)?'':`<small>${(k=>k+' étape'+(k>1?'s':''))(e-etapes(1))}</small>`}</button>`).join('')}</div>`}
const COURTES=['court_simple','rase','court_degrade','crop','meche_cote','plaque','pics','brosse','boucles_haut','boucles_courtes','afro','tresses_collees','mulet','meches_rideau'];
function rayon(c,t){const a=av(),G=gagnees(),w=a.w[c];
 return`${t?`<h3>${t}</h3>`:''}${w&&!NC.has(w[0])?past('data-q-'+c,(/^jean|^baggy$|^veste_jean$/.test(w[0])?DENIM:PAL(c).map((_,i)=>i)).map(i=>[i,PAL(c)[i]]),w[1]):''}${matiere(c)}<div class="pra r-${c}">${LIBRE.includes(c)?`<button data-x="${c}" class="rien ${w?'':'on'}" aria-pressed="${!w}"><span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M6 18L18 6"/></svg></span><b>Aucun</b></button>`:''}${c==='chev'?COURTES.map(P).map(vign).join('')+`</div><h3>Longues</h3><div class="pra r-chev">`+DE(c).filter(p=>!COURTES.includes(p[0])).map(vign).join(''):DE(c).filter(p=>typeof p[3]!=='string'||G.has(p[0])).sort((a,b)=>G.has(b[0])-G.has(a[0])).map(vign).join('')}</div>`}
function choix(){const a=av();if(ong==='lim')return limite();if(ong==='corps')return`<h3>Ma couleur</h3>${past('data-c',CORPS.map((c,i)=>[i,c]),a.c)}<h3>Mes yeux</h3><div class="pan">${[['0','Simples'],['1','Avec des cils']].map(([v,t])=>`<button data-k="${v}" class="${a.k==v?'on':''}" aria-pressed="${a.k==v}">${t}</button>`).join('')}</div><h3>Ma pousse</h3><div class="pan">${[['','Visible'],['1','Cachée']].map(([v,t])=>`<button data-np="${v}" class="${!!a.np===!!v?'on':''}" aria-pressed="${!!a.np===!!v}">${t}</button>`).join('')}</div>${neuf?`<h3>Je suis en</h3><div class="pan">${[1,2].map(y=>`<button data-y="${y}" class="${a.y===y?'on':''}" aria-pressed="${a.y===y}">${y===1?'1re':'2e'} année</button>`).join('')}</div>`:`<h3>Mon évolution</h3>${evo()}<h3>Mes objets</h3><div class="pcol">${OBJ.map((o,i)=>{const g=finis().includes(i+1);return`<div class="${g?'':'non'}"><img src="perso/o-${o}.webp" alt=""><small>${g?NOMO[i]:'Chapitre '+(i+1)}</small></div>`}).join('')}</div>`}`;
 return DANS[ong].map(([c,t])=>rayon(c,t)).join('')}
function changer(v,eff,pr){const n=$('#av .phaut .tl');if(!v||!n)return;const c=n.querySelector('canvas'),pp=n.parentNode;v.classList.add('anc');pp.appendChild(v);n.classList.add('att');const pret=new Promise(ok=>{let k=0;const t=setInterval(()=>{if(c.classList.contains('la')||++k>60){clearInterval(t);ok()}},16)});
 const fin=()=>{v.remove();n.classList.remove('att')};if(calme()||!eff){pret.then(fin);return}
 if(eff===2){pret.then(()=>{fin();n.classList.add('brille');gerbe(pp,10)});return}
 v.classList.add('part');Promise.all([pret,new Promise(ok=>setTimeout(ok,170))]).then(()=>{fin();n.classList.add('vient');gerbe(pp);setTimeout(geste,750)})}
function rend(garde,eff){const y=scrollY,B=$('#av'),a=av(),vieux=garde&&$('#av .phaut .tl');
 B.innerHTML=`<div class="phaut">${scene('vit')}<button class="psur" id="av-sur" aria-label="Tenue surprise"><svg viewBox="0 0 24 24"><path d="M3 7h3c6 0 6 10 12 10h3M3 17h3c2 0 3.300-1.100 4.400-2.700M13.600 9.700C14.700 8.100 16 7 18 7h3M18.500 4L21.500 7l-3 3M18.500 14l3 3-3 3"/></svg>Surprise</button></div><div class="pleg"><b>${neuf?'Crée ton perso':NIV[niveau()][0]}</b>${neuf?'<small>Tu pourras tout changer après.</small>':''}</div><div class="pon p5" role="tablist">${ONG.map(([k,t])=>`<button role="tab" aria-selected="${ong===k}" class="${ong===k?'on':''}" data-ong="${k}">${t}</button>`).join('')}</div><div class="pch">${choix()}</div>${neuf?'<button class="btn" id="av-ok">C’est moi</button>':''}`;const pr=peins(B);changer(vieux,eff,pr);if(garde)scrollTo(0,y);$$('#av .pma').forEach(R=>{const o=R.querySelector('.on');if(o)R.scrollLeft=o.offsetLeft-R.offsetLeft-(R.clientWidth-o.offsetWidth)/2});const T=$('#av .pon'),on=$('#av .pon .on');if(T&&on)T.scrollLeft=on.offsetLeft-T.offsetLeft-(T.clientWidth-on.offsetWidth)/2;
 const m=(k,f,e)=>$$('#av ['+k+']').forEach(b=>b.onclick=()=>{f(b.getAttribute(k));if(!neuf)save();rend(1,e)});
 m('data-ong',v=>{ong=v});m('data-c',v=>{a.c=+v},2);m('data-k',v=>{a.k=+v});m('data-np',v=>{if(v)a.np=1;else delete a.np});m('data-y',v=>{a.y=+v});m('data-x',v=>{delete a.w[v]},1);m('data-i',v=>{const p=P(v);if(!a.w[p[1]]||a.w[p[1]][0]!==v){a.w[p[1]]=[v,p[5]];if(p[1]==='haut'||p[1]==='bas'||p[1]==='cein')delete a.w.tenue}vibre(8)},1);
 Object.keys(CADRE).forEach(c=>{m('data-q-'+c,v=>{a.w[c][1]=+v},2);m('data-t-'+c,v=>{a.w[c][2]=+v;vibre(8)},2)});
 {const z=$('#av .phaut .bul'),b=$('#av .phaut .tl:not(.anc)');if(z&&b)doigt(z,b)}
 $('#av-sur').onclick=()=>{const G=gagnees(),h=l=>l[Math.random()*l.length|0],CH={chev:.9,tete:.45,yeux:.45,vis:.25,tenue:.15,cein:.15,cou:.3,orei:.2,sac:.3,main:.4,dos:.15,sol:.1};Object.keys(CADRE).forEach(c=>{const L=DE(c).filter(p=>G.has(p[0]));if(!L.length||LIBRE.includes(c)&&Math.random()>CH[c]){if(LIBRE.includes(c))delete a.w[c];return}const p=h(L);a.w[c]=[p[0],/^jean|^baggy$|^veste_jean$/.test(p[0])?h(DENIM):c==='yeux'?h([0,2,11,7,15]):c==='vis'?(a.w.chev?a.w.chev[1]:p[5]):Math.random()*PAL(c).length|0];if(MC.includes(c)&&Math.random()<.3)a.w[c][2]=h(mats())});vibre([10,30,10]);if(!neuf)save();rend(1,1)};
 if($('#av-ok'))$('#av-ok').onclick=()=>{delete a.tmp;a.lk=[...gagnees()];neuf=false;save();vibre([15,40,15]);toast('Il est à toi.');A.accueil()}}
const quitte=()=>{if(S().av&&S().av.tmp)delete S().av;neuf=false;const b={train:'train',jeux:'jeux',prof:'prof'}[retour];if(b)$(`#nav [data-s="${b}"]`).click();else A.accueil()};
/* --- fin d'une étape --- */
const photo=()=>av()?{g:gagnees(),n:niveau(),f:finis(),m:mats()}:null;
function gains(v){if(!v||!av())return null;const n=niveau(),L=[...gagnees()].filter(i=>!v.g.has(i));av().lk=[...gagnees()];save();return{n0:v.n,n,L,C:finis().filter(i=>!v.f.includes(i)),M:mats().filter(i=>!(v.m||[]).includes(i))}}
const bilan=()=>!av()?'':`<div class="prw">${scene('mini',{e:'ok'})}<div class="ptx"><b>${rang().name}</b><span class="pba"><i style="width:${rang().pc}%"></i></span><small>${rang().txt}</small></div></div>`;
/* où il en est : grade, barre, ce qu'il reste */
function rang(){const i=niveau(),x=NIV[i+1];if(!x)return{i,name:NIV[i][0],pc:100,txt:'Dernier grade atteint'};if(x[1]===2&&an()===1)return{i,name:NIV[i][0],pc:100,txt:'La suite en 2e année'};const e=etapes(x[1]),d=NIV[i][1]===x[1]?NIV[i][2]:0,k=Math.max(1,x[2]-e);return{i,name:NIV[i][0],pc:Math.max(4,Math.round(100*(e-d)/(x[2]-d))),txt:`${k} étape${k>1?'s':''} avant ${x[0]}`}}
const evo=()=>`<div class="pev">${NIV.map((n,i)=>{const o=i<=niveau();return`<div class="${o?'':'non'} ${i===niveau()?'on':''}"><span>${toile({n:i,z:200,r:ETROIT,...(o?{}:{w:neuve().w})})}</span><b>${n[3]}</b></div>`}).join('')}</div>`,surcarte=()=>av()?`<button class="mper" aria-label="Habiller mon perso">${toile({z:520,r:ETROIT,l:1})}</button>`:'';
/* ---------- il vit : clignements, regards, sieste ; et il réagit au doigt ---------- */
const VIE={occ:0,tap:[],dort:false,der:Date.now(),der0:Date.now()};
const ici=()=>{const b=$('#s-path.on .apo .tl:not(.att)')||$('#s-av.on .phaut .tl:not(.att):not(.anc)')||$('#s-prof.on .mper .tl');return b&&!$('.pfe')?{b,c:b.querySelector('canvas')}:null};
const tient=(e,ms)=>{const i=ici();if(!i)return;VIE.occ=Date.now()+ms;mine(i.c,e);clearTimeout(VIE.t);VIE.t=setTimeout(()=>{if(!VIE.dort&&!VIE.main)mine(i.c,'')},ms)};
const joue=(b,n,ms)=>{b.classList.remove('rig','tou','bou','rou','dan');void b.offsetWidth;b.classList.add(n);clearTimeout(b.J);b.J=setTimeout(()=>b.classList.remove(n),ms)};
function reveille(){VIE.der=Date.now();if(!VIE.dort)return;VIE.dort=false;const i=ici();$$('.zzz').forEach(x=>x.remove());$$('.tl.dort').forEach(x=>x.classList.remove('dort'));if(i){joue(i.b,'rig',600);tient('oh',650)}}
const nerf=b=>{if(b.querySelector('.nerf'))return;b.insertAdjacentHTML('beforeend','<svg class="nerf" viewBox="0 0 24 24"><path d="M4 12h7M8 3l5 6M8 21l5-6"/></svg>');const x=b.lastElementChild;setTimeout(()=>x.remove(),1200)};
/* 1 ou 2 fois : il rit. 3 : il saute de joie. 6 : ça suffit. */
function tape(b){const t=Date.now();VIE.tap=VIE.tap.filter(x=>t-x<2600).concat(t);const n=VIE.tap.length;
 if(n>=6){tient('agace',1700);if(!calme()){joue(b,'bou',600);nerf(b)}vibre([20,30,20])}
 else if(n>=3){tient('joie',1300);if(n===3&&!calme()){joue(b,'tou',800);gerbe(b,10)}vibre(12)}
 else{tient('rire',1100);if(!calme()){joue(b,'rig',600);if(n===1)setTimeout(geste,350)}vibre(10)}}
/* attraper, secouer, lancer : il retombe toujours sur ses pieds */
function doigt(z,b){let id=null,x0,y0,t0,lx,ly,lt,vx=0,vy=0,att,x=0,y=0,raf=0;const omb=()=>$('#s-path.on .omb');
 const met=(r=0,sx=1,sy=1)=>{b.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`;const o=omb();if(o)o.style.transform=`translateX(calc(-50% + ${x}px)) scale(${Math.max(.45,1+y/420)})`};
 const pose=()=>{cancelAnimationFrame(raf);b.classList.remove('libre');b.style.transform='';const o=omb();if(o)o.style.transform='';VIE.main=false;VIE.occ=0};
 const prend=()=>{if(VIE.main||calme()||!b.isConnected)return;VIE.main=true;b.classList.remove('rig','tou','bou');b.classList.add('libre');clearTimeout(VIE.t);VIE.occ=Date.now()+2e4;const i=ici();if(i)mine(i.c,'oh');vibre(15)};
 const tombe=()=>{let der=performance.now(),n=0,ecr=0;const H=Math.min(innerWidth,430);vx=Math.max(-1100,Math.min(1100,vx));vy=Math.max(-1500,Math.min(900,vy));let rot=vx*.02;
  const pas=t=>{if(!b.isConnected){pose();return}const d=Math.max(.001,Math.min(.032,(t-der)/1000));der=t;vy+=3600*d;x+=vx*d;y+=vy*d;if(Math.abs(x)>H*.25){x=Math.sign(x)*H*.25;vx*=-.55}if(y<-190){y=-190;vy=Math.max(0,vy)}
   if(y>=0){y=0;if(vy>260&&n<3){ecr=Math.min(.24,vy/7000);vy*=-.38;n++;vibre(8);if(n===1)gerbe(b,12)}else{vy=0;vx=0;x*=Math.pow(.002,d)}vx*=.5;rot=0}else rot+=vx*d*.12;
   ecr*=Math.pow(.0008,d);met(rot,1+ecr,1-ecr);if(y===0&&!vy&&Math.abs(x)<.6&&ecr<.01){x=0;pose();tient('rire',900);return}raf=requestAnimationFrame(pas)};raf=requestAnimationFrame(pas)};
 z.addEventListener('pointerdown',e=>{if(id!=null||e.button||VIE.main)return;id=e.pointerId;x0=lx=e.clientX;y0=ly=e.clientY;t0=lt=Date.now();vx=vy=0;att=setTimeout(prend,230)});
 z.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-x0,dy=e.clientY-y0;if(!VIE.main){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)){clearTimeout(att);prend()}else if(Math.hypot(dx,dy)>14)clearTimeout(att);if(!VIE.main)return}try{z.setPointerCapture(id)}catch(_){}
  const t=Date.now(),d=Math.max(8,t-lt)/1000;vx=.6*vx+.4*(e.clientX-lx)/d;vy=.6*vy+.4*(e.clientY-ly)/d;lx=e.clientX;ly=e.clientY;lt=t;x=dx;y=Math.max(-190,Math.min(0,dy));met(Math.max(-24,Math.min(24,vx*.02)),.97,1.05)});
 const fin=e=>{if(e.pointerId!==id)return;id=null;clearTimeout(att);if(VIE.main){if(Date.now()-lt>90)vx=vy=0;tombe()}else if(e.type==='pointerup'&&Date.now()-t0<400&&Math.hypot(e.clientX-x0,e.clientY-y0)<12)tape(b)};
 z.addEventListener('pointerup',fin);z.addEventListener('pointercancel',fin);z.addEventListener('touchmove',e=>{if(VIE.main&&e.cancelable)e.preventDefault()},{passive:false});z.addEventListener('contextmenu',e=>e.preventDefault());
 z.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tape(b)}})}
/* il regarde vers l'endroit qu'on touche */
addEventListener('pointerdown',e=>{const d=VIE.dort;reveille();if(d||calme())return;const i=ici();if(!i||Date.now()<VIE.occ||i.b.contains(e.target))return;const k=i.b.getBoundingClientRect(),m=e.clientX-k.left-k.width/2;if(Math.abs(m)>45)tient(m<0?'g':'d',900)},{passive:true,capture:true});
addEventListener('scroll',reveille,{passive:true});
(function bat(){setTimeout(bat,1900+Math.random()*2600);if(document.hidden||calme()||VIE.dort||VIE.main||Date.now()<VIE.occ)return;const i=ici();if(!i||!i.c.L)return;
 if($('#s-path.on')&&Date.now()-VIE.der>25000){VIE.dort=true;mine(i.c,'dodo');i.b.classList.add('dort');i.b.insertAdjacentHTML('beforeend','<span class="zzz" aria-hidden="true"><i>z</i><i>z</i><i>Z</i></span>');return}
 if(Date.now()-(VIE.ges||VIE.der0)>9000){VIE.ges=Date.now();geste().then(ok=>{if(!ok&&Math.random()<.6){const j=ici();if(j){joue(j.b,'dan',2000);tient('rire',1900)}}});return}
 const h=Math.random();if(h<.24)tient(Math.random()<.5?'g':'d',700+Math.random()*700);else{tient('b',130);if(h>.82)setTimeout(()=>{if(Date.now()>=VIE.occ&&!VIE.main&&!VIE.dort)tient('b',120)},300)}})();
/* ---------- ce qu'il fait de ses affaires ---------- */
const GES={appareil_photo:'flash',megaphone:'ondes',cafe_emporter:'vapeur',micro_podcast:'notes',smartphone_perche:'coeurs',clap_cinema:'action',skate:'roule',ordinateur:'taches',tablette_graphique:'taches',carnet_croquis:'taches',nuancier:'taches',glace:'coeurs',oeuf_dore:'eclat',seau_citrouille:'halo'};
const DES={notes:'<path d="M9 18V5l10-2v13"/><circle cx="6.500" cy="18" r="2.800"/><circle cx="16.500" cy="16" r="2.800"/>',coeurs:'<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z"/>'},TEI=['#B43B2C','#E0876A','#D9A43B','#124942'];
const BOI=new Map();async function boite(n){if(!BOI.has(n)){const i=await charge(n+'-f'),c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d',{willReadFrequently:true});k.drawImage(i,0,0,64,64);const d=k.getImageData(0,0,64,64).data;let a=64,b=64,e=0,f=0;for(let y=0;y<64;y++)for(let x=0;x<64;x++)if(d[(y*64+x)*4+3]>90){a=Math.min(a,x);e=Math.max(e,x);b=Math.min(b,y);f=Math.max(f,y)}BOI.set(n,[a,b,e,f].map(v=>v*16))}return BOI.get(n)}
async function geste(){const i=ici();if(!i||!i.c.V||calme()||VIE.main||VIE.dort||i.b.querySelector('.ges'))return false;const v=i.c.V,w=v.w,m=w.main&&w.main[0],g=GES[m]||(w.tete&&w.tete[0]==='casque_audio'?'notes':null);if(!g)return false;
 if(g==='roule'){joue(i.b,'rou',1500);return true}
 let b;try{b=await boite(GES[m]?m:'casque_audio')}catch(e){return false}const T=TAILLE[v.n],px=x=>((523+(x-523)*T-v.r[0])/v.r[2]*100).toFixed(1),py=y=>((921+(y-921)*T-v.r[1])/v.r[3]*100).toFixed(1),s=document.createElement('span');s.className='ges g-'+g;s.style.left=px((b[0]+b[2])/2)+'%';s.style.top=py(g==='flash'||g==='ondes'||g==='halo'?(b[1]*.6+b[3]*.4):b[1])+'%';
 const n={flash:1,ondes:3,vapeur:3,notes:4,coeurs:5,action:1,taches:7,eclat:1,halo:1}[g];s.innerHTML=g==='action'?'<b>Action !</b>':Array.from({length:n},(_,k)=>`<i style="--k:${TEI[k%4]};--x:${(Math.random()*70-35).toFixed(0)}px;--x2:${(Math.random()*90-45).toFixed(0)}px;animation-delay:${(k*(g==='taches'?.05:.22)).toFixed(2)}s">${DES[g]?`<svg viewBox="0 0 24 24" class="d-${g}">${DES[g]}</svg>`:''}</i>`).join('');
 i.b.appendChild(s);setTimeout(()=>s.remove(),2300);if(g==='flash'){const z=i.b.closest('.ach,.phaut');if(z){const f=document.createElement('i');f.className='eclair';z.appendChild(f);setTimeout(()=>f.remove(),700)}}if(g==='action'||g==='ondes')joue(i.b,'rig',600);if(g==='notes')joue(i.b,'dan',2000);return true}
/* la série de semaines : des flammes dans son dos */
function flammes(c){const B=c.parentNode;if(!B||!B.closest('.apo'))return;const n=TOUT?8:A.streak?A.streak():0;B.querySelectorAll('.flam').forEach(x=>x.remove());if(n<2||calme())return;const k=n>=8?3:n>=4?2:1,F=document.createElement('span');F.className='flam f'+k;F.innerHTML=Array.from({length:[0,5,7,9][k]},(_,i,t=[0,5,7,9][k])=>`<svg viewBox="0 0 40 60" style="left:${(18+64*i/(t-1)).toFixed(0)}%;--h:${(.62+.38*Math.sin(Math.PI*i/(t-1))).toFixed(2)};animation-delay:${(-Math.random()).toFixed(2)}s;animation-duration:${(.7+Math.random()*.5).toFixed(2)}s"><path d="M20 1c3 11 17 18 17 36a17 21 0 0 1-34 2C3 29 9 27 10 17c4 3 6 7 7 11 4-8 5-16 3-27z" fill="#E0662F"/><path d="M21 20c2 8 9 12 9 23a10 14 0 0 1-20 0c0-7 5-9 6-15 2 2 3 4 3 6 2-4 3-9 2-14z" fill="#FFC857"/></svg>`).join('');B.prepend(F)}
/* le temps qu'il fait : une saison toute l'année, plus les fêtes : cœurs, confettis, chauves-souris. Aperçu : ?saison=hiver|printemps|ete|automne */
const quelle=()=>{const q=(location.search.match(/[?&]saison=(hiver|printemps|ete|automne)/)||[])[1];if(q)return q;const d=new Date(),j=(d.getMonth()+1)*100+d.getDate();return j>=1201||j<320?'hiver':j<621?'printemps':j<901?'ete':'automne'};
const FLEUR=k=>`<svg viewBox="0 0 24 24"><g fill="${k}"><circle cx="12" cy="6" r="4.600"/><circle cx="17.700" cy="10.200" r="4.600"/><circle cx="15.500" cy="17" r="4.600"/><circle cx="8.500" cy="17" r="4.600"/><circle cx="6.300" cy="10.200" r="4.600"/></g><circle cx="12" cy="12" r="3.400" fill="#E0A93B"/></svg>`,
 FEUILLE=k=>`<svg viewBox="0 0 24 24"><path d="M3 21C2 10 9 3 21 3c0 12-7 19-16 16.500z" fill="${k}"/><path d="M2.500 22L15 9" stroke="#3A2420" stroke-opacity=".35" stroke-width="1.500" fill="none" stroke-linecap="round"/></svg>`,
 CHAUVE='<svg viewBox="0 0 48 24"><path d="M24 8l3-4 1 5c5-5 12-7 19-5-4 3-5 7-5 11-4-2-7-1-9 2-3-2-6-1-9 5-3-6-6-7-9-5-2-3-5-4-9-2 0-4-1-8-5-11 7-2 14 0 19 5l1-5z"/></svg>',
 KF=['#F3A9B5','#FFFFFF','#E0876A'],KA=['#B43B2C','#D9863B','#E0A93B','#8A4B2C'];
const TEMPS={hiver:['neige',22],printemps:['fleur',12],ete:['soleil',1],automne:['feuille',12],v:['coeur',9],h:['chauve',4],a:['conf',10],c:['conf',12]};
const pluie=k=>{const[n,q]=TEMPS[k];return`<span class="temps t-${n}" aria-hidden="true">${Array.from({length:q},(_,i)=>`<i style="left:${(i*97/q+Math.random()*5).toFixed(0)}%;--k:${['#D9A43B','#B43B2C','#E0876A','#124942'][i%4]};--s:${(.6+Math.random()*.7).toFixed(2)};--x:${(Math.random()*80-40).toFixed(0)}px;animation-delay:${(-Math.random()*12).toFixed(1)}s;animation-duration:${(8+Math.random()*6).toFixed(1)}s">${n==='coeur'?`<svg viewBox="0 0 24 24">${DES.coeurs}</svg>`:n==='chauve'?CHAUVE:n==='fleur'?(i%3?'':FLEUR(KF[i/3%3])):n==='feuille'?FEUILLE(KA[i%4]):''}</i>`).join('')}</span>`};
/* au sol, sur les côtés : jamais sous le perso ni sous le bouton */
const parterre=s=>s==='printemps'||s==='automne'?`<span class="parterre" aria-hidden="true">${[[5,88,22],[13,64,26],[22,92,18],[78,92,18],[86,66,26],[95,84,20]].map(([x,y,w],i)=>`<i style="left:${x}%;bottom:${y}px;width:${w}px;transform:translateX(-50%) rotate(${[10,-25,60,-50,20,80][i]}deg)">${s==='automne'?FEUILLE(KA[i%4]):FLEUR(KF[i%3])}</i>`).join('')}</span>`:'';
const temps=()=>{const s=quelle(),f=/[?&]saison=/.test(location.search)?0:encours().find(k=>'vhac'.includes(k));return parterre(s)+(calme()?'':pluie(s)+(f?pluie(f):''))};
/* la transformation, en plein écran */
function fete(g){if(!g)return;const F=[];if(g.n>g.n0)F.push(['n']);g.C.forEach(i=>F.push(['o',0,i]));if(g.L.length>1)F.push(['m',0,0,g.L.map(P)]);else g.L.forEach(i=>F.push(['p',P(i)]));(g.M||[]).forEach(i=>F.push(['t',0,i]));if(!F.length)return;$$('.pfe').forEach(x=>x.remove());let i=0;const t=document.createElement('div');t.className='pfe';t.setAttribute('role','dialog');t.setAttribute('aria-modal','true');document.body.appendChild(t);
 const ecr=()=>{const[k,p,c,lot]=F[i],a=av(),der=i===F.length-1,w=p&&{...a.w,[p[1]]:[p[0],p[5]]};if(p&&(p[1]==='yeux'||p[1]==='vis'||p[1]==='orei'))delete w.tete;if(p&&/haut|bas|cein/.test(p[1]))delete w.tenue;
  t.innerHTML=`<div class="pfi">${k==='m'?`<div class="pfm n${Math.min(4,lot.length)}">${lot.slice(0,4).map(q=>`<div>${toile({w:{...neuve().w,[q[1]]:[q[0],q[5]]},r:CADRE[q[1]],z:300})}<b>${q[2]}</b></div>`).join('')}</div>`:k==='o'?`<div class="pfo"><img src="perso/o-${OBJ[c-1]}.webp" alt=""></div>`:`<div class="bul fet nv${g.n+1}"><i class="ray"></i><div class="pp av">${toile(k==='n'?{n:g.n0}:{})}</div><div class="pp ap">${toile(k==='n'?{l:1}:k==='t'?{l:1,e:'ok',w:{...a.w,[a.w.tenue?'tenue':'haut']:[...(a.w.tenue||a.w.haut).slice(0,2),c]}}:{w,e:'ok',l:1})}</div><i class="ecl"></i></div>`}<div class="pfc" aria-hidden="true">${calme()?'':Array.from({length:26},(_,j)=>`<i style="left:${Math.random()*100}%;background:${['#B43B2C','#E0876A','#CFECE5','#D9A43B'][j%4]};animation-delay:${(.7+Math.random()*.7).toFixed(2)}s"></i>`).join('')}</div><small>${k==='n'?'Promotion !':k==='t'?'Nouvelle matière':k==='o'?'Nouveau dans ton atelier':'Nouveau dans ton placard'}</small><h2>${k==='n'?NIV[g.n][0]:k==='t'?MAT[c][0]:k==='o'?NOMO[c-1]:k==='m'?lot.length+' nouveautés':p[2]}</h2><button class="btn" id="pf-ok">${k!=='p'?'Super':'Le porter'}</button>${k!=='p'?'':'<button class="lien" id="pf-no">Plus tard</button>'}</div>`;peins(t);vibre([20,60,20]);
  const suite=()=>{if(der)t.remove();else{i++;ecr()}};
  $('#pf-ok').onclick=()=>{if(p){a.w=w;save();const m=$('#rw-grade .prw');if(m){m.outerHTML=bilan();peins($('#rw-grade'))}}suite()};if($('#pf-no'))$('#pf-no').onclick=suite;$('#pf-ok').focus({preventScroll:true})};
 t.onkeydown=e=>e.stopPropagation();ecr()}
/* --- sauvegarde dans le code : 20 bits. 01 = version 2 : année, couleur, cils, coiffure, haut, bas. Le reste n'y tient pas. --- */
const code=()=>{const a=av();if(!a||a.tmp)return null;const ix=(c,m)=>{const i=a.w[c]?DE(c).findIndex(p=>p[0]===a.w[c][0]):0;return i<0?0:i>m?(c==='chev'?11:0):i};return 1<<18|(a.y===2?1:0)<<17|a.c<<14|a.k<<13|(a.w.chev?ix('chev',14)+1:0)<<9|ix('haut',31)<<4|ix('bas',15)};
const lis=n=>{const met=(c,i)=>{const p=DE(c)[i];if(p)a.w[c]=[p[0],p[5]]};let a;
 if(n>>19&1){a=neuve(n>>18&1?2:1);a.c=n>>15&7;a.k=n>>14&1;met('haut',n>>10&15);met('bas',n>>7&7);met('pied',n>>4&7);return a}
 if(!(n>>18&1))return neuve(n>>16&1?2:1);
 a=neuve(n>>17&1?2:1);a.c=n>>14&7;a.k=n>>13&1;if(n>>9&15)met('chev',(n>>9&15)-1);met('haut',n>>4&31);met('bas',n&15);return a};
return{toile,NIV,PIECES,COUL,CHE,CORPS,MAT,etapesDe:()=>etapes(1)+etapes(2),rang,evo,surcarte,doigt,carte,pion,couv,fond,ouvre,quitte,peins,photo,gains,bilan,fete,code,lis,tetes,scn,teinte1,reagit}};
