/* ---------- Le quiz du cours et la classe ----------
   CLASSE_URL : adresse du script Google (fin en /exec). Vide = pas de classe, le quiz marche quand même. */
const CLASSE_URL="";
const CL_NV={qcm:1,tf:1,pick:1,spot:1,sort:2,pairs:2,order:2,type:3,voc:4},CL_JOUR=864e5;
/* une notion = une leçon ; les questions du bilan vont à la leçon dont elles viennent */
const clNotion=(u,li)=>{const l=u.lessons[li];return l&&l.mix?null:u.id+"-"+li},clNotionDe=(u,e,li)=>{if(!u.lessons[li].mix)return u.id+"-"+li;const k=u.lessons.findIndex(l=>!l.mix&&l.ex.some(x=>x.src===e.src));return u.id+"-"+(k<0?li:k)};
async function clAppel(d){const r=await fetch(CLASSE_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}),j=await r.json();if(!j.ok)throw Object.assign(new Error(j.e||"Erreur"),{net:false});return j}
window.CLASSE=function(A){
const{UNITS,save}=A,S=()=>A.S,auj=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const DEL=[1,7,14,28,56]; // jours avant qu'une notion revienne : ratée 1, puis 1, 2, 4, 8 semaines
const note=(e,ok,mode)=>{const s=S(),u=UNITS.find(x=>x.id===e.u)||UNITS.find(x=>x.id===+e.id.split("-")[0]);if(!u)return;
  let li=e.li;if(li==null)li=u.lessons.findIndex(l=>l.ex.some(x=>x.id===e.id));if(li<0)return;const k=clNotionDe(u,e,li);s.nt=s.nt||{};const r=s.nt[k]||{n:0,l:0};
  if(!ok)r.n=0;else if(!r.l||Date.now()-r.l>2*CL_JOUR||!r.n)r.n=Math.min(4,r.n+1);r.l=Date.now();s.nt[k]=r;
  if(mode==="q"&&s.qd&&s.qd.j===auj()){s.qd.i++;if(ok)s.qd.ok++}
  if(s.cl){s.qe=(s.qe||[]).concat([[Date.now(),e.id,ok?1:0,mode]]).slice(-400);envoyer(s.qe.length>=3||mode==="q"&&s.qd.i>=s.qd.ids.length)}save()};
// ---------- envoi vers la prof ----------
let T=0,enc=false;
const fiche=()=>{const s=S(),a=s.av&&!s.av.tmp?s.av:null,q=s.qd&&s.qd.j===auj()?s.qd:null;return{c:s.cl.c,id:s.cl.id,p:s.cl.p,n:A.PS.rang().i,et:A.PS.etapesDe(),av:a?{c:a.c,k:a.k,np:a.np,w:a.w}:null,q:q?[q.j,q.i,q.ids.length,q.ok]:null}};
async function pousse(){clearTimeout(T);T=0;const s=S();if(!CLASSE_URL||!s.cl||enc)return;enc=true;const lot=(s.qe||[]).slice(0,120);try{const r=await clAppel({a:"maj",...fiche(),r:lot});const z=S();z.qe=(z.qe||[]).slice(lot.length);if(r.regl)z.cl.regl=r.regl;save()}catch(e){}enc=false}
function envoyer(vite){if(!CLASSE_URL||!S().cl)return;clearTimeout(T);T=setTimeout(pousse,(vite?300:6000)+Math.random()*1500)}
addEventListener("online",()=>envoyer(1));document.addEventListener("visibilitychange",()=>{if(document.hidden&&T)pousse()});
async function rejoindre(p,c){p=p.trim().slice(0,20);c=c.trim().toUpperCase();if(!p)throw new Error("Écris ton prénom.");const s=S(),id=s.cl&&s.cl.id||[...crypto.getRandomValues(new Uint8Array(9))].map(x=>(x%36).toString(36)).join("");const r=await clAppel({a:"entre",c,id,p});s.cl={c,id,p,nom:r.nom,regl:r.regl};if(!s.name)s.name=p;save();await pousse()}
// ---------- le quiz : 5 questions du chapitre, 5 rappels à soi ----------
const graine=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const mel=(a,al)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=al()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function ou(){const s=S(),g=s.cl&&s.cl.regl;if(g&&g.ch&&UNITS.some(u=>u.id===g.ch)){const u=UNITS.find(x=>x.id===g.ch);return{u,li:Math.min(u.lessons.length-1,g.li==null?99:g.li)}}
  const Y=UNITS.filter(u=>u.year===(s.year||1)&&u.open&&u.lessons.length),f=u=>u.lessons.reduce((m,l,i)=>s.lessons[u.id+"-"+i]?i:m,-1),u=[...Y].reverse().find(u=>f(u)>=0)||Y[0];return{u,li:Math.max(0,f(u))}}
function composer(){const s=S(),{u,li}=ou(),su=e=>{const r=s.ex[e.id];return!!(r&&r.n&&!r.w)},rt=e=>(s.ex[e.id]||{}).w>0,nb=e=>(s.ex[e.id]||{}).n||0,LONG={pairs:1,order:1,sort:1,voc:1,type:1};
  const pris=[],cpt={},prend=(e,x,i)=>{if(!e||pris.some(p=>p.id===e.id))return false;if(LONG[e.k]&&(cpt[e.k]||0)>=(e.k==="type"?2:1))return false;cpt[e.k]=(cpt[e.k]||0)+1;pris.push({...e,u:x.id,li:i});return true};
  // le chapitre en cours : même ordre pour toute la classe, sans ce que l'élève sait déjà
  const al=graine((s.cl?s.cl.c:"")+auj()+u.id),parts=mel(u.lessons.map((l,i)=>i).filter(i=>i<=li&&(!u.lessons[i].mix||i===li&&li===u.lessons.length-1)),al).map(i=>[i,mel(u.lessons[i].ex,al)]);
  const avant=UNITS.filter(x=>x.open&&x.lessons.length&&x.id<u.id),nC=avant.length?5:10;
  for(const filtre of[e=>!su(e),()=>true])for(let t=0,av=1;av&&pris.length<nC;t++){av=0;for(const[i,L]of parts){if(pris.length>=nC)break;const e=L.find(x=>filtre(x)&&!pris.some(p=>p.id===x.id)&&!(LONG[x.k]&&(cpt[x.k]||0)>=(x.k==="type"?2:1)));if(e&&prend(e,u,i))av=1}}
  // les rappels : 2 erreurs au plus, puis les notions les plus en retard
  if(avant.length){const N=new Map();avant.forEach(x=>x.lessons.forEach((l,i)=>l.ex.forEach(e=>{const k=clNotionDe(x,e,i);if(!N.has(k))N.set(k,{k,x,q:[]});N.get(k).q.push([e,i])})));const ch={};let err=0;
    const L=[...N.values()].map(n=>{const r=(s.nt||{})[n.k],w=Math.max(0,...n.q.map(([e])=>(s.ex[e.id]||{}).w||0));return{...n,w,ret:r?(Date.now()-r.l)/CL_JOUR-DEL[r.n]:20+Math.random()*10}}),
    va=(n,er)=>{if(pris.length>=10||(ch[n.x.id]||0)>=(avant.length<3?5:2)||pris.some(p=>n.q.some(([e])=>e.id===p.id)))return;const c=mel(n.q,Math.random).filter(([e])=>er?rt(e):!su(e)).sort((a,b)=>er?CL_NV[a[0].k]-CL_NV[b[0].k]:nb(a[0])-nb(b[0]));for(const[e,i]of c)if(prend(e,n.x,i)){ch[n.x.id]=(ch[n.x.id]||0)+1;return true}};
    L.filter(n=>n.w).sort((a,b)=>b.w-a.w).forEach(n=>{if(err<2&&va(n,1))err++});L.sort((a,b)=>b.ret-a.ret).forEach(n=>va(n));
    if(pris.length<10)mel(avant.flatMap(x=>x.lessons.flatMap((l,i)=>l.ex.map(e=>[e,x,i]))),Math.random).sort((a,b)=>nb(a[0])-nb(b[0])).forEach(([e,x,i])=>{if(pris.length<10)prend(e,x,i)})}
  return pris}
const etat=()=>{const q=S().qd;if(q&&q.i>=q.ids.length&&!q.f)fini();return q&&q.j===auj()?{fait:q.i>=q.ids.length,i:q.i,n:q.ids.length,ok:q.ok}:null};
async function jouer(){const s=S();let q=s.qd&&s.qd.j===auj()?s.qd:null;if(q&&q.i>=q.ids.length){A.toast("Déjà fait. À demain !");return}
  if(!q){if(s.cl&&CLASSE_URL)try{const r=await Promise.race([clAppel({a:"regl",c:s.cl.c}),new Promise((_,n)=>setTimeout(n,2500))]);s.cl.regl=r.regl}catch(e){}const P=A.ordre(composer());q=s.qd={j:auj(),ids:P.map(e=>e.id),i:0,ok:0};save()}
  const P=q.ids.slice(q.i).map(id=>{for(const u of UNITS)for(let i=0;i<u.lessons.length;i++){const e=u.lessons[i].ex.find(x=>x.id===id);if(e)return{...e,u:u.id,li:i}}}).filter(Boolean);
  if(!P.length){q.i=q.ids.length;save();return}envoyer(1);A.lancer(P,"Quiz du cours","ouv")}
function fini(){const s=S();if(s.qd&&s.qd.f)return;if(s.qd)s.qd.f=1;const y=s.av&&s.av.y||s.year||1;s.qz=s.qz||{};s.qz[y]=(s.qz[y]||0)+1;if(s.qd)s.qd.i=s.qd.ids.length;save();envoyer(1)}
// ---------- la carte du Carnet ----------
const carte=()=>{if(!CLASSE_URL)return"";const c=S().cl;return c?`<div class="card cla"><h3>Ma classe</h3><p><b>${c.nom||c.c}</b> · ${c.p.replace(/[<>&"]/g,"")}</p><button class="lienc" id="cl-sort">Quitter la classe</button></div>`:`<div class="card cla"><h3>Ma classe</h3><input id="cl-p" maxlength="20" placeholder="Ton prénom" value="${(S().name||"").replace(/[<>&"]/g,"")}"><input id="cl-c" maxlength="12" placeholder="Code de la classe" autocapitalize="characters" autocomplete="off"><button class="btn vert" id="cl-ok">Rejoindre</button><p class="cle" id="cl-e"></p><p class="clp">Ta prof voit ton prénom, ton perso et tes réponses.</p></div>`};
function brancher(re){const o=document.getElementById("cl-ok"),z=document.getElementById("cl-sort"),v=i=>document.getElementById(i);if(o)o.onclick=async()=>{o.disabled=true;v("cl-e").textContent="";try{await rejoindre(v("cl-p").value,v("cl-c").value);A.toast("Bienvenue !");re()}catch(e){v("cl-e").textContent=e.net===false||/prénom/.test(e.message)?e.message:"Pas de réseau. Réessaie.";o.disabled=false}};
  if(z)z.onclick=()=>{if(!z.dataset.a){z.dataset.a=1;z.textContent="Sûr ? Touche encore";return}const id=S().cl;clAppel({a:"sort",c:id.c,id:id.id}).catch(()=>{});delete S().cl;delete S().qe;save();re()}}
return{note,jouer,fini,etat,carte,brancher,composer,envoyer,pousse,get actif(){return!!CLASSE_URL},get dedans(){return!!S().cl}}};
