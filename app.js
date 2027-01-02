/* Le Studio · Révisions Bloc 2 · moteur */
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY="studio_rev_v1";
// espaces insécables avant ? ! : ; » et après « : pas de signe seul en début de ligne
UNITS.forEach(u=>u.lessons.forEach(l=>l.ex.forEach(e=>["q","s","t","w"].forEach(k=>{if(typeof e[k]==="string")e[k]=e[k].replace(/ ([?!:;»€%])/g,"\u00a0$1").replace(/« /g,"«\u00a0")}))));
// icônes "objets de l'atelier" (trait), par leçon
const OBJ=[
 '<path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M8 4v16M11 9h5M11 13h5"/>', // carnet
 '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', // loupe
 '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10M15 10v10"/>', // nuancier
 '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M13 7l3 3"/>', // crayon
 '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', // appareil photo
 '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20h8M12 17v3"/>', // ordinateur
 '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 8h8M8 12h8M8 16h5"/>', // affiche
 '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h.01M8 16h2M12 16h2M16 16h.01"/>', // calculatrice
 '<path d="M3 17l14-14 4 4L7 21H3z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>', // règle
 '<path d="M12 3a4 4 0 0 0-4 4v5a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>' // micro
];
const TROPHY='<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>';
const CHECK='<path d="M5 13l4 4L19 7"/>';
const LOCK='<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>';
// le grade = le niveau du perso (perso.js) : il dépend des étapes finies, pas des XP
const level=()=>PS.rang();
const TIPS=["Relis la règle avant de passer à la suite : c'est là que ça s'imprime.","Une notion ratée revient plus tôt. C'est normal, c'est fait pour.","Plusieurs petites leçons valent mieux qu'une longue révision la veille.","Ce que tu sais expliquer à voix haute, tu le sais pour le jury.","Les mots à taper sont les plus durs : ce sont aussi ceux qui tiennent le mieux.","Quand un chapitre est validé, reviens le visiter avec un entraînement.","Pour l'oral, pense « demande, rôle, choix, bilan ». Les notions d'ici servent à justifier tes choix."];
function stampSVG(txt,color){const id="s"+Math.random().toString(36).slice(2,7);return `<svg viewBox="0 0 120 120" style="width:100%;height:100%"><defs><path id="${id}" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs><circle cx="60" cy="60" r="56" fill="none" stroke="${color}" stroke-width="2.5"/><circle cx="60" cy="60" r="34" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="3 3"/><text font-family="DM Sans,Arial" font-size="12" font-weight="700" letter-spacing="2.2" fill="${color}"><textPath href="#${id}">${txt}</textPath></text><g transform="translate(60 60)" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M-10 0l7 7L12 -9"/></g></svg>`}
const XP_OK=10, XP_LESSON=20, XP_TRAIN=15, TARNISH_DAYS=14;

// ---------- état ----------
let VU=null,S=load(); // VU : la dernière sauvegarde que cet onglet connaît
function load(){try{VU=localStorage.getItem(KEY);return lireS(VU)}catch(e){return {xp:0,lessons:{},ex:{},weeks:[],year:1}}}
// progrès enregistrés avant le passage de 9 à 6 étapes (chapitres 4 et 9)
if(!S.v2){Object.keys(GROUPES).forEach(id=>{const o={};Object.keys(S.lessons).filter(k=>k.startsWith(id+"-")).forEach(k=>{o[k.split("-")[1]]=S.lessons[k];delete S.lessons[k]});
  GROUPES[id].forEach(([t,...n],i)=>{if(n.every(k=>o[k]))S.lessons[id+"-"+i]=n.map(k=>o[k]).sort((a,b)=>b.t-a.t)[0]})});S.v2=1;save()}
function lireS(t){return Object.assign({xp:0,lessons:{},ex:{},weeks:[],year:1},JSON.parse(t||"{}"))}
/* Plusieurs onglets ouverts : avant d'écrire, on reprend ce qu'un autre onglet a enregistré entre-temps.
   Pour chaque donnée : si cet onglet ne l'a pas changée, on garde celle de l'autre. Leçons, réponses et points s'additionnent. */
const obj=x=>!!x&&typeof x==="object"&&!Array.isArray(x),pareil=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function fusion(m,b,a){const o={};new Set([...Object.keys(a),...Object.keys(m)]).forEach(k=>{const x=m[k],y=b[k],z=a[k];let v;
  if(pareil(x,y))v=z;else if(pareil(z,y)||pareil(z,x))v=x;
  else if((k==="lessons"||k==="ex"||k==="nt"||k==="qz")&&obj(x)&&obj(z))v=fusion(x,obj(y)?y:{},z);
  else if((k==="weeks"||k==="jr"||k==="qe")&&Array.isArray(x)&&Array.isArray(z)){const t=new Set((y||[]).map(q=>JSON.stringify(q))),d=new Set(z.map(q=>JSON.stringify(q)));v=z.concat(x.filter(q=>!t.has(JSON.stringify(q))&&!d.has(JSON.stringify(q))))}
  else if(k==="av")v=x&&!x.tmp?x:z; // un perso par défaut ne remplace jamais un perso choisi
  else if(k==="xp")v=(z||0)+Math.max(0,(x||0)-(y||0));else v=x;
  if(v!==undefined)o[k]=v});return o}
function sync(){try{const t=localStorage.getItem(KEY);if(!t||t===VU)return false;const a=lireS(t),n=(a.z||0)>(S.z||0)?a:(a.z||0)<(S.z||0)?S:fusion(S,lireS(VU),a);VU=t;if(n!==S){Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,n)}return true}catch(e){return false}}
function save(){sync();try{const t=JSON.stringify(S);localStorage.setItem(KEY,t);VU=t}catch(e){}}
addEventListener("storage",e=>{if(e.key===KEY&&sync()&&isOn("path")&&$("#voile").hidden)renderPath()});
function weekId(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear();const w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);return y*100+w}
function prevWeek(w){const y=Math.floor(w/100),n=w%100;return n>1?w-1:weekId(new Date(y-1,11,28))} // le 28 décembre est toujours dans la dernière semaine : 52 ou 53
function streak(){const ws=new Set(S.weeks);let w=weekId(),n=0;if(!ws.has(w)){w=prevWeek(w);if(!ws.has(w))return 0}while(ws.has(w)){n++;w=prevWeek(w)}return n}
function touchWeek(){const w=weekId();if(!S.weeks.includes(w))S.weeks.push(w)}
const unit=id=>UNITS.find(u=>u.id===id);
const lid=(u,i)=>u+"-"+i;
function unitDone(u){return u.lessons.length>0&&u.lessons.every((l,i)=>S.lessons[lid(u.id,i)])}
function unitLast(u){let m=0;u.lessons.forEach((l,i)=>{const r=S.lessons[lid(u.id,i)];if(r&&r.t>m)m=r.t});return m}
function unitGolden(u){return unitDone(u)&&(Date.now()-unitLast(u))<TARNISH_DAYS*864e5}
function nextLesson(u){for(let i=0;i<u.lessons.length;i++)if(!S.lessons[lid(u.id,i)])return i;return -1}
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),1800)};
const norm=s=>(s||"").toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"'").replace(/\s+/g," ").trim().replace(/[.!?]+$/,"");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

// ---------- navigation ----------
const RANG={av:1,path:0,train:0,jeux:0,jeu:2,prof:0,inst:0,chap:1,ex:2,rw:3};let ICI="";
const vibre=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const ONGLET={path:0,train:1,jeux:2,prof:3},calme=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;let SANS=false;
// copie de l'écran quitté : il sort pendant que le nouveau entre
const recopie=(a,b)=>{const S=a.querySelectorAll("canvas");b.querySelectorAll("canvas").forEach((c,i)=>{try{c.getContext("2d").drawImage(S[i],0,0)}catch(e){}})};
function fantome(old,mvt,duree=380){const y=scrollY,w=document.createElement("div");w.className="fantome "+mvt;w.setAttribute("aria-hidden","true");w.inert=true;
  const c=old.cloneNode(true);recopie(old,c);c.classList.remove("entre");c.style.marginTop=-y+"px";const h=c.querySelector(".hdr");if(h&&getComputedStyle(old.querySelector(".hdr")).position==="sticky"){h.style.position="relative";h.style.top=y+"px"}
  const b=old.querySelector(".ex-body");const A=[...old.querySelectorAll(".sc *")].map(x=>x.getAnimations?x.getAnimations()[0]?.currentTime:null);w.appendChild(c);$("#app").appendChild(w);try{c.querySelectorAll(".sc *").forEach((x,i)=>{if(A[i]!=null)x.getAnimations()[0].currentTime=A[i]})}catch(e){}if(b)c.querySelector(".ex-body").scrollTop=b.scrollTop;setTimeout(()=>w.remove(),duree);return w}
// grandes transitions : cercle (début de leçon), rideau (score), envol (vignette du chapitre vers sa couverture)
let DOIGT={x:0,y:0,t:0};addEventListener("pointerdown",e=>{DOIGT={x:e.clientX,y:e.clientY,t:Date.now()}},{passive:true,capture:true});
const ouvreTr=(c,html)=>{$$(".tr").forEach(x=>x.remove());const t=document.createElement("div");t.className="tr "+c;t.setAttribute("aria-hidden","true");t.innerHTML=html;t.onclick=()=>t.remove();$("#app").appendChild(t);return t};
let TITRE=null;
function cercle(){const A=$("#app").getBoundingClientRect(),W=Math.min(A.width,430),H=innerHeight,ok=Date.now()-DOIGT.t<900,x=ok?Math.max(0,Math.min(W,DOIGT.x-A.left)):W/2,y=ok?DOIGT.y:H*.7,d=2*Math.hypot(Math.max(x,W-x),Math.max(y,H-y))+20,jt=TITRE,u=L&&L.uid&&unit(L.uid),le=L&&L.mode==="lesson"&&u;
  const t=ouvreTr("cercle",`<i style="width:${d}px;height:${d}px;left:${x-d/2}px;top:${y-d/2}px"></i>${jt?`<div><span>${jt.ov}</span><b>${jt.b}</b><small>${jt.s}</small></div>`:""}<div ${jt?"hidden":""}><span>${le?`Chapitre ${u.id} · ${COURT[u.id]}`:"Révision"}</span><b>${jt?"":le?u.lessons[L.li].t:L.exam?"Avant l'examen":L.title&&L.title!=="x"?L.title:"Entraînement"}</b><small>${jt?"":`${L.total} question${L.total>1?"s":""}`}</small></div>`);TITRE=null;
  setTimeout(()=>{if(!t.isConnected)return;t.classList.add("leve");const B=$("#ex-body");if(isOn("ex")&&L.idx===0&&!$(".ex-foot").classList.contains("feuille")){B.classList.remove("ent");void B.offsetWidth;B.classList.add("ent")}},980);setTimeout(()=>t.remove(),1450)}
function rideau(){const t=ouvreTr("rideau","<i></i><i></i><i></i><i></i>");setTimeout(()=>t.remove(),1300)}
const vignette=()=>{const q=$(`#path [data-u="${CH}"] .qi`);if(!q)return null;const r=q.getBoundingClientRect();return r.width&&r.top>40&&r.bottom<innerHeight-70?{q,r}:null};
function envol(u,v,retour,h){const A=$("#app").getBoundingClientRect(),W=Math.min(A.width,430),H=(h||u.offsetHeight)-28,f=u.cloneNode(true);recopie(u,f);f.querySelectorAll(".tx,.seal").forEach(x=>x.remove());f.classList.add("vol");f.style.cssText=`width:${W}px;height:${H}px;left:${A.left}px;top:0`;
  const loin={transform:`translate(${v.r.left-A.left}px,${v.r.top}px) scale(${v.r.width/W},${v.r.height/H})`,borderRadius:"120px"},pres={transform:"none",borderRadius:"0px"};
  $("#app").appendChild(f);f.animate(retour?[pres,loin]:[loin,pres],{duration:retour?400:520,easing:"cubic-bezier(.3,.8,.25,1)",fill:"both"});
  if(!retour){u.style.visibility="hidden";setTimeout(()=>u.style.visibility="",505)}
  else{v.q.style.visibility="hidden";setTimeout(()=>{v.q.style.visibility="";v.q.animate([{transform:"scale(1.35)"},{transform:"none"}],{duration:320,easing:"cubic-bezier(.3,1.5,.5,1)"})},385)}
  setTimeout(()=>f.remove(),retour?400:520)}
function show(id){$("#voile").hidden=true;const n=$("#s-"+id),old=ICI&&ICI!==id?$("#s-"+ICI):null,a=RANG[ICI]||0,b=RANG[id]||0;
  $$(".fantome").forEach(x=>x.remove());
  const mvt=id==="rw"?"zoom":ICI==="rw"||ICI==="ex"||ICI==="jeu"?"descend":id==="ex"?"monte":id==="train"||id==="prof"||id==="jeux"?"onglet":b>a?"pousse":b<a?"tire":"onglet";
  const anim=old&&!SANS&&!calme(),v0=anim&&id==="chap"&&ICI==="path"?vignette():null,cv=anim&&id==="path"&&ICI==="chap"&&scrollY<160?$("#chap .uban"):null;
  const hv=cv?cv.offsetHeight:0;if(ICI==="jeu"&&id!=="jeu")JX.stop();let fx=!anim?"":id==="ex"||id==="jeu"&&ICI!=="ex"?"cercle":id==="rw"||id==="jeu"?"rideau":v0?"envol":"";$$(".vol,.tr").forEach(x=>x.remove());
  if(anim){const g=fantome(old,fx==="envol"?"recule2":fx?"fige":cv?"sfondu":mvt,fx==="cercle"?400:fx==="rideau"?530:380);if(cv){const k=g.querySelector(".uban");if(k)k.style.visibility="hidden"}}
  $$("#app>.screen").forEach(x=>x.classList.remove("on","entre","n-pousse","n-tire","n-monte","n-descend","n-zoom","n-onglet"));n.classList.add("on");
  if(old&&!SANS&&!cv)n.classList.add("n-"+(fx==="envol"?"envol":fx?"rien":mvt));
  if(!old||!SANS&&mvt!=="descend"&&mvt!=="tire"){n.classList.add("entre");clearTimeout(n._e);n._e=setTimeout(()=>n.classList.remove("entre"),1100)}
  if(ICI!==id)ICI=id;SANS=false;PS.tetes();
  const N=$("#nav");N.classList.toggle("cache",id==="ex"||id==="jeu"||id==="rw"||id==="inst"||id==="av");$$("#nav button").forEach(x=>x.classList.toggle("on",x.dataset.s===id||(id==="chap"&&x.dataset.s==="path")));if(id in ONGLET||id==="chap")N.style.setProperty("--o",ONGLET[id]||0);window.scrollTo(0,id==="path"&&RETOUR?YH:0);RETOUR=false;colle();if(fx==="cercle")cercle();if(fx==="rideau"){rideau();n.classList.remove("entre");clearTimeout(n._e);setTimeout(()=>{if(isOn("rw")){n.classList.add("entre");n._e=setTimeout(()=>n.classList.remove("entre"),1500)}},570)}if(fx==="envol")envol($("#chap .uban"),v0);if(cv&&hv){const v=vignette();if(v)envol(cv,v,true,hv)}const tc=id==="ex"||id==="rw"||id==="train"||id==="jeu"?"#124942":id==="path"?PS.fond():id==="chap"?TEINTE[CH]:"#FFFAF5";document.querySelector("meta[name=theme-color]").content=tc}
