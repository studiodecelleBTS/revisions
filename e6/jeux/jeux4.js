/* Mini-jeux du chapitre 4. Pour un autre chapitre : changer CONTENU, puis les images du dossier img. */
window.MJ_CONTENU={
 livraison:{titre:'Livraison d’affiches',but:'Livre l’affiche au client. À gauche ou à droite ?',doigt:'Touche à gauche ou à droite pour changer de voie',aide:'◀ ▶ changer de voie · ▲ accélérer',
  /* Deux réponses par question : r[0] à gauche, r[1] à droite. */
  q:[{t:'Affiche avec peu de texte : on compose en…',r:['F','Z'],ok:1,e:'Peu de texte : on compose en Z.'},
     {t:'Que doit-on voir en premier ?',r:['L’accroche','L’adresse'],ok:0,e:'L’accroche arrête le regard.'},
     {t:'Page avec beaucoup de texte : on compose en…',r:['F','Z'],ok:0,e:'Beaucoup de texte : on compose en F.'},
     {t:'Où finit un Z ?',r:['En haut à gauche','En bas à droite'],ok:1,e:'Le Z finit en bas à droite.'},
     {t:'À quoi sert le blanc autour d’un titre ?',r:['Le faire ressortir','Remplir l’affiche'],ok:0,e:'Le blanc guide l’œil vers le titre.'}]},
 commentaires:{titre:'Bulles de commentaires',but:'Le client teste ses textes. Éclate la meilleure bulle.',doigt:'Touche la bonne bulle',aide:'Vise et clique · au clavier : ◀ ▶ puis Espace',
  q:[{t:'Quelle accroche donne envie ?',r:['Nos burgers sont en vente','Croque, c’est prêt !','Informations sur nos produits'],ok:1,e:'Un verbe, du rythme : on a faim.'},
     {t:'Quel texte pousse à agir ?',r:['Viens goûter ce midi','Burger Braise est ouvert','Un restaurant à Limas'],ok:0,e:'Un verbe et un moment : on sait quoi faire.'},
     {t:'Que lit-on en 3 secondes ?',r:['Une recette élaborée avec soin','Découvrez toute notre gamme','Braisé, pas pressé'],ok:2,e:'Trois mots suffisent.'}]},
 correcteur:{titre:'L’œil du DA',but:'Une erreur par affiche. Trouve-la.',doigt:'Touche ce qui ne va pas',aide:'Passe la loupe et clique sur l’erreur (ou ◀ ▶ puis Entrée)',
  q:[{f:'police',z:0,n:'typo',e:'Manuscrite et en capitales : illisible de loin.'},
     {f:'bleu',z:2,n:'couleur',e:'Ce bleu n’est pas dans la charte.'},
     {f:'petit',z:1,n:'image',e:'Trop petit : un gros plan donne faim.'},
     {f:'fade',z:3,n:'couleur',e:'Ton sur ton : le texte disparaît.'},
     {f:'trois',z:3,n:'typo',e:'Trois polices ! Deux suffisent.'}]},
 imprimerie:{titre:'L’imprimerie',but:'Contrôle chaque fichier avant l’impression.',doigt:'Touche un tampon',aide:'Survole la feuille avec la loupe, puis clique sur un tampon (ou ◀ ▶)',
  q:[{n:'Photo en 72 ppp',d:'pixel',p:'burger',ok:0,e:'L’image sort pixelisée. Il faut 300 ppp.'},
     {n:'Fond perdu de 3 mm',d:'coupe',p:'veggie',ok:1,e:'Le fond dépasse : pas de bord blanc à la coupe.'},
     {n:'Texte collé au bord',d:'bord',p:'frites',ok:0,e:'Le texte risque d’être coupé.'},
     {n:'Couleurs en CMJN',d:'cmjn',p:'menu',ok:1,e:'CMJN : les quatre encres de l’imprimeur.'},
     {n:'Logo étiré',d:'etire',p:'burger',ok:0,e:'On garde toujours les proportions du logo.'}]}
};
window.MJ=(function(){
const CONTENU=window.MJ_CONTENU;document.body.insertAdjacentHTML('beforeend',`<section id="mj-jeu" hidden><div class="mj-barre"><button id="mj-retour" type="button">← Quitter</button><span id="mj-nom"></span><span id="mj-pts" aria-hidden="true"></span><button id="mj-plein" type="button">Plein écran</button></div><div id="mj-q"><h2 id="mj-qt" aria-live="polite"></h2><div id="mj-rep" hidden></div></div><div id="mj-scene"><canvas id="mj-c" tabindex="0" aria-label="Zone de jeu"></canvas><div id="mj-points"><b>0</b> pts</div><div id="mj-msg" hidden><div><h2 id="mj-mt"></h2><p id="mj-mp"></p><button id="mj-mb" type="button"></button><button id="mj-m2" type="button" hidden>Rejouer</button></div></div></div><div id="mj-aide"></div></section>`);
let OPT={};
const $=s=>document.querySelector(s), cv=$('#mj-c'), g=cv.getContext('2d'), CALME=matchMedia('(prefers-reduced-motion:reduce)').matches;
const C={ink:'#19191B',terra:'#B43B2C',vert:'#124942',corail:'#E0876A',menthe:'#CFECE5',blush:'#FFE2D9',creme:'#F6EFE3'};
const I={}, NOMS='bureau atelier rue sol ciel rouleaux scooter tache panneau cone scooter_g scooter_d portique megaphone bulle eclate onde p_burger p_veggie p_frites p_menu loupe pile froisse impact cmjn confettis feuille t_ok t_non m_ok m_non pot1 dome arbre0 arbre1 mur0 mur1 mur2 mur3 auto0 auto1 auto2'.split(' ');
let W=960,H=540,DPR=1,J=null,nom='',pause=true,last=0,FX=[],qualite=1.6,lent=0;
const haut=()=>W<760?158:104;
const T={}, borne=(v,a,b)=>Math.max(a,Math.min(b,v)), rnd=(a,b)=>a+Math.random()*(b-a), mel=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]), sort=t=>1-Math.pow(1-borne(t,0,1),3);
function taille(){const w=cv.clientWidth||960,h=cv.clientHeight||540;DPR=Math.min(devicePixelRatio||1,qualite);cv.width=w*DPR;cv.height=h*DPR;W=w;H=h;if(J&&J.place)J.place()}
const police=(px,t)=>t?`400 ${px}px "DM Serif Display",Georgia,serif`:`800 ${px}px Manrope,Arial,sans-serif`;
function texte(t,x,y,max,px,col=C.ink,titre=0,lignes=2){if(px<3)return;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;let l;const mini=Math.min(8,px*.5);for(;px>mini;px-=px>12?1:.5){g.font=police(px,titre);l=[''];for(const m of t.split(' ')){const e=l[l.length-1],n=e?e+' '+m:m;if(e&&g.measureText(n).width>max)l.push(m);else l[l.length-1]=n}if(l.length<=lignes&&l.every(s=>g.measureText(s).width<=max))break}l.forEach((s,i)=>g.fillText(s,x,y+(i-(l.length-1)/2)*px*1.1))}
function img(n,x,y,w,h){const i=I[n];if(!i)return 0;h=h||w*i.height/i.width;g.drawImage(i,x,y,w,h);return h}
function fond(n,fy=.5){const i=I[n],k=Math.max(W/i.width,H/i.height),w=i.width*k,h=i.height*k,x=(W-w)/2,y=(H-h)*fy;g.drawImage(i,x,y,w,h);return{x,y,w,h}}
function fete(x,y,n=40){if(CALME)return;for(let i=0;i<n;i++)FX.push({x,y,vx:rnd(-320,320),vy:rnd(-460,-90),r:rnd(0,6),w:rnd(6,14),h:rnd(4,9),v:rnd(.8,1.5),c:[C.corail,C.terra,C.vert,C.menthe,'#fff'][i%5]})}
function pop(t,ok){const p=document.createElement('div');p.className='mj-pop '+(ok?'ok':'ko');p.innerHTML='<img src="jeux4/'+(ok?'m_ok':'m_non')+'.webp" alt=""><b></b>';p.lastChild.textContent=t;document.querySelectorAll('.mj-pop').forEach(e=>e.remove());$('#mj-scene').append(p);setTimeout(()=>p.remove(),1300)}
function secoue(){if(CALME)return;const s=$('#mj-scene');s.classList.remove('secoue');void s.offsetWidth;s.classList.add('secoue')}
/* L'affiche se construit : une pièce par bonne réponse. */
function affiche(x,y,w,n,o={}){const h=w*1.4;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=n>0?(o.fond||C.corail):C.creme;g.fillRect(x,y,w,h);const px=o.pixel;
 const P=I['p_'+(o.p||'menu')];if(n>1&&P){const bw=w*.88,bh=h*.52,k=Math.min(bw/P.width,bh/P.height),iw=P.width*k,ih=P.height*k,X=x+(w-iw)/2,Y=y+h*.86-ih;if(px){if(!P._p){const m=document.createElement('canvas');m.width=20;m.height=Math.round(20*P.height/P.width);const c=m.getContext('2d');c.drawImage(P,0,0,m.width,m.height);P._p=m}g.imageSmoothingEnabled=false;g.drawImage(P._p,X,Y,iw,ih);g.imageSmoothingEnabled=true}else g.drawImage(P,X,Y,iw,ih)}
 if(n>2){texte({veggie:'Le vert a du goût',frites:'Ça croustille ici'}[o.p]||'Braisé, pas pressé',x+w/2+(o.bord?w*.0:0),o.bord?y+h*.055:y+h*.19,w*(o.bord?1.12:.82),w*.17,'#fff',1,o.bord?1:2);g.save();g.translate(x+w/2,y+h*.92);if(o.etire)g.scale(2.1,.62);g.fillStyle=C.ink;g.beginPath();g.roundRect(-w*.2,-h*.035,w*.4,h*.07,w*.03);g.fill();texte('BURGER BRAISE',0,0,w*.36,w*.06,'#fff',0,1);g.restore()}g.restore()}
