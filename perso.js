/* ---------- Mon perso : il évolue avec les étapes finies ----------
   Images : peau dessinée en bleu, cheveux en violet, recolorés ici selon le choix de l'élève.
   Pour ajouter des looks : images perso/<perso>-<look>.webp, puis STYLES et SEUILS. Un look gagné reste gagné (S.av.lk). */
const PERSO=A=>{const{$,$$,UNITS,save,toast,calme,vibre,show}=A;
const PS=['f1','f2','f3','f4','f5','g1','g2','g3','g4','g5'],
PEAU=[[250,222,202],[241,199,167],[226,172,132],[205,146,103],[176,117,78],[142,90,60],[108,68,47],[80,50,37]],
CHEV=[['Noir',[46,34,32]],['Brun',[92,56,36]],['Châtain',[146,94,56]],['Blond',[228,188,116]],['Roux',[184,78,38]],['Gris',[176,172,170]],['Corail',[230,130,100]],['Rose',[236,150,180]],['Vert',[34,120,100]],['Bleu',[60,110,190]]],
NOMS={simple:'Simple',bureau:'Bureau chic',classe:'Grande classe',tapis:'Tapis rouge',street:'Streetwear',sport:'Sport chic',tech:'Techwear',atelier:'Artiste d’atelier',retro:'Années 70',createur:'Créateur',rock:'Rock',festival:'Festival'},
STYLES={chic:['Chic',['simple','bureau','classe','tapis']],street:['Street',['simple','street','sport','tech']],art:['Artiste',['simple','atelier','retro','createur']]},
/* niveau i ouvert après tant d'étapes : [année, étapes de cette année] */
SEUILS=[[1,0],[1,2],[1,14],[2,12]],
DECORS=[['Le bureau',1,0],['Le loft',1,5],['Le studio photo',1,22],['La rue',2,3],['Le toit',2,18],['Le podium',2,33]],
OBJ=[['loupe','Finis le chapitre 1',1],['cible','Finis le chapitre 2',2],['nuancier','Finis le chapitre 3',3],['affiche','Finis le chapitre 4',4],['ordi','Finis le chapitre 5',5],['tel','Finis le chapitre 6',6],['papiers','Finis le chapitre 7',7],['idee','Finis le chapitre 8',8],['budget','Finis le chapitre 9',9],['camera','Finis le chapitre 10',10],['megaphone','Finis le chapitre 11',11],['balance','Finis le chapitre 12',12],['plante','Finis ta 1re étape','e1'],['chat','Révise 2 semaines','s2'],['skate','Révise 4 semaines','s4'],['chien','Révise 6 semaines','s6'],['platine','Révise 8 semaines','s8'],['trophee','Finis ton année','an']],
NOBJ={loupe:'la loupe',cible:'la cible',nuancier:'le nuancier',affiche:'l’affiche',ordi:'l’ordinateur',tel:'le téléphone',papiers:'les impressions',idee:'l’ampoule',budget:'la calculatrice',camera:'la caméra',megaphone:'le mégaphone',balance:'la balance',plante:'la plante',chat:'le chat',skate:'le skate',chien:'le chien',platine:'la platine',trophee:'le trophée'};
const S=()=>A.S,av=()=>S().av,fait=(u,i)=>!!S().lessons[u.id+'-'+i],
etapes=y=>UNITS.filter(u=>u.year===y).reduce((n,u)=>n+u.lessons.filter((l,i)=>fait(u,i)).length,0),
total=y=>UNITS.filter(u=>u.year===y).reduce((n,u)=>n+u.lessons.length,0),
fini=id=>{const u=UNITS.find(x=>x.id===id);return u.lessons.every((l,i)=>fait(u,i))},
an=()=>(av()&&av().y)||S().year||1,
ouvert=(y,n)=>an()===2&&y===1||etapes(y)>=n&&(y===1||an()===2),
niveau=()=>{let k=0;SEUILS.forEach(([y,n],i)=>{if(ouvert(y,n))k=i});return k},
aObj=c=>typeof c==='number'?fini(c):c==='e1'?etapes(1)+etapes(2)>0:c==='an'?etapes(an())>=total(an()):S().weeks.length>=+c.slice(1),
looks=()=>{const n=niveau(),s=new Set(av().lk||[]);Object.values(STYLES).forEach(x=>x[1].slice(0,n+1).forEach(l=>s.add(l)));if(S().weeks.length>=3)s.add('rock');if(UNITS.filter(u=>fini(u.id)).length>=5)s.add('festival');return s},
decors=()=>DECORS.map((d,i)=>ouvert(d[1],d[2])?i:-1).filter(i=>i>=0),objets=()=>OBJ.filter(o=>aObj(o[2])).map(o=>o[0]),
lookNiv=(st,n)=>STYLES[st][1][Math.min(n,STYLES[st][1].length-1)],
porte=()=>{const a=av();return a.w||lookNiv(a.st,niveau())};
/* --- couleur : le bleu devient la peau, le violet devient les cheveux --- */
const IM=new Map(),OUT=new Map();
const charge=u=>{if(!IM.has(u))IM.set(u,new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{IM.delete(u);ko()};i.src=u}));return IM.get(u)};
function teint(img,sk,hr){const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);const D=x.getImageData(0,0,c.width,c.height),d=D.data;
 for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],g=d[i+1],b=d[i+2],M=Math.max(r,g,b),m=Math.min(r,g,b),e=M-m;if(b!==M||e<M*.18)continue;const h=240+60*(r-g)/e;if(h<=195||h>=310)continue;
  const p=Math.min(1,(e/M-.18)/.2),peau=h<242,C=peau?sk:hr,L=M/(peau?255:190),q=Math.pow(Math.min(1,L),.95),k=Math.max(0,Math.min(.25,L-1))*1.2;
  for(let j=0;j<3;j++){const v=C[j]*q;d[i+j]+=(v+(255-v)*k-d[i+j])*p}}
 x.putImageData(D,0,0);return c}