const TEINTE={"1":"#d88b58","2":"#95684b","3":"#ca8c6d","4":"#f9f8f7","5":"#e39d75","6":"#f4ad80","7":"#af927f","8":"#b28b6b","9":"#b97956","10":"#b87a60","11":"#9f8270","12":"#be8f69"};
// chiffres qui montent
function compte(el,to,pre=""){el.textContent=pre+to;if(calme()||to<2)return;const t0=performance.now(),d=550;(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/d));el.textContent=pre+Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
// la couverture bouge moins vite que la page
const colle=()=>$("#s-path").classList.toggle("colle",scrollY>($("#cov").offsetHeight||400)-150);
let par=0;addEventListener("scroll",()=>{if(isOn("path")){colle();if(!calme()&&scrollY<520){const c=$("#cov .hero"),t=$("#cov .ht");if(c){t.style.opacity=Math.max(0,1-scrollY/300)}}}if(par||!isOn("chap")||calme())return;par=requestAnimationFrame(()=>{par=0;const im=$("#chap .uban .sc"),tx=$("#chap .uban .tx"),y=scrollY;if(im&&y<320){tx.style.opacity=Math.max(0,1-y/210)}})},{passive:true});
$$("#nav button").forEach(b=>b.onclick=()=>{if(b.dataset.s==="train"){renderReviser();show("train")}else if(b.dataset.s==="prof"){renderProfile();show("prof")}else if(b.dataset.s==="jeux"){JX.rendre();show("jeux")}else goHome()});
$$(".years button").forEach(b=>b.onclick=()=>{if(S.year===+b.dataset.y)return;S.year=+b.dataset.y;save();renderPath();const n=$("#s-path");n.classList.remove("entre");void n.offsetWidth;n.classList.add("entre");clearTimeout(n._e);n._e=setTimeout(()=>n.classList.remove("entre"),1100)});

