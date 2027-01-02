/* ---------- L'échauffement (un quiz par chapitre, sur les anciens) et la classe ----------
   CLASSE_URL : adresse du script Google (fin en /exec). Vide = pas de classe, le quiz marche quand même. */
const CLASSE_URL="https://script.google.com/macros/s/AKfycbw8uNCVsOK_N4OWNTUoVgIMtmHVnwkja0PtGB4wGcO9fvkKCKcTyu3tFIXyvGGoyg9yiQ/exec";
const CL_NV={qcm:1,tf:1,pick:1,spot:1,sort:2,pairs:2,order:2,type:3,voc:4},CL_JOUR=864e5;
/* une notion = une leçon ; les questions du bilan vont à la leçon dont elles viennent */
const clNotion=(u,li)=>{const l=u.lessons[li];return l&&l.mix?null:u.id+"-"+li},clNotionDe=(u,e,li)=>{if(!u.lessons[li].mix)return u.id+"-"+li;const k=u.lessons.findIndex(l=>!l.mix&&l.ex.some(x=>x.src===e.src));return u.id+"-"+(k<0?li:k)};
async function clAppel(d){const r=await fetch(CLASSE_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}),j=await r.json();if(!j.ok)throw Object.assign(new Error(j.e||"Erreur"),{net:false});return j}
window.CLASSE=function(A){
const{UNITS,save}=A,S=()=>A.S,auj=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
// l'échauffement : proposé quand on ouvre un chapitre, tant qu'il n'est pas fait. Un seul par chapitre
let DT=0;const seance=()=>{const g=S().cl&&S().cl.regl,z=g&&g.se;return z&&Date.now()+DT<z.fin?z:null},regl=r=>{if(!r)return;if(r.se)DT=r.se.t-Date.now();S().cl.regl=r;};
const lundi=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.toISOString().slice(0,10)};
const neuve=()=>{const s=S(),n=Date.now()-(s.vu||0)>108e5;s.vu=Date.now();save();return n};neuve();
/* Nouvelle année scolaire au 1er août : l'élève sort de sa classe et la rechoisit à la rentrée.
   Il garde tout son travail. On n'efface rien dans la feuille de la prof : c'est elle qui archive. */
const annee=()=>{const d=new Date();return d.getFullYear()-(d.getMonth()<7?1:0)};
const passage=()=>{const s=S();if(!s.cl||(s.cl.an||2026)>=annee())return false;delete s.cl;delete s.qe;s.ran=1;save();return true};passage();
const chq=()=>{const g=S().cl&&S().cl.regl;return g&&g.ch||0},faitC=c=>(S().jr||[]).includes(c),qd=c=>{const s=S();return s.qd&&s.qd.j==="C"+c?s.qd:(s.qm||{})[c]||null},
  afaire=c=>{const u=UNITS.find(x=>x.id===c);return!!u&&UNITS.some(x=>x.id<c&&x.open&&x.lessons.length)&&!faitC(c)&&(c===chq()||!u.lessons.every((l,i)=>S().lessons[c+"-"+i]))};
// les points du jour et de la semaine : on note où en étaient les XP au départ
const jal=()=>{const s=S(),x=s.xp||0;if(!s.xj||s.xj[0]!==auj())s.xj=[auj(),x];if(!s.xs||s.xs[0]!==lundi())s.xs=[lundi(),x];return[x,s.xj[0],Math.max(0,x-s.xj[1]),s.xs[0],Math.max(0,x-s.xs[1])]};jal();
const DEL=[1,7,14,28,56]; // jours avant qu'une notion revienne : ratée 1, puis 1, 2, 4, 8 semaines
const note=(e,ok,mode)=>{IM=Date.now();const s=S(),u=UNITS.find(x=>x.id===e.u)||UNITS.find(x=>x.id===+e.id.split("-")[0]);if(!u)return;
  let li=e.li;if(li==null)li=u.lessons.findIndex(l=>l.ex.some(x=>x.id===e.id));if(li<0)return;const k=clNotionDe(u,e,li);s.nt=s.nt||{};const r=s.nt[k]||{n:0,l:0};
  if(!ok)r.n=0;else if(!r.l||Date.now()-r.l>2*CL_JOUR||!r.n)r.n=Math.min(4,r.n+1);r.l=Date.now();s.nt[k]=r;
  if(mode==="q"&&s.qd&&s.qd.i<s.qd.ids.length){s.qd.i++;if(ok)s.qd.ok++}
  if(s.cl){s.qe=(s.qe||[]).concat([[Date.now(),e.id,ok?1:0,mode]]).slice(-400);envoyer(s.qe.length>=3)}save()};
