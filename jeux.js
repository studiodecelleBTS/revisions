/* Le Studio · Révisions · salle de jeu */
window.JEUX=function(A){
const {$,$$,UNITS,unit,COURT,shuffle,save,toast,compte,calme,vibre}=A;
const S=()=>A.S,cle=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
const FL='<svg class="fl" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',J=6048e5; // une réponse juste repose 7 jours
const ICO={
 balaye:'<svg viewBox="0 0 64 64"><rect x="10" y="16" width="28" height="38" rx="5" fill="rgba(255,255,255,.28)" transform="rotate(-14 24 35)"/><rect x="24" y="11" width="28" height="38" rx="5" fill="#FFFAF5" transform="rotate(9 38 30)"/><path d="M33 31l5 5 9-11" fill="none" stroke="#124942" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" transform="rotate(9 38 30)"/></svg>',
 duel:'<svg viewBox="0 0 64 64"><circle cx="22" cy="24" r="10" fill="#FFFAF5"/><path d="M5 54c0-11 7-17 17-17s17 6 17 17z" fill="#FFFAF5"/><circle cx="44" cy="20" r="9" fill="rgba(255,255,255,.42)"/><path d="M36 33c3-2 5-2 8-2 9 0 15 6 15 16H43c-1-6-3-11-7-14z" fill="rgba(255,255,255,.42)"/></svg>',
 chrono:'<svg viewBox="0 0 64 64"><circle cx="32" cy="36" r="21" fill="#FFFAF5"/><path d="M27 7h10M32 8v7M50 18l4-4" stroke="#FFFAF5" stroke-width="5" stroke-linecap="round"/><path d="M32 24v12l8 5" fill="none" stroke="#19191B" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 paires:'<svg viewBox="0 0 64 64"><rect x="6" y="12" width="24" height="32" rx="5" fill="#124942"/><rect x="34" y="20" width="24" height="32" rx="5" fill="#124942"/><circle cx="18" cy="28" r="6" fill="#FFCB8A"/><circle cx="46" cy="36" r="6" fill="#FFCB8A"/></svg>'};

// ---------- chapitres joués ----------
const ouverts=()=>UNITS.filter(u=>u.open&&u.lessons.length);
function chap(){const s=S();if(Array.isArray(s.jc)&&s.jc.length)return s.jc.filter(i=>unit(i));const b=ouverts().filter(u=>u.lessons.some((l,i)=>s.lessons[u.id+"-"+i])).map(u=>u.id);return b.length?b:[ouverts().find(u=>u.year===s.year).id]}
const exos=ids=>ids.flatMap(id=>unit(id).lessons.flatMap((l,i)=>l.ex.map((e,j)=>({...e,id:`${id}-${i}-${j}`,u:id}))));
const repos=k=>Date.now()-((S().jv||{})[k]||0)<J;
function juste(k){const s=S();s.jv=s.jv||{};const neuf=!repos(k);s.jv[k]=Date.now();for(const x in s.jv)if(Date.now()-s.jv[x]>J)delete s.jv[x];return neuf}
function rate(e){if(!e.id)return;const s=S(),r=s.ex[e.id]||{w:0,n:0,last:0};r.n++;r.last=Date.now();r.w=Math.min(5,r.w+2);s.ex[e.id]=r}
// les nouvelles d'abord ; les déjà justes seulement s'il n'y a plus rien d'autre
const tirer=(a,n,k)=>{const f=shuffle(a.filter(x=>!repos(k(x)))),v=shuffle(a.filter(x=>repos(k(x)))).sort((x,y)=>S().jv[k(x)]-S().jv[k(y)]);return f.concat(v).slice(0,n)};

// ---------- accueil de la salle de jeu ----------
let CHOIX=false;
function rendre(){
  const s=S(),ids=chap(),fait=s.defi===cle();
  $("#jeux").innerHTML=`<button class="dj ${fait?"fait":""}" id="j-defi" ${fait?"disabled":""}><span><small>Défi du jour</small><b>${fait?"Réussi. À demain !":"3 questions"}</b></span><i>${fait?'<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>':'<svg class="pl" viewBox="0 0 24 24"><path d="M8 5.500v13l11-6.500z"/></svg>'}</i></button>
  <div class="jg">
   <button class="jc a" id="j-balaye">${ICO.balaye}<b>Balaye</b><small>Glisse les cartes</small></button>
   <button class="jc b" id="j-duel">${ICO.duel}<b>Duel</b><small>Défie ton voisin</small></button>
   <button class="jc c" id="j-chrono">${ICO.chrono}<b>Chrono</b><small>${s.rc?"Record : "+s.rc:"60 secondes"}</small></button>
   <button class="jc d" id="j-paires">${ICO.paires}<b>Paires</b><small>${s.rp?"Record : "+s.rp+" coups":"Retrouve les duos"}</small></button>
  </div>
  <button class="cell jch" id="j-ch" aria-expanded="${CHOIX}"><div><b>${ids.length===1?`Chapitre ${ids[0]} · ${COURT[ids[0]]}`:`${ids.length} chapitres en jeu`}</b><small>${CHOIX?"Touche pour choisir":"Changer de chapitres"}</small></div>${FL}</button>
  ${CHOIX?`<div class="jl">${ouverts().map(u=>`<button data-c="${u.id}" class="${ids.includes(u.id)?"on":""}" aria-pressed="${ids.includes(u.id)}">${u.id} · ${COURT[u.id]}</button>`).join("")}</div>`:""}`;
  if(!fait)$("#j-defi").onclick=defi;$("#j-balaye").onclick=balaye;$("#j-duel").onclick=menuDuel;$("#j-chrono").onclick=chrono;$("#j-paires").onclick=paires;
  const re=()=>{const y=scrollY;rendre();scrollTo(0,y)};
  $("#j-ch").onclick=()=>{CHOIX=!CHOIX;re();if(CHOIX)$(".jl").scrollIntoView({block:"center",behavior:calme()?"auto":"smooth"})};
  $$(".jl button").forEach(b=>b.onclick=()=>{const c=+b.dataset.c,n=new Set(chap());n.has(c)?n.size>1&&n.delete(c):n.add(c);S().jc=[...n].sort((x,y)=>x-y);save();re()});
}
const aller=()=>{stop();rendre();A.show("jeux")};

// ---------- cadre commun ----------
let T=[],FINI=true;const plus=(f,d)=>{const t=setTimeout(f,d);T.push(t);return t};
function stop(){T.forEach(clearTimeout);T=[];FINI=true;document.onkeydown=null}
function cadre(titre,sous,h){stop();FINI=false;
  $("#jeu").innerHTML=`<div class="ex-top"><button class="x" id="g-x" aria-label="Quitter">×</button><div class="bar"><i id="g-bar" style="width:0"></i></div><div class="chip" id="g-pt">0</div></div><div class="g-t" id="g-t"></div><div class="g-z" id="g-z">${h||""}</div>`;
  $("#s-jeu").classList.remove("gfin");$("#g-x").onclick=aller;A.titre({ov:"Salle de jeu",b:titre,s:sous});A.show("jeu")}
function gagne(n){const s=S();s.xp+=n;A.touchWeek();save()}
function confettis(){if(calme())return;const c=document.createElement("div");c.className="confetti";const k=["#B43B2C","#E0876A","#CFECE5","#D9A43B","#FFFAF5"];for(let i=0;i<32;i++){const s=document.createElement("i");s.style.left=Math.random()*100+"%";s.style.background=k[i%5];s.style.animationDelay=Math.random()*.8+"s";c.appendChild(s)}$("#jeu").appendChild(c)}
// écran de fin : le score, ce qu'il faut retenir, rejouer
function bilan(o){stop();$("#s-jeu").classList.add("gfin");
  $("#jeu").innerHTML=`<div class="halo" aria-hidden="true"></div><div class="gf"><div class="gn"><b id="g-n">${o.n}</b><span>${o.u}</span></div><h1>${o.t}</h1><p>${o.p}</p>${o.html||""}${o.rates&&o.rates.length?`<div class="gr"><b>À retenir</b>${o.rates.slice(0,3).map(x=>`<p>${x}</p>`).join("")}</div>`:""}<button class="btn" id="g-re">${o.bt||"Rejouer"}</button><button class="btn ghost" id="g-ok">Retour aux jeux</button></div>`;
  scrollTo(0,0);if(typeof o.n==="number")compte($("#g-n"),o.n);if(o.fete)confettis();$("#g-re").onclick=o.re;$("#g-ok").onclick=aller}

// ---------- glisser une carte ----------
function glisser(el,fin,dir){let x0=0,y0=0,dx=0,on=false;
  const pose=()=>{el.style.transform=`translate(${dx}px,${Math.abs(dx)*.06}px) rotate(${dx*.055}deg)`;dir&&dir(Math.max(-1,Math.min(1,dx/90)))};
  el.style.touchAction="pan-y";el.onpointerdown=e=>{if(el.dataset.off)return;on=true;x0=e.clientX;y0=e.clientY;dx=0;el.style.transition="none";try{el.setPointerCapture(e.pointerId)}catch(_){}};
  el.onpointermove=e=>{if(!on)return;dx=e.clientX-x0;pose()};
  const lache=e=>{if(!on)return;on=false;if(e.type==="pointerup"&&Math.abs(dx)>70)fin(dx>0?1:0);else{dx=0;el.style.transition="transform .3s cubic-bezier(.3,1.5,.5,1)";pose()}};
  el.onpointerup=lache;el.onpointercancel=lache}
const envoler=(el,d)=>{el.dataset.off=1;el.style.transition="transform .3s ease-in,opacity .3s";el.style.transform=`translate(${d?130:-130}%,24px) rotate(${d?26:-26}deg)`;el.style.opacity="0"};
const revenir=el=>{el.style.transition="transform .34s cubic-bezier(.3,1.5,.5,1)";el.style.transform="none"};

// ---------- jeu 1 : balaye ----------
function balaye(){
  const E=exos(chap()),kf=x=>x.k,blocs=[];
  shuffle(E.filter(e=>e.k==="sort"&&e.cats.length===2)).forEach(e=>blocs.push({t:e.t,g:e.cats[0],d:e.cats[1],c:e.items.map(it=>({x:it[0],r:it[1],w:e.w,k:"s:"+it[0],e,b:e.cats[it[1]]}))}));
  const tf=E.filter(e=>e.k==="tf").map(e=>({x:e.s,r:e.a?1:0,w:e.w,k:"v:"+e.id,e,b:e.a?"Vrai":"Faux"}));for(let i=0;i<tf.length;i+=5)blocs.push({t:"Vrai ou faux ?",g:"Faux",d:"Vrai",c:shuffle(tf).slice(0,5)});
  const nf=b=>b.c.filter(c=>!repos(c.k)).length,D=[],vus=new Set();
  for(const b of shuffle(blocs).sort((a,b)=>Math.min(3,nf(b))-Math.min(3,nf(a)))){if(D.length>=12)break;tirer(b.c.filter(c=>!vus.has(c.k)),Math.min(5,12-D.length),kf).filter((c,i)=>!repos(c.k)||nf(b)===0).forEach(c=>{vus.add(c.k);D.push({...c,t:b.t,g:b.g,d:b.d})})}
  cadre("Balaye","Glisse la carte du bon côté");
  let i=0,ok=0,xp=0,lock=false;const rates=[];
  $("#g-z").innerHTML=`<div class="pile"><i></i><i></i><div class="cb" id="cb"></div></div><div class="gd"><button id="bg"></button><button id="bd"></button></div>`;
  const tend=v=>{const c=$("#cb .cc");$("#bg").style.setProperty("--f",Math.max(0,-v));$("#bd").style.setProperty("--f",Math.max(0,v))};
  const carte=()=>{lock=false;const q=D[i];$("#g-t").innerHTML=`<h2>${q.t}</h2>`;$("#bg").innerHTML=`<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>${q.g}`;$("#bd").innerHTML=`${q.d}<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>`;tend(0);
    $("#cb").innerHTML=`<div class="cc" id="cc"><span>${q.x}</span></div>`;glisser($("#cc"),rep,tend);$("#g-bar").style.width=100*i/D.length+"%";$("#g-pt").textContent=(i+1)+"/"+D.length;$(".pile").dataset.r=Math.min(2,D.length-i-1)};
  const suite=()=>{i++;if(i>=D.length){gagne(xp);bilan({n:ok,u:"/ "+D.length,t:ok===D.length?"Sans faute !":ok>=D.length*.7?"Bien joué !":"À revoir",p:`+${xp} XP`,rates:[...new Set(rates)],fete:ok>=D.length*.7,re:balaye})}else carte()};
  const rep=d=>{if(lock||FINI)return;lock=true;const q=D[i],c=$("#cc");c.dataset.off=1;tend(0);
    if(d===q.r){ok++;if(juste(q.k))xp+=5;save();$(d?"#bd":"#bg").classList.add("oui");c.classList.add("oui");vibre(12);envoler(c,d);plus(()=>{$("#bd").classList.remove("oui");$("#bg").classList.remove("oui");suite()},300)}
    else{rate(q.e);save();rates.push(`<b>${q.x}</b> : ${q.b}.`);revenir(c);c.classList.add("non");vibre([30,50,30]);c.innerHTML=`<em>${q.b}</em><span>${q.x}</span><small>${q.w||""}</small><button class="btn" id="cs">Continuer</button>`;$("#cs").focus({preventScroll:true});$("#cs").onclick=e=>{e.stopPropagation();envoler(c,q.r);plus(suite,280)}}};
  $("#bg").onclick=()=>rep(0);$("#bd").onclick=()=>rep(1);document.onkeydown=e=>{if(e.key==="ArrowLeft")rep(0);if(e.key==="ArrowRight")rep(1)};carte()}

// ---------- jeu 2 : chrono ----------
function chrono(){
  const E=tirer(exos(chap()).filter(e=>(e.k==="qcm"&&!e.img)||e.k==="tf"),60,e=>"c:"+e.id);
  cadre("Chrono","60 secondes. Une erreur : 3 de moins.");let i=0,ok=0,xp=0,fin=0,lock=true;const rates=[];$("#g-t").innerHTML="<h2>Prêt ?</h2>";
  const q=()=>{if(i>=E.length)return bout();lock=false;const e=E[i],o=e.k==="tf"?[1,0].map(v=>[v?"Vrai":"Faux",!!v===e.a]):shuffle(e.c.map((c,k)=>[c,k===e.a]));$("#g-t").innerHTML=`<h2>${e.q||e.s}</h2>`;
    $("#g-z").innerHTML=`<div class="opts ch">${o.map(x=>`<button class="opt"><span>${x[0]}</span></button>`).join("")}</div>`;
    $$("#g-z .opt").forEach((b,k)=>b.onclick=()=>{if(lock||FINI)return;lock=true;const bon=o[k][1];b.classList.add(bon?"ok":"ko");if(bon){ok++;if(juste("c:"+e.id))xp+=5;$("#g-pt").textContent=ok;vibre(12)}else{$$("#g-z .opt").forEach((z,m)=>o[m][1]&&z.classList.add("ok"));rate(e);fin-=3000;rates.push(e.w?`<b>${o.find(x=>x[1])[0]}</b> : ${e.w}`:`<b>${o.find(x=>x[1])[0]}</b>`);$("#g-s").classList.remove("aie");void $("#g-s").offsetWidth;$("#g-s").classList.add("aie");vibre([30,50,30])}save();i++;plus(q,bon?260:1300)})};
  const bout=()=>{if(FINI)return;const s=S(),rec=ok>(s.rc||0);if(rec)s.rc=ok;gagne(xp);bilan({n:ok,u:"bonnes réponses",t:rec?"Nouveau record !":"Temps écoulé",p:rec?`+${xp} XP`:`Record : ${s.rc||0} · +${xp} XP`,rates,fete:rec,re:chrono})};
  $("#g-pt").insertAdjacentHTML("beforebegin",'<div class="gs" id="g-s">60</div>');
  const tic=()=>{if(FINI)return;const r=fin-Date.now();if(r<=0)return bout();$("#g-s").textContent=Math.ceil(r/1000);$("#g-bar").style.width=r/600+"%";$("#s-jeu").classList.toggle("urg",r<10000);plus(tic,100)};
  $("#g-bar").style.width="100%";plus(()=>{fin=Date.now()+60000;q();tic()},calme()?50:1150)}

// ---------- jeu 3 : paires ----------
function paires(){
  let ids=chap(),P=exos(ids).filter(e=>e.k==="pairs");if(!P.length){P=exos(ouverts().filter(u=>u.year===S().year).map(u=>u.id)).filter(e=>e.k==="pairs");toast("Pas de paires dans ce chapitre : on élargit.")}
  const e=tirer(P,1,x=>"p:"+x.id)[0],p=shuffle(e.p.filter(x=>x[1].length<=48)).slice(0,6),C=shuffle(p.flatMap((x,i)=>[{t:x[0],i,m:1},{t:x[1],i}]));
  cadre("Paires",`${p.length} duos à retrouver`,`<div class="mg n${C.length}">${C.map((c,k)=>`<button class="mc" data-k="${k}" aria-label="Carte ${k+1}, cachée"><span class="mv"><i></i></span><span class="mr ${c.m?"m":""}">${c.t}</span></button>`).join("")}</div>`);
  $("#g-t").innerHTML=`<h2>${e.t}</h2>`;$("#g-pt").textContent="0 coup";let a=null,lock=false,n=0,ok=0;
  $$(".mc").forEach(b=>b.onclick=()=>{const c=C[b.dataset.k];if(lock||FINI||b.classList.contains("vu"))return;b.classList.add("vu");b.setAttribute("aria-label",c.t);if(!a){a=b;return}
    n++;$("#g-pt").textContent=n+(n>1?" coups":" coup");const d=a,x=C[d.dataset.k];a=null;
    if(x.i===c.i){ok++;$("#g-bar").style.width=100*ok/p.length+"%";plus(()=>[b,d].forEach(z=>z.classList.add("duo")),320);vibre(15);if(ok===p.length)plus(()=>{const s=S(),neuf=juste("p:"+e.id),xp=neuf?p.length*5:0,rec=p.length>=4&&(!s.rp||n<s.rp);if(rec)s.rp=n;gagne(xp);bilan({n,u:"coups",t:n<=p.length*1.6?"Mémoire d'éléphant !":"Tout est retrouvé !",p:xp?`+${xp} XP`:"Déjà gagné cette semaine",html:`<div class="gr"><b>${e.t}</b>${p.map(q=>`<p><b>${q[0]}</b> : ${q[1]}</p>`).join("")}</div>`,fete:1,re:paires})},1000)}
    else{lock=true;plus(()=>{[b,d].forEach(z=>{z.classList.remove("vu");z.setAttribute("aria-label","Carte cachée")});lock=false},1250)}})}

// ---------- défi du jour ----------
function defi(){const p=shuffle(exos(chap()).filter(e=>A.dispo(e)&&e.k!=="pairs")),o=[];[1,2,3].forEach(n=>{const e=p.find(x=>A.NIV[x.k]===n&&!o.includes(x))||p.find(x=>!o.includes(x));if(e)o.push(e)});
  if(!o.length){toast("Tout est juste. Ajoute un chapitre.");CHOIX=true;aller();return}A.lancer(o,"Défi du jour","defi")}

// ---------- duel : mêmes questions pour tous, par un code de 9 signes ----------
const AL="23456789ABCDEFGHJKLMNPQRSTUVWXYZ",ND=7,bin=(v,n)=>v.toString(2).padStart(n,"0");
const somme=s=>[...s].reduce((a,c,i)=>(a*7+AL.indexOf(c)+i)%32,5);
function coder(d){const b=bin(d.g,16)+bin(d.ch.reduce((m,c)=>m|1<<(c-1),0),12)+bin(d.n,4)+bin(Math.min(255,d.s),8);let c="";for(let i=0;i<40;i+=5)c+=AL[parseInt(b.slice(i,i+5),2)];return c+AL[somme(c)]}
function lire(t){const c=(t||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(c.length!==9||[...c].some(x=>AL.indexOf(x)<0)||AL[somme(c.slice(0,8))]!==c[8])return null;const b=[...c.slice(0,8)].map(x=>bin(AL.indexOf(x),5)).join(""),m=parseInt(b.slice(16,28),2),d={g:parseInt(b.slice(0,16),2),ch:[],n:parseInt(b.slice(28,32),2),s:parseInt(b.slice(32),2)};for(let i=1;i<=12;i++)if(m>>(i-1)&1)d.ch.push(i);return d.ch.length&&d.n<=ND?d:null}
function questions(d){let x=d.g*7919+13;const al=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648},p=exos(d.ch).filter(e=>e.k==="qcm"||e.k==="tf"||e.k==="pick").sort((a,b)=>a.id<b.id?-1:1),o=[];while(o.length<ND&&p.length)o.push(p.splice(Math.floor(al()*p.length),1)[0]);return o}
const dire=d=>`${d.n}/${ND} en ${d.s}\u00a0s`,joli=c=>c.replace(/(...)(?=.)/g,"$1-");
function jouerDuel(d,adv){fermer();A.lancer(questions(d),"Duel","duel",{d,adv,t0:Date.now()+(calme()?0:1300)})}
function fermer(){const v=$("#voile");v.hidden=true;v.innerHTML=""}
function menuDuel(){const v=$("#voile");v.innerHTML=`<div class="gb dm" role="dialog" aria-modal="true" aria-labelledby="dm-t"><h2 id="dm-t">Duel</h2><p>Joue ${ND} questions, puis montre ton QR code. Ton adversaire a les mêmes.</p><button class="btn" id="dm-go">Lancer un duel</button><label for="dm-c">On t'a donné un code ?</label><input id="dm-c" placeholder="ABC-DEF-GHJ" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="13"><p class="er" id="dm-e"></p><button class="gbx" id="dm-x">Fermer</button></div>`;v.hidden=false;
  v.onclick=e=>{if(e.target===v)fermer()};v.onkeydown=e=>{e.stopPropagation();if(e.key==="Escape")fermer()};$("#dm-x").onclick=fermer;$("#dm-go").onclick=()=>jouerDuel({g:Math.random()*65536|0,ch:chap()},null);
  $("#dm-c").oninput=e=>{const d=lire(e.target.value),l=e.target.value.replace(/[^a-z0-9]/gi,"").length;$("#dm-e").textContent=l>=9&&!d?"Ce code n'existe pas.":"";if(d)defie(d)}}
// arrivée par un QR code
function defie(d){const v=$("#voile");v.innerHTML=`<div class="gb dm" role="dialog" aria-modal="true" aria-labelledby="dm-t"><div class="vs">${ICO.duel}</div><h2 id="dm-t">On te défie !</h2><p>Score à battre : <b>${dire(d)}</b></p><button class="btn" id="dm-go">Relever le défi</button><button class="gbx" id="dm-x">Plus tard</button></div>`;v.hidden=false;v.onclick=null;$("#dm-x").onclick=fermer;$("#dm-go").onclick=()=>jouerDuel(d,d);$("#dm-go").focus({preventScroll:true})}
function qr(t){const q=qrcode(0,"M");q.addData(t);q.make();const n=q.getModuleCount();let p="";for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))p+=`M${x+4} ${y+4}h1v1h-1z`;return `<svg class="qr" viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges" role="img" aria-label="QR code du duel"><rect width="${n+8}" height="${n+8}" fill="#fff"/><path d="${p}" fill="#0B302B"/></svg>`}
function finDuel(L){const o=L.duel,moi={...o.d,n:L.ok1,s:Math.max(1,Math.min(255,Math.round((Date.now()-o.t0)/1000)))},adv=o.adv,xp=L.ok1*5;gagne(xp);
  const m=adv?(moi.n-adv.n||adv.s-moi.s):0,c=coder(moi),url=location.origin+location.pathname+"#duel="+c;A.show("jeu");
  bilan({n:moi.n,u:`/ ${ND}`,t:!adv?"À ton adversaire !":m>0?"Tu gagnes !":m<0?"Perdu de peu…":"Égalité !",p:adv?`Toi : ${dire(moi)}<br>Adversaire : ${dire(adv)}`:`${dire(moi)}. Fais scanner ce code.`,
    html:adv?"":`<div class="dq">${qr(url)}<b>${joli(c)}</b></div>`,fete:m>0,bt:adv?"Prendre ma revanche":"Nouveau duel",re:()=>jouerDuel({g:Math.random()*65536|0,ch:o.d.ch},null)});
  if(!adv){L.lien=url;$("#g-re").insertAdjacentHTML("beforebegin",navigator.share?'<button class="btn" id="g-env">Envoyer le duel</button>':"");if($("#g-env")){$("#g-re").classList.add("ghost");$("#g-env").onclick=()=>navigator.share({title:"Duel",text:`Bats mon score : ${dire(moi)}`,url}).catch(()=>{})}}}

