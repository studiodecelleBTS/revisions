/* ---------- L'échauffement (anciens chapitres) et la classe ----------
   CLASSE_URL : adresse du script Google (fin en /exec). Vide = pas de classe, le quiz marche quand même. */
const CLASSE_URL="https://script.google.com/macros/s/AKfycbw8uNCVsOK_N4OWNTUoVgIMtmHVnwkja0PtGB4wGcO9fvkKCKcTyu3tFIXyvGGoyg9yiQ/exec";
const CL_NV={qcm:1,tf:1,pick:1,spot:1,sort:2,pairs:2,order:2,type:3,voc:4},CL_JOUR=864e5;
/* une notion = une leçon ; les questions du bilan vont à la leçon dont elles viennent */
const clNotion=(u,li)=>{const l=u.lessons[li];return l&&l.mix?null:u.id+"-"+li},clNotionDe=(u,e,li)=>{if(!u.lessons[li].mix)return u.id+"-"+li;const k=u.lessons.findIndex(l=>!l.mix&&l.ex.some(x=>x.src===e.src));return u.id+"-"+(k<0?li:k)};
async function clAppel(d){const r=await fetch(CLASSE_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}),j=await r.json();if(!j.ok)throw Object.assign(new Error(j.e||"Erreur"),{net:false});return j}
window.CLASSE=function(A){
const{UNITS,save}=A,S=()=>A.S,auj=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
// un échauffement par ouverture de l'appli (après 3 h de pause) et un à chaque temps lancé par la prof
let DT=0;const seance=()=>{const g=S().cl&&S().cl.regl,z=g&&g.se;return z&&Date.now()+DT<z.fin?z:null},regl=r=>{if(!r)return;if(r.se)DT=r.se.t-Date.now();S().cl.regl=r};
const lundi=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.toISOString().slice(0,10)};
const neuve=()=>{const s=S(),n=Date.now()-(s.vu||0)>108e5;if(n)s.kl="L"+Date.now();s.vu=Date.now();save();return n};neuve();
const cle=()=>{const z=seance();return z?"S"+z.id:S().kl},qd=()=>{const q=S().qd;return q&&(q.j===cle()||q.j[0]==="S"&&!seance()&&q.d===auj()&&Date.now()-q.t<108e5)?q:null};
// les points du jour et de la semaine : on note où en étaient les XP au départ
const jal=()=>{const s=S(),x=s.xp||0;if(!s.xj||s.xj[0]!==auj())s.xj=[auj(),x];if(!s.xs||s.xs[0]!==lundi())s.xs=[lundi(),x];return[x,s.xj[0],Math.max(0,x-s.xj[1]),s.xs[0],Math.max(0,x-s.xs[1])]};jal();
const DEL=[1,7,14,28,56]; // jours avant qu'une notion revienne : ratée 1, puis 1, 2, 4, 8 semaines
const note=(e,ok,mode)=>{IM=Date.now();const s=S(),u=UNITS.find(x=>x.id===e.u)||UNITS.find(x=>x.id===+e.id.split("-")[0]);if(!u)return;
  let li=e.li;if(li==null)li=u.lessons.findIndex(l=>l.ex.some(x=>x.id===e.id));if(li<0)return;const k=clNotionDe(u,e,li);s.nt=s.nt||{};const r=s.nt[k]||{n:0,l:0};
  if(!ok)r.n=0;else if(!r.l||Date.now()-r.l>2*CL_JOUR||!r.n)r.n=Math.min(4,r.n+1);r.l=Date.now();s.nt[k]=r;
  if(mode==="q"&&s.qd&&s.qd.i<s.qd.ids.length){s.qd.i++;if(ok)s.qd.ok++}
  if(s.cl){s.qe=(s.qe||[]).concat([[Date.now(),e.id,ok?1:0,mode]]).slice(-400);envoyer(s.qe.length>=3)}save()};
