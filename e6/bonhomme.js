/* Le bonhomme de l'élève dans les applis de cours : sa tête à côté de l'avancée, en pied à l'accueil et quand une mission est réussie.
   S'il a coché la case d'envoi, on demande son dessin à « Ma classe » avec son prénom. Sinon, un bonhomme tiré de son numéro de partie.
   C'est le même que sur le chemin de la prof : hasard() doit rester identique dans prof/index.html. Si quoi que ce soit échoue, l'appli marche sans. */
(()=>{
const ICI=document.currentScript.src,RAC=new URL('../',ICI).href,CH=+document.currentScript.dataset.ch,CLE=CH===4?'brandquest-ch4-v2':'chapitre'+CH+'-appli-v1',
 CLASSE='https://script.google.com/macros/s/AKfycbw8uNCVsOK_N4OWNTUoVgIMtmHVnwkja0PtGB4wGcO9fvkKCKcTyu3tFIXyvGGoyg9yiQ/exec',
 lis=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},moi=()=>{const s=lis(CLE);return s&&s.started&&s.name?s:null};
const nrm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
let PS=null,PIEC,V=null,QUI='';
function sur(a){const w={};Object.entries(a.w||{}).forEach(([k,x])=>{if(Array.isArray(x)&&PIEC.get(x[0])===k)w[k]=[x[0],Math.max(0,Math.min(k==='chev'||k==='vis'?11:15,x[1]|0)),...(x[2]!=null?[Math.max(0,Math.min(6,x[2]|0))]:[])]});if(!w.haut)w.haut=['sweat_capuche',2];if(!w.bas)w.bas=['jean_droit',12];if(!w.pied)w.pied=['baskets',0];return{c:Math.max(0,Math.min(7,a.c|0)),k:a.k?1:0,np:a.np?1:undefined,w,n:Math.max(0,Math.min(4,a.n|0))}}
function hasard(pid,nom){let s=7;for(const c of String(pid)+nrm(nom))s=(s*31+c.charCodeAt(0))%2147483647;s=s||1;const al=()=>(s=(s*16807)%2147483647)/2147483647,pi=c=>{const T=PS.PIECES.filter(p=>p[1]===c&&typeof p[3]==='number'),p=T[al()*T.length|0];return[p[0],al()*(c==='chev'?12:16)|0]};al();return sur({c:al()*8|0,k:al()<.4?1:0,w:{haut:pi('haut'),bas:pi('bas'),pied:pi('pied'),chev:pi('chev')},n:1})}
async function trouve(s){const q=s.pid+'|'+nrm(s.name)+'|'+(s.live===true);if(q===QUI)return;QUI=q;const g=lis('bonhomme-v1');V=s.live===true&&g&&g.q===nrm(s.name)?sur(g.a):hasard(s.pid,s.name);
 if(s.live!==true)return;try{const r=await fetch(CLASSE,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({a:'perso',c:CH<8?'COM1':'COM2',p:s.name})}),j=await r.json();if(QUI!==q||!j.ok)return;try{j.perso?localStorage.setItem('bonhomme-v1',JSON.stringify({q:nrm(s.name),a:j.perso})):localStorage.removeItem('bonhomme-v1')}catch(e){}const n=j.perso?sur(j.perso):hasard(s.pid,s.name);if(JSON.stringify(n)!==JSON.stringify(V)){V=n;document.querySelectorAll('.bhm').forEach(x=>x.remove());pose()}}catch(e){}}
const el=(cl,o)=>{const d=document.createElement('div');d.className='bhm '+cl;d.setAttribute('aria-hidden','true');d.innerHTML=PS.toile({...V,...o});PS.peins(d);return d};
function pose(){const s=moi();if(!s||!PS)return;trouve(s);if(!V)return;
 const h=document.querySelector('.hud,.v-hud');if(h&&!h.querySelector('.bhm')){h.prepend(el('bhm-t',{r:[200,40,646,540],z:160}));h.classList.add('bhm-h')}
 const b=document.querySelector('.fin .bg,.v-fin .v-badge');if(b&&!b.querySelector('.bhm'))b.append(el('bhm-f',{r:[133,-30,780,1000],z:420,e:'joie'}));
 const c=document.querySelector('.cov .lead,.v-cov .lead');if(c&&!document.querySelector('.bhm-a'))c.before(el('bhm-a',{r:[153,-4,740,960],z:360}))}
const st=document.createElement('style');st.textContent=`.bhm canvas{display:block;opacity:0;transition:opacity .3s}.bhm canvas.la{opacity:1}
.bhm-t{width:52px;height:52px;border-radius:50%;background:#FFE2D9;overflow:hidden;flex:none;box-shadow:0 0 0 3px #fff}.bhm-t canvas{width:52px;margin-top:5px}
.bhm-a{height:150px;margin:0 0 6px}.bhm-a canvas{height:100%;transform-origin:50% 96%;animation:bhmr 3.4s ease-in-out infinite}
.fin .bg{position:relative}.bhm-f{height:clamp(150px,26vh,240px);margin:10px auto 0}.bhm-f canvas{height:100%;margin:0 auto;transform-origin:50% 96%;animation:bhmd 1.1s ease-in-out infinite}
@keyframes bhmr{50%{transform:scale(1.015,.97)}}@keyframes bhmd{0%,50%,100%{transform:scale(1.03,.96)}25%{transform:translateY(-4%) rotate(-5deg)}75%{transform:translateY(-4%) rotate(5deg)}}
@media(max-width:700px){.bhm-t{width:40px;height:40px}.bhm-t canvas{width:40px}.bhm-a{height:110px}}@media(prefers-reduced-motion:reduce){.bhm canvas{animation:none!important}}`;document.head.append(st);
window.PERSO_RACINE=RAC;const mt=document.createElement('script');mt.src=RAC+'matieres.js?v=b1';mt.onload=()=>document.head.append(sc);const sc=document.createElement('script');sc.src=RAC+'perso.js?v=b1';sc.onload=()=>{try{PS=PERSO({$:q=>document.querySelector(q),$$:q=>[...document.querySelectorAll(q)],UNITS:[],save(){},toast(){},calme:()=>matchMedia('(prefers-reduced-motion:reduce)').matches,vibre(){},show(){},accueil(){},get S(){return{av:null,lessons:{},year:1}}});PIEC=new Map(PS.PIECES.map(p=>[p[0],p[1]]));
 let t=0;const app=document.getElementById('app')||document.body;new MutationObserver(()=>{cancelAnimationFrame(t);t=requestAnimationFrame(pose)}).observe(app,{childList:true,subtree:true});pose()}catch(e){}};document.head.append(mt);
})();