async function dessin(p,l,s,h){const k=[p,l,s,h].join();if(!OUT.has(k)){if(OUT.size>90)OUT.delete(OUT.keys().next().value);OUT.set(k,charge(`perso/${p}-${l}.webp`).then(i=>teint(i,PEAU[s],CHEV[h][1])).catch(e=>{OUT.delete(k);throw e}))}return OUT.get(k)}
/* remplit tous les <canvas data-pp="perso,look,peau,cheveux"> d'un bloc */
function peins(R){R.querySelectorAll('canvas[data-pp]').forEach(async c=>{const v=c.dataset.pp,[p,l,s,h]=v.split(',');try{const o=await dessin(p,l,+s,+h);if(c.dataset.pp!==v)return;c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0);c.classList.add('la')}catch(e){}})}
const toile=(l,p,s,h)=>{const a=av();return`<canvas data-pp="${[p||a.p,l||porte(),s??a.s,h??a.h].join()}" class="${(p||a.p)==='f3'?'as':''}"></canvas>`};
const scene=(c='',l)=>{const a=av();return`<div class="sce ${c}" style="background-image:url(perso/d${(a.d||0)+1}.webp)">${(a.o||[]).map((o,i)=>`<img class="ob b${i}" src="perso/o-${o}.webp" alt="">`).join('')}<div class="pp">${toile(l)}</div>${an()===2?'<em class="a2">2e année</em>':''}</div>`};
/* --- la prochaine récompense --- */
function prochain(){const y=an(),c=[],n=niveau(),e=etapes(y),a=av();
 if(SEUILS[n+1]&&SEUILS[n+1][0]===y)c.push([SEUILS[n+1][1],NOMS[lookNiv(a.st,n+1)],'look',lookNiv(a.st,n+1)]);DECORS.forEach((d,i)=>{if(d[1]===y&&d[2]>e)c.push([d[2],d[0],'decor',i])});
 c.sort((x,z)=>x[0]-z[0]);if(!c.length)return null;const av0=[0,...SEUILS.filter(s=>s[0]===y).map(s=>s[1]),...DECORS.filter(d=>d[1]===y).map(d=>d[2])].filter(v=>v<=e);const de=Math.max(...av0);return{reste:c[0][0]-e,nom:c[0][1],pc:Math.round(100*(e-de)/(c[0][0]-de)),t:c[0][2],k:c[0][3]}}