// ---------- envoi vers la prof ----------
let T=0,enc=false,SIG="",IM=Date.now(),vuS=null,finS=null;["pointerdown","keydown"].forEach(t=>addEventListener(t,()=>{IM=Date.now()},{passive:true,capture:true}));
const la=()=>({s:document.hidden?"h":A.joue()?"q":"a",im:Math.round((Date.now()-IM)/1000)});
// présence : un petit signe toutes les 15 s pendant le quiz, 45 s sinon, et rien si l'appli dort
async function ping(){const s=S();if(!CLASSE_URL||!s.cl)return;try{const r=await clAppel({a:"ping",c:s.cl.c,id:s.cl.id,...la()});if(S().cl){regl(r.regl);save();annonce()}}catch(e){}}
(function bat(n){setTimeout(bat,seance()?15000:45000,1);if(!n)return;if(!document.hidden){S().vu=Date.now();jal();save()}if(!document.hidden&&S().cl&&(seance()||Date.now()-IM<6e5)){if(JSON.stringify(fiche())!==SIG)pousse();else ping()}})();
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&neuve()){vuS=null;accueil(0)}const s=S();if(!CLASSE_URL||!s.cl)return;if(document.hidden)try{navigator.sendBeacon(CLASSE_URL,JSON.stringify({a:"ping",c:s.cl.c,id:s.cl.id,s:"h",im:0}))}catch(e){}else ping()});
// la prof lance : une fenêtre s'ouvre chez l'élève
function annonce(){const z=seance();if(z&&finS!==z.id){finS=z.id;const t=()=>{const y=S().cl&&S().cl.regl&&S().cl.regl.se;if(!y||y.id!==z.id)return;const r=y.fin-Date.now()-DT;if(r>0)setTimeout(t,Math.min(r+50,20000));else{if(!document.hidden)A.toast("Temps écoulé. Finis ta question.");A.maj()}};t()}
  if(z)propose(z)}
function propose(z){const k=cle();if(vuS===k||A.occupe()||!utile()||!z&&!A.chez()||/INPUT|SELECT/.test((document.activeElement||{}).tagName))return;const q=qd();if(q&&q.i>=q.ids.length)return;vuS=k;A.maj();const v=document.getElementById("voile");v.innerHTML=`<div class="gb dm ech" role="dialog" aria-modal="true" aria-labelledby="sq-t">${S().av?`<div class="eto">${A.PS.toile({z:360,r:[200,40,646,540]})}</div>`:""}<h2 id="sq-t">${z?"C'est parti !":"On s'échauffe ?"}</h2><p>${q&&q.i?"Encore "+(q.ids.length-q.i):"5"} questions des anciens chapitres.</p><button class="btn" id="sq-go">Commencer</button>${z?"":'<button class="gbx" id="sq-no">Plus tard</button>'}</div>`;v.hidden=false;v.onclick=null;A.PS.peins(v);const f=()=>{v.hidden=true;v.innerHTML=""};document.getElementById("sq-go").onclick=()=>{f();jouer()};if(!z)document.getElementById("sq-no").onclick=f;document.getElementById("sq-go").focus({preventScroll:true})}
function accueil(n){if(!vuS&&n<400){if(!A.occupe()&&n>2)propose(seance());if(!vuS)setTimeout(accueil,600,n+1)}}accueil(0);
const fiche=()=>{const s=S(),a=s.av&&!s.av.tmp?s.av:null;return{c:s.cl.c,id:s.cl.id,p:s.cl.p,n:A.PS.rang().i,et:A.PS.etapesDe(),av:a?{c:a.c,k:a.k,np:a.np,w:a.w}:null,x:jal(),e:s.qd&&s.qd.i>=s.qd.ids.length?s.qd.j:""}};
async function pousse(){clearTimeout(T);T=0;const s=S();if(!CLASSE_URL||!s.cl||enc)return;enc=true;const lot=(s.qe||[]).slice(0,120);try{const f=fiche(),r=await clAppel({a:"maj",...f,...la(),r:lot});SIG=JSON.stringify(f);const z=S();z.qe=(z.qe||[]).slice(lot.length);if(z.cl)regl(r.regl);save();annonce()}catch(e){}enc=false}
function envoyer(vite){if(!CLASSE_URL||!S().cl)return;clearTimeout(T);T=setTimeout(pousse,(vite?300:6000)+Math.random()*1500)}
addEventListener("online",()=>envoyer(1));setTimeout(ping,1500);document.addEventListener("visibilitychange",()=>{if(document.hidden&&T)pousse()});
async function rejoindre(p,c){p=p.trim().slice(0,20);c=c.trim().toUpperCase();if(!p)throw new Error("Écris ton prénom.");const s=S(),id=s.cl&&s.cl.id||[...crypto.getRandomValues(new Uint8Array(9))].map(x=>(x%36).toString(36)).join("");const r=await clAppel({a:"entre",c,id,p});s.cl={c,id,p,nom:r.nom};regl(r.regl);if(!s.name)s.name=p;save();await pousse()}
// ---------- l'échauffement : 5 questions, rien que des anciens chapitres ----------
const utile=()=>{const{u}=ou();return UNITS.some(x=>x.open&&x.lessons.length&&x.id<u.id)||Object.keys(S().lessons).length>0};
const graine=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const mel=(a,al)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=al()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function ou(){const s=S(),g=s.cl&&s.cl.regl;if(g&&g.ch&&UNITS.some(u=>u.id===g.ch)){const u=UNITS.find(x=>x.id===g.ch);return{u,li:Math.min(u.lessons.length-1,g.li==null?99:g.li)}}
  const Y=UNITS.filter(u=>u.year===(s.year||1)&&u.open&&u.lessons.length),f=u=>u.lessons.reduce((m,l,i)=>s.lessons[u.id+"-"+i]?i:m,-1),u=[...Y].reverse().find(u=>f(u)>=0)||Y[0];return{u,li:Math.max(0,f(u))}}