/* ---------- Questions : une réussie ne revient jamais, une ratée revient une seule fois ---------- */
function file(q){const f=q.map((x,i)=>({...x,vu:0,_i:i}));let bon=0,faute=0;const t=q.length;score(0,t);return{t,get q(){return f[0]},get bon(){return bon},get faute(){return faute},rep(ok){const x=f.shift();x.vu++;OPT.rep&&OPT.rep(x._i,ok,x);if(ok){score(++bon,t);gagne(x.vu>1?50:100)}else{faute++;if(x.vu<2)f.push(x)}return!f.length}}}
let PTS=0,vuPts=0;const RECORD={};try{Object.assign(RECORD,JSON.parse(localStorage.getItem('minijeuxE6')||'{}'))}catch(e){}
function gagne(k){PTS=Math.max(0,PTS+k);const e=$('#mj-points');e.classList.remove('bat');void e.offsetWidth;e.classList.add('bat')}
function score(n,t){$('#mj-pts').innerHTML=Array.from({length:t},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}
function question(t,r){$('#mj-qt').textContent=t;$('#mj-q').classList.toggle('vide',!t);const b=$('#mj-rep');b.replaceChildren(...(r||[]).map((x,i)=>{const e=document.createElement('button');e.className='c'+i;e.textContent=nom==='livraison'?(i?x+' ▶':'◀ '+x):x;e.onclick=()=>J&&!pause&&J.choix&&J.choix(i);return e}));b.hidden=!r}
let suite=null;
function dire(t,p,b,f,g2){pause=true;$('#mj-m2').hidden=!g2;$('#mj-m2').onclick=()=>{$('#mj-msg').hidden=true;g2&&g2()};$('#mj-mt').textContent=t;$('#mj-mp').textContent=p;$('#mj-mb').textContent=b;suite=f;$('#mj-msg').hidden=false;$('#mj-mb').focus({preventScroll:true})}
$('#mj-mb').onclick=()=>{$('#mj-msg').hidden=true;pause=false;const f=suite;suite=null;f&&f();cv.focus({preventScroll:true})};
function bilan(F){const b=F.bon,t=F.t,moi=J;question('Terminé !');fete(W*.3,H*.5,50);fete(W*.7,H*.5,50);const neuf=PTS>(RECORD[nom]||0);if(neuf){RECORD[nom]=PTS;try{localStorage.setItem('minijeuxE6',JSON.stringify(RECORD))}catch(e){}}setTimeout(()=>J===moi&&dire(PTS+' points',`${F.faute?'Bien joué !':'Sans faute !'} ${b} sur ${t}. ${neuf?'Nouveau record.':'Ton record : '+RECORD[nom]+'.'}`,'Continuer',()=>{const p=PTS;fermer();OPT.fin&&OPT.fin(p)},()=>lancer(nom,1)),900)}
/* ==================== 1. LIVRAISON : conduite façon Open City ==================== */
function livraison(){const F=file(OPT.qs||CONTENU.livraison.q);
 const SEG=200,RW=2100,CH=1050,CD=.86,VUE=95,LX=[-.64,0,.64],V0=11500,PX=CH*CD*1.02;
 let MI=null;const mips=()=>{if(MI)return MI;MI=[I.sol];for(let n=1024;n>=128;n/=2){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(MI[MI.length-1],0,0,n,n);MI.push(c)}return MI};
 const cur=i=>Math.sin(i/47)*2+Math.sin(i/21+1.3)*1.1,hil=z=>Math.sin(z/SEG/31)*560+Math.sin(z/SEG/13)*150;
 let z=0,x=0,lane=1,v=V0*.4,serie=0,panne=0,penche=0,it=[],porte=null,touche=0,fin=0,arr=null,bon=0,prochain=0;
 const place=(q0,q1)=>{for(let q=q0,k=0;q<q1;q+=V0*.72,k++){const l=Math.floor(Math.random()*3);for(let j=0;j<4;j++)it.push({t:'roul',z:q+j*SEG*2.5,l});const l2=(l+1+Math.floor(Math.random()*2))%3;it.push(k%3===0?{t:'cone',z:q+SEG*3,l:l2}:k%3===1?{t:'auto',z:q+SEG*7,l:l2,v:V0*.42,im:'auto'+Math.floor(rnd(0,3))}:{t:'tache',z:q+SEG*3,l:l2})}};
 const etape=()=>{const d=z+V0*(F.bon+prochain?5:4.5);prochain=1;place(z+V0*1.1,d-V0*2.5);porte={t:'porte',z:d,q:F.q,ok:null};it.push(porte);touche=0;question(porte.q.t,porte.q.r)};
 const va=k=>{lane=borne(lane+k,0,2)};
 etape();
 return{choix(i){lane=i*2},clic(px){if(porte&&porte.lue)this.choix(px<W/2?0:1);else va(px<W/2?-1:1)},touche(k){if(k==='ArrowLeft')va(-1);if(k==='ArrowRight')va(1);if(k==='ArrowUp'||k===' '||k==='Enter')if(porte&&porte.lue)touche=2},
 maj(d){const dp=porte?porte.z-z-PX:1e9,lire=dp<V0*2.4;if(porte&&!porte.lue&&lire){porte.lue=1;$('#mj-rep').classList.add('choisis')}
  let but=V0;if(porte&&lire)but=lane!==1?(touche===2?V0*1.1:V0*.55):V0*.5*borne((dp-V0*.42)/(V0*.8),0,1);if(fin)but=V0*.8*borne((arr.z-z-V0*.33)/(V0*.9),0,1);if(panne>0){panne-=d;but*=.45}v+=(but-v)*Math.min(1,d*3);z+=v*d;
  const dx=LX[lane]-x;x+=dx*Math.min(1,d*8.5);penche+=(dx*1.1-penche)*Math.min(1,d*9);const zp=z+PX;
  for(const q of it){if(q.v)q.z+=q.v*d;if(q.f||q.t==='arrivee'||q.z>zp+SEG*.9||q.z<zp-v*d-SEG*.9)continue;
   if(q.t==='porte'){if(q.z>zp)continue;q.f=1;q.ok=(lane>1?1:0)===q.q.ok;const der=F.rep(q.ok);porte=null;question(q.q.e);if(q.ok){bon=Math.round(F.bon*3/F.t);pop('Exact !',1);fete(W/2,H*.6,46);if(der)finir();else etapeApres()}else{secoue();v*=.4;pop('Raté',0);const m=J;setTimeout(()=>J===m&&dire('Pas encore',q.q.e,'Repartir',()=>der?finir():etape()),350)}continue}
   if(Math.abs(LX[q.l]-x)>.36)continue;q.f=1;if(q.t==='roul'){serie++;const k=10*Math.min(4,1+Math.floor(serie/6));gagne(k);plus('+'+k)}else{q.vol={t:0,s:q.l===0?-1:q.l===2?1:Math.random()<.5?-1:1};serie=0;gagne(-20);panne=.8;v*=q.t==='tache'?.6:.35;secoue();pop({cone:'Oups ! -20',auto:'Aïe ! -20',tache:'Ça glisse ! -20'}[q.t],0);if(q.t==='tache')q.vol=null;else q.v=V0*1.1}}
  for(const q of it)if(q.vol)q.vol.t+=d;it=it.filter(q=>q.z>z-SEG*2&&!(q.vol&&q.vol.t>1.4));if(fin===1&&z>arr.z-V0*.4){fin=2;fete(W/2,H*.4,70);{const m=J;setTimeout(()=>J===m&&bilan(F),700)}}},
 dessin(){route()}};
 function etapeApres(){const m=J;setTimeout(()=>{if(J===m&&!porte&&!fin)etape()},1900)}
 function finir(){fin=1;arr={t:'arrivee',z:z+V0*3.2,l:1};it.push(arr);const m=J;setTimeout(()=>J===m&&question(''),1900)}
 function plus(t){const p=document.createElement('div');p.className='mj-plus';p.textContent=t;p.style.left=50+x*20+'%';$('#mj-scene').append(p);setTimeout(()=>p.remove(),700)}
 function P3(wx,wy,wz,cx,cy){const s=CD/Math.max(1,wz),k=Math.min(W,H*1.9)/2;return{x:W/2+s*(wx-cx)*k,y:H*.42-s*(wy-cy)*k*.62,w:s*k}}
 function route(){const cy=CH+hil(z),hz=H*.42,i0=Math.floor(z/SEG),c0=cur(i0);
  {const c=I.ciel,w=Math.max(W*1.25,hz*1.2*c.width/c.height),h=w*c.height/c.width,o=((-c0*W*.03-z*W*2e-7)%w+w)%w;for(let q=-1;q<2;q++)if(o+q*w<W&&o+q*w+w>0)g.drawImage(c,o+q*w,hz*1.14-h,w+1,h)}
  const dec=-c0*W*.03,hh=H*.3;g.fillStyle='#A9BE84';g.beginPath();g.moveTo(0,H);for(let q=0;q<=W;q+=W/60)g.lineTo(q,hz-H*.05-Math.abs(Math.sin((q-dec)/W*23))*H*.028-Math.sin((q-dec)/W*8)*H*.02);g.lineTo(W,H);g.fill();img('dome',W/2+dec-hh*.73,hz-hh*.82,hh*1.46,hh);
  let dx=0,cx=0,my=H;const L=[];for(let n=0;n<VUE;n++){const i=i0+n,z1=i*SEG-z,z2=z1+SEG,c1=cx;cx+=dx;dx+=cur(i);const p1=P3(-c1,hil(i*SEG),Math.max(z1,60),x*RW,cy),p2=P3(-cx,hil((i+1)*SEG),Math.max(z2,60),x*RW,cy);L.push({i,p1,p2,c1,c2:cx,clip:my,vis:p2.y<my&&z2>60});if(p2.y<my)my=p2.y}
  /* sol : une seule matière (chaussée, bordures, dalles, ombres), posée ligne par ligne sans chevauchement */
  const M=mips(),KS=2048/(5.2*RW);for(const s of L){if(!s.vis)continue;const{p1,p2}=s,z1=Math.max(60,s.i*SEG-z),z2=Math.max(z1+1,(s.i+1)*SEG-z),dy=p1.y-p2.y;if(dy<=0)continue;const y0=Math.floor(p2.y),y1=Math.min(Math.ceil(H),Math.ceil(Math.min(p1.y,s.clip+1))),st=dy>60?2:1;
   for(let y=y0;y<y1;y+=st){const a=borne((y+st/2-p2.y)/dy,0,1),a0=borne((y-p2.y)/dy,0,1),b0=borne((y+st-p2.y)/dy,0,1),zz=1/((1-a)/z2+a/z1),dz=1/((1-a0)/z2+a0/z1)-1/((1-b0)/z2+b0/z1),pw=p2.w+(p1.w-p2.w)*a,cx=p2.x+(p1.x-p2.x)*a,w=pw*RW*2.6,m=borne(Math.floor(Math.log2(KS/pw/DPR)+1.4),0,4),T=M[m],e=1<<m,h=Math.max(1,Math.min(dz*KS/e,8)),n=T.height;let sy=n-(((z+zz)*KS/e)%n);sy=borne(sy-h/2,0,n-h);
    if(cx-w>0||cx+w<W){g.fillStyle='#CDB5A3';g.fillRect(0,y,W,st)}g.drawImage(T,0,sy,T.width,h,cx-w,y,w*2,st)}}
  /* bordures et marquage : tracés d'un seul tenant, donc sans cran */
  const ruban=(l,hw,co,garde)=>{g.fillStyle=co;let r=[];const pose=()=>{if(r.length){g.beginPath();g.moveTo(r[0].p1.x+r[0].p1.w*RW*(l-hw),r[0].p1.y);for(const s of r)g.lineTo(s.p2.x+s.p2.w*RW*(l-hw),s.p2.y);for(const s of r.slice().reverse())g.lineTo(s.p2.x+s.p2.w*RW*(l+hw),s.p2.y);g.lineTo(r[0].p1.x+r[0].p1.w*RW*(l+hw),r[0].p1.y);g.fill();r=[]}};for(const s of L){if(!s.vis||!garde(s.i)){pose();continue}r.push(s);if(s.p2.w*RW*hw<.15)break}pose()};
  for(const s of[-1,1]){ruban(s*1.004,.012,'#6F5F5A',()=>1);ruban(s*1.05,.036,'#EBD9C8',()=>1);ruban(s*1.09,.006,'#B79F8E',()=>1);ruban(s*.33,.0125,'rgba(252,243,232,.92)',i=>i%6<3)}
  {const v=g.createLinearGradient(0,hz-H*.1,0,hz+H*.13);v.addColorStop(0,'rgba(255,229,203,0)');v.addColorStop(.42,'rgba(255,229,203,.55)');v.addColorStop(1,'rgba(255,229,203,0)');g.fillStyle=v;g.fillRect(0,hz-H*.1,W,H*.23)}
  const vis=it.filter(q=>q.z>z+120&&q.z<z+(VUE-2)*SEG&&!(q.f&&!q.vol&&q.t!=='tache'&&q.t!=='porte'));
  for(let k=Math.floor(z/1000);k*1000<z+(VUE-2)*SEG;k++)for(const s of[-1,1]){const b=k+(s>0?3:0),zz=k*1000+(s>0?400:0);vis.push({z:zz,x:s*2.42,i:'mur'+((b*3)%4+4)%4,w:1700});if(k%2===0)vis.push({z:zz+320,x:s*1.42,i:'arbre'+Math.abs(b%2),w:1500});else vis.push({z:zz+200,x:s*1.3,i:'pot1',w:400});}
  vis.sort((a,b)=>b.z-a.z);
  for(const q of vis){const s=L[Math.floor(q.z/SEG)-i0];if(!s||q.z<=z+120)continue;const u=(q.z%SEG)/SEG,cc=s.c1+(s.c2-s.c1)*u,wx=(q.t?(q.l===undefined?0:LX[q.l]):q.x)*RW-cc,p=P3(wx,hil(q.z),q.z-z,x*RW,cy);if(p.y>s.clip+H*.6)continue;const loin=(q.z-z)/(VUE*SEG);g.globalAlpha=Math.min(1,(1-loin)*5);
   const im=(n,w,ox=0)=>{const i=I[n],ww=w*p.w;if(ww<2||p.x-ww>W||p.x+ww<0)return;const h=ww*i.height/i.width;g.save();if(q.z-z>SEG*5){g.beginPath();g.rect(0,0,W,Math.max(0,s.clip+4));g.clip()}g.drawImage(i._m&&ww<i.width*.3?i._m:i,p.x+ox*p.w-ww/2,p.y-h,ww,h);g.restore()};
   const ombre=r=>{g.fillStyle='rgba(30,20,35,.28)';g.beginPath();g.ellipse(p.x,p.y,r*p.w,r*.14*p.w,0,0,7);g.fill()};
   if(q.i)im(q.i,q.w);
   else if(q.vol){const t=q.vol.t,n=q.t==='auto'?q.im:'cone',i=I[n],ww=(q.t==='auto'?1060:340)*p.w,h=ww*i.height/i.width;g.save();g.globalAlpha=borne((1.35-t)*4,0,1);g.translate(p.x+q.vol.s*t*1500*p.w,p.y-h/2-Math.sin(Math.min(1,t)*Math.PI)*1500*p.w);g.rotate(q.vol.s*t*(q.t==='auto'?2.2:8));g.drawImage(i,-ww/2,-h/2,ww,h);g.restore()}
   else if(q.t==='roul'){const i=I.rouleaux,w=470*p.w,h=w*i.height/i.width,y=p.y-(150+Math.sin(performance.now()/260+q.z)*26)*p.w-h/2;ombre(210);g.save();g.translate(p.x,y);if(w>14){const l=g.createRadialGradient(0,0,w*.1,0,0,w*.78);l.addColorStop(0,'rgba(255,244,214,.75)');l.addColorStop(1,'rgba(255,244,214,0)');g.fillStyle=l;g.beginPath();g.ellipse(0,0,w*.78,w*.55,0,0,7);g.fill()}g.rotate(-.1);g.drawImage(i,-w/2,-h/2,w,h);g.restore()}
   else if(q.t==='cone'){ombre(200);im('cone',340)}else if(q.t==='tache'){const w=900*p.w,i=I.tache;g.drawImage(i,p.x-w/2,p.y-w*.2,w,w*.3)}else if(q.t==='auto'){ombre(540);im(q.im,1060)}
   else if(q.t==='porte'){if(q.f)g.globalAlpha*=borne(1-(z+PX-q.z)/900,0,1);const w=RW*p.w,i=I.portique,ph=w*i.height/i.width;for(const k of[0,1]){const X=p.x+(k-1)*w;g.drawImage(i,X,p.y-ph,w,ph);texte(q.q.r[k],X+w*.496,p.y-ph*.876,w*.8,w*.15,C.ink,0,q.q.r[k].length>12?2:1)}}
   else if(q.t==='arrivee'){const w=1500*p.w,h=w*I.panneau.height/I.panneau.width;ombre(800);g.drawImage(I.panneau,p.x-w/2,p.y-h,w,h);affiche(p.x-w*.365,p.y-h*.905,w*.73*.99,bon)}
  }g.globalAlpha=1;
  const hs=Math.min(W*.39,H*.52),pose=penche>.13?'scooter_d':penche<-.13?'scooter_g':'scooter',i=I[pose],ks=hs/440,w=i.width*ks,h=i.height*ks,ax={scooter:.5,scooter_g:.74,scooter_d:.3}[pose],bx=W/2,by=H*.985+(CALME?0:Math.sin(performance.now()/60)*Math.min(1.5,v/9000));g.fillStyle='rgba(30,20,35,.35)';g.beginPath();g.ellipse(bx,by-4,hs*.19,hs*.035,0,0,7);g.fill();g.save();g.translate(bx,by);g.rotate(pose==='scooter'?penche*.22:penche*.05);g.drawImage(i,-w*ax,-h,w,h);g.restore();
  /* affiche en construction */const pw=Math.min(110,W*.13),ph=pw*I.panneau.height/I.panneau.width;g.drawImage(I.panneau,12,12,pw,ph);affiche(12+pw*.14,12+ph*.095,pw*.72,bon);}
}
/* ==================== 2. COMMENTAIRES ==================== */
function commentaires(){const F=file(OPT.qs||CONTENU.commentaires.q);let a=-Math.PI/2,b=[],tir=null,t=0,rec=0,etat='joue',ecl=null,ordre=0;
 const cx=()=>W/2,cyy=()=>H*.98,mh=()=>Math.min(W*.95,H)*.42,etroit=()=>W<680,lb=()=>etroit()?Math.min(W*.66,300):Math.min(W*.29,400),pos=o=>etroit()?[W/2+(o.k-1)*W*.13+Math.sin(t*.9+o.p)*W*.04,haut()+34+(H*.62-haut())/2*o.k*.98+Math.sin(t*1.3+o.p)*5]:[W*(.18+.32*o.k)+Math.sin(t*.8+o.p)*W*.018,haut()+H*(o.k===1?.13:.24)+Math.sin(t*1.2+o.p)*H*.035];
 const debut=()=>{etat='joue';tir=null;question(F.q.t);b=F.q.r.map((m,i)=>({m,i,k:i,p:i*2.1,n:-i*.18}))};
 const vise=(x,y)=>{a=borne(Math.atan2(Math.min(y,cyy()-20)-cyy(),x-cx()),-2.9,-.24)},feu=()=>{if(etat==='joue'&&!tir){rec=1;const r=mh()*.95;tir={x:cx()+Math.cos(a)*r,y:cyy()+Math.sin(a)*r,vx:Math.cos(a)*H*1.7,vy:Math.sin(a)*H*1.7,l:0}}};
 debut();
 return{clic(x,y){vise(x,y);if(tir||etat!=='joue')return;feu();const c=b.find(o=>{const[X,Y]=pos(o);return Math.abs(x-X)<lb()/2&&Math.abs(y-Y)<lb()*.17});if(c&&tir){tir.c=c;const[X,Y]=pos(c),q=Math.atan2(Y-tir.y,X-tir.x);tir.vx=Math.cos(q)*H*1.7;tir.vy=Math.sin(q)*H*1.7}},bouge:vise,touche(k){if(k===' '||k==='Enter'||k==='ArrowUp')feu()},
 maj(d){t+=d;rec=Math.max(0,rec-d*4);for(const o of b)o.n=Math.min(1,o.n+d*2.6);const k=(T.ArrowRight?1:0)-(T.ArrowLeft?1:0);if(k)a=borne(a+k*1.5*d,-2.9,-.24);if(ecl&&(ecl.t+=d)>.9)ecl=null;
  if(tir){tir.x+=tir.vx*d;tir.y+=tir.vy*d;tir.l+=d;if(tir.x<0||tir.x>W)tir.vx*=-1;tir.x=borne(tir.x,0,W);if(tir.y<-40){tir=null;return}
   for(const o of b){if(tir.c&&tir.c!==o)continue;const[X,Y]=pos(o),w=lb(),h=w*.32;if(o.n>.6&&Math.abs(X-tir.x)<w/2+8&&Math.abs(Y-tir.y)<h/2+12){const q=F.q,ok=o.i===q.ok,der=F.rep(ok);ecl={x:X,y:Y,t:0,ok};tir=null;b=ok?[]:b.filter(z=>z!==o);etat='fin';const moi=J;if(ok){fete(X,Y,46);pop('Bien vu !',1);question(q.e);setTimeout(()=>J===moi&&(der?bilan(F):debut()),1900)}else{secoue();setTimeout(()=>J===moi&&dire('Pas encore',q.e,'Continuer',()=>der?bilan(F):debut()),500)}return}}}},
 dessin(){fond('bureau',.8);
  for(const o of b){if(o.n<=0)continue;const[X,Y]=pos(o),e=1.12*sort(o.n)-.12*Math.min(1,o.n),w=lb()*e,h=w*I.bulle.height/I.bulle.width;g.save();g.shadowColor='rgba(80,40,30,.22)';g.shadowBlur=14;g.shadowOffsetY=6;img('bulle',X-w/2,Y-h/2,w,h);g.restore();if(o.n>.5)texte(o.m,X,Y-h*.05,w*.86,Math.min(24,w*.085))}
  if(etat==='joue'&&!tir){g.strokeStyle=C.terra;g.globalAlpha=.55;g.lineWidth=4;g.lineCap='round';g.setLineDash([2,16]);g.beginPath();const r=mh()*1.02;g.moveTo(cx()+Math.cos(a)*r,cyy()+Math.sin(a)*r);g.lineTo(cx()+Math.cos(a)*H*.8,cyy()+Math.sin(a)*H*.8);g.stroke();g.setLineDash([]);g.globalAlpha=1}
  if(tir){const an=Math.atan2(tir.vy,tir.vx);const ww=Math.min(130,54+tir.l*190);g.save();g.translate(tir.x,tir.y);g.rotate(an+Math.PI/2);img('onde',-ww/2,-ww*.27,ww);g.restore()}
  const m=I.megaphone,h=mh()*(1+(CALME?0:rec*.05)),w=h*m.width/m.height;g.save();g.translate(cx()-Math.cos(a)*rec*12,cyy()-Math.sin(a)*rec*12);g.rotate(a+Math.PI/2);g.drawImage(m,-w/2,-h*.95,w,h);g.restore();
  if(ecl){const u=ecl.t/.9,bw=lb()*(1+u*.18);g.globalAlpha=1-u*u;img('eclate',ecl.x-bw/2,ecl.y-bw*.2+u*u*H*.08,bw);g.globalAlpha=1}
  if(ecl&&ecl.ok){const u=ecl.t/.9,ww=lb()*(.7+u*.9);g.globalAlpha=1-u*u;img('confettis',ecl.x-ww/2,ecl.y-ww*.27,ww);g.globalAlpha=1}}};
}
/* ==================== 3. IMPRIMERIE ==================== */
function imprimerie(){const F=file(OPT.qs||CONTENU.imprimerie.q);let x=-.4,etat='entre',t=0,choix=null,def=0,mx=-1,my=0;const tas=[0,0];
 const debut=()=>{etat='entre';x=-.32;t=0;choix=null;question(F.q.n)};let q=F.q;
 const tampon=k=>{if(etat!=='choix')return;choix=k;etat='tampon';t=0};
 const zone=k=>{const w=Math.min(W*.21,H*.27),h=w*1.27;return{x:k?W-w-W*.04:W*.04,y:H-h-H*.1,w,h}};
 debut();question(F.q.n);
 return{clic(px,py){for(const k of[0,1]){const z=zone(k);if(px>z.x-14&&px<z.x+z.w+14&&py>z.y-14)tampon(k)}},bouge(X,Y){mx=X;my=Y},touche(k){if(k==='ArrowLeft')tampon(0);if(k==='ArrowRight')tampon(1)},
 maj(d){t+=d;q=F.q||q;if(etat==='entre'){x+=(.5-x)*Math.min(1,d*3.4);def+=d*(.5-x)*2;if(x>.495){x=.5;etat='choix'}}
  else if(etat==='tampon'&&t>.42&&!this.fait){this.fait=1;secoue();const ok=choix===q.ok;this.r={ok,q,der:F.rep(ok)};if(ok){fete(W/2,H*.45,34);pop('Exact !',1)}question(q.e);const moi=J;if(!ok)setTimeout(()=>J===moi&&dire('Pas encore',q.e,'Continuer',()=>{etat='sort';t=0}),700)}
  else if(etat==='tampon'&&this.fait&&this.r.ok&&t>2.1){etat='sort';t=0}
  else if(etat==='sort'){const s=this.r.q.ok?1:-1;x+=s*d*(.5+t*1.6);def+=d*s;if(x>1.35||x<-.35){tas[this.r.q.ok]++;this.fait=0;if(this.r.der){etat='fini';bilan(F)}else{q=F.q;debut()}}}},
 dessin(){const f=fond('atelier',.35),ty=f.y+f.h*.555;
  /* mouvement du tapis */g.save();g.beginPath();g.rect(0,f.y+f.h*.49,W,f.h*.12);g.clip();g.strokeStyle='rgba(255,255,255,.09)';g.lineWidth=5;for(let i=-1;i<16;i++){const X=((i*W/12+def*W*.5)%(W*1.25))-W*.1;g.beginPath();g.moveTo(X+18,f.y+f.h*.49);g.lineTo(X,f.y+f.h*.61);g.stroke()}g.restore();
  for(const k of[0,1]){const n=k?'pile':'froisse',w=Math.min(W*.2,H*.27),h=w*I[n].height/I[n].width;for(let i=0;i<tas[k];i++)img(n,k?W-w-(W>680?W*.19:W*.03)-i*3:(W>680?W*.19:W*.03)+i*w*.1,ty-h*.72-i*h*(k?.1:.2),w)}
  if(etat!=='fini'){const Q=this.r&&this.fait?this.r.q:q,h=Math.min(H*.58,W*.8),w=h*.718,X=x*W-w/2,Y=Math.max(haut()+4,ty-h*.74);g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=18;g.shadowOffsetY=8;img('feuille',X,Y,w,h);g.restore();
   const m=w*.14,aw=w-m*2,ax=X+m,ay=Y+h*.07,ah=aw*1.4*.92;const o={pixel:Q.d==='pixel',bord:Q.d==='bord',etire:Q.d==='etire',p:Q.p};
   if(Q.d==='libre'){g.fillStyle='#A83526';g.fillRect(ax,ay,aw,aw*1.4);texte(Q.rep,ax+aw/2,ay+aw*.7,aw*.84,aw*.17,'#fff',1,4)}else if(Q.d==='coupe'){g.fillStyle=C.corail;g.fillRect(ax-9,ay-9,aw+18,aw*1.4+18);affiche(ax,ay,aw,3,o);g.strokeStyle=C.ink;g.lineWidth=2;for(const[a,b,c,d2]of[[ax,ay,-1,-1],[ax+aw,ay,1,-1],[ax,ay+aw*1.4,-1,1],[ax+aw,ay+aw*1.4,1,1]]){g.beginPath();g.moveTo(a+c*12,b);g.lineTo(a+c*28,b);g.moveTo(a,b+d2*12);g.lineTo(a,b+d2*28);g.stroke()}g.setLineDash([6,5]);g.strokeRect(ax,ay,aw,aw*1.4);g.setLineDash([])}else affiche(ax,ay,aw,3,o);
   if(Q.d==='cmjn'){const cw=aw*.62;img('cmjn',ax+(aw-cw)/2,ay+aw*1.4+h*.008,cw)}
   if(this.fait&&this.r){const k=this.r.q.ok,s=w*.62*(1+Math.max(0,.62-t)*2);g.save();g.translate(X+w/2,Y+h*.45);g.rotate(-.12);g.globalAlpha=.94;const n=choix?'m_ok':'m_non';img(n,-s/2,-s/2,s);g.restore();g.globalAlpha=1}}
  /* effet du tampon, puis loupe : l'élève survole la feuille pour regarder de près */
  if(etat==='tampon'&&t>.4&&t<.85&&!CALME){const u=(t-.4)/.45,s=Math.min(W,H)*(.4+u*.35);g.globalAlpha=1-u;img('impact',W/2-s/2,H*.45-s/2,s);g.globalAlpha=1}
  if(etat==='choix'){const h=Math.min(H*.58,W*.8),w=h*.718,Y=Math.max(haut()+4,ty-h*.74);if(mx>W/2-w/2&&mx<W/2+w/2&&my>Y&&my<Y+h){const R=Math.min(80,w*.27),Z=2,l=I.loupe,lw=R*2.72*l.width/l.width;g.save();g.beginPath();g.arc(mx,my,R,0,7);g.clip();const a=R/Z;g.drawImage(cv,(mx-a)*DPR,(my-a)*DPR,2*a*DPR,2*a*DPR,mx-R,my-R,2*R,2*R);g.restore();const k=R*2/(l.width*.555);g.drawImage(l,mx-l.width*k*.318,my-l.height*k*.361,l.width*k,l.height*k)}}
  for(const k of[0,1]){const z=zone(k),n=k?'t_ok':'t_non';let X=z.x,Y=z.y,r=0;if(etat==='tampon'&&choix===k&&t<.85){const u=t<.42?sort(t/.42):1-sort((t-.42)/.43);X+=(W/2-z.w/2-X)*u;Y+=(H*.34-Y)*u-(t<.42?Math.sin(u*Math.PI)*H*.1:0);r=(k?-1:1)*.1*u}
   g.globalAlpha=etat==='choix'||etat==='tampon'?1:.75;g.save();g.translate(X+z.w/2,Y+z.h/2);g.rotate(r);g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=16;g.shadowOffsetY=8;img(n,-z.w/2,-z.h/2,z.w);g.restore();g.globalAlpha=1;
   const bw=Math.max(z.w*1.05,112),by=H-H*.075;g.fillStyle=k?C.vert:C.terra;g.beginPath();g.roundRect(z.x+z.w/2-bw/2,by-17,bw,34,17);g.fill();texte(OPT.qs?(k?'Vrai ▶':'◀ Faux'):k?'Bon à tirer ▶':'◀ À refaire',z.x+z.w/2,by,bw-16,15,'#fff',0,1)}}};
}
/* ---------- Lancement ---------- */
/* ==================== L'ŒIL DU DA : une erreur par affiche ==================== */
function correcteur(){const L=CONTENU.correcteur.q,ROUGE='#A83526',CH=[ROUGE,C.vert,C.creme,C.ink];let k=0,bon=0,faute=0,rate=0,etat='joue',t=0,mx=-1,my=0,sel=-1,dep=1;
 score(0,L.length);const F={t:L.length,get bon(){return bon},get faute(){return faute}};
 const Z=[[.05,.04,.9,.21],[.05,.27,.9,.36],[.5,.63,.45,.12],[.05,.77,.9,.09],[.2,.88,.6,.1]],OK=['L’accroche se lit bien.','La photo est belle.','Le prix est clair.','Les infos sont lisibles.','Le logo est bien placé.'];
 const pw=()=>Math.min(W*.78,(H-haut()-34)/1.4),cadre=()=>{const w=pw(),h=w*1.4;return{x:W/2-w/2+(CALME?0:dep*W*1.2),y:haut()+Math.max(12,(H-haut()-h)/2),w,h}};
 const debut=()=>{etat='joue';rate=0;sel=-1;dep=1;t=0;question('Affiche '+(k+1)+' : où est l’erreur ?')};
 const choisir=z=>{if(etat!=='joue'||dep>.05)return;const q=L[k];if(z===q.z){etat='vu';t=0;bon++;score(bon,L.length);gagne(rate?50:100);OPT.rep&&OPT.rep(k,true,q);pop('Bien vu !',1);fete(W/2,H*.45,40);question(q.e);sel=z;const moi=J;setTimeout(()=>{if(J!==moi)return;k++;if(k>=L.length)bilan(F);else debut()},2300)}
  else{if(!rate){faute++;OPT.rep&&OPT.rep(k,false,q)}rate++;secoue();gagne(-10);question(OK[z]+' Cherche ailleurs.')}};
 debut();
 return{clic(x,y){mx=x;my=y;const c=cadre(),i=Z.findIndex(z=>x>c.x+z[0]*c.w&&x<c.x+(z[0]+z[2])*c.w&&y>c.y+z[1]*c.h&&y<c.y+(z[1]+z[3])*c.h);if(i>=0)choisir(i)},bouge(x,y){mx=x;my=y},touche(e){if(e==='ArrowRight'||e==='ArrowDown')sel=(sel+1)%5;if(e==='ArrowLeft'||e==='ArrowUp')sel=(sel+9)%5;if((e==='Enter'||e===' ')&&sel>=0)choisir(sel)},
 maj(d){t+=d;const but=etat==='vu'&&t>1.8?-1:0;dep+=(but-dep)*Math.min(1,d*7);if(Math.abs(dep-but)<.004)dep=but},
 dessin(){fond('rue',.35);g.fillStyle='rgba(25,25,27,.28)';g.fillRect(0,0,W,H);const c=cadre(),q=L[Math.min(k,L.length-1)],f=q.f,{x,y,w,h}=c;
  g.fillStyle=C.vert;g.beginPath();g.roundRect(x-12,y-12,w+24,h+24,12);g.fill();g.fillStyle=ROUGE;g.fillRect(x,y,w,h);
  if(f==='police'){g.font=`400 ${w*.098}px Pacifico,"Segoe Script","Brush Script MT",cursive`;g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('CROQUE LE FEU',x+w/2,y+h*.145,w*.86)}else texte('Croque le feu',x+w/2,y+h*.145,w*.9,w*.17,'#fff',1,1);
  const P=I.p_burger,pl=f==='petit'?w*.2:w*.82,ph=pl*P.height/P.width;g.drawImage(P,x+w/2-pl/2,y+h*.45-ph/2,pl,ph);
  g.fillStyle=f==='bleu'?'#2F6FED':C.vert;g.beginPath();g.roundRect(x+w*.54,y+h*.65,w*.39,h*.09,w*.05);g.fill();texte('8,90 €',x+w*.735,y+h*.697,w*.34,w*.1,'#fff',0,1);
  if(f==='trois'){const T=[['12 rue','400 '+w*.072+'px Georgia,serif',.2],['Nationale','400 '+w*.07+'px Pacifico,cursive',.49],['7 j / 7','900 '+w*.066+'px "Courier New",monospace',.8]];g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';for(const[a,b,p]of T){g.font=b;g.fillText(a,x+w*p,y+h*.815)}}else texte('12 rue Nationale · 7 j / 7',x+w/2,y+h*.815,w*.88,w*.066,f==='fade'?'#C04A39':'#fff',0,1);
  g.fillStyle=C.creme;g.beginPath();g.roundRect(x+w*.24,y+h*.895,w*.52,h*.075,w*.03);g.fill();texte('BURGER BRAISE',x+w/2,y+h*.934,w*.46,w*.058,C.ink,0,1);
  if(sel>=0){const z=Z[sel];g.strokeStyle=etat==='vu'?C.menthe:'#fff';g.lineWidth=5;g.setLineDash(etat==='vu'?[]:[8,8]);g.beginPath();g.roundRect(x+z[0]*w,y+z[1]*h,z[2]*w,z[3]*h,12);g.stroke();g.setLineDash([])}
  /* la charte, pour comparer */const r=Math.min(20,W*.03),cx=W>760?W*.12:26,cy=W>760?H*.3:H*.32;g.fillStyle='rgba(255,255,255,.94)';g.beginPath();g.roundRect(cx-r-12,cy-r*2.8,r*2+24,r*2.7*4+r*1.7,14);g.fill();texte('Charte',cx,cy-r*1.8,r*2.6,r*.8,C.ink,0,1);CH.forEach((a,i)=>{g.fillStyle=a;g.beginPath();g.arc(cx,cy+i*r*2.6,r,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=1;g.stroke()});
  if(etat==='joue'&&mx>x-20&&mx<x+w+20&&my>y&&my<y+h){const R=Math.min(76,w*.24),a=R/1.7,l=I.loupe,kk=R*2/(l.width*.555);g.save();g.beginPath();g.arc(mx,my,R,0,7);g.clip();g.drawImage(cv,(mx-a)*DPR,(my-a)*DPR,2*a*DPR,2*a*DPR,mx-R,my-R,2*R,2*R);g.restore();g.drawImage(l,mx-l.width*kk*.318,my-l.height*kk*.361,l.width*kk,l.height*kk)}}};
}
const FAB={livraison,commentaires,imprimerie,correcteur};
function lancer(n,direct){nom=n;FX=[];PTS=vuPts=0;$('#mj-points b').textContent=0;$('#mj-jeu').classList.toggle('route',n==='livraison');for(const k in T)T[k]=0;document.documentElement.style.overflow='hidden';$('#mj-jeu').hidden=false;$('#mj-aide').textContent=matchMedia('(pointer:coarse)').matches?CONTENU[n].doigt:CONTENU[n].aide;$('#mj-nom').textContent=CONTENU[n].titre;taille();J=FAB[n]();if(direct){pause=false;$('#mj-msg').hidden=true}else dire(CONTENU[n].titre,OPT.but||CONTENU[n].but,'Jouer')}
function fermer(){J=null;pause=true;document.documentElement.style.overflow='';$('#mj-jeu').hidden=true;$('#mj-msg').hidden=true;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
$('#mj-retour').onclick=()=>{fermer();OPT.quitte&&OPT.quitte()};
$('#mj-plein').onclick=()=>{const e=document.documentElement;document.fullscreenElement?document.exitFullscreen():e.requestFullscreen&&e.requestFullscreen().catch(()=>{})};if(!document.documentElement.requestFullscreen)$('#mj-plein').hidden=true;
addEventListener('keydown',e=>{if(pause||!J||(e.target.closest&&e.target.closest('button')))return;if(/^Arrow|^ $|^Enter$/.test(e.key)){e.preventDefault();T[e.key]=1;if(!e.repeat)J.touche(e.key)}});addEventListener('keyup',e=>{T[e.key]=0});addEventListener('blur',()=>{for(const k in T)T[k]=0});
const xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};cv.addEventListener('pointerdown',e=>{if(!pause&&J){J.clic(...xy(e));cv.focus({preventScroll:true})}});cv.addEventListener('pointermove',e=>{if(!pause&&J&&J.bouge)J.bouge(...xy(e))});
function boucle(n){const d=Math.min(.05,(n-last)/1000||0);last=n;if(J){/* poste lent : image plus légère */lent+=d>.034?1:-1;if(lent<0)lent=0;if(lent>50&&qualite>.6){qualite=Math.max(.6,Math.min(qualite,DPR)-.3);lent=0;taille()}
  g.setTransform(DPR,0,0,DPR,0,0);if(!pause)J.maj(d);if(vuPts!==PTS){vuPts+=Math.sign(PTS-vuPts)*Math.min(Math.abs(PTS-vuPts),Math.ceil(d*240));$('#mj-points b').textContent=vuPts}if(J){J.dessin();FX=FX.filter(p=>(p.v-=d)>0);for(const p of FX){p.vy+=760*d;p.x+=p.vx*d;p.y+=p.vy*d;p.r+=d*7;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.globalAlpha=Math.min(1,p.v*2.5);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore()}g.globalAlpha=1}}requestAnimationFrame(boucle)}
let n=0;const src=k=>(window.IMGS&&window.IMGS[k])||`jeux4/${k}.webp`;
if(document.fonts)['400 20px "DM Serif Display"','800 20px Manrope','400 20px Pacifico'].forEach(f=>document.fonts.load(f).catch(()=>{}));
let pret=null;const charger=()=>pret||(pret=Promise.all(NOMS.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{I[k]=i;const m=document.createElement('canvas');m.width=Math.max(1,i.width>>2);m.height=Math.max(1,i.height>>2);const x=m.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,m.width,m.height);i._m=m;r()};i.onerror=()=>r();i.src=src(k)}))));
const ro=new ResizeObserver(taille);ro.observe($('#mj-scene'));requestAnimationFrame(boucle);
return{charger,jouer(n,o){OPT=o||{};return charger().then(()=>{if(NOMS.some(k=>!I[k])){OPT.erreur&&OPT.erreur();return}lancer(n)})}};
})();