const barre=()=>{const p=prochain();return p?`<div class="pba"><i style="width:${Math.max(6,p.pc)}%"></i></div><small>Encore ${p.reste} étape${p.reste>1?'s':''} : ${p.nom}</small>`:`<small>${an()===1?'La suite t’attend en 2e année.':'Tu as tout gagné. Bravo !'}</small>`};
/* --- carte de l'accueil --- */
function carte(){if(!av())return`<button class="pcar neuf" data-a="perso"><span class="trio"><canvas data-pp="f5,street,5,0"></canvas><canvas data-pp="g1,classe,2,1"></canvas><canvas data-pp="f4,createur,1,4"></canvas></span><span class="ptx"><b>Crée ton perso</b><small>Il évolue à chaque étape.</small><em class="pill">C’est parti</em></span></button>`;
 return`<button class="pcar" data-a="perso">${scene('mini')}<span class="ptx"><small class="pn">Niveau ${niveau()+1}</small><b>${NOMS[porte()]}</b>${barre()}</span></button>`}
/* --- la page --- */
let ong='perso',neuf=false;
function ouvre(o){neuf=!av();if(neuf)S().av={p:'f1',s:3,h:0,st:'street',d:0,o:[],y:S().year||1,lk:[],tmp:1};ong=o||(neuf?'perso':'look');rend();show('av')}
function choix(){const a=av(),L=looks(),n=niveau();
 if(ong==='perso')return`<div class="ppl">${PS.map(p=>`<button data-p="${p}" class="${a.p===p?'on':''}" aria-pressed="${a.p===p}" aria-label="Personnage ${PS.indexOf(p)+1}">${toile('simple',p)}</button>`).join('')}</div><h3>Peau</h3><div class="pas2">${PEAU.map((c,i)=>`<button data-s="${i}" class="${a.s===i?'on':''}" aria-pressed="${a.s===i}" aria-label="Peau ${i+1}" style="background:rgb(${c})"></button>`).join('')}</div><h3>Cheveux</h3><div class="pas2">${CHEV.map((c,i)=>`<button data-h="${i}" class="${a.h===i?'on':''}" aria-pressed="${a.h===i}" aria-label="${c[0]}" style="background:rgb(${c[1]})"></button>`).join('')}</div>${neuf?`<h3>Je suis en</h3><div class="pan">${[1,2].map(y=>`<button data-y="${y}" class="${a.y===y?'on':''}" aria-pressed="${a.y===y}">${y===1?'1re':'2e'} année</button>`).join('')}</div><h3>Mon style</h3><div class="pan">${Object.keys(STYLES).map(k=>`<button data-st="${k}" class="${a.st===k?'on':''}" aria-pressed="${a.st===k}">${STYLES[k][0]}</button>`).join('')}</div>`:''}`;
 if(ong==='look')return`<div class="pan">${Object.keys(STYLES).map(k=>`<button data-st="${k}" class="${a.st===k?'on':''}" aria-pressed="${a.st===k}">${STYLES[k][0]}</button>`).join('')}</div><div class="plo">${STYLES[a.st][1].map((l,i)=>bl(l,L,SEUILS[i][0]===2&&an()===1?'En 2e année':(k=>'Encore '+k+' étape'+(k>1?'s':''))(Math.max(1,SEUILS[i][1]-etapes(SEUILS[i][0]))),'Niveau '+(i+1))).join('')}</div><h3>Bonus</h3><div class="plo">${bl('rock',L,'Révise 3 semaines','')+bl('festival',L,'Finis 5 chapitres','')}</div>`;
 if(ong==='decor'){const D=decors();return`<div class="pde">${DECORS.map((d,i)=>{const o=D.includes(i);return`<button data-d="${i}" ${o?'':'disabled'} class="${a.d===i?'on':''}" aria-pressed="${a.d===i}"><span style="background-image:url(perso/d${i+1}.webp)"></span><b>${d[0]}</b><small>${o?'Gagné':d[1]===2&&an()===1?'En 2e année':'Encore '+(d[2]-etapes(d[1]))+' étape'+(d[2]-etapes(d[1])>1?'s':'')}</small></button>`}).join('')}</div>`}
 const O=objets();return`<p class="pin">Choisis 2 objets.</p><div class="pob">${OBJ.map(([k,t])=>{const o=O.includes(k),on=a.o.includes(k);return`<button data-o="${k}" ${o?'':'disabled'} class="${on?'on':''}" aria-pressed="${on}" aria-label="${NOBJ[k]}"><img src="perso/o-${k}.webp" alt=""><small>${o?'Gagné':t}</small></button>`}).join('')}</div>`}