function composer(){const s=S(),{u,li}=ou(),su=e=>{const r=s.ex[e.id];return!!(r&&r.n&&!r.w)},rt=e=>(s.ex[e.id]||{}).w>0,nb=e=>(s.ex[e.id]||{}).n||0,LONG={pairs:1,order:1,sort:1,voc:1,type:1};
  const pris=[],cpt={},prend=(e,x,i)=>{if(!e||pris.some(p=>p.id===e.id))return false;if(LONG[e.k]&&(cpt[e.k]||0)>=(e.k==="type"?2:1))return false;cpt[e.k]=(cpt[e.k]||0)+1;pris.push({...e,u:x.id,li:i});return true};
  // le chapitre en cours : même ordre pour toute la classe, sans ce que l'élève sait déjà
  const al=graine((s.cl?s.cl.c:"")+cle()+u.id),parts=mel(u.lessons.map((l,i)=>i).filter(i=>i<=li&&(!u.lessons[i].mix||i===li&&li===u.lessons.length-1)),al).map(i=>[i,mel(u.lessons[i].ex,al)]);
  const avant=UNITS.filter(x=>x.open&&x.lessons.length&&x.id<u.id),nC=avant.length?0:5;
  for(const filtre of[e=>!su(e),()=>true])for(let t=0,av=1;av&&pris.length<nC;t++){av=0;for(const[i,L]of parts){if(pris.length>=nC)break;const e=L.find(x=>filtre(x)&&!pris.some(p=>p.id===x.id)&&!(LONG[x.k]&&(cpt[x.k]||0)>=(x.k==="type"?2:1)));if(e&&prend(e,u,i))av=1}}
  // les rappels : 2 erreurs au plus, puis les notions les plus en retard
  if(avant.length){const N=new Map();avant.forEach(x=>x.lessons.forEach((l,i)=>l.ex.forEach(e=>{const k=clNotionDe(x,e,i);if(!N.has(k))N.set(k,{k,x,q:[]});N.get(k).q.push([e,i])})));const ch={};let err=0;
    const L=[...N.values()].map(n=>{const r=(s.nt||{})[n.k],w=Math.max(0,...n.q.map(([e])=>(s.ex[e.id]||{}).w||0));return{...n,w,ret:r?(Date.now()-r.l)/CL_JOUR-DEL[r.n]:20+Math.random()*10}}),
    va=(n,er)=>{if(pris.length>=5||(ch[n.x.id]||0)>=(avant.length<3?5:2)||pris.some(p=>n.q.some(([e])=>e.id===p.id)))return;const c=mel(n.q,Math.random).filter(([e])=>er?rt(e):!su(e)).sort((a,b)=>er?CL_NV[a[0].k]-CL_NV[b[0].k]:nb(a[0])-nb(b[0]));for(const[e,i]of c)if(prend(e,n.x,i)){ch[n.x.id]=(ch[n.x.id]||0)+1;return true}};
    L.filter(n=>n.w).sort((a,b)=>b.w-a.w).forEach(n=>{if(err<2&&va(n,1))err++});L.sort((a,b)=>b.ret-a.ret).forEach(n=>va(n));
    if(pris.length<5)mel(avant.flatMap(x=>x.lessons.flatMap((l,i)=>l.ex.map(e=>[e,x,i]))),Math.random).sort((a,b)=>nb(a[0])-nb(b[0])).forEach(([e,x,i])=>{if(pris.length<5)prend(e,x,i)})}
  return pris}
