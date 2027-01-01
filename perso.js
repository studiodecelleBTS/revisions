/* ---------- Mon perso : la mascotte à pousse, elle grandit avec les étapes finies ----------
   Images (dossier mascotte/, toutes alignées) : <pièce>-c.webp = zone grise à colorer, <pièce>-f.webp = contour et détails.
   Pour ajouter une pièce : ses 2 images, puis une ligne dans PIECES. Une pièce gagnée reste gagnée (S.av.lk). */
const PERSO=A=>{const{$,$$,UNITS,save,toast,calme,vibre,show}=A;
const CORPS=[['Corail','#E0876A'],['Sauge','#8FA98B'],['Moutarde','#E0A93B'],['Vieux rose','#D99A9A'],['Brun','#8A5A44'],['Lilas','#A79BC4'],['Bleu','#8DB4CC'],['Sable','#EBCFAE']],
COUL=[['Blanc','#FFFFFF'],['Gris','#A9A9AD'],['Noir','#3B3B3F'],['Beige','#E3CFB4'],['Brun','#8A5A44'],['Terracotta','#B43B2C'],['Corail','#E0876A'],['Moutarde','#E0A93B'],['Menthe','#CFECE5'],['Sauge','#8FA98B'],['Vert','#124942'],['Ciel','#9CC4DE'],['Jean','#4F6F96'],['Marine','#2B3A55'],['Lilas','#A79BC4'],['Rose','#E3A1AC']],
DENIM=[11,12,13,2,1,0],
/* [image, catégorie, nom, année, étapes finies cette année-là, couleur de départ] */
PIECES=[['tshirt','haut','Tee-shirt',1,0,0],['tshirt_raye','haut','Rayé',1,0,0],['sweat_capuche','haut','Capuche',1,0,5],['debardeur','haut','Débardeur',1,0,11],['tshirt_oversize','haut','Oversize',1,2,10],['polo','haut','Polo',1,5,9],['sweat_col_rond','haut','Sweat',1,8,7],['chemise','haut','Chemise',1,13,11],['pull_maille','haut','Pull torsadé',1,20,3],['col_roule','haut','Col roulé',1,28,14],['gilet','haut','Gilet',2,4,9],
['pantalon','bas','Pantalon',1,0,10],['jean_droit','bas','Jean',1,0,12],['short','bas','Short',1,0,5],['jupe_courte','bas','Jupe',1,0,7],['jogging','bas','Jogging',1,4,1],['jean_large','bas','Jean large',1,10,11],['chino','bas','Chino',1,16,3],['jupe_longue','bas','Jupe longue',1,24,10],
['baskets','pied','Baskets',1,0,0],['baskets_toile','pied','En toile',1,0,5],['baskets_montantes','pied','Montantes',1,6,2],['sandales','pied','Sandales',1,15,4],['chaussons','pied','Chaussons',1,22,15],['bottines','pied','Bottines',2,8,4],
['casquette','tete','Casquette',1,0,10],['bonnet','tete','Bonnet',1,1,5],
['lunettes_rondes','yeux','Rondes',1,0,0],['lunettes_rectangulaires','yeux','Carrées',1,9,2],
['sac_a_dos','sac','Sac à dos',1,18,5],['ceinture','cein','Ceinture',1,26,4]],
NIV=[['Le Galet',1,0],['Le Curieux',1,3],['Le Créatif',1,12],['Le Stratège',1,30],['La Légende',2,15]],TAILLE=[.74,.84,.94,1.02,1.06],
LIBRE=['tete','yeux','sac','cein'],P=id=>PIECES.find(p=>p[0]===id),DE=c=>PIECES.filter(p=>p[1]===c);
const neuve=y=>({m:1,c:0,k:0,w:{haut:['tshirt',0],bas:['pantalon',10],pied:['baskets',0]},y:y||1,lk:[]});
const S=()=>A.S,av=()=>{const a=S().av;if(a&&!a.m){S().av=neuve(a.y);save()}return S().av},fait=(u,i)=>!!S().lessons[u.id+'-'+i],
etapes=y=>UNITS.filter(u=>u.year===y).reduce((n,u)=>n+u.lessons.filter((l,i)=>fait(u,i)).length,0),
an=()=>(av()&&av().y)||S().year||1,
ouvert=(y,n)=>an()===2&&y===1||etapes(y)>=n&&(y===1||an()===2),
niveau=()=>{let k=0;NIV.forEach(([,y,n],i)=>{if(ouvert(y,n))k=i});return k},
gagnees=()=>{const s=new Set((av()&&av().lk)||[]);PIECES.forEach(p=>{if(ouvert(p[3],p[4]))s.add(p[0])});return s},
manque=p=>p[3]===2&&an()===1?'En 2e année':(k=>k+' étape'+(k>1?'s':''))(Math.max(1,p[4]-etapes(p[3])));
/* --- dessin : on colore chaque zone grise, puis on empile --- */
const IM=new Map(),OUT=new Map();
const charge=n=>{if(!IM.has(n))IM.set(n,new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{IM.delete(n);ko()};i.src='mascotte/'+n+'.webp'}));return IM.get(n)};
function teinte(n,h){const k=n+h;if(!OUT.has(k)){if(OUT.size>60)OUT.delete(OUT.keys().next().value);OUT.set(k,charge(n).then(i=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);const D=x.getImageData(0,0,c.width,c.height),d=D.data,C=[1,3,5].map(j=>parseInt(h.slice(j,j+2),16)/237);
 for(let j=0;j<d.length;j+=4){if(!d[j+3])continue;d[j]=Math.min(237,d[j])*C[0];d[j+1]=Math.min(237,d[j+1])*C[1];d[j+2]=Math.min(237,d[j+2])*C[2]}x.putImageData(D,0,0);return c}).catch(e=>{OUT.delete(k);throw e}))}return OUT.get(k)}