const bl=(l,L,t,n)=>{const o=L.has(l);return`<button data-l="${l}" ${o?'':'disabled'} class="${porte()===l?'on':''}" aria-pressed="${porte()===l}"><span>${toile(l)}</span><b>${NOMS[l]}</b><small>${o?n||'Gagné':t}</small></button>`};
function rend(garde){const a=av(),y=scrollY,B=$('#av');
 B.innerHTML=`<div class="phaut">${scene('grand')}<div class="pleg"><b>${neuf?'Crée ton perso':NOMS[porte()]}</b>${neuf?'<small>Tu pourras tout changer après.</small>':barre()}</div></div>${neuf?'':`<div class="pon" role="tablist">${[['look','Look'],['perso','Perso'],['decor','Décor'],['objets','Objets']].map(([k,t])=>`<button role="tab" aria-selected="${ong===k}" class="${ong===k?'on':''}" data-ong="${k}">${t}</button>`).join('')}</div>`}<div class="pch">${choix()}</div>${neuf?'<button class="btn" id="av-ok">C’est moi</button>':''}`;peins(B);if(garde)scrollTo(0,y);
 const m=(k,f)=>$$('#av ['+k+']').forEach(b=>b.onclick=()=>{f(b.getAttribute(k));if(!neuf)save();rend(1)});
 m('data-ong',v=>{ong=v});m('data-p',v=>{a.p=v});m('data-s',v=>{a.s=+v});m('data-h',v=>{a.h=+v});m('data-y',v=>{a.y=+v});m('data-st',v=>{a.st=v;delete a.w});m('data-l',v=>{const s=Object.keys(STYLES).find(k=>k===a.st&&STYLES[k][1].includes(v));if(s&&v===lookNiv(a.st,niveau()))delete a.w;else a.w=v});m('data-d',v=>{a.d=+v});
 m('data-o',v=>{const i=a.o.indexOf(v);if(i>=0)a.o.splice(i,1);else{if(a.o.length>1)a.o.shift();a.o.push(v)}});
 if($('#av-ok'))$('#av-ok').onclick=()=>{delete a.tmp;a.lk=[...looks()];neuf=false;save();vibre([15,40,15]);toast('Il est à toi.');A.accueil()}}
const quitte=()=>{if(av()&&av().tmp)delete S().av;neuf=false;A.accueil()};
/* --- fin d'une étape --- */
const photo=()=>av()?{l:new Set(looks()),d:new Set(decors()),o:new Set(objets()),w:porte()}:null;
function gains(av0){if(!av0||!av())return null;const w0=av0.w,L=[...looks()].filter(l=>!av0.l.has(l)),D=decors().filter(d=>!av0.d.has(d)),O=objets().filter(o=>!av0.o.has(o)),a=av();a.lk=[...looks()];
 const mien=L.find(l=>l===lookNiv(a.st,niveau()));if(mien)delete a.w;save();return{L,D,O,mien,w0}}