// ---------- envoi vers la prof ----------
let T=0,enc=false,SIG="",IM=Date.now(),finS=null;["pointerdown","keydown"].forEach(t=>addEventListener(t,()=>{IM=Date.now()},{passive:true,capture:true}));
const la=()=>({s:document.hidden?"h":A.joue()?"q":"a",im:Math.round((Date.now()-IM)/1000)});
// présence : un petit signe toutes les 15 s pendant le quiz, 45 s sinon, et rien si l'appli dort
async function ping(){const s=S();if(!CLASSE_URL||!s.cl)return;try{const r=await clAppel({a:"ping",c:s.cl.c,id:s.cl.id,...la()});if(S().cl){regl(r.regl);save();annonce()}}catch(e){}}
(function bat(n){setTimeout(bat,seance()?15000:45000,1);if(!n)return;if(passage())A.maj();if(!document.hidden){S().vu=Date.now();jal();save()}if(!document.hidden&&S().cl&&(seance()||Date.now()-IM<6e5)){if(JSON.stringify(fiche())!==SIG)pousse();else ping()}})();
document.addEventListener("visibilitychange",()=>{if(!document.hidden){neuve();if(passage())A.maj()}const s=S();if(!CLASSE_URL||!s.cl)return;if(document.hidden)try{navigator.sendBeacon(CLASSE_URL,JSON.stringify({a:"ping",c:s.cl.c,id:s.cl.id,s:"h",im:0}))}catch(e){}else ping()});
// la prof lance : une fenêtre s'ouvre chez l'élève
function annonce(){const z=seance();if(z&&finS!==z.id){finS=z.id;const t=()=>{const y=S().cl&&S().cl.regl&&S().cl.regl.se;if(!y||y.id!==z.id)return;const r=y.fin-Date.now()-DT;if(r>0)setTimeout(t,Math.min(r+50,20000));else{if(!document.hidden)A.toast("Temps écoulé. Finis ta question.");A.maj()}};t()}}
function propose(c){if(!afaire(c))return;const q=qd(c),v=document.getElementById("voile");v.innerHTML=`<div class="gb dm ech" role="dialog" aria-modal="true" aria-labelledby="sq-t"><div class="pfd"><img src="mascotte/prof-go.webp" alt=""><span>${["Ton cerveau est encore en vacances ?","Montre-moi ce qu'il en reste.","Promis, c'est court."][c%3]}</span></div><h2 id="sq-t">On s'échauffe ?</h2><p>${q&&q.i?"Encore "+(q.ids.length-q.i):NQ} questions des anciens chapitres.</p><button class="btn" id="sq-go">Commencer</button><button class="gbx" id="sq-no">Plus tard</button></div>`;v.hidden=false;v.onclick=null;A.PS.peins(v);const f=()=>{v.hidden=true;v.innerHTML="";v.onkeydown=null};v.onkeydown=e=>{e.stopPropagation();if(e.key==="Escape")f()};document.getElementById("sq-go").onclick=()=>{f();jouer(c)};document.getElementById("sq-no").onclick=f;document.getElementById("sq-go").focus({preventScroll:true})}
// les leçons faites, par chapitre : la prof voit les chapitres finis
const finis=()=>{const s=S(),f={};UNITS.forEach(u=>{const n=u.lessons.filter((l,i)=>s.lessons[u.id+"-"+i]).length;if(n)f[u.id]=n});return f};
const fiche=()=>{const s=S(),a=s.av&&!s.av.tmp?s.av:null;return{c:s.cl.c,id:s.cl.id,p:s.cl.p,n:A.PS.rang().i,et:A.PS.etapesDe(),av:{...(a?{c:a.c,k:a.k,np:a.np,w:a.w}:{}),f:finis()},x:jal(),e:faitC(chq())?"C"+chq():""}};
async function pousse(){clearTimeout(T);T=0;const s=S();if(!CLASSE_URL||!s.cl||enc)return;enc=true;const lot=(s.qe||[]).slice(0,120);try{const f=fiche(),r=await clAppel({a:"maj",...f,...la(),r:lot});SIG=JSON.stringify(f);const z=S();z.qe=(z.qe||[]).slice(lot.length);if(z.cl)regl(r.regl);save();annonce()}catch(e){}enc=false}
function envoyer(vite){if(!CLASSE_URL||!S().cl)return;clearTimeout(T);T=setTimeout(pousse,(vite?300:6000)+Math.random()*1500)}
addEventListener("online",()=>envoyer(1));setTimeout(ping,1500);document.addEventListener("visibilitychange",()=>{if(document.hidden&&T)pousse()});
async function rejoindre(p,c){p=p.trim().slice(0,20);c=c.trim().toUpperCase();if(!p)throw new Error("Écris ton prénom.");if(!c)throw new Error("Choisis ta classe.");const s=S(),id=s.cl&&s.cl.id||[...crypto.getRandomValues(new Uint8Array(9))].map(x=>(x%36).toString(36)).join("");const r=await clAppel({a:"entre",c,id,p});s.cl={c,id,p,nom:r.nom,an:annee()};delete s.ran;regl(r.regl);if(!s.name)s.name=p;save();await pousse()}
// ---------- l'échauffement : 10 questions, les mêmes notions pour toute la classe ----------
const NQ=10;
const graine=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const mel=(a,al)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=al()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* Les notions tournent : 5 questions du chapitre juste avant, 3 de celui d'avant, 2 des plus anciens.
   On refait le tirage depuis le chapitre 2 : une notion peut revenir, jamais avec la même question. */