/* v = {c,k,w,n (niveau),e (expression),r (cadrage x,y,l,h sur 1024),z (largeur)} */
function calques(v){const L=[],w=v.w,g=(n,q)=>{L.push(teinte(n+'-c',COUL[q][1]),charge(n+'-f'))},s=w.sac;
 if(s)g(s[0]+'_dos',s[1]);L.push(teinte('corps-c',CORPS[v.c][1]),charge('corps-f'),charge('joues'),charge('visage-'+(v.e||v.n+1)));if(v.k&&v.n&&v.e!=='ok')L.push(charge('cils'));
 ['bas','pied','haut','cein'].forEach(k=>{if(w[k])g(...w[k])});if(s)g(s[0]+'_bretelles',s[1]);if(!w.tete)L.push(charge('pousse-'+(v.n+1)));if(w.yeux)g(...w.yeux);if(w.tete)g(...w.tete);return Promise.all(L)}
/* remplit tous les <canvas data-pp='…'> d'un bloc */
function peins(R){R.querySelectorAll('canvas[data-pp]').forEach(async c=>{const t=c.dataset.pp;try{const v=JSON.parse(t),L=await calques(v);if(c.dataset.pp!==t)return;const[x,y,l,h]=v.r,z=v.z/l,T=v.r[3]>700?TAILLE[v.n]:1;c.width=v.z;c.height=Math.round(h*z);const k=c.getContext('2d');k.imageSmoothingQuality='high';k.scale(z,z);k.translate(-x,-y);k.translate(523,921);k.scale(T,T);k.translate(-523,-921);L.forEach(i=>k.drawImage(i,0,0,1024,1024));c.classList.add('la')}catch(e){}})}
const PLEIN=[233,-44,580,978],TETE=[262,66,522,500],CADRE={haut:[258,500,530,290],bas:[310,680,426,250],pied:[326,728,394,206],tete:[262,80,522,420],yeux:[300,290,446,200],sac:[253,500,540,300],cein:[330,640,386,170]};
const toile=(o={})=>{const a=av()||neuve(),v={c:a.c,k:a.k,w:a.w,n:niveau(),r:PLEIN,z:620,...o};return`<canvas data-pp='${JSON.stringify(v)}'></canvas>`},
scene=(c='',o)=>`<div class="bul ${c} nv${(o&&o.n!=null?o.n:niveau())+1}"><i class="ray"></i><div class="pp">${toile(o)}</div></div>`;
/* --- la prochaine récompense --- */
function prochain(){const y=an(),e=etapes(y),c=[...NIV.map(n=>[n[1],n[2],n[0]]),...PIECES.map(p=>[p[3],p[4],p[2]])].filter(x=>x[0]===y),f=c.filter(x=>x[1]>e).sort((a,b)=>a[1]-b[1]);if(!f.length)return null;const de=Math.max(0,...c.map(x=>x[1]).filter(v=>v<=e));return{reste:f[0][1]-e,nom:f[0][2],pc:Math.round(100*(e-de)/(f[0][1]-de))}}
const jauge=(pc,k,n)=>`<div class="pba"><i style="width:${Math.max(6,pc)}%"></i></div><small>Encore ${k} étape${k>1?'s':''} : ${n}</small>`,
barre=()=>{const p=prochain();if(p)return jauge(p.pc,p.reste,p.nom);const v=u=>u.lessons.filter((l,i)=>fait(u,i)).length,R=UNITS.filter(u=>u.year===an()&&u.open&&u.lessons.length&&v(u)<u.lessons.length),u=R.find(v)||R[0];if(u){const n=u.lessons.length,f=v(u),o=NOMO[u.id-1];return jauge(100*f/n,n-f,o[0].toLowerCase()+o.slice(1))}return`<small>${an()===1?'La suite t’attend en 2e année.':'Tu as tout gagné. Bravo !'}</small>`};
/* --- l'accueil : en grand --- */
const FOND=['#FEDDD3','#FEDDD3','#CFECE5','#CFECE5','#FCE2AA'],fond=()=>FOND[niveau()];
/* décor de l'accueil : l'atelier, 2 détails de l'illustration du chapitre dans les cadres, son objet sur le tabouret */
const OBJ=['loupe','cible','nuancier','affiche','ordi','tel','papiers','idee','budget','camera','megaphone','balance'];
const MUR=['blush','blush','menthe','menthe','or'];
/* chaque chapitre fini laisse son objet dans l'atelier et accroche une étoile à la guirlande */
const finis=()=>UNITS.filter(u=>u.lessons.length&&u.lessons.every((l,i)=>fait(u,i))).map(u=>u.id),ETO=[[8.0,21.3],[15.6,21.8],[23.3,22.3],[30.9,22.7],[38.5,22.9],[46.2,23.0],[53.8,23.0],[61.5,22.9],[69.1,22.7],[76.7,22.3],[84.4,21.8],[92.0,21.3]],
NOMO=['La loupe','La cible','Le nuancier','L’affiche','L’ordinateur','Le téléphone','Les imprimés','L’ampoule','La tirelire','La caméra','Le mégaphone','La balance'],etoile='<svg viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.200 6.700.8-5 4.600 1.400 6.700-6-3.400-6 3.400 1.400-6.700-5-4.600 6.700-.8z"/></svg>';
function couv(ch){const n=niveau(),F=finis(),y=UNITS.find(u=>u.id===ch).year,D=UNITS.filter(u=>u.year===y).map(u=>u.id),tout=D.every(i=>F.includes(i)),sel=tout?D[D.length-1]:ch,A=D.filter(i=>F.includes(i)&&i!==sel).slice(-1),o=(k,c)=>`<img class="obj ${c}" src="perso/o-${k}.webp" alt="">`;
 return`<div class="ach m-${MUR[n]} nv${n+1}"><div class="pce" style="background-image:url(mascotte/atelier2-${MUR[n]}.webp)">${n===4?'<i class="ecla"></i>':''}<img class="mur a" src="mascotte/mur${ch}a.webp" alt=""><img class="mur b" src="mascotte/mur${ch}b.webp" alt="">${F.length?'<svg class="fil" viewBox="0 0 100 8" preserveAspectRatio="none"><path d="M0 0Q50 12 100 0"/></svg>':''}${F.map((_,i)=>`<i class="eto" style="left:${ETO[i][0]}%;top:${ETO[i][1]}%">${etoile}</i>`).join('')}<img class="oba" src="perso/o-${OBJ[sel-1]}.webp" alt="">${A.map((i,k)=>o(OBJ[i-1],'p'+k)).join('')}${n===4?o('trophee','p5'):''}<i class="omb"></i><button class="apo" aria-label="Habiller mon perso">${toile({z:780})}</button></div></div>`}