// ---------- parcours ----------
const COMP={1:"VEILLE CRÉATIVE",2:"STRATÉGIE",3:"IDENTITÉ VISUELLE",4:"PRINT",5:"WEB & UX",6:"SOCIAL MEDIA",7:"ACHATS",8:"PROJET",9:"BUDGET",10:"PRODUCTION",11:"BILAN",12:"DÉONTOLOGIE"};
function badgeSVG(u,earned){const id="b"+u.id+(earned?"e":"l");const col=earned?"#B43B2C":"#8C8782";return `<svg viewBox="0 0 120 120"><defs><clipPath id="${id}c"><circle cx="60" cy="60" r="36"/></clipPath><path id="${id}p" d="M60 60 m-47 0 a47 47 0 1 1 94 0 a47 47 0 1 1 -94 0"/></defs>
<circle cx="60" cy="60" r="58" fill="#FFFAF5" stroke="${col}" stroke-width="2"/><circle cx="60" cy="60" r="52" fill="none" stroke="${col}" stroke-width="1" stroke-dasharray="2 3"/>
<image href="ill/ch${u.id}.jpg" x="24" y="24" width="72" height="72" clip-path="url(#${id}c)" preserveAspectRatio="xMidYMid slice"/><circle cx="60" cy="60" r="36" fill="none" stroke="#fff" stroke-width="3"/>
<text font-family="DM Sans,Arial" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="${col}"><textPath href="#${id}p" startOffset="2%">${COMP[u.id]||""} · CHAPITRE ${String(u.id).padStart(2,"0")} · LE STUDIO</textPath></text>
${earned?`<g transform="translate(60 106)"><circle r="9" fill="#B43B2C"/><path d="M-4 0l3 3 5-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`:""}</svg>`}
const COURT={1:"Veille",2:"Brief",3:"Identité",4:"Print",5:"Web",6:"Réseaux",7:"Achats",8:"Projet",9:"Budget",10:"Production",11:"Jour J",12:"Déontologie"};
function weekCount(){const w=weekId();if(S.wk&&S.wk.w===w)return S.wk.n;return Object.values(S.lessons).filter(v=>weekId(new Date(v.t))===w).length}
function bumpWeek(){const w=weekId(),n=weekCount();S.wk={w,n:n+1}}
// accueil = les chapitres ; chaque chapitre a sa page (#u4), avec son parcours
let CH=0,COUV=1,YH=0,RETOUR=false;const base=()=>location.pathname+location.search;
function goHome(){RETOUR=ICI==="chap";const ch=CH;try{if(location.hash)history.replaceState(null,"",base())}catch(e){}renderPath();CH=ch;show("path");CH=0}
function openUnit(id,sansHisto){const u=unit(id);if(!u||!u.lessons.length)return goHome();const ech=(isOn("path")||sansHisto)&&CL.afaire(id);if(ech)setTimeout(()=>{if(isOn("chap")&&$("#voile").hidden)CL.propose(id)},650);if(isOn("path"))YH=scrollY;CH=id;S.year=u.year;save();
  try{if(!sansHisto&&location.hash!=="#u"+id)history.pushState({u:id},"","#u"+id)}catch(e){}
  renderChap();show("chap")}
function renderChap(){const u=unit(CH),P=$("#chap");$("#chap-n").textContent="Chapitre "+u.id;P.innerHTML="";dessineUnit(u,P);PS.peins(P)}
function renderPath(){
  $$(".years button").forEach(b=>b.classList.toggle("on",+b.dataset.y===S.year));$(".years").classList.toggle("deux",S.year===2);
  $("#xp").textContent=S.xp;$("#streak").textContent=streak();
  const units=UNITS.filter(u=>u.year===S.year);
  $("#nunits").textContent=units.length+" chapitres";
  const P=$("#path");P.innerHTML="";
  const inProg=units.find(u=>u.open&&u.lessons.length&&!unitDone(u)&&nextLesson(u)>0)||units.find(u=>u.open&&u.lessons.length&&!unitDone(u));
  const due=Object.values(S.ex).filter(r=>r.w>0).length;
  const anyDone=Object.keys(S.lessons).length>0;
  const add=(h,c="today")=>{const d=document.createElement("div");d.className=c;d.innerHTML=h.trim();P.appendChild(d);return d};
  const FL='<svg class="fl" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',PLAY='<span class="play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>';
  // le haut de l'accueil : la mascotte, debout sur la feuille ; puis son niveau ; puis la leçon du moment
  $("#cov").innerHTML=PS.couv();PS.peins($("#cov"));if($("#cov .ahab")){$("#cov .ahab").onclick=()=>PS.ouvre();PS.doigt($("#cov .apo"),$("#cov .apo .tl"))}else $("#cov .apo").onclick=()=>PS.ouvre();
  const nc=PS.carte();if(nc)add(nc,"today niv").firstChild.onclick=()=>PS.ouvre();
  const hero=(img,ov,h,b,a)=>{const u=unit(img),li=nextLesson(u);COUV=img;return add(`<button class="cta" data-a="${a}"><span class="ct"><span class="ov">${ov}</span><b>${h}</b></span>${PLAY}<span class="hseg" aria-hidden="true">${u.lessons.map((l,i)=>`<i class="${S.lessons[lid(u.id,i)]?"f":i===li?"c":""}"></i>`).join("")}</span></button>`).firstChild};
  if(inProg){const li=nextLesson(inProg);hero(inProg.id,`Chapitre ${inProg.id} · ${COURT[inProg.id]}`,inProg.lessons[li].t,`${anyDone?"Continuer":"Commencer"} · ${MIN} min`,"go").onclick=()=>CL.afaire(inProg.id)?openUnit(inProg.id):startLesson(inProg.id,li)}
  else hero(units[0].id,"Tout est validé","On garde le rythme ?","S'entraîner","train").onclick=()=>startTraining();
  if(!anyDone)add(`<button class="cell"><span class="ci"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg></span><div><b>J'ai déjà un code</b><small>Retrouver ma progression</small></div>${FL}</button>`).firstChild.onclick=()=>{renderProfile();show("prof");const c=$("#r-card");c.open=true;c.scrollIntoView({block:"center"})};
  if(due)add(`<button class="cell" data-a="err"><span class="ci r"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/></svg></span><div><b>À revoir : ${fragiles()[0].t}</b><small>${due} erreur${due>1?"s":""} · 2 min</small></div>${FL}</button>`).firstChild.onclick=()=>startErreurs();
  if(CL.actif&&!CL.dedans)add(`<button class="cell"><span class="ci"><svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.500"/><path d="M3 20c0-4 2.500-6 6-6s6 2 6 6M16 6a3 3 0 0 1 0 6M18 14c2 .7 3 2.700 3 6"/></svg></span><div><b>Rejoins ta classe</b><small>${S.ran?"Nouvelle année !":"1re ou 2e année"}</small></div>${FL}</button>`).firstChild.onclick=()=>{renderProfile();show("prof");$(".cla").scrollIntoView({block:"center"})};
  const ic=installCard();if(ic)P.appendChild(ic);
  const qs=units.filter(u=>u.open&&u.lessons.length);
  const q=add(`<h2 class="qh">Mes chapitres</h2><div class="quick">${qs.map(u=>{const d=u.lessons.filter((l,i)=>S.lessons[lid(u.id,i)]).length,n=u.lessons.length;return `<button data-u="${u.id}" aria-label="Chapitre ${u.id}, ${u.title}, ${d} leçons sur ${n}"><span class="qi ${d===n?"fait":d?"encours":""}">${u.id}</span><span class="qt"><b>${COURT[u.id]}</b><span class="qb"><i style="width:${100*d/n}%"></i></span></span>${d===n?`<em class="fini"><svg viewBox="0 0 24 24">${CHECK}</svg></em>`:`<em class="qn">${d}/${n}</em>`}${FL}</button>`}).join("")}</div>`);
  q.querySelectorAll("button").forEach(b=>b.onclick=()=>openUnit(+b.dataset.u));
}
function dessineUnit(u,P){

    const open=u.open&&u.lessons.length;
    const done=u.lessons.filter((l,i)=>S.lessons[lid(u.id,i)]).length;
    const el=document.createElement("div");el.className="unit";el.id="chap-"+u.id;
    const dn=unitDone(u);
    el.innerHTML=`<div class="uban ${open?"":"lock"}">${open?COUVERTURES(u.id):`<img src="ill/g${u.id}.jpg" alt="">`}<span class="tape"></span>${dn?`<div class="seal">${stampSVG("CHAPITRE VALIDÉ · LE STUDIO · ",unitGolden(u)?"#FFFAF5":"#D8CCC2")}</div>`:""}<div class="tx"><div class="ov">Chapitre ${String(u.id).padStart(2,"0")}${open?` · ${u.lessons.length} étapes`:" · bientôt en classe"}</div><h2>${u.title}</h2>${open?`<div class="line"><i class="grow" style="--w:${100*done/u.lessons.length}%"></i></div><div class="meta"><span>${u.sub||""}</span><span>${done}/${u.lessons.length}</span></div>`:""}</div></div>`;
    const vis=open;
    if(vis){
      const trail=document.createElement("div");trail.className="trail";
      const n=u.lessons.length,nxt=nextLesson(u);
      const RH=76, W=Math.min(430,P.clientWidth||390)-32, H=n*RH+120;
      // courbe organique : amplitude variable
      const amp=i=>W*(0.19+0.06*Math.sin(i*2.1+u.id));const xs=u.lessons.map((l,i)=>W/2+(i%2?1:-1)*amp(i));
      const ys=u.lessons.map((l,i)=>i*RH+38);
      xs.push(W/2);ys.push(n*RH+58); // badge
      const y0=ys[0];
      const sx=y=>{const t=(y-y0)/RH;const i=Math.floor(t),f=t-i;const a0=amp(Math.max(i,0)),a1=amp(Math.min(i+1,n-1));const s0=(i%2?1:-1),s1=-s0;const ease=(1-Math.cos(Math.PI*f))/2;const x=s0*a0*(1-ease)+s1*a1*ease;return W/2+x+Math.sin(t*Math.PI*3.1+u.id)*4};
      const samp=(ya,yb)=>{let out="";for(let y=ya;y<=yb+0.1;y+=3){out+=` L${sx(y).toFixed(1)} ${y.toFixed(1)}`}return out};
      const yl=ys[n-1], xb=W/2, yb=n*RH+58;
      const tail=` C${xs[n-1].toFixed(1)} ${(yl+(yb-yl)*0.55).toFixed(1)}, ${xb} ${(yl+(yb-yl)*0.5).toFixed(1)}, ${xb} ${yb}`;
      let d=`M${sx(y0).toFixed(1)} ${y0}`+samp(y0,yl)+tail;
      let dd="";if(dn){dd=d}else if(done>0){dd=`M${sx(y0).toFixed(1)} ${y0}`+samp(y0,ys[done])}
      trail.style.height=H+"px";
      trail.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#E2D6CB" stroke-width="3" stroke-linecap="round"/>${dd?`<path class="drawn" d="${dd}" fill="none" stroke="#B43B2C" stroke-width="3" stroke-linecap="round"/>`:""}</svg>`;
      const dp=trail.querySelector(".drawn");if(dp){const len=dp.getTotalLength?0:0;requestAnimationFrame(()=>{try{const L=dp.getTotalLength();dp.style.strokeDasharray=L;dp.style.strokeDashoffset=L;dp.getBoundingClientRect();dp.style.transition="stroke-dashoffset 1.1s ease-out";dp.style.strokeDashoffset=0}catch(e){}})}
      u.lessons.forEach((l,i)=>{
        const st=S.lessons[lid(u.id,i)]?"done":(i===nxt?"cur":"lock");
        const x=xs[i]/W*100; const side=xs[i]>W/2?"L":"R";
        const row=document.createElement("div");row.className="row";
        const ic=l.mix?`<svg viewBox="0 0 24 24">${TROPHY}</svg>`:st==="done"?`<svg viewBox="0 0 24 24">${CHECK}</svg>`:`<b>${i+1}</b>`;
        const tok=`<button class="md sobre ${st} ${l.mix?"mix":""}" style="left:${x}%" ${st==="lock"?"disabled":""} aria-label="${l.t}">${ic}</button>`;
        row.innerHTML=tok+`
          <div class="lbl ${side} ${st}">${l.t}</div>`;
        if(st!=="lock"){row.querySelector(".md").onclick=()=>startLesson(u.id,i);row.querySelector(".lbl").onclick=()=>startLesson(u.id,i);row.querySelector(".lbl").style.cursor="pointer"}
        trail.appendChild(row);
      });
      const br=document.createElement("div");br.className="badge-row";
      br.innerHTML=`<div class="badge ${dn?"reveal":"lock"}">${badgeSVG(u,dn)}</div><div class="badge-cap">${dn?"Badge obtenu":"Badge à gagner"}${dn&&!unitGolden(u)?"<small>À rafraîchir</small>":""}</div>`;
      if(dn){br.style.cursor="pointer";br.onclick=()=>startTraining(u.id)}
      trail.appendChild(br);
      // la mascotte est le pion : à côté de l'étape en cours, ou du badge quand tout est fini ; elle avance depuis sa dernière place
      const pn=PS.pion();if(pn){const q=i=>i<n?[xs[i]+(xs[i]>W/2?62:-62),ys[i]+34]:[W/2-96,ys[n]+44],k=nxt<0?n:nxt,[px,py]=q(k),b=document.createElement("button");b.className="pion"+(k<n&&xs[k]>W/2?" dr":"");b.setAttribute("aria-label",k<n?"Commencer l'étape en cours":"S'entraîner");b.style.left=px/W*100+"%";b.style.top=py+"px";b.innerHTML=pn;b.onclick=()=>k<n?startLesson(u.id,k):startTraining(u.id);trail.appendChild(b);
        S.pi=S.pi||{};const o=S.pi[u.id];if(o!==k){S.pi[u.id]=k;save();if(o>=0&&o<k&&!calme()){const[ox,oy]=q(o),dx=ox-px,dy=oy-py;b.animate([{transform:`translate(calc(-50% + ${dx}px),calc(-100% + ${dy}px))`},{transform:`translate(calc(-50% + ${dx/2}px),calc(-100% + ${dy/2-46}px)) rotate(${dx<0?8:-8}deg)`,offset:.5},{transform:"translate(-50%,-100%)"}],{duration:750,delay:650,easing:"cubic-bezier(.4,0,.3,1)",fill:"backwards"})}}}
      el.appendChild(trail);
    }
    P.appendChild(el);
}

// ---------- niveaux et mots attendus ----------
// 1 je reconnais, 2 je comprends, 3 j'écris un mot, 4 je retrouve tout sans aide
const NIV={qcm:1,tf:1,pick:1,spot:1,sort:2,pairs:2,order:2,type:3,voc:4},NIVN=["","Je reconnais","Je comprends","J'écris","Sans aide"];
const parNiveau=a=>a.map((e,i)=>[e,i]).sort((x,y)=>NIV[x[0].k]-NIV[y[0].k]||x[1]-y[1]).map(x=>x[0]);
// révisions : les ratées et les anciennes d'abord ; une notion sue revient sous une forme plus dure ; pas de question réussie depuis moins de 2 jours
function poids(e){const r=S.ex[e.id]||{w:0,n:0,last:0};const age=(Date.now()-(r.last||0))/864e5;let p=1+r.w*3+Math.min(age,30)/10;if(r.n&&!r.w){p*=[0,.5,.8,1.6,2][NIV[e.k]];}return p}
// une question juste ne revient pas avant 7 jours ; une ratée ou une nouvelle est toujours disponible
const REPOS=7,dispo=e=>{const r=S.ex[e.id];return !r||!r.n||r.w>0||Date.now()-(r.last||0)>REPOS*864e5};
const mots=s=>(s||"").toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/(\d)[,.](\d)/g,"$1_$2").replace(/=/g," egal ").replace(/[÷\/]/g," divise ").replace(/[×*]/g," x ").replace(/(^|[^a-z])x(?=\d)/g,"$1x ").replace(/(\d)(?=[a-z])/g,"$1 ").replace(/[^a-z0-9_]+/g," ").replace(/_/g,".").trim().split(" ").filter(Boolean);
function lev(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
const inverse=(a,b)=>{for(let i=0;i<b.length-1;i++)if(a===b.slice(0,i)+b[i+1]+b[i]+b.slice(i+2))return true;return false};
const racine=w=>w.length>4?w.replace(/[es]+$/,""):w;
const proche=(a,b)=>a===b||(racine(a).length>3&&racine(a)===racine(b))||(!/\d/.test(b)&&a.length>3&&b.length>4&&(lev(a,b)<=(b.length>8?2:1)||inverse(a,b)));
function trouve(T,term,from){let best=-1;term.forEach(x=>{const W=mots(x);for(let i=from;i+W.length<=T.length;i++)if(W.every((w,k)=>proche(T[i+k],w))){if(best<0||i<best)best=i;break}});return best}
// réponse courte : 2 juste, 1 juste avec une petite faute, 0 faux. L'article et les espaces d'une formule ne comptent pas
const nu=s=>norm(s).replace(/^(le|la|les|un|une|des|du) |^[ld]'/,"");
function juge(e,txt){const b=[e.a,...(e.alt||[])];if(e.a[0]==="="){const f=s=>norm(s).replace(/ /g,"").replace(/[×x]/g,"*").replace(/÷/g,"/").replace(/^=/,"");return b.some(x=>f(x)===f(txt))?2:0}const v=nu(txt);if(b.some(x=>nu(x)===v))return 2;return v.length>4&&b.some(x=>nu(x).length>5&&proche(v,nu(x)))?1:0}
function corrigeVoc(e,txt){const T=mots(txt);let from=0;const ok=e.m.map(t=>{const i=trouve(T,t,from);if(i<0)return false;if(e.ord)from=i+1;return true});const need=e.n||e.m.length;const oui=e.m.filter((t,i)=>ok[i]).map(t=>t[0]);return {need,oui,non:e.m.filter((t,i)=>!ok[i]).map(t=>t[0]),ok:oui.length>=need}}

// une leçon = 6 exercices et 1 rappel : 20 minutes maximum par chapitre. Toujours une question ouverte et un mot à écrire. Les autres restent en réserve.
const LMAX=6,NRAP=1,MIN=3;
function choisir(ex){
  if(ex.length<=LMAX)return ex.slice();
  const pris=[],r=e=>S.ex[e.id]||{},moitie=e=>pris.filter(p=>p.src===e.src).length;
  // d'abord les ratées, puis les jamais vues, en équilibrant les deux moitiés d'une étape réunie
  const prend=types=>{const c=ex.map((e,i)=>[e,(r(e).w||0)*-1000+(r(e).n||0)*100+moitie(e)*20+i/100]).filter(([e])=>types.includes(e.k)&&!pris.includes(e)).sort((a,b)=>a[1]-b[1])[0];if(c)pris.push(c[0]);return !!c};
  [["voc"],["type"],["spot","pick"],["sort","order","pairs"],["qcm"],["tf"]].forEach(t=>pris.length<LMAX&&prend(t));
  while(pris.length<LMAX&&prend(["qcm","tf","sort","order","pairs","type"]));
  return ex.filter(e=>pris.includes(e))}

// ---------- leçon ----------
let L=null; // {uid, li, queue, idx, total, firstTry:{}, correctFirst, mode, picked, timer}
function startLesson(uid,li){
  const u=unit(uid),l=u.lessons[li];
  const fresh=choisir(l.ex.map(e=>({...e})));
  // rappel : 4 questions déjà vues (autres leçons faites), en priorité les ratées, comme le 5+5 du quiz d'ouverture
  const pool=[];UNITS.filter(x=>x.open).forEach(x=>x.lessons.forEach((ll,j)=>{if(S.lessons[lid(x.id,j)]&&!(x.id===uid&&j===li))ll.ex.forEach(e=>pool.push({...e,rappel:true,u:x.id}))}));
  const w=poids;
  const rap=[];let cand=pool.filter(dispo);while(rap.length<NRAP&&cand.length){const tot=cand.reduce((s,e)=>s+w(e),0);let r=Math.random()*tot,k=0;for(;k<cand.length;k++){r-=w(cand[k]);if(r<=0)break}k=Math.min(k,cand.length-1);rap.push(cand[k]);cand.splice(k,1)}
  const vi=fresh.filter(e=>e.k==="spot"||e.k==="pick"),te=fresh.filter(e=>!vi.includes(e));vi.forEach((e,k)=>te.splice(Math.min(te.length,1+k*3),0,e));
  const queue=parNiveau(te);parNiveau(rap).forEach((e,k)=>queue.splice(Math.min(queue.length,2+k*3),0,e));
  L={uid,li,title:u.title,queue,idx:0,total:queue.length,ok1:0,seen:{},again:{},mode:"lesson"};
  show("ex");renderEx();
}
function startTraining(onlyUnit,onlyLi){
  const pool=[];
  UNITS.filter(u=>u.open&&(onlyUnit?u.id===onlyUnit:true)).forEach(u=>u.lessons.forEach((l,i)=>{if(S.lessons[lid(u.id,i)]&&(onlyLi===undefined||onlyLi===i))l.ex.forEach(e=>pool.push({...e,u:u.id}))}));
  if(pool.length<6){toast("Termine d'abord une leçon pour t'entraîner.");return}
  // pondération : erreurs récentes et anciens d'abord
  const w=poids;
  const picked=[];let cand=pool.filter(dispo);
  if(!cand.length){toast("Tout est juste. Reviens dans quelques jours.");return}
  while(picked.length<10&&cand.length){const tot=cand.reduce((s,e)=>s+w(e),0);let r=Math.random()*tot,k=0;for(;k<cand.length;k++){r-=w(cand[k]);if(r<=0)break}picked.push(cand[Math.min(k,cand.length-1)]);cand.splice(Math.min(k,cand.length-1),1)}
  L={uid:onlyUnit||0,li:-1,title:onlyUnit?unit(onlyUnit).title:"Entraînement",queue:parNiveau(picked),idx:0,total:picked.length,ok1:0,seen:{},again:{},mode:"train"};
  show("ex");renderEx();
}
// ---------- réviser : choisir ses chapitres ----------
const RV={u:null,n:10};
function renderReviser(){
  const us=UNITS.filter(u=>u.open&&u.lessons.length),due=Object.values(S.ex).filter(x=>x.w>0).length;
  if(!RV.u){const b=us.filter(u=>u.lessons.some((l,i)=>S.lessons[lid(u.id,i)]));RV.u=new Set((b.length?b:us.filter(u=>u.year===S.year).slice(0,1)).map(u=>u.id))}
  const all=us.every(u=>RV.u.has(u.id)),nb=reste([...RV.u]);
  const sel=[...RV.u].flatMap(i=>tous(unit(i))),su=e=>{const r=S.ex[e.id];return !!(r&&r.n&&!r.w)},ns=sel.filter(su).length,pm=sel.length?Math.round(100*ns/sel.length):0;
  $("#reviser").innerHTML=`<div class="rv-top"><svg class="ring" viewBox="0 0 44 44" role="img" aria-label="${pm} % des questions sues"><circle cx="22" cy="22" r="18"/>${pm?`<circle class="v" cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="${pm} 100"/>`:""}<text x="22" y="26" text-anchor="middle">${pm}%</text></svg><div><b>${RV.u.size&&!nb?"Rien à revoir":RV.u.size?`${nb} question${nb>1?"s":""}`:"Choisis tes chapitres"}</b><small>${RV.u.size?(nb?"à faire ou à revoir":"Tout est juste."):"juste en dessous"}</small></div></div>
  <button class="jv" id="rv-jury"><img src="jeu/v_jury.webp" alt=""><span><b>Face au jury</b><small>Entraîne ton oral E6, au micro</small></span></button>
  <div class="rv-n ${RV.n===20?"deux":""} ${RV.gl?"glisse":""}" role="group" aria-label="Nombre de questions">${[10,20].map(n=>`<button class="${RV.n===n?"on":""}" data-n="${n}" aria-pressed="${RV.n===n}">${n} questions</button>`).join("")}</div>
  <div class="rv-h"><div><h2 class="qh">Mes chapitres</h2></div><button class="puce" id="rv-all">${all?"Tout enlever":"Tout choisir"}</button></div>
  ${[1,2].map(y=>`<div class="rv-y">${y===1?"1re":"2e"} année</div><div class="rv-g">${us.filter(u=>u.year===y).map(u=>`<button class="rv-c ${RV.u.has(u.id)?"on":""} ${RV.der===u.id?"touche":""}" data-u="${u.id}" aria-pressed="${RV.u.has(u.id)}" aria-label="Chapitre ${u.id}, ${COURT[u.id]}"><i>${u.id}</i>${COURT[u.id]}<s><em style="width:${Math.round(100*tous(u).filter(su).length/tous(u).length)}%"></em></s></button>`).join("")}</div>`).join("")}
  ${due>0?`<h2 class="qh prio">À revoir en priorité</h2><div class="liste">${fragiles().slice(0,3).map(x=>`<button data-f="${x.u}-${x.i}"><i class="pt"></i><span><b>${x.t}</b><small>${x.u} · ${COURT[x.u]}</small></span><svg class="fl" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>`).join("")}${due>1?`<button id="rv-err" class="tt">Revoir mes ${due} erreurs</button>`:""}</div>`:""}
  <div class="rv-bas">${RV.u.size&&!nb?`<p class="rv-ok">Tout est juste. Bravo !</p><button class="btn vert" id="rv-re">Tout refaire</button>`:`<button class="btn" id="rv-go" ${RV.u.size?"":"disabled"}>C'est parti</button>`}</div>`;
  const re=()=>{const y=scrollY;renderReviser();scrollTo(0,y)};
  $$("#reviser .rv-c").forEach(b=>b.onclick=()=>{const i=+b.dataset.u;RV.u.has(i)?RV.u.delete(i):RV.u.add(i);RV.der=i;re();RV.der=0});
  $$("#reviser .rv-n button").forEach(b=>b.onclick=()=>{if(RV.n===+b.dataset.n)return;RV.n=+b.dataset.n;RV.gl=1;re();RV.gl=0});
  $("#rv-jury").onclick=()=>{try{sessionStorage.setItem("versjury","1")}catch(e){}location.href="jury/#app"+(S.year||1)};
  $("#rv-all").onclick=()=>{RV.u=new Set(all?[]:us.map(u=>u.id));re()};
  if($("#rv-go"))$("#rv-go").onclick=()=>startExam([...RV.u],RV.n);if($("#rv-re"))$("#rv-re").onclick=()=>startExam([...RV.u],RV.n,true);
  if($("#rv-err"))$("#rv-err").onclick=()=>startErreurs();
  $$("#reviser [data-f]").forEach(b=>b.onclick=()=>startErreurs(...b.dataset.f.split("-").map(Number)));
}
// retour de « Face au jury » : on revient dans Réviser
addEventListener("pageshow",e=>{try{if(!sessionStorage.getItem("versjury"))return;sessionStorage.removeItem("versjury");if(!e.persisted){renderReviser();show("train")}}catch(x){}});
function lancer(queue,title,mode,duel,ech){L={duel,ech,defi:mode==="defi",jeu:mode==="defi"||mode==="duel",ouv:mode==="ouv",uid:0,li:-1,title,queue:parNiveau(queue),idx:0,total:queue.length,ok1:0,seen:{},again:{},mode:"train",exam:mode==="exam",per:{}};show("ex");renderEx()}
const tous=u=>u.lessons.flatMap((l,i)=>l.ex.map(e=>({...e,u:u.id,li:i})));
const fragiles=()=>UNITS.filter(u=>u.open).flatMap(u=>u.lessons.map((l,i)=>({u:u.id,i,t:l.mix?"Bilan du chapitre":l.t,n:l.ex.reduce((s,e,j)=>s+((S.ex[e.id]||{}).w||0),0)}))).filter(x=>x.n).sort((a,b)=>b.n-a.n);
function startErreurs(u0,i0){const p=UNITS.filter(u=>u.open).flatMap(tous).filter(e=>typeof u0!=="number"||(e.u===u0&&e.li===i0)).filter(e=>(S.ex[e.id]||{}).w>0).sort((a,b)=>S.ex[b.id].w-S.ex[a.id].w).slice(0,10);if(!p.length){toast("Aucune erreur à revoir.");return}lancer(p,"Mes erreurs","err")}
// examen : d'abord les erreurs (la moitié au plus), puis des nouvelles, chapitres à parts égales et niveaux mélangés
const reste=ids=>ids.flatMap(i=>tous(unit(i))).filter(dispo).length;
function startExam(ids,n,refaire){
  const out=[],vus=new Set(),part=[1,4,2,3,1,3,2,4,1,3],ok=e=>refaire||dispo(e),rate=e=>(S.ex[e.id]||{}).w>0;
  const pools=shuffle(ids).map(i=>shuffle(tous(unit(i)).filter(ok))),prend=e=>{vus.add(e.id);out.push(e)};
  shuffle(pools.flat().filter(rate)).sort((a,b)=>S.ex[b.id].w-S.ex[a.id].w).slice(0,n/2).forEach(prend);
  const tour=f=>{for(let k=0,vide=0;out.length<n&&vide<pools.length;k++){const want=part[(out.length+Math.floor(out.length/10))%10],c=pools[k%pools.length].filter(e=>!vus.has(e.id)&&f(e));
    if(!c.length){vide++;continue}vide=0;prend(c.find(e=>NIV[e.k]===want)||c[0])}};
  tour(e=>!rate(e));tour(()=>true);
  if(out.length)lancer(out,"Avant l'examen","exam");
}
// une même question peut prendre plusieurs formes : jamais deux fois la même d'affilée, et une autre après une erreur
const maxi=c=>Math.max(...c.map(x=>x.length)),MOT=/^[a-zàâäéèêëîïôöùûüç]{3,12}$/i;
const FORMES={qcm:e=>{const m=maxi(e.c),f=["liste"];if(e.img)return f;if(/(…|\.\.\.)$/.test(e.q.trim())&&m<=36)f.push("trou");if(m<=26)f.push("bulles");if(e.c.length===3&&!/rejet|mauvais|erreur|évite|éviter|illisible|manque|incomplet|piège|bad buzz|greenwashing|stéréotype|\b(ne|pas|sans|sauf)\b/i.test(e.q))f.push("elimine");if(m<=32)f.push("molette");return f},
 tf:()=>["glisse","tampon"],sort:e=>e.cats.length===2?(e.items.length>=4?["glisse","touche"]:["glisse"]):["range"],type:e=>MOT.test(e.a)?["clavier","lettres"]:["clavier"],order:e=>e.items.length<=(innerHeight<700?4:5)?["touche","deplace"]:["touche"]};
let VUES={"qcm.liste":2},DERN="";
function forme(e){const f=FORMES[e.k];if(!f)return "";L.fm=L.fm||{};const deja=L.fm[e.id]||[],nb=x=>(VUES[e.k+"."+x]||0)+(deja.includes(x)?50:0)+(DERN===x?9:0)+Math.random()*.6,x=window.__forme?window.__forme(e,f(e)):f(e).sort((p,q)=>nb(p)-nb(q))[0];VUES[e.k+"."+x]=(VUES[e.k+"."+x]||0)+1;DERN=x;L.fm[e.id]=[...deja,x];return x}
// la question et sa consigne passent dans le bandeau vert
function bandeau(){const B=$("#ex-body"),q=B.querySelector(".ex-q");if(!q)return;const t=document.createElement("div");t.className="tete";while(B.firstChild&&B.firstChild!==q)t.appendChild(B.firstChild);t.appendChild(q);q.classList.toggle("lg",q.textContent.trim().length>80);const h=B.firstElementChild;if(h&&h.classList.contains("ex-h"))t.appendChild(h);B.prepend(t);$("#s-ex").classList.toggle("corrige",L.idx>=L.total)}
function renderEx(){dessineEx();bandeau()}
function dessineEx(){
  const e=L.queue[L.idx];
  $("#ex-bar").style.width=(100*Math.min(L.idx,L.total)/L.total)+"%";
  $("#s-ex").classList.toggle("feu",(L.serie||0)>=3);const fix=L.idx>=L.total;$("#ex-cnt").textContent=fix?"Erreurs":(L.idx+1)+"/"+L.total;
  const B=$("#ex-body"),F=$(".ex-foot");$$(".exg").forEach(x=>x.remove());
  if(B.firstChild&&L.idx>0&&!calme()){const g=document.createElement("div");g.className="exg";g.setAttribute("aria-hidden","true");g.inert=true;g.innerHTML=B.innerHTML;g.querySelectorAll(".xpfloat").forEach(x=>x.remove());g.querySelectorAll("[id]").forEach(x=>x.removeAttribute("id"));g.style.top=B.offsetTop+"px";g.style.height=B.clientHeight+"px";$("#s-ex").appendChild(g);g.scrollTop=B.scrollTop;setTimeout(()=>g.remove(),370)}
  B.classList.remove("ent");void B.offsetWidth;B.classList.add("ent");B.classList.toggle("suite",L.idx>0);B.innerHTML="";B.scrollTop=0;F.className="ex-foot";F.querySelectorAll(".fb").forEach(x=>x.remove());
  const btn=$("#ex-btn");btn.disabled=true;btn.textContent="Vérifier";btn.className="btn";btn.onclick=()=>check();
  const ov=(fix?`<div class="corr">Dernière étape : corrige ${L.queue.length-L.idx>1?`tes ${L.queue.length-L.idx} erreurs`:"ton erreur"}.</div>`:"")+`<div class="ex-ov">${L.mode==="train"?(L.exam?"Examen · ":"Entraînement · ")+(unit(e.u||L.uid)?.title||""):(e.rappel?"Rappel · "+(unit(e.u)?.title||""):L.title)}</div>`+(!fix&&e.rappel?`<div class="rapl"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>Petit rappel · ${COURT[e.u]}</div>`:"")+(fix||e.rappel?"":`<div class="niv" role="img" aria-label="Niveau ${NIV[e.k]} sur 4 : ${NIVN[NIV[e.k]]}">${[1,2,3,4].map(n=>`<i class="${n<=NIV[e.k]?"on":""}"></i>`).join("")}<b>${NIVN[NIV[e.k]]}</b></div>`)+(L.mode==="train"&&!L.uid&&e.u?`<div class="dou">Chapitre ${e.u} · ${COURT[e.u]}</div>`:"");
  L.state={};const fo=L.fo=forme(e);B.dataset.f=fo;delete B.dataset.r;
  const choisit=(o,v)=>{$$("#ex-body .opt").forEach(x=>x.classList.remove("sel"));o.classList.add("sel");L.state.pick=v;btn.disabled=false};
  if(e.k==="tf"&&fo==="glisse"){
    B.innerHTML=ov+`<div class="ex-q">Vrai ou faux ?</div><div class="ex-h">Glisse la carte, ou touche.</div><div class="vf"><div class="vfc" id="vfc"><span>${e.s}</span></div></div><div class="opts vfb"><button class="opt" data-i="1"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><span>Faux</span></button><button class="opt" data-i="0"><span>Vrai</span><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div><div class="fb" id="fb"></div>`;
    const c=$("#vfc"),b=$$("#ex-body .opt"),va=k=>{if(L.state.fait)return;L.state.fait=1;c.dataset.off=1;JX.revenir(c);b.forEach(x=>x.style.setProperty("--f",0));choisit(b[k],k?0:1);c.insertAdjacentHTML("beforeend",`<em class="${k?"v":"f"}">${k?"Vrai":"Faux"}</em>`);const q=L,n=L.idx;setTimeout(()=>{if(L===q&&L.idx===n&&isOn("ex")&&!$(".ex-foot").classList.contains("feuille"))check()},420)};
    JX.glisser(c,va,v=>{b[0].style.setProperty("--f",Math.max(0,-v));b[1].style.setProperty("--f",Math.max(0,v))});b.forEach((x,k)=>x.onclick=()=>va(k));
  } else if(e.k==="qcm"&&fo==="trou"){
    const o=shuffle(e.c.map((c,i)=>i)),q=e.q.trim().replace(/\s*(…|\.\.\.)$/,"");
    B.innerHTML=ov+`<div class="ex-q">${q} <span class="trou" id="trou">&nbsp;</span></div><div class="ex-h">Glisse la bonne étiquette dans le trou.</div><div class="etq">${o.map(i=>`<button class="opt" data-i="${i}"><span>${e.c[i]}</span></button>`).join("")}</div><div class="fb" id="fb"></div>`;
    const t=$("#trou"),mets=b=>{$$("#ex-body .opt").forEach(x=>{x.style.transform="";x.classList.toggle("mis",x===b)});t.textContent=e.c[+b.dataset.i];t.className="trou plein";choisit(b,+b.dataset.i);vibre(8)};
    $$("#ex-body .opt").forEach(b=>{let x0,y0,on=false,bouge=false;b.style.touchAction="none";b.onpointerdown=v=>{if(b.disabled)return;on=true;bouge=false;x0=v.clientX;y0=v.clientY;b.style.transition="none";try{b.setPointerCapture(v.pointerId)}catch(_){}};b.onpointermove=v=>{if(!on)return;const dx=v.clientX-x0,dy=v.clientY-y0;if(Math.hypot(dx,dy)>6){bouge=true;b.classList.add("vole")}if(bouge){b.style.transform=`translate(${dx}px,${dy}px) rotate(-2deg)`;const z=t.getBoundingClientRect();t.classList.toggle("vise",v.clientY<z.bottom+40&&v.clientY>z.top-40)}};
      const lache=v=>{if(!on)return;on=false;b.classList.remove("vole");b.style.transition="transform .3s cubic-bezier(.3,1.5,.5,1)";const pris=bouge&&v.type==="pointerup"&&v.clientY<t.getBoundingClientRect().bottom+40;t.classList.remove("vise");if(pris)mets(b);else b.style.transform="";setTimeout(()=>bouge=false,0)};b.onpointerup=lache;b.onpointercancel=lache;b.onclick=()=>{if(!bouge)mets(b)}});
  } else if(e.k==="qcm"&&fo==="elimine"){
    const o=shuffle(e.c.map((c,i)=>i));B.innerHTML=ov+`<div class="ex-q">${e.q}</div><div class="ex-h">Barre les 2 fausses, garde la bonne.</div><div class="opts eli">${o.map(i=>`<button class="opt" data-i="${i}" aria-pressed="false"><span>${e.c[i]}</span><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`).join("")}</div><div class="fb" id="fb"></div>`;
    const b=$$("#ex-body .opt");b.forEach(x=>x.onclick=()=>{const r=b.filter(z=>!z.classList.contains("raye"));if(!x.classList.contains("raye")&&r.length===1)return;x.classList.toggle("raye");x.setAttribute("aria-pressed",x.classList.contains("raye"));vibre(8);const s=b.filter(z=>!z.classList.contains("raye"));b.forEach(z=>z.classList.remove("sel"));if(s.length===1){s[0].classList.add("sel");L.state.pick=+s[0].dataset.i;btn.disabled=false}else{btn.disabled=true}});
  } else if(e.k==="qcm"&&fo==="molette"){
    const o=shuffle(e.c.map((c,i)=>i));B.innerHTML=ov+`<div class="ex-q">${e.q}</div><div class="ex-h">Fais tourner jusqu'à la bonne réponse.</div><div class="mol"><i></i><div class="mos" id="mos">${o.map(i=>`<button class="opt" data-i="${i}"><span>${e.c[i]}</span></button>`).join("")}</div></div><div class="fb" id="fb"></div>`;
    const s=$("#mos"),b=$$("#ex-body .opt"),haut=78,lit=()=>{if(b[0].disabled)return;const k=Math.max(0,Math.min(b.length-1,Math.round(s.scrollTop/haut)));if(!b[k].classList.contains("sel")){choisit(b[k],+b[k].dataset.i);vibre(6)}};s.onscroll=()=>{lit();b.forEach((x,k)=>{const d=k-s.scrollTop/haut;x.style.transform=`perspective(500px) rotateX(${-d*32}deg) scale(${1-Math.min(.22,Math.abs(d)*.13)})`;x.style.opacity=1-Math.min(.62,Math.abs(d)*.42)})};
    b.forEach((x,k)=>x.onclick=()=>s.scrollTo({top:k*haut,behavior:calme()?"auto":"smooth"}));s.scrollTop=b.length>2?haut:0;lit();s.onscroll();
  } else if(e.k==="qcm"||e.k==="tf"){
    const choices=e.k==="tf"?["Vrai","Faux"]:e.c;
    const order=e.k==="tf"?[0,1]:shuffle(choices.map((c,i)=>i));
    B.innerHTML=ov+`<div class="ex-q">${e.k==="tf"?e.s:e.q}</div>${e.img?`<img class="sup" src="ill/${e.img[0]}.jpg" alt="${e.img[1]}">`:""}<div class="ex-h">${e.k==="tf"?"Choisis ton tampon.":fo==="bulles"?"Attrape la bonne bulle.":"Choisis la bonne réponse."}</div><div class="opts ${fo==="bulles"?"bul":fo==="tampon"?"tamp":""}">${order.map((ci,n)=>`<button class="opt" data-i="${ci}"><span class="k">${"ABCD"[n]}</span><span>${choices[ci]}</span></button>`).join("")}</div><div class="fb" id="fb"></div>`;
    $$("#ex-body .opt").forEach(o=>o.onclick=()=>{$$("#ex-body .opt").forEach(x=>x.classList.remove("sel"));o.classList.add("sel");L.state.pick=+o.dataset.i;btn.disabled=false});
  } else if(e.k==="pick"){
    const order=shuffle(e.v.map((x,i)=>i));
    B.innerHTML=ov+`<div class="ex-q">${e.q}</div><div class="ex-h">${e.ab?"Compare les deux versions.":"Touche l'image."}</div><div class="picks n${order.length} ${e.g?"g2":""} ${e.ab?"ab":""}">${order.map((i,n)=>`<button class="opt vis" data-i="${i}" aria-label="${e.ab?"Version":"Image"} ${"ABC"[n]}">${e.ab?`<span class="vh">Version ${"ABC"[n]}<i></i></span>${e.v[i]}`:`${e.v[i]}<span class="k">${"ABC"[n]}</span>`}</button>`).join("")}</div><div class="fb" id="fb"></div>`;
    $$("#ex-body .opt").forEach(o=>o.onclick=()=>{$$("#ex-body .opt").forEach(x=>x.classList.remove("sel"));o.classList.add("sel");L.state.pick=+o.dataset.i;btn.disabled=false});
  } else if(e.k==="spot"){
    const [w,h]=e.s;
    B.innerHTML=ov+`<div class="ex-q">${e.q}</div><div class="spot" style="aspect-ratio:${w}/${h};max-width:${w>=h?390:Math.round((w>600?450:400)*w/h)}px">${e.svg}${e.z.map((p,i)=>`<button class="zone" data-i="${i}" aria-label="${p.l}" style="left:${100*p.x/w}%;top:${100*p.y/h}%;width:${100*p.w/w}%;height:${100*p.h/h}%"></button>`).join("")}</div><div class="fb" id="fb"></div>`;
    $$("#ex-body .zone").forEach(o=>o.onclick=()=>{$$("#ex-body .zone").forEach(x=>x.classList.remove("sel"));o.classList.add("sel");L.state.pick=+o.dataset.i;btn.disabled=false});
  } else if(e.k==="type"&&fo==="lettres"){
    const w=[...e.a.toUpperCase()],plus=w.length<=8?shuffle([..."AEILNORSTU"].filter(x=>!w.includes(x))).slice(0,w.length<=5?3:2):[],T=shuffle([...w,...plus]);
    B.innerHTML=ov+`<div class="ex-q">${e.q}</div><div class="ex-h">Remets les lettres dans l'ordre.</div><div class="cases ${w.length>9?"petit":""}" id="cases">${w.map((_,i)=>`<button data-c="${i}" aria-label="Case ${i+1}"></button>`).join("")}</div><div class="lets">${T.map((l,i)=>`<button data-l="${i}">${l}</button>`).join("")}</div><input id="inp" type="hidden"><div class="fb" id="fb"></div>`;
    const P=w.map(()=>-1),cs=$$("#cases button"),ls=$$(".lets button"),maj=()=>{cs.forEach((c,i)=>{const t=P[i]<0?"":T[P[i]];if(t&&c.textContent!==t){c.classList.remove("pose");void c.offsetWidth;c.classList.add("pose")}c.textContent=t;c.classList.toggle("on",!!t)});ls.forEach((l,i)=>l.classList.toggle("pris",P.includes(i)));$("#inp").value=P.map(i=>i<0?"":T[i]).join("");btn.disabled=P.includes(-1)};
    ls.forEach((l,i)=>l.onclick=()=>{if(P.includes(i)||$("#inp").disabled)return;const k=P.indexOf(-1);if(k<0)return;P[k]=i;vibre(8);maj()});cs.forEach((c,i)=>c.onclick=()=>{if($("#inp").disabled)return;P[i]=-1;maj()});
  } else if(e.k==="type"){
    B.innerHTML=ov+`<div class="ex-q">${e.q}</div><div class="ex-h">Écris la réponse.</div><input class="inp" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse"><div class="fb" id="fb"></div>`;
    const inp=$("#inp");inp.oninput=()=>{btn.disabled=!inp.value.trim()};inp.onkeydown=ev=>{if(ev.key==="Enter"&&!btn.disabled)btn.click()};setTimeout(()=>inp.focus({preventScroll:true}),50);
  } else if(e.k==="voc"){
    const nb=e.n||e.m.length;
    B.innerHTML=ov+`<div class="ex-q">${e.q}</div><div class="ex-h">Écris de mémoire. Les petites fautes passent.</div><textarea class="inp voc" id="inp" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ta réponse" placeholder="Ta réponse"></textarea><button class="lien sais" id="sais">Je ne sais plus</button><div class="fb" id="fb"></div>`;
    const inp=$("#inp");inp.oninput=()=>{btn.disabled=!inp.value.trim()};$("#sais").onclick=()=>{inp.value="";check()};setTimeout(()=>inp.focus({preventScroll:true}),50);
  } else if(e.k==="pairs"){
    const left=shuffle(e.p.map((p,i)=>({t:p[0],i}))),right=shuffle(e.p.map((p,i)=>({t:p[1],i})));
    B.innerHTML=ov+`<div class="ex-q">${e.t}</div><div class="ex-h">Associe les paires.</div><div class="pairs" id="pairs">${left.map((x,n)=>`<button class="opt" data-side="l" data-i="${x.i}">${x.t}</button><button class="opt" data-side="r" data-i="${right[n].i}">${right[n].t}</button>`).join("")}</div><div class="fb" id="fb"></div>`;
    L.state={sel:null,done:0,errors:0};
    $$("#pairs .opt").forEach(o=>o.onclick=()=>{
      if(o.classList.contains("done"))return;
      const s=L.state;
      if(s.sel&&s.sel===o){o.classList.remove("sel");s.sel=null;return}
      if(!s.sel||s.sel.dataset.side===o.dataset.side){if(s.sel)s.sel.classList.remove("sel");s.sel=o;o.classList.add("sel");return}
      if(s.sel.dataset.i===o.dataset.i){[s.sel,o].forEach(x=>{x.classList.remove("sel");x.classList.add("done")});s.done++;s.sel=null;if(s.done===e.p.length){btn.disabled=false;btn.click()}}
      else{s.errors++;[s.sel,o].forEach(x=>{x.classList.add("ko","shake");setTimeout(()=>x.classList.remove("ko","shake","sel"),450)});s.sel=null}
    });
  } else if(e.k==="sort"&&fo==="touche"){
    const n=k=>e.items.filter(i=>i[1]===k).length,k=Math.random()<.5?0:1,its=shuffle(e.items.map((it,i)=>i));L.state={multi:true,k,errors:0};
    B.innerHTML=ov+`<div class="ex-q">${e.t}</div><div class="ex-h">Touche toutes les bonnes cartes : <b class="cible">${e.cats[k]}</b></div><div class="opts tou">${its.map(i=>`<button class="opt" data-i="${i}" aria-pressed="false"><span>${e.items[i][0]}</span><i></i></button>`).join("")}</div><div class="fb" id="fb"></div>`;
    $$("#ex-body .opt").forEach(b=>b.onclick=()=>{b.classList.toggle("sel");b.setAttribute("aria-pressed",b.classList.contains("sel"));btn.disabled=!$("#ex-body .opt.sel")});
  } else if(e.k==="sort"){
    const items=shuffle(e.items.map((it,i)=>({t:it[0],c:it[1],i})));
    L.state={items,pos:0,errors:0,placed:e.cats.map(()=>[])};
    B.innerHTML=ov+`<div class="ex-q">${e.t}</div><div class="ex-h">${e.cats.length===2?"Glisse la carte du bon côté, ou touche.":"Touche la bonne catégorie pour chaque élément."}</div>
      <div class="sort-item" id="s-item"></div>
      <div class="cats ${e.cats.length===3||e.cats.length===5?"c3":""}" id="cats">${e.cats.map((c,i)=>`<button class="cat" data-c="${i}"><b>${c}</b><div class="placed" id="pl${i}"></div></button>`).join("")}</div><div class="fb" id="fb"></div>`;
    const draw=()=>{const s=L.state;const it=s.items[s.pos];$("#s-item").innerHTML=it?`<span class="cnt">${s.pos+1}/${s.items.length}</span><div class="card-item pop" key="${s.pos}">${it.t}</div>`:``;const k=$("#s-item .card-item"),K=$$("#cats .cat");if(k&&e.cats.length===2){k.classList.add("gl");JX.glisser(k,d=>{if(d===it.c){JX.envoler(k,d);const q=L;setTimeout(()=>{if(L===q&&isOn("ex"))K[d].click()},230)}else{JX.revenir(k);K[d].click()}},v=>{K[0].style.setProperty("--f",Math.max(0,-v));K[1].style.setProperty("--f",Math.max(0,v))});K.forEach(x=>x.style.setProperty("--f",0))}};
    draw();
    $$("#cats .cat").forEach(b=>b.onclick=()=>{const s=L.state;const it=s.items[s.pos];if(!it)return;const c=+b.dataset.c;
      if(c===it.c){b.classList.add("ok");setTimeout(()=>b.classList.remove("ok"),350);$("#pl"+c).insertAdjacentHTML("beforeend",`<span>${it.t}</span>`);s.pos++;if(s.pos>=s.items.length){btn.disabled=false;setTimeout(()=>btn.click(),250)}else draw()}
      else{s.errors++;b.classList.add("ko","shake");$("#s-item .card-item")?.classList.add("shake");setTimeout(()=>{b.classList.remove("ko","shake");$("#s-item .card-item")?.classList.remove("shake")},400)}});
  } else if(e.k==="order"&&fo==="deplace"){
    let it=shuffle(e.items.map((t,i)=>i));while(it.every((v,i)=>v===i))it=shuffle(it);L.state={picked:it.slice()};
    B.innerHTML=ov+`<div class="ex-q">${e.t}</div><div class="ex-h">Déplace les étapes dans le bon ordre.</div><div class="ord dep" id="ord">${it.map(i=>`<button class="opt" data-i="${i}"><span>${e.items[i]}</span><svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"/></svg></button>`).join("")}</div><div class="fb" id="fb"></div>`;
    const O=$("#ord"),maj=()=>{L.state.picked=$$("#ord .opt").map(x=>+x.dataset.i);btn.disabled=false};O.addEventListener("maj",maj);
    $$("#ord .opt").forEach(b=>{let y0=0,on=false;const saut=(v,av)=>{const r=v.getBoundingClientRect().top;O.insertBefore(b,av?v:v.nextSibling);const d=r-v.getBoundingClientRect().top;if(!calme())v.animate([{transform:`translateY(${d}px)`},{transform:"none"}],{duration:200,easing:"ease-out"});vibre(6);maj();return d};
      b.onpointerdown=v=>{if(b.disabled)return;on=true;y0=v.clientY;b.classList.add("vole");b.style.transition="none";try{b.setPointerCapture(v.pointerId)}catch(_){}};
      b.onpointermove=v=>{if(!on)return;let dy=v.clientY-y0;const n=b.nextElementSibling,p=b.previousElementSibling,H=b.offsetHeight+12;if(n&&dy>H*.55){saut(n,false);y0+=H;dy-=H}else if(p&&dy<-H*.55){saut(p,true);y0-=H;dy+=H}b.style.transform=`translateY(${dy}px) scale(1.03)`};
      b.onpointerup=b.onpointercancel=()=>{if(!on)return;on=false;b.classList.remove("vole");b.style.transition="transform .25s cubic-bezier(.3,1.5,.5,1)";b.style.transform=""};
      b.onkeydown=v=>{if(v.key==="ArrowDown"&&b.nextElementSibling){saut(b.nextElementSibling,false);b.focus()}if(v.key==="ArrowUp"&&b.previousElementSibling){saut(b.previousElementSibling,true);b.focus()}}});
  } else if(e.k==="order"){
    const items=shuffle(e.items.map((t,i)=>({t,i})));
    L.state={picked:[]};
    const draw=()=>{$("#ord").innerHTML=items.map(x=>{const pos=L.state.picked.indexOf(x.i);return `<button class="opt" data-i="${x.i}"><span class="n ${pos<0?'e':''}">${pos<0?"·":pos+1}</span><span>${x.t}</span></button>`}).join("");
      $$("#ord .opt").forEach(o=>o.onclick=()=>{const i=+o.dataset.i;const p=L.state.picked;const at=p.indexOf(i);if(at>=0)p.splice(at);else p.push(i);btn.disabled=p.length!==e.items.length;draw()})};
    B.innerHTML=ov+`<div class="ex-q">${e.t}</div><div class="ex-h">Touche les éléments dans le bon ordre. Retouche pour annuler.</div><div class="ord" id="ord"></div><div class="fb" id="fb"></div>`;draw();
  }
}
function check(){
  const e=L.queue[L.idx];let ok=false,shown="",titre="";
  if(e.k==="qcm"){ok=L.state.pick===e.a;$$("#ex-body .opt").forEach(o=>{o.disabled=true;if(+o.dataset.i===e.a)o.classList.add("ok");else if(+o.dataset.i===L.state.pick)o.classList.add("ko")})}
  else if(e.k==="pick"){ok=L.state.pick===e.a;$$("#ex-body .opt").forEach(o=>{o.disabled=true;if(+o.dataset.i===e.a)o.classList.add("ok");else if(+o.dataset.i===L.state.pick)o.classList.add("ko")})}
  else if(e.k==="spot"){ok=e.z[L.state.pick].ok;$$("#ex-body .zone").forEach(o=>{o.disabled=true;const i=+o.dataset.i;if(e.z[i].ok)o.classList.add("ok");else if(i===L.state.pick)o.classList.add("ko")});shown=ok?"":`Tu as touché : ${e.z[L.state.pick].l.toLowerCase()}. `}
  else if(e.k==="tf"){ok=(L.state.pick===0)===e.a;$$("#ex-body .opt").forEach(o=>{o.disabled=true;if((+o.dataset.i===0)===e.a)o.classList.add("ok");else if(+o.dataset.i===L.state.pick)o.classList.add("ko")})}
  else if(e.k==="type"){const sa=juge(e,$("#inp").value);ok=sa>0;$("#inp").disabled=true;$("#inp").style.borderColor=ok?"#2E8B6B":"var(--terra)";shown=sa===2?"":`${ok?"Ça s'écrit":"Réponse"} : <b style="display:inline">${e.a}</b>. `}
  else if(e.k==="voc"){const c=corrigeVoc(e,$("#inp").value);ok=c.ok;titre=ok?"":(c.oui.length?`Presque : ${c.oui.length} sur ${c.need}.`:"On le revoit tout de suite.");$("#inp").disabled=true;$("#sais").remove();
    const manque=ok?[]:c.non.slice(0,Math.max(e.n?c.need-c.oui.length:c.non.length,0));shown=`<span class="mots">${c.oui.map(x=>`<i class="oui">${x}</i>`).join("")}${manque.map(x=>`<i class="non">${x}</i>`).join("")}</span>`}
  else if(e.k==="sort"&&L.state.multi){let er=0;$$("#ex-body .opt").forEach(o=>{o.disabled=true;const doit=e.items[+o.dataset.i][1]===L.state.k,mis=o.classList.contains("sel");if(doit!==mis)er++;if(doit)o.classList.add("ok");else if(mis)o.classList.add("ko");else o.classList.add("neutre")});ok=!er;shown=ok?"":`${er} erreur${er>1?"s":""}. `}
  else if(e.k==="sort"){ok=L.state.errors===0;$$("#cats .cat").forEach(o=>o.disabled=true);shown=ok?"":`${L.state.errors} erreur${L.state.errors>1?"s":""} en route. `}
  else if(e.k==="pairs"){ok=L.state.errors===0;$$("#pairs .opt").forEach(o=>o.disabled=true);shown=ok?"":`${L.state.errors} erreur${L.state.errors>1?"s":""} en route. `}
  else if(e.k==="order"){ok=L.state.picked.every((v,i)=>v===i);$$("#ord .opt").forEach(o=>{o.disabled=true;const i=+o.dataset.i;const pos=L.state.picked.indexOf(i);o.classList.add(pos===i?"ok":"ko")});shown=ok?"":`Ordre juste : ${e.items.join(" › ")}. `}
  $("#ex-body").dataset.r=ok?"ok":"ko";
  const first=!L.seen[e.id];L.seen[e.id]=true;if(first&&L.exam){const p=L.per[e.u]=L.per[e.u]||[0,0];p[1]++;if(ok)p[0]++}
  if(L.duel&&ok){if(first)L.ok1++}else{const r=S.ex[e.id]||{w:0,n:0,last:0};r.n++;r.last=Date.now();if(ok){if(first)L.ok1++;r.w=Math.max(0,r.w-1)}else{r.w=Math.min(5,r.w+2);if(!L.duel&&(L.again[e.id]||0)<2){L.again[e.id]=(L.again[e.id]||0)+1;L.queue.push(e)}}S.ex[e.id]=r}
  if(first&&!L.duel)CL.note(e,ok,L.ouv?"q":"r");
  if(first)L.serie=ok?(L.serie||0)+1:0;$("#s-ex").classList.toggle("feu",(L.serie||0)>=3);
  if(ok&&first){const f=document.createElement("div"),cb=[3,5,8,12,16,20].includes(L.serie);f.className=cb?"xpfloat combo":"xpfloat";f.innerHTML=cb?`<svg viewBox="0 0 24 24"><path d="M12 22c4 0 7-3 7-7 0-3-2-5-3-7-1 2-2 3-3 3 0-3-1-6-4-8 0 4-4 6-4 11 0 4 3 8 7 8z"/></svg>${L.serie} d'affilée`:"+"+XP_OK+" XP";$("#ex-body").appendChild(f);setTimeout(()=>f.remove(),cb?1500:900);if(cb)vibre([15,40,15,40,30]);flyStars()}
  const fb=$("#fb");fb.className="fb "+(ok?"ok":"ko");fb.innerHTML=PS.reagit(ok,L.serie)+`<b>${ok?["Bien joué !","Exact.","Oui !","Parfait."][Math.random()*4|0]:titre||"Pas tout à fait."}</b><span>${shown}${e.k==="voc"&&mots(e.w).join()===mots(e.m.map(t=>t[0]).join(" ")).join()?"":e.w||""}</span>`;
  const F=$(".ex-foot");F.className="ex-foot feuille "+(ok?"ok":"ko");F.prepend(fb);PS.peins(fb);vibre(ok?15:[30,50,30]);if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  const btn=$("#ex-btn");btn.disabled=false;btn.textContent="Continuer";btn.className="btn "+(ok?"vert":"");btn.onclick=()=>next();
  document.onkeydown=ev=>{if(ev.key==="Enter"){document.onkeydown=null;next()}};
  save();
}
function flyStars(){try{const tgt=$("#ex-cnt").getBoundingClientRect();const src=($("#ex-body .opt.ok")||$("#ex-body .zone.ok")||$("#ex-body .fb")||$("#ex-body")).getBoundingClientRect();for(let k=0;k<6;k++){const s=document.createElement("div");s.className="star";s.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.3l7.1-.7z"/></svg>';const x0=src.left+src.width*(0.2+0.6*Math.random()),y0=src.top+src.height/2;s.style.left=x0+"px";s.style.top=y0+"px";document.body.appendChild(s);const dx=tgt.left+tgt.width/2-x0,dy=tgt.top+tgt.height/2-y0;s.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${dx*0.5+(Math.random()-0.5)*80}px,${dy*0.5-60}px) scale(1.2)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.4)`,opacity:0}],{duration:700+k*60,easing:"cubic-bezier(.3,.7,.3,1)",delay:k*40}).onfinish=()=>s.remove()}setTimeout(()=>{const c=$("#ex-cnt").parentElement;c.animate([{transform:"scale(1)"},{transform:"scale(1.18)"},{transform:"scale(1)"}],{duration:300})},650)}catch(e){}}
function next(){document.onkeydown=null;L.idx++;if(L.idx>=L.queue.length)finish();else renderEx()}
function finish(){
  if(L.duel){JX.finDuel(L);return}if(L.defi)S.defi=JX.cle();
  const pav=PS.photo();touchWeek();const avant=level().name;if(L.ouv)CL.fini();
  let gained=L.ok1*XP_OK,unitJustDone=false;S.xp+=gained;bumpWeek();
  if(L.mode==="lesson"){const k=lid(L.uid,L.li);const firstTime=!S.lessons[k];S.last=firstTime?k:S.last;S.lessons[k]={t:Date.now(),s:L.ok1,n:L.total};if(firstTime){S.xp+=XP_LESSON;gained+=XP_LESSON}else{S.xp+=5;gained+=5}
    unitJustDone=firstTime&&unitDone(unit(L.uid));if(unitJustDone){S.xp+=50;gained+=50}}
  else{S.xp+=XP_TRAIN;gained+=XP_TRAIN}
  if(L.ouv&&S.qd){L.ok1=S.qd.ok;L.total=S.qd.ids.length}
  save();const pg=PS.gains(pav);
  const u=unit(L.uid);
  const left=L.queue.slice(0,L.total).filter(e=>(S.ex[e.id]||{}).w>0).length;
  const chest=L.mode==="lesson"&&u&&u.lessons[L.li].mix;
  $("#s-rw").classList.toggle("coffre",!!chest);
  const pj=L.ok1/L.total;$("#s-rw").classList.toggle("avecrond",!chest&&!unitJustDone);$("#rw-stamp").innerHTML=(!chest&&!unitJustDone?`<div class="rond"><svg viewBox="0 0 120 120"><defs><linearGradient id="gr"><stop stop-color="#E0876A"/><stop offset="1" stop-color="#FFCB8A"/></linearGradient></defs><circle cx="60" cy="60" r="54"/>${pj?`<circle class="v" cx="60" cy="60" r="54" pathLength="100" stroke-dasharray="${100*pj} 100"/>`:""}</svg><div><b>${L.ok1}/${L.total}</b><small>${L.ok1>1?"justes":"juste"}</small></div></div>`:"")+(chest?`<div class="cof"><img class="a" src="ill/coffre_ferme.png" alt=""><img class="b" src="ill/coffre_ouvert.png" alt=""></div>`:"")+(unitJustDone?`<div class="stampbig">${badgeSVG(u,true)}</div>`:"");
  const gr=level(),monte=gr.name!==avant;
  $("#s-rw").classList.toggle("deblo",!!unitJustDone);$("#s-rw").classList.toggle("sansguide",!!L.exam);
  $("#rw-grade").innerHTML=(S.av?"":monte?`<div class="promo"><span>Promotion dans l'agence</span><s>${avant}</s><b>${gr.name}</b></div>`:unitJustDone?`<div class="grade"><b>${gr.name}</b><div><i style="--w:${gr.pc}%"></i></div><span>${gr.txt}</span></div>`:"")+(L.exam?`<div class="parch">${Object.entries(L.per).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([u,p])=>`<div><b>${u}. ${COURT[u]}</b><span><i style="width:${100*p[0]/p[1]}%"></i></span><em>${p[0]}/${p[1]}</em></div>`).join("")}</div>`:"");
  $("#rw-grade").insertAdjacentHTML("beforeend",PS.bilan());PS.peins($("#rw-grade"));
  $("#rw-title").textContent=L.ouv?"Bien échauffé !":L.exam?"Révision finie":unitJustDone?"Badge débloqué !":(L.mode==="train"?"Entraînement fini":"Leçon terminée");
  $("#rw-sub").textContent=L.ouv?(CL.arevoir().length?"À revoir : "+CL.arevoir().join(", ")+".":"Tout est juste !"):unitJustDone?u.title:(L.exam?(w=>w[1][0]<w[1][1]?"À revoir d'abord : chapitre "+w[0]+", "+COURT[w[0]]+".":"Tout est juste !")(Object.entries(L.per).sort((x,y)=>x[1][0]/x[1][1]-y[1][0]/y[1][1])[0]):L.mode==="train"?"Les notions ratées reviendront plus souvent.":(u?u.lessons[L.li].t:""));
  $("#rw-bt").textContent=unitJustDone?"Bravo":(L.ok1===L.total?"Sans faute":"Le conseil");
  $("#rw-tip").textContent=unitJustDone?"Tout le chapitre tient. Reviens le visiter dans une semaine avec un entraînement, c'est là que ça devient durable.":(L.ok1===L.total?"Rien à redire. La prochaine leçon t'attend sur le parcours.":TIPS[Math.random()*TIPS.length|0]);
  $("#s-rw .guide img").src=L.ouv?"mascotte/prof-fini.webp":"ill/guide.png";$("#s-rw .guide").classList.toggle("pf",!!L.ouv);if(L.ouv){$("#rw-bt").textContent=L.ok1>=L.total*.7?"Tu vois, tu savais !":"C'est fait pour ça.";$("#rw-tip").textContent=L.ok1===L.total?"Là, tu m'impressionnes.":L.ok1>=L.total*.7?"On reprend le reste en cours.":"Mieux vaut se tromper ici. On en reparle en cours."}
  compte($("#rw-xp"),gained,"+");$("#rw-xp-total").textContent=S.xp;$("#rw-score").textContent=L.ok1+"/"+L.total;$("#rw-left").textContent=left;
  $("#rw-again").style.display=left?"block":"none";
  $("#rw-pa").hidden=!unitJustDone;$("#rw-pa").onclick=()=>JX.partager(u.id);
  $("#rw-btn").textContent=unitJustDone?"Retour au parcours":"Continuer";
  const c=$("#confetti");c.innerHTML="";if(L.ok1>=L.total*0.7||unitJustDone||monte){const cols=["#B43B2C","#E0876A","#CFECE5","#D9A43B","#124942"];for(let i=0;i<36;i++){const s=document.createElement("i");s.style.left=Math.random()*100+"%";s.style.background=cols[i%5];s.style.animationDelay=(Math.random()*.8+(chest?1.1:0))+"s";c.appendChild(s)}}
  show("rw");clearTimeout(finish.t);finish.t=setTimeout(()=>{if(!isOn("ex"))PS.fete(pg)},calme()?300:1900);
  $("#rw-btn").onclick=()=>{if(L.jeu){JX.aller();return}if(L.exam){renderReviser();show("train");return}if(L.uid||L.ech)openUnit(L.uid||L.ech);else goHome()};
  $("#rw-again").onclick=()=>{const wrong=L.queue.filter((e,i)=>i<L.total&&(S.ex[e.id]||{}).w>0);const uniq=[...new Map(wrong.map(e=>[e.id,e])).values()];if(!uniq.length){toast("Tout est juste !");return}L={uid:L.uid,li:L.li,title:L.title,queue:uniq,idx:0,total:uniq.length,ok1:0,seen:{},again:{},mode:"train"};show("ex");renderEx()};
}
const closeQuit=()=>{$("#quit").hidden=true;$("#ex-quit").focus()};
$("#ex-quit").onclick=()=>{$("#quit").hidden=false;$("#q-stay").focus()};
$("#q-stay").onclick=closeQuit;$("#quit").onclick=ev=>{if(ev.target.id==="quit")closeQuit()};$("#quit").onkeydown=ev=>{ev.stopPropagation();if(ev.key==="Escape")closeQuit()};
const sortir=()=>{$("#quit").hidden=true;document.onkeydown=null;if(L.jeu)JX.aller();else if(L.exam){renderReviser();show("train")}else if(L.uid||L.ech)openUnit(L.uid||L.ech);else goHome()};
$("#q-go").onclick=sortir;$("#chap-back").onclick=goHome;
// bouton retour du téléphone
addEventListener("popstate",ev=>{SANS=!!ev.hasUAVisualTransition;const m=location.hash.match(/^#u(\d+)$/);
  if($("#s-ex").classList.contains("on")){try{history.pushState(null,"",L.uid?"#u"+L.uid:base())}catch(e){}$("#quit").hidden=false;$("#q-stay").focus();return}
  if(isOn("jeu")){JX.aller();return}
  if(m)openUnit(+m[1],true);else if(!/verif/.test(location.hash))goHome()});

// ---------- installation sur le téléphone ----------
const IKEY="studio_rev_install_off";let promptEv=null;
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const isAndroid=()=>/Android/.test(navigator.userAgent);
const inApp=()=>/Instagram|FBAN|FBAV|Snapchat|TikTok|musical_ly|BytedanceWebview|Line\/|; wv\)/i.test(navigator.userAgent)||(isIOS()&&!/Safari\//.test(navigator.userAgent));
const isOn=id=>$("#s-"+id).classList.contains("on");
let installed=false;
const instOff=()=>{try{return !!localStorage.getItem(IKEY)}catch(e){return false}};
addEventListener("beforeinstallprompt",ev=>{ev.preventDefault();promptEv=ev;if(isOn("path"))renderPath()});
addEventListener("appinstalled",()=>{promptEv=null;installed=true;if(isOn("inst"))renderInstall();else{toast("Appli installée.");if(isOn("path"))renderPath()}});
const TEL=x=>`<svg viewBox="0 0 96 96" aria-hidden="true"><rect x="8" y="4" width="80" height="88" rx="12" fill="#fff" stroke="#19191B" stroke-width="2.5"/>${x}</svg>`;
const TAP=(x,y,r=13)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#B43B2C" stroke-width="3"/>`;
const LINES='<path d="M20 20h56M20 30h40" stroke="#E6D3CC" stroke-width="5" stroke-linecap="round"/>';
const ROW=(y,on)=>`<rect x="16" y="${y}" width="64" height="16" rx="5" fill="${on?"#CFECE5":"#F3EBE3"}"/>`;
const PLUS='<rect x="62" y="45" width="12" height="12" rx="3" fill="none" stroke="#124942" stroke-width="2"/><path d="M68 48v6M65 51h6" stroke="#124942" stroke-width="2" stroke-linecap="round"/><path d="M22 51h30" stroke="#124942" stroke-width="4" stroke-linecap="round"/>';
const ICO='<rect x="22" y="34" width="28" height="28" rx="7" fill="#B43B2C"/><text x="34" y="55" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="700" font-size="20" fill="#FFFAF5">S</text><circle cx="44" cy="53" r="2.4" fill="#CFECE5"/>';
const D={
 share:TEL(LINES+'<path d="M8 66h80" stroke="#E6D3CC" stroke-width="2"/><path d="M42 74h-3v11h18V74h-3M48 80V69M44 72l4-4 4 4" fill="none" stroke="#124942" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'+TAP(48,77,14)),
 row:TEL(ROW(20)+ROW(43,1)+ROW(66)+PLUS+'<rect x="13" y="40" width="70" height="22" rx="8" fill="none" stroke="#B43B2C" stroke-width="3"/>'),
 add:TEL(ICO+'<path d="M58 44h16M58 53h10" stroke="#E6D3CC" stroke-width="4" stroke-linecap="round"/><rect x="50" y="12" width="28" height="13" rx="6.5" fill="#124942"/><path d="M57 18.500h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="46" y="8" width="36" height="21" rx="10" fill="none" stroke="#B43B2C" stroke-width="3"/>'),
 dots:TEL('<path d="M8 30h80" stroke="#E6D3CC" stroke-width="2"/><rect x="16" y="13" width="42" height="9" rx="4.500" fill="#F3EBE3"/><g fill="#124942"><circle cx="73" cy="12" r="2"/><circle cx="73" cy="18" r="2"/><circle cx="73" cy="24" r="2"/></g><path d="M20 44h56M20 54h40" stroke="#E6D3CC" stroke-width="5" stroke-linecap="round"/>'+TAP(73,18,12)),
 ok:TEL(ICO+'<path d="M58 44h16M58 53h10" stroke="#E6D3CC" stroke-width="4" stroke-linecap="round"/><rect x="50" y="70" width="28" height="13" rx="6.500" fill="#124942"/><path d="M57 76.500h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="46" y="66" width="36" height="21" rx="10" fill="none" stroke="#B43B2C" stroke-width="3"/>')};
const STEP=(d,t,p)=>`<li>${D[d]}<div><b>${t}</b>${p?`<small>${p}</small>`:""}</div></li>`;
const ANDROID=`<ol class="steps">${STEP("dots","Touche ⋮ en haut")}${STEP("row","Ajouter à l'écran d'accueil","Ou « Installer l'application ».")}${STEP("ok","Confirme")}</ol>`;
function renderInstall(steps){
  const box=$("#inst"),ios=isIOS();let h;
  if(installed)h=`<h1>C'est installé.</h1><p>Ferme cette page. Ouvre l'icône.</p>`;
  else if(inApp())h=`<h1>Ouvre ${ios?"Safari":"Chrome"}</h1><p>Ici, l'appli ne peut pas s'installer.</p><button class="btn" id="i-copy">Copier le lien</button><p class="mini">Puis colle-le dans ${ios?"Safari":"Chrome"}.</p>`;
  else if(ios)h=`<h1>Installe l'appli</h1><p>3 touches. Une seule fois.</p><ol class="steps">${STEP("share","Touche Partager","Pas visible ? Touche d'abord •••.")}${STEP("row","Sur l'écran d'accueil","Fais défiler la liste.")}${STEP("add","Touche Ajouter")}</ol>`;
  else h=`<h1>Installe l'appli</h1><p>Une icône. Même sans réseau.</p>${steps?ANDROID:`<button class="btn" id="i-go">Installer</button>`}`;
  const begun=ios&&!installed&&Object.keys(S.lessons).length;
  box.innerHTML=`<img class="i-ico" src="icones/mascotte-192.png" alt="">${h}${begun?`<div class="i-code"><b>Déjà commencé ?</b> ${progCode()?`Note ton code : <span>${progCode()}</span>`:`Prends d'abord ton code dans le Carnet.`}</div>`:""}<button class="btn ghost" id="i-skip">${installed?"Rester ici":"Plus tard"}</button>`;
  $("#i-skip").onclick=()=>{try{localStorage.setItem(IKEY,"1")}catch(e){}renderPath();show("path")};
  const g=$("#i-go");if(g)g.onclick=async()=>{const p=promptEv;if(!p){renderInstall(true);return}promptEv=null;p.prompt();let c;try{c=await p.userChoice}catch(e){}if(!installed&&!(c&&c.outcome==="accepted"))renderInstall(true)};
  const c=$("#i-copy");if(c)c.onclick=async()=>{const u=location.origin+location.pathname;try{await navigator.clipboard.writeText(u);toast("Lien copié.")}catch(e){const m=box.querySelector(".mini");m.textContent=u;m.style.userSelect="all"}};
}
function wantInstall(){return !standalone()&&!instOff()&&(isIOS()||isAndroid())}
function installCard(){
  if(standalone()||installed||!(promptEv||isIOS()||isAndroid()))return null;
  const c=document.createElement("div");c.className="today";
  c.innerHTML=`<div class="tcard i-card"><img src="icones/mascotte-192.png" alt=""><b>L'appli sur ton écran</b><button class="pill">Installer</button></div>`;
  c.querySelector(".pill").onclick=()=>{renderInstall();show("inst")};
  return c;
}
// ---------- reprise avec prénom + code ----------
function restore(code,prenom){
  const r=readCode(code,prenom);if(!r.ok)return r;
  const t=Date.now()-8*864e5;
  UNITS.forEach((u,i)=>{for(let k=0;k<Math.min(r.units[i],u.lessons.length);k++)if(!S.lessons[lid(u.id,k)])S.lessons[lid(u.id,k)]={t,s:0,n:0}});
  S.xp=Math.max(S.xp,r.xp);S.name=prenom.trim().slice(0,30);S.hello=1;if(r.av)S.av=r.av;
  const t0=Date.UTC(2026,7,31,12);for(let k=0;k<r.streak;k++){const w=weekId(new Date(t0+(r.week-k)*6048e5));if(!S.weeks.includes(w))S.weeks.push(w)}
  save();return r;
}
// ---------- profil ----------

// ---------- code de progression (vérifiable par l'enseignante) ----------
const B32="0123456789ABCDEFGHJKMNPQRSTVWXYZ",SALT="le-studio-2026-v2",SALT1="le-studio-2026-villefranche";
const normName=s=>(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]/g,"");
function fnv(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h}
function weekIndex(d){const t0=Date.UTC(2026,7,31);return Math.max(0,Math.min(255,Math.floor(((d||Date.now())-t0)/6048e5)))}
function mask(name,sel=SALT,n=15){let m=0n;for(let i=0;i<3;i++)m=(m<<32n)|BigInt(fnv(name+"|"+sel+"|"+i));return m&((1n<<BigInt(n*5))-1n)}
function enc32(big,len){let s="";for(let i=0;i<len;i++){s=B32[Number(big&31n)]+s;big>>=5n}return s}
function dec32(s){let b=0n;for(const c of s){const v=B32.indexOf(c);if(v<0)return null;b=(b<<5n)|BigInt(v)}return b}
function progCode(){
  const name=normName(S.name);if(!name)return "";
  let b=0n;UNITS.forEach(u=>{const n=Math.min(15,u.lessons.filter((l,i)=>S.lessons[lid(u.id,i)]).length);b=(b<<4n)|BigInt(n)});
  b=(b<<12n)|BigInt(Math.min(4095,Math.round(S.xp/10)));b=(b<<4n)|BigInt(Math.min(15,streak()));b=(b<<8n)|BigInt(weekIndex());
  const pa=PS.code(),n=pa===null?15:19;if(pa!==null)b=(b<<20n)|BigInt(pa);const body=enc32(b^mask(name,SALT,n),n),chk=enc32(BigInt(fnv(body+"|"+name+"|"+SALT)),3);
  return (body+chk).replace(/(.{6})(?=.)/g,"$1-");
}
function readCode(code,prenom){
  const raw=(code||"").toUpperCase().replace(/O/g,"0").replace(/[IL]/g,"1").replace(/[^0-9A-Z]/g,"");
  if(raw.length!==18&&raw.length!==22)return {ok:false,why:"Le code doit faire 18 ou 22 caractères."};
  const nb=raw.length-3,body=raw.slice(0,nb),chk=raw.slice(nb);const name=normName(prenom);if(!name)return {ok:false,why:"Il faut le prénom exactement comme l'élève l'a écrit."};
  const sel=[SALT,SALT1].find(x=>enc32(BigInt(fnv(body+"|"+name+"|"+x)),3)===chk);if(!sel)return {ok:false,why:"Code ou prénom incorrect."};
  let b=dec32(body);if(b===null)return {ok:false,why:"Caractère inconnu."};b^=mask(name,sel,nb);let av=null;if(nb===19){av=PS.lis(Number(b&1048575n));b>>=20n}
  const week=Number(b&255n);b>>=8n;const st=Number(b&15n);b>>=4n;const xp=Number(b&4095n)*10;b>>=12n;
  const units=[];for(let i=UNITS.length-1;i>=0;i--){units[i]=Number(b&15n);b>>=4n}
  if(sel===SALT1)UNITS.forEach((u,i)=>{if(GROUPES[u.id])units[i]=NOUVELLES(u.id,k=>k<units[i]).filter(Boolean).length});
  return {ok:true,week,streak:st,xp,units,av};
}
function renderVerif(){
  const box=$("#prof");box.innerHTML=`<div class="card"><div class="ov" style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--terra);font-weight:700">Espace enseignante</div><h3 style="font-size:22px;margin:4px 0 10px">Vérifier un code</h3>
  <input id="v-name" placeholder="Prénom de l'élève" style="width:100%;padding:12px;border:1px solid var(--filet);border-radius:10px;font:inherit;margin-bottom:8px">
  <input id="v-code" placeholder="Code (ex. 7K2M9Q-ABCDEF-GH1234)" autocapitalize="characters" style="width:100%;padding:12px;border:1px solid var(--filet);border-radius:10px;font:inherit;letter-spacing:.08em;margin-bottom:10px">
  <button class="btn vert" id="v-go">Lire le code</button><div id="v-out" style="margin-top:14px"></div></div>
  <div class="card"><p>Le code dépend du prénom : un code copié sur un camarade ne passe pas. Il contient la date de la semaine où il a été généré.</p><div style="height:10px"></div><button class="btn ghost" id="v-back">Retour au carnet</button></div>`;
  const go=()=>{const r=readCode($("#v-code").value,$("#v-name").value);const o=$("#v-out");
    if(!r.ok){o.innerHTML=`<p style="color:var(--terra);font-weight:700">${r.why}</p>`;return}
    const d=new Date(Date.UTC(2026,7,31)+r.week*6048e5),age=weekIndex()-r.week;
    o.innerHTML=`<p style="font-weight:700;color:var(--vert)">Code valide · généré la semaine du ${d.toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}${age>0?` (il y a ${age} semaine${age>1?"s":""})`:" (cette semaine)"}</p>
    <p>${r.xp} XP · ${r.streak} semaine${r.streak>1?"s":""} d'affilée</p>
    <table style="width:100%;border-collapse:collapse;margin-top:10px;font-size:14px">${UNITS.filter(u=>u.open&&u.lessons.length).map(u=>{const n=r.units[UNITS.indexOf(u)],t=u.lessons.length,full=n>=t;return `<tr style="border-top:1px solid var(--filet)"><td style="padding:7px 0">Ch. ${u.id} · ${u.title}</td><td style="text-align:right;white-space:nowrap;font-weight:700;color:${full?"var(--vert)":n?"var(--encre)":"var(--gris)"}">${full?"Badge ✓":n+" / "+t}</td></tr>`}).join("")}</table>`};
  $("#v-go").onclick=go;$("#v-code").addEventListener("keydown",e=>{if(e.key==="Enter")go()});
  $("#v-back").onclick=()=>{location.hash="";renderProfile()};
  show("prof");
}

function compHTML(){
  const L1=[];UNITS.forEach(u=>u.lessons.forEach((l,i)=>{if(S.lessons[lid(u.id,i)]&&!l.mix)L1.push({u:u.id,i,t:l.t,n:l.ex.filter((e,j)=>(S.ex[e.id]||{}).w>0).length})}));
  if(!L1.length)return `<p>Finis une leçon : elle s'affiche ici.</p>`;
  const f=L1.filter(x=>x.n),k=L1.filter(x=>!x.n);
  return (f.length?`<div class="cp-t frag">À revoir · ${f.length}</div><div class="cps">${f.map(x=>`<button class="cp frag" data-u="${x.u}" data-l="${x.i}">${x.t}</button>`).join("")}</div>`:"")+(k.length?`<div class="cp-t">Acquis · ${k.length}</div><div class="cps">${k.map(x=>`<span class="cp">${x.t}</span>`).join("")}</div>`:"");
}
// un badge touché s'ouvre en grand
function grandBadge(id,origine){const u=unit(id),ok=unitDone(u),d=u.lessons.filter((l,i)=>S.lessons[lid(id,i)]).length,n=u.lessons.length,v=$("#voile");
  v.innerHTML=`<div class="gb" role="dialog" aria-modal="true" aria-labelledby="gb-t"><div class="gbi ${ok?"":"lock"}">${badgeSVG(u,ok).replace(/id="b/g,'id="gb').replace(/#b/g,"#gb").replace(/#gb43B2C/gi,"#B43B2C")}</div><h2 id="gb-t">${u.title}</h2><p>${ok?"Badge obtenu":`${d} leçon${d>1?"s":""} sur ${n}`}</p>${ok?"":`<div class="gbb"><i style="width:${100*d/n}%"></i></div>`}<button class="btn" id="gb-go">${ok?"M'entraîner":d?"Continuer":"Commencer"}</button>${ok?`<button class="btn clair" id="gb-pa">Partager</button>`:""}<button class="gbx" id="gb-x">Fermer</button></div>`;
  if(ok)$("#gb-pa").onclick=()=>JX.partager(id);
  v.hidden=false;const f=()=>{v.hidden=true;v.innerHTML="";origine&&origine.isConnected&&origine.focus()};v.onclick=e=>{if(e.target===v)f()};v.onkeydown=e=>{e.stopPropagation();if(e.key==="Escape")f()};$("#gb-x").onclick=f;$("#gb-go").onclick=()=>{v.hidden=true;v.innerHTML="";ok?startTraining(id):openUnit(id)};$("#gb-go").focus({preventScroll:true})}
function renderProfile(){
  const done=UNITS.filter(unitDone),gold=done.filter(unitGolden);
  const lessons=Object.keys(S.lessons).length,total=UNITS.reduce((s,u)=>s+u.lessons.length,0);
  const ex=Object.values(S.ex);const acc=ex.length?Math.round(100*ex.filter(r=>!r.w).length/ex.length):0;
  const gr=level();
  $("#prof").innerHTML=`
  <div class="moi g${gr.i===4?5:gr.i} ${S.av?"avecp":""}">${PS.surcarte()}<div class="mt"><b>Le Studio<i>.</i></b><span>BTS Communication</span></div><div class="ov">${S.name?S.name.replace(/[<>&"]/g,""):"Mon grade"}</div><h3>${gr.name}</h3><div class="mb"><i style="width:${gr.pc}%"></i></div><p>${gr.txt}</p></div>
  <div class="stats"><div class="stat"><b>${lessons}<em>/${total}</em></b><span>leçons</span></div><div class="stat"><b>${S.xp}</b><span>XP</span></div><div class="stat"><b>${streak()}</b><span>semaine${streak()>1?"s":""}</span></div></div>
  ${S.av?`<div class="card"><h3>Mon évolution</h3>${PS.evo()}</div>`:""}
  ${CL.carte()}
  <div class="card"><h3>Mes badges</h3><div class="badges">${UNITS.filter(u=>u.open&&u.lessons.length).map(u=>`<button class="bdg ${unitDone(u)?"":"lock"}" data-b="${u.id}" aria-label="Badge ${COURT[u.id]}${unitDone(u)?", obtenu":", à gagner"}">${badgeSVG(u,unitDone(u))}${COURT[u.id]}</button>`).join("")}</div></div>
  <div class="card" style="display:none"><h3>Mes chapitres validés</h3><p>${done.length?"":"Termine toutes les étapes d'un chapitre pour le tamponner « validé ». Le tampon pâlit après deux semaines sans entraînement."}</p><div class="crowns">${done.map(u=>`<div><svg viewBox="0 0 24 24" fill="none" stroke="${unitGolden(u)?'#B43B2C':'#A39C95'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></svg>Ch. ${u.id}</div>`).join("")}</div>${done.length&&gold.length<done.length?`<p style="margin-top:8px">Un tampon pâle redevient rouge avec un entraînement.</p>`:""}</div>
  <div class="card"><h3>Mes compétences</h3>${compHTML()}<div style="height:12px"></div><button class="btn vert" id="p-train">Lancer un entraînement</button></div>
  <details class="card pli"><summary>Comment ça marche</summary><p>Des leçons de ${MIN} minutes. Du plus facile au plus dur : tu reconnais, tu comprends, tu écris, puis tu retrouves les mots sans aide. Une réponse ratée revient à la fin, puis dans les entraînements.</p></details>
  <details class="card pli" id="r-card"><summary>Retrouver ma progression</summary><p>Tu changes de téléphone ? Note ton code avant.</p><div style="height:8px"></div><input id="p-name" value="${(S.name||"").replace(/"/g,"&quot;")}" placeholder="Ton prénom" aria-label="Ton prénom" style="width:100%;padding:12px;border:1px solid var(--filet);border-radius:10px;font:inherit"><div id="p-code" style="margin:10px 16px 16px;font-family:'Fraunces',serif;font-size:clamp(14px,4.3vw,18px);color:var(--terra);white-space:nowrap">${progCode()}</div><p>Sur le nouveau, tape ton prénom et ce code. Tu retrouves tes leçons et tes points, pas tes réponses.</p><div style="height:8px"></div><input id="r-name" placeholder="Ton prénom" style="width:100%;padding:12px;border:1px solid var(--filet);border-radius:10px;font:inherit;margin-bottom:8px"><input id="r-code" placeholder="Ton code" autocapitalize="characters" autocomplete="off" style="width:100%;padding:12px;border:1px solid var(--filet);border-radius:10px;font:inherit;margin-bottom:10px"><button class="btn ghost" id="r-go">Retrouver</button><p id="r-out" style="margin-top:8px;color:var(--terra);font-weight:700"></p></details>
  <details class="card pli"><summary>Tout effacer</summary><p>La progression est enregistrée sur cet appareil.</p><div style="height:10px"></div><button class="btn ghost" id="p-reset">Repartir de zéro</button></details>`;
  const m=$(".moi");if(!calme()){m.onpointermove=ev=>{const r=m.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;m.classList.add("tient");m.style.setProperty("--ry",x*16+"deg");m.style.setProperty("--rx",-y*12+"deg");m.style.setProperty("--rf",70+x*110)};m.onpointerleave=m.onpointercancel=m.onpointerup=()=>{m.classList.remove("tient");["--rx","--ry","--rf"].forEach(p=>m.style.removeProperty(p))}}
  $$("#prof [data-b]").forEach(b=>b.onclick=()=>grandBadge(+b.dataset.b,b));
  CL.brancher(()=>{renderProfile();PS.peins($("#prof"))});PS.peins($("#prof"));if($("#prof .mper"))$("#prof .mper").onclick=()=>PS.ouvre();
  $("#p-train").onclick=()=>startTraining();
  $$("#prof .cp.frag").forEach(b=>b.onclick=()=>startTraining(+b.dataset.u,+b.dataset.l));
  $("#r-go").onclick=()=>{const r=restore($("#r-code").value,$("#r-name").value);if(!r.ok){$("#r-out").textContent=r.why;return}renderPath();show("path");toast("Progression retrouvée.")};
  $("#p-name").oninput=e=>{S.name=e.target.value.slice(0,30);save();$("#p-code").textContent=progCode()};
  $("#p-reset").onclick=()=>{const b=$("#p-reset");if(b.dataset.arm){S={xp:0,lessons:{},ex:{},weeks:[],year:S.year,name:S.name,cl:S.cl,v2:1,z:Date.now()};save();renderProfile();toast("C'est reparti.");return}b.dataset.arm="1";b.textContent="Sûr ? Appuie encore pour effacer";setTimeout(()=>{delete b.dataset.arm;b.textContent="Repartir de zéro"},3000)};
}

// ---------- démarrage ----------
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
  // nouvelle version installée : on recharge, seulement si l'élève est sur l'accueil
  const sw=navigator.serviceWorker;let maj=!!sw.controller;
  sw.addEventListener("controllerchange",()=>{if(maj&&$("#s-path").classList.contains("on")&&$("#voile").hidden){maj=false;location.reload()}});
  sw.register("sw.js").catch(()=>{});
}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
// clavier ouvert : la leçon reste dans la partie visible de l'écran
if(window.visualViewport)visualViewport.addEventListener("resize",()=>{const v=visualViewport,k=innerHeight-v.height>120;$("#s-ex").style.height=k?v.height+"px":"";if(k&&isOn("ex"))scrollTo(0,0)});
let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(isOn("path"))renderPath();else if(isOn("chap"))renderChap()},200)});
const PS=PERSO({streak,$,$$,UNITS,save,toast,calme,vibre,show,accueil:goHome,get S(){return S}});$("#av-back").onclick=()=>PS.quitte();
const CL=CLASSE({chez:()=>isOn("path"),joue:()=>isOn("ex")||isOn("jeu")||isOn("rw"),occupe:()=>!isOn("path")&&!isOn("train")&&!isOn("jeux")&&!isOn("chap")&&!isOn("prof")||!$("#voile").hidden||!!$(".pfe")||!!$("#ouv"),maj:()=>{if(isOn("path"))renderPath()},UNITS,save,toast,lancer,PS,ordre:parNiveau,get S(){return S}});
const JX=JEUX({$,$$,UNITS,unit,COURT,NIV,shuffle,save,toast,compte,calme,vibre,show,level,dispo,lancer,CL,touchWeek,get S(){return S},titre:t=>{TITRE=t}});
const venuDuel=()=>{const d=/^#duel=/.test(location.hash)&&JX.lire(location.hash.slice(6));if(/^#duel=/.test(location.hash)){try{history.replaceState(null,"",base())}catch(e){}JX.rendre();show("jeux");if(d)JX.defie(d);else toast("Ce duel n'existe pas.");return true}return false};
(function init(){
  if(/verif/.test(location.hash)){renderVerif();return}
  addEventListener("hashchange",()=>{if(/verif/.test(location.hash))renderVerif();else venuDuel()});
  const m=location.hash.match(/u(\d+)/);
  if(m){const u=unit(+m[1]);if(u){S.year=u.year;save()}}
  renderPath();
  if(venuDuel())return;
  if(wantInstall()){renderInstall();show("inst");return}
  if(m&&unit(+m[1]))openUnit(+m[1],true);else show("path");
})();
})();