function plan(ch){const nb=new Map(),vus=new Set(),tour=new Map(),LONG={pairs:1,order:1,sort:2,voc:1,type:2};let R=[];
  for(let c=2;c<=ch;c++){const av=UNITS.filter(x=>x.open&&x.lessons.length&&x.id<c).sort((a,b)=>b.id-a.id),al=graine("JR"+c),cpt={};if(!av.length)continue;R=[];
    const vx=av.slice(2).sort((a,b)=>(tour.get(a.id)||0)-(tour.get(b.id)||0)||a.id-b.id).slice(0,2);
    const Q=av.length===1?[[av[0],10]]:av.length===2?[[av[0],6],[av[1],4]]:[[av[0],5],[av[1],3],...(vx.length>1?vx.map(x=>[x,1]):[[vx[0],2]])];vx.forEach(x=>tour.set(x.id,c));
    for(const[x,n]of Q){const N=new Map();x.lessons.forEach((l,i)=>l.ex.forEach(e=>{if(/^Rappel/.test(e.q||""))return;const k=clNotionDe(x,e,i);if(x.lessons[+k.split("-")[1]].mix)return;if(!N.has(k))N.set(k,[]);N.get(k).push([e,i])}));let m=0;
      for(const strict of[1,0])for(let av2=1;av2&&m<n;){av2=0;for(const[k,q]of mel([...N],al).sort((a,b)=>(nb.get(a[0])||0)-(nb.get(b[0])||0))){if(m>=n)break;
        const o=mel(q,al).find(([e])=>!vus.has(e.id)&&(!strict||!LONG[e.k]||(cpt[e.k]||0)<LONG[e.k]));if(!o)continue;vus.add(o[0].id);cpt[o[0].k]=(cpt[o[0].k]||0)+1;nb.set(k,(nb.get(k)||0)+1);R.push({x,k,e:o[0],li:o[1],q});m++;av2=1}}}}
  return R}
// une question déjà réussie est remplacée par une autre sur la même notion
function composer(c){const s=S(),su=e=>{const r=s.ex[e.id];return!!(r&&r.n&&!r.w)},P=plan(c),ids=new Set(P.map(p=>p.e.id));
  return P.map(({x,e,li,q})=>{if(su(e)){const L=mel(q,Math.random).filter(([y])=>!su(y)&&!ids.has(y.id)),o=L.find(([y])=>y.k===e.k)||L.find(([y])=>CL_NV[y.k]<3);if(o){[e,li]=o;ids.add(e.id)}}return{...e,u:x.id,li}})}