const carte=()=>av()?`<button class="anv"><b>${NIV[niveau()][0]}</b><em class="ahab"><svg viewBox="0 0 24 24"><path d="M12 8.500V7.300c1.500-.3 2.300-1.300 2.300-2.500A2.300 2.300 0 0 0 9.700 4.600M12 8.500L3 15.200c-1.300 1-.7 2.800.9 2.800h16.200c1.600 0 2.200-1.800.9-2.800z"/></svg>L’habiller</em><span class="pn">Niveau ${niveau()+1}</span>${barre()}</button>`:'<button class="anv neuf"><b>Crée ton perso</b><em class="pill">C’est parti</em><small>Il grandit à chaque étape.</small></button>';
/* --- les autres pages : sa tête en haut, un mot dans le chapitre, sa réaction aux réponses --- */
const tete=e=>toile({r:TETE,z:260,e});
function tetes(){$$('[data-tetp]').forEach(b=>{b.hidden=!av();if(av()){b.innerHTML=tete();peins(b);b.onclick=()=>ouvre()}})}
function mot(u){if(!av())return'';const n=u.lessons.length,f=u.lessons.filter((l,i)=>fait(u,i)).length,r=n-f;return`<div class="pmot"><span>${tete(r?'':'ok')}</span><p>${!r?'Chapitre fini. Bravo !':!f?'On commence ?':r===1?'Plus qu’une étape !':`Encore ${r} étapes.`}</p></div>`}
const reagit=ok=>av()?`<div class="prea ${ok?'oui':'non'}">${tete(ok?'ok':'ko')}</div>`:'';
/* --- la page --- */
let ong='haut',neuf=false,retour='';
const ONG=[['corps','Moi'],['tete','Tête'],['haut','Hauts'],['bas','Bas'],['pied','Pieds']],DANS={tete:[['tete','Chapeau'],['yeux','Lunettes']],haut:[['haut',''],['sac','Sac']],bas:[['bas',''],['cein','Ceinture']],pied:[['pied','']]};
function ouvre(o){neuf=!av();if(neuf){S().av=neuve(S().year);S().av.tmp=1}ong=o||(neuf?'corps':'haut');retour=[...$$('#app>.screen.on')].map(x=>x.id.slice(2))[0];rend();show('av')}
const past=(at,L,on)=>`<div class="pco">${L.map(([i,c])=>`<button ${at}="${i}" class="${on===i?'on':''}" aria-pressed="${on===i}" aria-label="${c[0]}" style="background:${c[1]}"></button>`).join('')}</div>`;
function rayon(c,t){const a=av(),G=gagnees(),w=a.w[c];
 return`${t?`<h3>${t}</h3>`:''}${w?past('data-q-'+c,(/^jean/.test(w[0])?DENIM:COUL.map((_,i)=>i)).map(i=>[i,COUL[i]]),w[1]):''}<div class="pra r-${c}">${LIBRE.includes(c)?`<button data-x="${c}" class="rien ${w?'':'on'}" aria-pressed="${!w}"><span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M6 18L18 6"/></svg></span><b>Aucun</b></button>`:''}${DE(c).map(p=>{const o=G.has(p[0]),on=w&&w[0]===p[0],z={...a.w,[c]:[p[0],on?w[1]:p[5]]};if(c==='cein'||c==='haut')delete z.sac;if(c==='yeux')delete z.tete;return`<button data-i="${p[0]}" ${o?'':'disabled'} class="${on?'on':''}" aria-pressed="${!!on}"><span>${toile({w:z,r:CADRE[c],z:300})}</span><b>${p[2]}</b>${o?'':`<small>${manque(p)}</small>`}</button>`}).join('')}</div>`}
function choix(){const a=av();if(ong==='corps')return`<h3>Ma couleur</h3>${past('data-c',CORPS.map((c,i)=>[i,c]),a.c)}<h3>Mes yeux</h3><div class="pan">${[['0','Simples'],['1','Avec des cils']].map(([v,t])=>`<button data-k="${v}" class="${a.k==v?'on':''}" aria-pressed="${a.k==v}">${t}</button>`).join('')}</div>${neuf?`<h3>Je suis en</h3><div class="pan">${[1,2].map(y=>`<button data-y="${y}" class="${a.y===y?'on':''}" aria-pressed="${a.y===y}">${y===1?'1re':'2e'} année</button>`).join('')}</div>`:`<h3>Mon évolution</h3><div class="pev">${NIV.map((n,i)=>{const o=i<=niveau();return`<div class="${o?'':'non'} ${i===niveau()?'on':''}"><span>${toile({n:i,z:200,w:neuve().w})}</span><b>${n[0]}</b></div>`}).join('')}</div><h3>Mes objets</h3><div class="pcol">${OBJ.map((o,i)=>{const g=finis().includes(i+1);return`<div class="${g?'':'non'}"><img src="perso/o-${o}.webp" alt=""><small>${g?NOMO[i]:'Chapitre '+(i+1)}</small></div>`}).join('')}</div>`}`;
 return DANS[ong].map(([c,t])=>rayon(c,t)).join('')}
function rend(garde){const y=scrollY,B=$('#av'),a=av();
 B.innerHTML=`<div class="phaut">${scene('vit')}<button class="psur" id="av-sur" aria-label="Tenue surprise"><svg viewBox="0 0 24 24"><path d="M3 7h3c6 0 6 10 12 10h3M3 17h3c2 0 3.300-1.100 4.400-2.700M13.600 9.700C14.700 8.100 16 7 18 7h3M18.500 4L21.500 7l-3 3M18.500 14l3 3-3 3"/></svg>Surprise</button></div><div class="pleg"><b>${neuf?'Crée ton perso':NIV[niveau()][0]}</b>${neuf?'<small>Tu pourras tout changer après.</small>':barre()}</div><div class="pon p5" role="tablist">${ONG.map(([k,t])=>`<button role="tab" aria-selected="${ong===k}" class="${ong===k?'on':''}" data-ong="${k}">${t}</button>`).join('')}</div><div class="pch">${choix()}</div>${neuf?'<button class="btn" id="av-ok">C’est moi</button>':''}`;peins(B);if(garde)scrollTo(0,y);
 const m=(k,f)=>$$('#av ['+k+']').forEach(b=>b.onclick=()=>{f(b.getAttribute(k));if(!neuf)save();rend(1)});
 m('data-ong',v=>{ong=v});m('data-c',v=>{a.c=+v});m('data-k',v=>{a.k=+v});m('data-y',v=>{a.y=+v});m('data-x',v=>{delete a.w[v]});m('data-i',v=>{const p=P(v);if(!a.w[p[1]]||a.w[p[1]][0]!==v)a.w[p[1]]=[v,p[5]];vibre(8)});
 Object.keys(CADRE).forEach(c=>m('data-q-'+c,v=>{a.w[c][1]=+v}));
 $('#av-sur').onclick=()=>{const G=gagnees(),h=l=>l[Math.random()*l.length|0];Object.keys(CADRE).forEach(c=>{const L=DE(c).filter(p=>G.has(p[0]));if(!L.length||LIBRE.includes(c)&&Math.random()<.55){if(LIBRE.includes(c))delete a.w[c];return}const p=h(L);a.w[c]=[p[0],/^jean/.test(p[0])?h(DENIM):c==='yeux'?h([0,2,11,7]):Math.random()*COUL.length|0]});vibre([10,30,10]);if(!neuf)save();rend(1)};
 if($('#av-ok'))$('#av-ok').onclick=()=>{delete a.tmp;a.lk=[...gagnees()];neuf=false;save();vibre([15,40,15]);toast('Il est à toi.');A.accueil()}}
const quitte=()=>{if(S().av&&S().av.tmp)delete S().av;neuf=false;const b={train:'train',jeux:'jeux',prof:'prof'}[retour];if(b)$(`#nav [data-s="${b}"]`).click();else A.accueil()};
/* --- fin d'une étape --- */
const photo=()=>av()?{g:gagnees(),n:niveau(),f:finis()}:null;
function gains(v){if(!v||!av())return null;const n=niveau(),L=[...gagnees()].filter(i=>!v.g.has(i));av().lk=[...gagnees()];save();return{n0:v.n,n,L,C:finis().filter(i=>!v.f.includes(i))}}
const bilan=()=>!av()?'':`<div class="prw">${scene('mini',{e:'ok'})}<div class="ptx"><small class="pn">Niveau ${niveau()+1}</small><b>${NIV[niveau()][0]}</b>${barre()}</div></div>`;
/* la transformation, en plein écran */
function fete(g){if(!g)return;const F=[];if(g.n>g.n0)F.push(['n']);g.C.forEach(i=>F.push(['o',0,i]));g.L.forEach(i=>F.push(['p',P(i)]));if(!F.length)return;$$('.pfe').forEach(x=>x.remove());let i=0;const t=document.createElement('div');t.className='pfe';t.setAttribute('role','dialog');t.setAttribute('aria-modal','true');document.body.appendChild(t);
 const ecr=()=>{const[k,p,c]=F[i],a=av(),der=i===F.length-1,w=p&&{...a.w,[p[1]]:[p[0],p[5]]};if(p&&p[1]==='yeux')delete w.tete;
  t.innerHTML=`<div class="pfi">${k==='o'?`<div class="pfo"><img src="perso/o-${OBJ[c-1]}.webp" alt=""></div>`:`<div class="bul fet nv${g.n+1}"><i class="ray"></i><div class="pp av">${toile(k==='n'?{n:g.n0}:{})}</div><div class="pp ap">${toile(k==='n'?{}:{w,e:'ok'})}</div><i class="ecl"></i></div>`}<div class="pfc" aria-hidden="true">${calme()?'':Array.from({length:26},(_,j)=>`<i style="left:${Math.random()*100}%;background:${['#B43B2C','#E0876A','#CFECE5','#D9A43B'][j%4]};animation-delay:${(.7+Math.random()*.7).toFixed(2)}s"></i>`).join('')}</div><small>${k==='n'?'Niveau '+(g.n+1):k==='o'?'Nouveau dans ton atelier':'Nouveau dans ton placard'}</small><h2>${k==='n'?NIV[g.n][0]:k==='o'?NOMO[c-1]:p[2]}</h2><button class="btn" id="pf-ok">${k!=='p'?'Super':'Le porter'}</button>${k!=='p'?'':'<button class="lien" id="pf-no">Plus tard</button>'}</div>`;peins(t);vibre([20,60,20]);
  const suite=()=>{if(der)t.remove();else{i++;ecr()}};
  $('#pf-ok').onclick=()=>{if(p){a.w=w;save();const m=$('#rw-grade .prw');if(m){m.outerHTML=bilan();peins($('#rw-grade'))}}suite()};if($('#pf-no'))$('#pf-no').onclick=suite;$('#pf-ok').focus({preventScroll:true})};
 t.onkeydown=e=>e.stopPropagation();ecr()}
/* --- sauvegarde dans le code : 20 bits (le 1er vaut 1 : mascotte). Les couleurs des vêtements n'y tiennent pas. --- */
const code=()=>{const a=av();if(!a||a.tmp)return null;const ix=c=>a.w[c]?DE(c).findIndex(p=>p[0]===a.w[c][0]):0,op=c=>a.w[c]?ix(c)+1:0;return 1<<19|(a.y===2?1:0)<<18|a.c<<15|a.k<<14|ix('haut')<<10|ix('bas')<<7|ix('pied')<<4|op('tete')<<2|op('yeux')};
const lis=n=>{if(!(n>>19&1))return neuve(n>>16&1?2:1);const a=neuve(n>>18&1?2:1),met=(c,i)=>{const p=DE(c)[i];if(p)a.w[c]=[p[0],p[5]]};a.c=n>>15&7;a.k=n>>14&1;met('haut',n>>10&15);met('bas',n>>7&7);met('pied',n>>4&7);if(n>>2&3)met('tete',(n>>2&3)-1);if(n&3)met('yeux',(n&3)-1);return a};
return{carte,couv,fond,ouvre,quitte,peins,photo,gains,bilan,fete,code,lis,tetes,mot,reagit}};