// ---------- carte de badge à partager ----------
async function partager(id){const u=unit(id),w=1080,h=1920,c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),im=new Image;im.src=`ill/g${id}.jpg`;try{await im.decode()}catch(e){}
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#1E6257");g.addColorStop(1,"#0B302B");x.fillStyle=g;x.fillRect(0,0,w,h);x.save();x.translate(540,760);x.fillStyle="rgba(207,236,229,.07)";for(let i=0;i<18;i++){x.rotate(Math.PI/9);x.beginPath();x.moveTo(0,0);x.lineTo(1500,-130);x.lineTo(1500,130);x.fill()}x.restore();
  const F='Fraunces,Georgia,serif',D='"DM Sans",Arial,sans-serif',cx=540;x.textAlign="center";x.fillStyle="#FFFAF5";x.font=`700 72px ${F}`;x.fillText("Le Studio",cx-10,210);x.fillStyle="#E0876A";x.beginPath();x.arc(cx+x.measureText("Le Studio").width/2+12,202,11,0,7);x.fill();
  x.fillStyle="#FFFAF5";x.beginPath();x.arc(cx,760,390,0,7);x.fill();x.save();x.beginPath();x.arc(cx,760,340,0,7);x.clip();x.drawImage(im,cx-340,420,680,680);x.restore();x.strokeStyle="#B43B2C";x.lineWidth=7;x.beginPath();x.arc(cx,760,384,0,7);x.stroke();x.setLineDash([9,13]);x.lineWidth=5;x.beginPath();x.arc(cx,760,362,0,7);x.stroke();x.setLineDash([]);
  x.fillStyle="#B43B2C";x.beginPath();x.arc(cx,1138,60,0,7);x.fill();x.strokeStyle="#fff";x.lineWidth=14;x.lineCap=x.lineJoin="round";x.beginPath();x.moveTo(cx-24,1140);x.lineTo(cx-6,1158);x.lineTo(cx+26,1120);x.stroke();
  x.fillStyle="#FFCB8A";x.font=`700 46px ${D}`;x.fillText("Badge débloqué",cx,1300);x.fillStyle="#FFFAF5";x.font=`700 84px ${F}`;let l="",y=1410;u.title.split(" ").forEach(m=>{if(x.measureText(l+m).width>900){x.fillText(l.trim(),cx,y);y+=96;l=""}l+=m+" "});x.fillText(l.trim(),cx,y);
  x.fillStyle="#CFECE5";x.font=`400 44px ${D}`;x.fillText([S().name,A.level(S().xp).name].filter(Boolean).join(" · "),cx,y+110);
  const b=await new Promise(r=>c.toBlob(r,"image/png")),f=new File([b],`badge-${COURT[id].toLowerCase()}.png`,{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast("Image enregistrée.")}
return {rendre,stop,finDuel,glisser,envoler,revenir,partager,defi,lire,defie,cle,aller,coder,questions}};