function jouer(c){const s=S();if(!afaire(c))return;let q=qd(c);if(s.qd&&s.qd!==q&&s.qd.j[0]==="C"&&!s.qd.f)(s.qm=s.qm||{})[s.qd.j.slice(1)]=s.qd;
  if(!q){const P=A.ordre(composer(c));q={j:"C"+c,d:auj(),t:Date.now(),ids:P.map(e=>e.id),i:0,ok:0}}s.qd=q;if(s.qm)delete s.qm[c];save();if(q.i>=q.ids.length){fini();return}
  const P=q.ids.slice(q.i).map(id=>{for(const u of UNITS)for(let i=0;i<u.lessons.length;i++){const e=u.lessons[i].ex.find(x=>x.id===id);if(e)return{...e,u:u.id,li:i}}}).filter(Boolean);
  if(!P.length){fini();return}envoyer(1);A.lancer(P,"Échauffement","ouv",null,c)}
function fini(){const s=S();if(s.qd&&s.qd.f)return;if(s.qd){s.qd.f=1;const c=+s.qd.j.slice(1);if(s.qd.j[0]==="C"&&!(s.jr||[]).includes(c))s.jr=(s.jr||[]).concat(c)}const y=s.av&&s.av.y||s.year||1;s.qz=s.qz||{};s.qz[y]=(s.qz[y]||0)+1;if(s.qd)s.qd.i=s.qd.ids.length;save();envoyer(1)}
// ---------- la carte du Carnet ----------
const carte=()=>{if(!CLASSE_URL)return"";const c=S().cl;return c?`<div class="card cla"><h3>Ma classe</h3><p><b>${c.nom||c.c}</b> · ${c.p.replace(/[<>&"]/g,"")}</p><button class="lienc" id="cl-sort">Quitter la classe</button></div>`:`<div class="card cla"><h3>Ma classe</h3>${S().ran?"<p>Nouvelle année ! Choisis ta classe.</p>":""}<input id="cl-p" maxlength="20" placeholder="Ton prénom" value="${(S().name||"").replace(/[<>&"]/g,"")}"><select id="cl-c" aria-label="Ta classe" required><option value="" disabled selected>Choisis ta classe</option><option value="COM1">1re année · COM1</option><option value="COM2">2e année · COM2</option></select><button class="btn vert" id="cl-ok">Rejoindre</button><p class="cle" id="cl-e"></p><p class="clp">Ta prof voit ton prénom, ton perso, tes réponses, tes leçons finies et quand tu es connecté. Ça compte dans ta note du semestre.</p></div>`};
function brancher(re){const o=document.getElementById("cl-ok"),z=document.getElementById("cl-sort"),v=i=>document.getElementById(i);if(o)o.onclick=async()=>{o.disabled=true;v("cl-e").textContent="";try{await rejoindre(v("cl-p").value,v("cl-c").value);A.toast("Bienvenue !");re()}catch(e){v("cl-e").textContent=e.net===false||/prénom|Choisis/.test(e.message)?e.message:"Pas de réseau. Réessaie.";o.disabled=false}};
  if(z)z.onclick=()=>{if(!z.dataset.a){z.dataset.a=1;z.textContent="Sûr ? Touche encore";return}const id=S().cl;clAppel({a:"sort",c:id.c,id:id.id}).catch(()=>{});delete S().cl;delete S().qe;save();re()}}
/* les notions à revoir après le quiz, 3 au plus */
const arevoir=()=>{const s=S(),T=new Map();(s.qd?s.qd.ids:[]).forEach(id=>{if(!((s.ex[id]||{}).w>0))return;for(const u of UNITS)for(let i=0;i<u.lessons.length;i++){const e=u.lessons[i].ex.find(x=>x.id===id);if(e){const k=clNotionDe(u,e,i),l=u.lessons[+k.split("-")[1]];T.set(k,l.mix?"Chapitre "+u.id:l.t)}}});return[...new Set(T.values())].slice(0,3)};
return{arevoir,plan,afaire,propose,seance,note,jouer,fini,carte,brancher,composer,envoyer,pousse,get actif(){return!!CLASSE_URL},get dedans(){return!!S().cl}}};