const bilan=g=>!av()?'':`<div class="prw">${scene('mini')}<div class="ptx"><small class="pn">Niveau ${niveau()+1}</small><b>${NOMS[porte()]}</b>${barre()}</div></div>`;
/* la transformation, en plein écran */
function fete(g){if(!g)return;const F=[];if(g.mien)F.push(['Niveau '+(niveau()+1),NOMS[g.mien],'mien']);g.L.filter(l=>(l==='rock'||l==='festival')).forEach(l=>F.push(['Look bonus',NOMS[l],'look',l]));g.D.forEach(d=>F.push(['Nouveau décor',DECORS[d][0],'decor',d]));g.O.forEach(o=>F.push(['Objet gagné',NOBJ[o][0].toUpperCase()+NOBJ[o].slice(1),'objet',o]));
 if(!F.length)return;$$('.pfe').forEach(x=>x.remove());let i=0;const t=document.createElement('div');t.className='pfe';t.setAttribute('role','dialog');t.setAttribute('aria-modal','true');document.body.appendChild(t);
 const ecr=()=>{const[s,n,k,v]=F[i];t.innerHTML=`<div class="pfi">${k==='objet'?`<div class="pfo"><img src="perso/o-${v}.webp" alt=""></div>`:k==='decor'?`<div class="sce grand" style="background-image:url(perso/d${v+1}.webp)"><div class="pp">${toile()}</div></div>`:`<div class="sce grand" style="background-image:url(perso/d${(av().d||0)+1}.webp)"><div class="pp av">${toile(k==='mien'?g.w0:porte())}</div><div class="pp ap">${toile(k==='mien'?g.mien:v)}</div><i class="ecl"></i></div>`}<div class="pfc" aria-hidden="true">${calme()?'':Array.from({length:26},(_,j)=>`<i style="left:${Math.random()*100}%;background:${['#B43B2C','#E0876A','#CFECE5','#D9A43B'][j%4]};animation-delay:${(.7+Math.random()*.7).toFixed(2)}s"></i>`).join('')}</div><small>${s}</small><h2>${n}</h2><button class="btn" id="pf-ok">${k==='mien'||i<F.length-1?'Super':'L’utiliser'}</button>${k==='mien'||i<F.length-1?'':'<button class="lien" id="pf-no">Plus tard</button>'}</div>`;peins(t);vibre([20,60,20]);
  const suite=()=>{if(++i<F.length)ecr();else t.remove()};
  $('#pf-ok').onclick=()=>{if(k!=='mien'&&i===F.length-1){const a=av();if(k==='look')a.w=v;if(k==='decor')a.d=v;if(k==='objet'&&!a.o.includes(v)){if(a.o.length>1)a.o.shift();a.o.push(v)}save();const m=$('#rw-grade .prw');if(m){m.outerHTML=bilan();peins($('#rw-grade'))}}suite()};if($('#pf-no'))$('#pf-no').onclick=suite;$('#pf-ok').focus({preventScroll:true})};
 t.onkeydown=e=>e.stopPropagation();ecr()}
/* --- sauvegarde dans le code : 17 bits --- */
const code=()=>{const a=av();if(!a||a.tmp)return null;return((a.y===2?1:0)<<16)|(PS.indexOf(a.p)<<12)|(a.s<<9)|(a.h<<5)|(Object.keys(STYLES).indexOf(a.st)<<3)|(a.d||0)};
const lis=n=>{const p=PS[n>>12&15],h=n>>5&15,st=Object.keys(STYLES)[n>>3&3];if(!p||!CHEV[h]||!st)return null;return{y:n>>16&1?2:1,p,s:n>>9&7,h,st,d:Math.min(5,n&7),o:[],lk:[]}};
return{carte,ouvre,quitte,peins,photo,gains,bilan,fete,code,lis}};