const etat=()=>{const q0=S().qd;if(q0&&q0.i>=q0.ids.length&&!q0.f)fini();const q=qd();return q?{fait:q.i>=q.ids.length,i:q.i,n:q.ids.length,ok:q.ok}:null};
async function jouer(){const s=S();if(s.cl&&CLASSE_URL&&!seance())try{const r=await Promise.race([clAppel({a:"regl",c:s.cl.c}),new Promise((_,n)=>setTimeout(n,2500))]);regl(r.regl)}catch(e){}let q=qd();if(q&&q.i>=q.ids.length){A.toast("Déjà fait.");return}
  if(!q){const P=A.ordre(composer());q=s.qd={j:cle(),d:auj(),t:Date.now(),ids:P.map(e=>e.id),i:0,ok:0};save()}
  const P=q.ids.slice(q.i).map(id=>{for(const u of UNITS)for(let i=0;i<u.lessons.length;i++){const e=u.lessons[i].ex.find(x=>x.id===id);if(e)return{...e,u:u.id,li:i}}}).filter(Boolean);
  if(!P.length){q.i=q.ids.length;save();return}envoyer(1);A.lancer(P,"Échauffement","ouv")}
function fini(){const s=S();if(s.qd&&s.qd.f)return;if(s.qd)s.qd.f=1;const y=s.av&&s.av.y||s.year||1;s.qz=s.qz||{};s.qz[y]=(s.qz[y]||0)+1;if(s.qd)s.qd.i=s.qd.ids.length;save();envoyer(1)}
// ---------- la carte du Carnet ----------
const carte=()=>{if(!CLASSE_URL)return"";const c=S().cl;return c?`<div class="card cla"><h3>Ma classe</h3><p><b>${c.nom||c.c}</b> · ${c.p.replace(/[<>&"]/g,"")}</p><button class="lienc" id="cl-sort">Quitter la classe</button></div>`:`<div class="card cla"><h3>Ma classe</h3><input id="cl-p" maxlength="20" placeholder="Ton prénom" value="${(S().name||"").replace(/[<>&"]/g,"")}"><input id="cl-c" maxlength="12" placeholder="Code de la classe" autocapitalize="characters" autocomplete="off"><button class="btn vert" id="cl-ok">Rejoindre</button><p class="cle" id="cl-e"></p><p class="clp">Ta prof voit ton prénom, ton perso et tes réponses.</p></div>`};
function brancher(re){const o=document.getElementById("cl-ok"),z=document.getElementById("cl-sort"),v=i=>document.getElementById(i);if(o)o.onclick=async()=>{o.disabled=true;v("cl-e").textContent="";try{await rejoindre(v("cl-p").value,v("cl-c").value);A.toast("Bienvenue !");re()}catch(e){v("cl-e").textContent=e.net===false||/prénom/.test(e.message)?e.message:"Pas de réseau. Réessaie.";o.disabled=false}};
  if(z)z.onclick=()=>{if(!z.dataset.a){z.dataset.a=1;z.textContent="Sûr ? Touche encore";return}const id=S().cl;clAppel({a:"sort",c:id.c,id:id.id}).catch(()=>{});delete S().cl;delete S().qe;save();re()}}
return{utile,seance,note,jouer,fini,etat,carte,brancher,composer,envoyer,pousse,get actif(){return!!CLASSE_URL},get dedans(){return!!S().cl}}};
