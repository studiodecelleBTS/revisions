/* Le Studio · Révisions · jeux d'action : la course, le labyrinthe, la pluie de mots */
window.ARCADE=function(J){
const {$,$$,shuffle}=J,T={terra:"#B43B2C",corail:"#E0876A",vert:"#124942",nuit:"#0B302B",menthe:"#CFECE5",or:"#FFCB8A",creme:"#FFFAF5",papier:"#FBEBD8",encre:"#19191B",kraft:"#D9AE82"};
const I={},charge=n=>Promise.all(n.map(k=>I[k]||new Promise(r=>{const i=new Image;i.onload=()=>{I[k]=i;r()};i.onerror=()=>r();i.src="jeu/"+k+".webp"})));
const pose=(x,n,a,b,w,h)=>{const i=I[n];if(!i)return 0;h=h||w*i.height/i.width;x.drawImage(i,a,b,w,h);return h};
const borne=(v,a,b)=>Math.max(a,Math.min(b,v)),al=(a,b)=>a+Math.random()*(b-a);
const bonne=e=>e.k==="tf"?(e.a?"Vrai":"Faux"):e.c[e.a],juste1=e=>`<b>${bonne(e)}</b>${e.w?" : "+e.w:""}`;
// une scène = un canvas plein cadre, dessiné à chaque image
function scene(titre,sous,haut){
  J.cadre(titre,sous,`<canvas id="cv" aria-label="${titre}"></canvas>${haut||""}`);$("#g-z").classList.add("plein");
  const c=$("#cv"),x=c.getContext("2d"),o={c,x,W:0,H:0,t:0,pts:0,pause:false};let q=Math.min(2,devicePixelRatio||1),rame=0;
  const taille=()=>{const r=c.parentElement.getBoundingClientRect(),d=q;o.W=r.width;o.H=r.height;c.width=r.width*d;c.height=r.height*d;c.style.width=r.width+"px";c.style.height=r.height+"px";x.setTransform(d,0,0,d,0,0)};taille();
  o.boucle=f=>{let av=0;const im=t=>{if(J.fini()||!c.isConnected)return;requestAnimationFrame(im);const dt=Math.min(.05,(t-(av||t))/1000);rame=Math.max(0,rame+(t-av>34?1:-1));if(rame>50&&q>1){q=Math.max(1,q-.35);rame=0;taille()}av=t;if(document.hidden)return;if(Math.abs(c.parentElement.clientHeight-o.H)>1||Math.abs(c.parentElement.clientWidth-o.W)>1)taille();if(!o.pause)o.t+=dt;x.clearRect(0,0,o.W,o.H);f(o.pause?0:dt)};requestAnimationFrame(im)};
  // les règles des applis de chapitre : 100 points du premier coup, 50 au deuxième ; une ratée revient une seule fois
  o.gagne=k=>{o.pts=Math.max(0,o.pts+k);const e=$("#g-pt");e.textContent=o.pts;e.classList.remove("bat");void e.offsetWidth;e.classList.add("bat")};
  o.file=(E,devant)=>{const f=E.map(e=>({e,vu:0}));let bon=0,faute=0,xp=0;const t=f.length,pas=()=>$("#g-bar").style.width=100*bon/t+"%",rates=[];pas();return {t,rates,get q(){return f[0]&&f[0].e},get reste(){return f.length},get bon(){return bon},get faute(){return faute},get xp(){return xp},
    rep(ok){const x=f.shift();x.vu++;if(ok){bon++;pas();o.gagne(x.vu>1?50:100);if(J.juste(x.e.cle||"c:"+x.e.id))xp+=5}else{faute++;if(x.vu<2){J.rate(x.e.src||x.e);rates.push(juste1(x.e));devant?f.unshift(x):f.push(x)}}J.save();return {vu:x.vu,fini:!f.length}}}};
  // après une erreur, le jeu attend que l'élève ait lu
  o.dire=(t,h,b,f)=>{o.pause=true;const s=document.createElement("div");s.className="qs";s.innerHTML=`<div role="dialog" aria-modal="true"><h3>${t}</h3><p>${h}</p><button class="btn">${b}</button></div>`;$("#g-z").appendChild(s);const k=s.querySelector("button");k.focus({preventScroll:true});k.onclick=()=>{s.classList.add("bas");J.plus(()=>{s.remove();o.pause=false;f&&f()},230)}};
  o.fin=(F,cle,titre,re,plusXp)=>{const s=J.S(),neuf=o.pts>(s[cle]||0);if(neuf)s[cle]=o.pts;J.gagne(F.xp+(plusXp||0));J.bilan({n:o.pts,u:"points",t:F.faute?titre:"Sans faute !",p:`${F.bon} sur ${F.t} · ${neuf?"Nouveau record !":"Ton record : "+s[cle]}${F.xp?` · +${F.xp+(plusXp||0)} XP`:""}`,rates:F.rates,fete:1,re})};
  return o}
const rond=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const etiq=(x,o,s,a,b,k,t,op)=>{x.save();x.globalAlpha=Math.min(1,op);let f=t;x.textAlign="center";do{x.font=`700 ${f}px Fraunces,Georgia,serif`;f--}while(f>14&&x.measureText(s).width>o.W-50);const w=x.measureText(s).width+36;a=borne(a,w/2+8,o.W-w/2-8);x.fillStyle=k;rond(x,a-w/2,b-f*.95-8,w,f*1.300+18,20);x.fill();x.fillStyle=T.creme;x.fillText(s,a,b+1);x.restore()};
const etoile=(x,a,b,r)=>{x.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5-Math.PI/2,k=i%2?r*.45:r;x.lineTo(a+Math.cos(q)*k,b+Math.sin(q)*k)}x.closePath()};
function lignes(x,t,w){const o=[];let l="";t.replace(/ (?=[€%!?:;»])/g,"\u00a0").replace(/« /g,"«\u00a0").split(" ").forEach(m=>{if(l&&x.measureText(l+" "+m).width>w){o.push(l);l=m}else l=l?l+" "+m:m});o.push(l);return o}
const eclats=(P,a,b,n,k)=>{for(let i=0;i<n;i++)P.push({a,b,vx:al(-190,190),vy:al(-320,-40),r:al(3,8),q:al(0,6),v:al(-8,8),t:1,k:k[i%k.length]})};
function dessinerEclats(x,P,dt){for(let i=P.length;i--;){const p=P[i];p.t-=dt*1.1;if(p.t<=0){P.splice(i,1);continue}p.vy+=620*dt;p.a+=p.vx*dt;p.b+=p.vy*dt;p.q+=p.v*dt;x.save();x.globalAlpha=Math.min(1,p.t*2);x.translate(p.a,p.b);x.rotate(p.q);x.fillStyle=p.k;x.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);x.restore()}}

// ====================== LA COURSE ======================
// Un coursier à scooter livre l'affiche. Trois rues, trois réponses : il faut prendre la bonne.
function course(){
  const max=(a,f)=>Math.max(...a.map(f)),E=J.tirer(J.exos(J.chap()).filter(e=>e.k==="qcm"&&e.c.length===3&&!e.img&&max(e.c,c=>c.length)<=34&&e.q.length<=95),8,e=>"c:"+e.id);
  const o=scene("La course","Prends la rue de la bonne réponse",`<div class="rues">${[0,1,2].map(i=>`<button data-l="${i}"></button>`).join("")}</div>`),x=o.x,F=o.file(E),V0=.62;
  let i=-1,voie=1,px=1,serie=0,porte=null,v=V0*.4,panne=0,dist=0,secoue=0,objets=[],P=[],dec=[],fin=0,bulle=null,but=null;charge(["auto0","auto1","auto2","ciel","dome","sol","mur0","mur1","mur2","mur3","arbre","portique","cone","tache","arrivee","scooter","scooter_g","scooter_d"]);
  $("#g-t").innerHTML="<h2>En route !</h2>";$("#g-pt").textContent="0";
  // décor : immeubles et arbres en papier de chaque côté
  for(let k=0;k<9;k++)[-1,1].forEach(c=>{dec.push({z:k*.62,c,n:"mur"+((k*3+(c>0?1:0))%4)});dec.push({z:k*.62+.3,c,n:"arbre"})});const BO=9*.62;let mips=null;
  const pers=z=>1/(1+4*Math.max(-.2,z)),hz=()=>o.H*.41,sol=()=>o.H*.87,Y=z=>hz()+(sol()-hz())*pers(z),X=(v,z)=>o.W/2+(v-1)*o.W*.33*pers(z);
  const voies=$$(".rues button"),lettre=["g","m","d"];
  // la question s'affiche tôt : on la lit en roulant, on choisit devant les portiques
  const suivante=()=>{if(fin)return;if(!F.reste){arrivee();return}i++;$(".rues").classList.remove("choisis");const e=F.q,op=shuffle(e.c.map((c,k)=>({c,b:k===e.a})));porte={e,op,z:V0*(i?5.4:4.8),lue:0,choix:0};$("#g-t").innerHTML=`<h2>${e.q}</h2>`;$("#g-t").classList.toggle("long",e.q.length>52);
    voies.forEach((b,k)=>{b.className="";b.textContent=op[k].c;void b.offsetWidth;b.className="in"});
    for(let z=V0*1.250,k=0;z<porte.z-V0*2.350;z+=V0*.78,k++){const l=Math.random()*3|0,l2=(l+1+(Math.random()*2|0))%3;for(let j=0;j<4;j++)objets.push({z:z+j*.085,l,t:"e"});objets.push(k%3===1?{z:z+.3,l:l2,t:"a",v:V0*.42,n:"auto"+(Math.random()*3|0)}:{z:z+.12,l:l2,t:k%3?"t":"c"})}};
  const dirige=(l,signe)=>{if(fin||o.pause)return;l=borne(l,0,2);if(l!==voie){voie=l;J.vibre(8)}if(porte){porte.choix=porte.lue||signe?1:0;if(porte.choix){const c=$(".ch1");if(c)c.remove()}}voies.forEach((b,k)=>b.classList.toggle("ici",!!porte&&porte.choix>0&&k===voie))};
  voies.forEach((b,k)=>b.onclick=()=>dirige(k,1));
  let sx=null;const z=$("#g-z");z.onpointerdown=e=>{sx=e.clientX};z.onpointermove=e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>34){dirige(voie+(d>0?1:-1));sx=e.clientX}};z.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)<8&&!e.target.closest("button")){const r=z.getBoundingClientRect();dirige((e.clientX-r.left)/r.width*3|0)}sx=null};z.onpointercancel=()=>sx=null;
  document.onkeydown=e=>{if(e.key==="ArrowLeft")dirige(voie-1);if(e.key==="ArrowRight")dirige(voie+1);if((e.key==="Enter"||e.key===" ")&&!o.pause){e.preventDefault();dirige(voie)}};
  const passe=()=>{const p=porte,q=p.op[voie],bon=p.op.findIndex(a=>a.b);porte=null;$(".rues").classList.remove("choisis");voies.forEach((b,k)=>{b.className=k===bon?"ok":k===voie?"ko":"pa"});const f=F.rep(q.b);
    if(q.b){bulle={t:1,s:f.vu>1?"+50":"+100"};eclats(P,X(voie,0),sol()-70,30,[T.terra,T.or,T.menthe,T.corail]);J.vibre(15);if(p.e.w)$("#g-t").innerHTML=`<h2>${p.e.w}</h2>`;$("#g-t").classList.toggle("long",(p.e.w||"").length>52);J.plus(suivante,1900)}
    else{secoue=1;v*=.4;J.vibre([40,60,40]);J.plus(()=>o.dire("Pas encore",juste1(p.e),"Repartir",suivante),650)}};
  const arrivee=()=>{if(fin)return;fin=1;voies.forEach(b=>{b.className="";b.textContent=""});but={z:V0*3};$("#g-t").innerHTML="<h2>L'arrivée !</h2>"};
  // ---- dessin ----
  const ciel=()=>{const c=I.ciel;x.fillStyle="#FBE3CB";x.fillRect(0,0,o.W,hz()+2);if(c){const w=Math.max(o.W*1.700,hz()*1.250*c.width/c.height),h=w*c.height/c.width,d=((-(px-1)*o.W*.05-o.t*5)%w+w)%w;for(let q=-1;q<2;q++)x.drawImage(c,d+q*w,hz()*1.080-h,w+1,h)}
    x.fillStyle="#A9BE84";x.beginPath();x.moveTo(0,hz()+2);for(let q=0;q<=o.W;q+=8)x.lineTo(q,hz()-o.H*.045-Math.abs(Math.sin((q+(px-1)*14)/o.W*21))*o.H*.022);x.lineTo(o.W,hz()+2);x.fill();const w=o.W*.4;if(I.dome)pose(x,"dome",o.W/2-w/2-(px-1)*8,hz()-w*.69,w)};
  // le sol peint (chaussée, trottoirs, ombres) est posé ligne par ligne
  const route=()=>{const s0=I.sol;x.fillStyle="#CDB5A3";x.fillRect(0,hz(),o.W,o.H-hz());if(!s0)return;if(!mips){mips=[s0];for(let n=256;n>=64;n/=2){const c=document.createElement("canvas");c.width=c.height=n;const g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(mips[mips.length-1],0,0,n,n);mips.push(c)}}
    const st=2;for(let y=Math.floor(hz())+1;y<o.H;y+=st){const s=(y-hz())/(sol()-hz());if(s<.02)continue;const z=(1/s-1)/4,m=mips[s>.4?0:s>.2?1:s>.09?2:3],n=m.width,v=(((z+dist)/1.700)%1+1)%1,w=o.W*2.750*s,z2=(1/((y+st-hz())/(sol()-hz()))-1)/4,h=borne((z-z2)/1.700*n,.6,n*.5),sy=borne((1-v)*n,0,n-h);x.drawImage(m,0,sy,n,h,o.W/2-w/2,y,w,st+.6)}
    x.fillStyle="rgba(255,250,240,.9)";for(let k=0;k<16;k++){const a=k*.36-(dist%.36),b=a+.15;if(b<-.15)continue;const a1=Math.max(-.17,a);[-.5,.5].forEach(m=>{const c=z=>o.W/2+m*o.W*.33*pers(z),e=z=>3*pers(z);x.beginPath();x.moveTo(c(a1)-e(a1),Y(a1));x.lineTo(c(a1)+e(a1),Y(a1));x.lineTo(c(b)+e(b),Y(b));x.lineTo(c(b)-e(b),Y(b));x.fill()})}};
  const maison=d=>{const i=I[d.n];if(!i)return;const s=pers(d.z),arb=d.n==="arbre",w=o.W*(arb?.66:.98)*s,h=w*i.height/i.width,a=o.W/2+d.c*o.W*(arb?.8:1.330)*s,b=Y(d.z);if(a-w/2>o.W||a+w/2<0)return;x.globalAlpha=borne((5.300-d.z)*1.500,0,1)*(d.z<0?borne(1+d.z*6,0,1):1);x.fillStyle="rgba(50,30,40,.2)";x.beginPath();x.ellipse(a,b,w*.46,w*.05,0,0,7);x.fill();x.drawImage(i,a-w/2,b-h,w,h);x.globalAlpha=1};
  const arche=p=>{if(p.z>3.400||!I.portique)return;const s=pers(p.z),b=Y(p.z),w=o.W*.325*s,h=w*I.portique.height/I.portique.width*1.250;x.globalAlpha=borne((3.400-p.z)*2,0,1);for(let k=0;k<3;k++){const a=X(k,p.z);x.drawImage(I.portique,a-w/2,b-h,w,h);if(w>58){const f=Math.max(6,w*.092);x.font=`700 ${f}px "DM Sans",Arial,sans-serif`;x.textAlign="center";x.fillStyle="#19191B";const l=lignes(x,p.op[k].c,w*.76).slice(0,2);l.forEach((t,n)=>x.fillText(t,a,b-h*.895+f*(.36+(n-(l.length-1)/2)*1.050)))}}x.globalAlpha=1};
  const ombre=(a,b,w)=>{x.fillStyle="rgba(20,10,20,.32)";x.beginPath();x.ellipse(a,b,w*.5,w*.11,0,0,7);x.fill()};
  const objet=q=>{if(q.z>3.200)return;const s=pers(q.z),a=X(q.l,q.z),b=Y(q.z);x.globalAlpha=borne((3.200-q.z)*2,0,1);if(q.t==="e"){const r=o.W*.055*s,y=b-r*2.200-Math.sin(o.t*5+q.l)*r*.3;ombre(a,b,r*2);x.save();x.translate(a,y);x.scale(Math.cos(o.t*3+q.z)*.35+.65,1);x.fillStyle="#B9781A";etoile(x,0,r*.14,r);x.fill();x.fillStyle="#FFD66B";etoile(x,0,0,r);x.fill();x.restore()}else if(q.t==="t"){const w=o.W*.27*s;pose(x,"tache",a-w/2,b-w*.2,w,w*.32)}else{const n=q.t==="a"?q.n:"cone",i=I[n];if(!i)return;const w=o.W*(q.t==="a"?.34:.17)*(q.vol?Math.min(1,s):s),h=w*i.height/i.width;if(q.vol){const t=q.vol.t;x.save();x.globalAlpha=borne((1.250-t)*4,0,1);x.translate(X(q.l,0)+q.vol.s*t*o.W*.7,sol()-Math.sin(Math.min(1,t)*Math.PI)*o.H*.42);x.rotate(q.vol.s*t*(q.t==="a"?2.200:8));x.drawImage(i,-w/2,-h/2,w,h);x.restore()}else{ombre(a,b,w*1.100);x.drawImage(i,a-w/2,b-h,w,h)}}x.globalAlpha=1};
  const ligne=p=>{const s=pers(p.z),w=o.W*1.250*s,b=Y(p.z);if(p.z<3.200)pose(x,"arrivee",o.W/2-w/2,b-w*.92,w)};
  const scooter=()=>{const pen=(voie-px)*1.300,n=pen>.13?"scooter_d":pen<-.13?"scooter_g":"scooter",i=I[n];if(!i)return;const k=o.W*.4/440*1.050,w=i.width*k*(n==="scooter"?1:1),h=i.height*k,ax={scooter:.5,scooter_g:.74,scooter_d:.3}[n],a=X(px,0),b=sol()+o.H*.075+(J.calme()?0:Math.sin(o.t*26)*1.200*borne(v/V0,0,1));ombre(a,b-3,w*.8);x.save();x.translate(a,b);x.rotate(secoue>0?Math.sin(o.t*44)*.11*secoue:0);x.drawImage(i,-w*ax,-h,w,h);x.restore()};
  suivante();
  o.boucle(dt=>{let vb=V0;const dp=porte?porte.z:9;if(porte&&!porte.lue&&dp<V0*2.350){porte.lue=1;$(".rues").classList.add("choisis");if(!porte.choix)$("#g-t").insertAdjacentHTML("beforeend",'<small class="ch1">Choisis ta rue</small>')}
    // il ralentit en approchant, s'arrête devant les portiques, et repart quand l'élève a choisi
    if(porte&&porte.lue)vb=porte.choix?V0*.62:V0*.5*borne((dp-V0*.3)/(V0*.7),0,1);if(fin)vb=V0*.8*borne((but.z+.02)/(V0*.9),.12,1);if(panne>0){panne-=dt;vb*=.45}v+=(vb-v)*Math.min(1,dt*3.200);
    dist+=v*dt;px+=(voie-px)*Math.min(1,dt*9);if(secoue>0)secoue=Math.max(0,secoue-dt*1.100);
    ciel();x.save();if(secoue>.4&&!J.calme())x.translate(al(-4,4),al(-3,3));route();
    dec.forEach(d=>{d.z-=v*dt;if(d.z<-.17)d.z+=BO});objets.forEach(q=>{q.z-=(v-(q.v||0))*dt;if(q.vol)q.vol.t+=dt});if(porte)porte.z-=v*dt;
    const tout=[...dec.map(d=>({z:d.z,f:()=>maison(d)})),...objets.map(q=>({z:q.z,f:()=>objet(q)}))];if(porte){const p=porte;tout.push({z:p.z,f:()=>arche(p)})}if(but){but.z=Math.max(-.12,but.z-v*dt);if(fin===1&&but.z<.05){fin=2;bulle={t:1.6,s:"Livré !"};for(let k=0;k<3;k++)J.plus(()=>eclats(P,o.W*(.25+.25*k),o.H*.5,30,[T.terra,T.or,T.menthe,T.corail]),k*180);J.plus(()=>o.fin(F,"po","Bien joué !",course),1500)}tout.push({z:but.z,f:()=>ligne(but)})}tout.sort((a,b)=>b.z-a.z).forEach(q=>q.f());
    scooter();x.restore();
    objets=objets.filter(q=>{if(q.vol)return q.vol.t<1.300;if(q.z<-.2||q.z>6)return false;if(q.z>.03||q.f)return true;q.f=1;if(Math.abs(px-q.l)>.42)return true;if(q.t==="e"){serie++;const g=10*Math.min(4,1+(serie/6|0));o.gagne(g);eclats(P,X(q.l,0),sol()-60,5,["#FFD66B",T.creme]);return false}
      serie=0;o.gagne(-20);panne=.8;v*=q.t==="t"?.6:.4;secoue=Math.max(secoue,.7);J.vibre(30);bulle={t:.8,s:q.t==="t"?"Ça glisse ! -20":"Oups ! -20",p:1};if(q.t!=="t")q.vol={t:0,s:q.l===0?-1:q.l===2?1:Math.random()<.5?-1:1};return true});
    if(porte&&porte.z<=.02)passe();dessinerEclats(x,P,dt);
    if(bulle){bulle.t-=dt;if(bulle.t<=0)bulle=null;else{x.globalAlpha=Math.min(1,bulle.t*2.500);x.fillStyle=T.creme;x.strokeStyle=T.terra;x.lineWidth=8;x.lineJoin="round";x.font=`700 ${bulle.p?30:46}px Fraunces,Georgia,serif`;x.textAlign="center";const y=o.H*.5-(1-bulle.t)*50;x.strokeText(bulle.s,o.W/2,y);x.fillText(bulle.s,o.W/2,y);x.globalAlpha=1}}});
  return {etat:()=>({porte,voie,i,v,pts:o.pts,fin,reste:F.reste,pause:o.pause}),dirige}}

// ====================== LE LABYRINTHE ======================
// Trois mondes (forêt, château, antre). Quatre coffres derrière quatre cadenas, deux gardiens qui rôdent. On touche un endroit pour y aller.
function labyrinthe(){
  const C=8,R=10,N=4,E=J.tirer(J.exos(J.chap()).filter(e=>(e.k==="qcm"&&!e.img)||e.k==="tf"),N,e=>"c:"+e.id);
  const o=scene("Le labyrinthe","4 coffres à ouvrir, puis reviens au centre"),x=o.x,F=o.file(E,1),PI=["le brief","le logo","l'affiche","le devis"];
  const MO=[{n:"foret",g:"loup",t:"La forêt",nuit:"10,34,20",m:"#16331b"},{n:"chateau",g:"dragon",t:"Le château",nuit:"16,20,44",m:"#1a2030"},{n:"antre",g:"crapaud",t:"L'antre",nuit:"30,14,34",m:"#251a2e"}],st0=J.S(),mo=MO[(st0.lw||0)%3];st0.lw=((st0.lw||0)+1)%3;const pa={};
  charge(["sol_"+mo.n,"mur_"+mo.n,"deco_"+mo.n,mo.g,"v0","v1","v2","v3","cad_f","coffre_f","coffre_o"]);
  const motif=(n,k)=>{if(!I[n])return null;if(!pa[n]){const c=document.createElement("canvas");c.width=c.height=k;const g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(I[n],0,0,k,k);pa[n]=x.createPattern(c,"repeat")}return pa[n]};
  const id=(a,b)=>b*C+a,D=[[1,0],[0,1],[-1,0],[0,-1]];let M,portes,pieces,dep;
  const cree=()=>{M=Array.from({length:C*R},()=>[0,0,0,0]);const vu=new Set([0]),st=[[0,0]];while(st.length){const [a,b]=st[st.length-1],v=D.map((d,k)=>[a+d[0],b+d[1],k]).filter(([p,q])=>p>=0&&q>=0&&p<C&&q<R&&!vu.has(id(p,q)));if(!v.length){st.pop();continue}const [p,q,k]=v[Math.random()*v.length|0];M[id(a,b)][k]=1;M[id(p,q)][(k+2)%4]=1;vu.add(id(p,q));st.push([p,q])}
    dep=[C>>1,R>>1];const cul=[];for(let b=0;b<R;b++)for(let a=0;a<C;a++)if(M[id(a,b)].reduce((s,v)=>s+v,0)===1&&Math.abs(a-dep[0])+Math.abs(b-dep[1])>2)cul.push([a,b]);
    const ch=[];for(const c of shuffle(cul))if(ch.length<N&&ch.every(d=>Math.abs(d[0]-c[0])+Math.abs(d[1]-c[1])>3))ch.push(c);if(ch.length<N)return false;
    pieces=ch.map((c,k)=>({a:c[0],b:c[1],n:PI[k],k}));portes=pieces.map(p=>{const k=M[id(p.a,p.b)].indexOf(1);return {a:p.a,b:p.b,k,ouv:0,s:1}});
    // quelques passages en plus, pour pouvoir fuir
    let n=9;for(let t=0;t<300&&n;t++){const a=Math.random()*C|0,b=Math.random()*R|0,k=Math.random()*4|0,p=a+D[k][0],q=b+D[k][1];if(p<0||q<0||p>=C||q>=R||M[id(a,b)][k]||ch.some(c=>c[0]===a&&c[1]===b||c[0]===p&&c[1]===q))continue;M[id(a,b)][k]=1;M[id(p,q)][(k+2)%4]=1;n--}return true};
  for(let t=0;t<200&&!cree();t++);
  const porte=(a,b,k)=>portes.find(p=>p.s&&((p.a===a&&p.b===b&&p.k===k)||(p.a+D[p.k][0]===a&&p.b+D[p.k][1]===b&&(p.k+2)%4===k)));
  const h={a:dep[0],b:dep[1],x:dep[0],y:dep[1],d:-1,v:-1,inv:0,r:1,ch:[],tap:0,stop:0,vite:0},P=[];let pris=[],cam=null,fin=false,SS=90,fl=null,dit=null;
  const taches=[[0,0],[C-1,R-1]].map(([a,b],n)=>({a,b,x:a,y:b,d:0,n}));
  // des étoiles à ramasser, deux éclairs pour aller plus vite
  const objets=[];for(const n of shuffle(Array.from({length:C*R},(_,n)=>n))){const a=n%C,b=n/C|0;if(objets.length>=17)break;if(n===id(...dep)||pieces.some(p=>id(p.a,p.b)===n))continue;objets.push({a,b,t:objets.length<2?"v":"e"})}
  const loin=()=>{const v=[];for(let n=0;n<C*R;n++){const a=n%C,b=n/C|0;if(Math.hypot(a-h.x,b-h.y)>4.500&&!pieces.some(p=>id(p.a,p.b)===n))v.push([a,b])}return v[Math.random()*v.length|0]||[0,0]};
  const chemin=(a,b)=>{const v=new Map([[id(h.a,h.b),null]]),f=[[h.a,h.b]],but=id(a,b);while(f.length){const [p,q]=f.shift(),n=id(p,q);if(n===but){const r=[];let c=n,e;while(e=v.get(c)){r.unshift(e[1]);c=e[0]}return r}D.forEach((d,k)=>{const m=id(p+d[0],q+d[1]);if(M[n][k]&&!v.has(m)){v.set(m,[n,k]);f.push([p+d[0],q+d[1]])}})}return []};
  $("#g-pt").textContent="0";
  const maj=()=>{const n=N-pris.length;$("#g-bar").style.width=100*pris.length/(N+.5)+"%";$("#g-t").innerHTML=`<h2>${!n?"Tout est ouvert. Reviens au centre !":pris.length?"Tu as "+pris[pris.length-1]+". Encore "+n+" !":"Touche un endroit pour y aller"}</h2>`};maj();$("#g-t").classList.add("court");
  const va=d=>{if(!fin&&!o.pause){h.v=d;h.ch=[];h.tap=0}};
  const touche=(X,Y)=>{if(fin||o.pause||!cam)return;const f=fl&&Math.hypot(fl.x-X,fl.y-Y)<34;h.ch=f?chemin(fl.a,fl.b):chemin(borne(Math.floor((X-o.W/2)/SS+cam[0]),0,C-1),borne(Math.floor((Y-o.H/2)/SS+cam[1]),0,R-1));h.v=h.d=-1;h.tap=1};
  let sw=null;const z=$("#g-z");let bg=0;z.onpointerdown=e=>{if(!e.target.closest(".qs")){sw=[e.clientX,e.clientY];bg=0}};z.onpointermove=e=>{if(!sw)return;const a=e.clientX-sw[0],b=e.clientY-sw[1];if(Math.max(Math.abs(a),Math.abs(b))>22){bg=1;va(Math.abs(a)>Math.abs(b)?(a>0?0:2):(b>0?1:3));sw=[e.clientX,e.clientY]}};z.onpointerup=e=>{if(sw&&!bg){const r=z.getBoundingClientRect();touche(e.clientX-r.left,e.clientY-r.top)}sw=null};z.onpointercancel=()=>sw=null;
  document.onkeydown=e=>{const k={ArrowRight:0,ArrowDown:1,ArrowLeft:2,ArrowUp:3}[e.key];if(k!==undefined){e.preventDefault();va(k)}};
  function question(p,dir){o.pause=true;h.d=h.v=-1;h.ch=[];const e=F.q,op=e.k==="tf"?[["Vrai",e.a],["Faux",!e.a]]:shuffle(e.c.map((c,k)=>[c,k===e.a]));const s=document.createElement("div");s.className="qs";s.innerHTML=`<div role="dialog" aria-modal="true"><small>Cadenas ${pris.length+1} sur 4</small><h3>${e.q||e.s}</h3><div class="opts">${op.map(a=>`<button class="opt"><span>${a[0]}</span></button>`).join("")}</div></div>`;z.appendChild(s);
    const B=[...s.querySelectorAll(".opt")];B.forEach((b,k)=>b.onclick=()=>{B.forEach((c,m)=>{c.disabled=true;if(op[m][1])c.classList.add("ok")});const ferme=()=>{s.classList.add("bas");J.plus(()=>{s.remove();o.pause=false;h.inv=2.500},260)},f=F.rep(op[k][1]),ouvre=()=>{p.s=0;h.ch=[dir];h.tap=1};
      if(op[k][1]){ouvre();J.vibre(15);dit={t:1.200,s:f.vu>1?"Ouvert ! +50":"Ouvert ! +100"};if(e.w)s.firstChild.insertAdjacentHTML("beforeend",`<p>${e.w}</p>`);J.plus(ferme,e.w?1900:800)}
      else{b.classList.add("ko");J.vibre([30,50,30]);const der=f.vu>1;s.firstChild.insertAdjacentHTML("beforeend",`<p>${juste1(e)}</p><button class="btn">${der?"Continuer":"J'y reviens"}</button>`);const n=s.querySelector(".btn");n.scrollIntoView({block:"end"});n.onclick=()=>{if(der)ouvre();else p.q=1;ferme()}}})}
  const bouge=(m,v,dt,choix)=>{// avance d'une case à l'autre
    if(m.x===m.a&&m.y===m.b){const d=choix();if(d<0)return;m.d=d;m.a+=D[d][0];m.b+=D[d][1]}const s=v*dt,dx=m.a-m.x,dy=m.b-m.y,l=Math.abs(dx)+Math.abs(dy);if(l<=s){m.x=m.a;m.y=m.b}else{m.x+=Math.sign(dx)*s;m.y+=Math.sign(dy)*s}};
  const heros=()=>{const bloc=(p,k)=>{if(p.q)dit={t:1.800,s:"Fais un tour, puis reviens"};else question(p,k);h.ch=[];h.v=h.d=-1;return -1};if(h.ch.length){const k=h.ch[0],p=porte(h.a,h.b,k);if(p)return bloc(p,k);h.ch.shift();return k}if(h.tap){h.tap=0;h.d=h.v=-1;return -1}const lib=k=>k>=0&&M[id(h.a,h.b)][k];for(const k of[h.v,h.d]){if(!lib(k))continue;const p=porte(h.a,h.b,k);if(p)return bloc(p,k);if(k===h.v)h.v=k;return k}h.d=-1;return -1};
  const encre=t=>()=>{const v=[0,1,2,3].filter(k=>M[id(t.a,t.b)][k]&&!porte(t.a,t.b,k)),r=v.filter(k=>k!==(t.d+2)%4);const u=r.length?r:v;if(!u.length)return -1;
    // de près, le gardien suit le coursier
    const pr=u.slice().sort((a,b)=>Math.hypot(t.a+D[a][0]-h.x,t.b+D[a][1]-h.y)-Math.hypot(t.a+D[b][0]-h.x,t.b+D[b][1]-h.y))[0];return Math.random()<(Math.hypot(t.x-h.x,t.y-h.y)<2.600?.75:.15)?pr:u[Math.random()*u.length|0]};
  const decor=Array.from({length:C*R},()=>Math.random()<.34?1+(Math.random()*5|0):0);
  const termine=()=>{if(fin)return;fin=true;$("#g-t").innerHTML="<h2>Dossier complet !</h2>";for(let k=0;k<3;k++)J.plus(()=>eclats(P,o.W*(.25+.25*k),o.H*.45,26,[T.or,T.creme,T.corail,T.menthe]),k*200);J.plus(()=>o.fin(F,"pl","Dossier complet !",labyrinthe,20),1500)};
  o.boucle(dt=>{const S=SS=Math.min(104,Math.max(74,o.W/4.300));if(!fin){h.vite=Math.max(0,h.vite-dt);if(h.stop>0)h.stop-=dt;else bouge(h,h.vite?5.600:3.700,dt,heros);taches.forEach(t=>bouge(t,Math.hypot(t.x-h.x,t.y-h.y)<2.600?1.900:1.300,dt,encre(t)));h.inv=Math.max(0,h.inv-dt)}
    portes.forEach(p=>{if(p.q&&Math.hypot(p.a-h.x,p.b-h.y)>2.200)p.q=0});
    objets.forEach(q=>{if(q.f||Math.hypot(q.a-h.x,q.b-h.y)>.35)return;q.f=1;if(q.t==="e"){o.gagne(10);eclats(P,o.W/2,o.H/2-10,6,["#FFD66B",T.creme])}else{h.vite=5;dit={t:1.200,s:"Turbo !"}}});
    pieces.forEach(p=>{if(!p.ok&&Math.hypot(p.a-h.x,p.b-h.y)<.35){p.ok=1;pris.push(p.n);maj();eclats(P,o.W/2,o.H/2,24,[T.or,T.creme,T.corail]);J.vibre([15,40,15])}});
    if(!fin&&!h.inv&&dt){const g=taches.find(t=>Math.hypot(t.x-h.x,t.y-h.y)<.42);if(g){o.gagne(-20);eclats(P,o.W/2,o.H/2,20,["#FFFAF5","#B43B2C"]);J.vibre([40,60,40]);dit={t:1.300,s:"Attrapé ! -20"};h.inv=4;h.stop=.6;const c=loin();g.a=g.x=c[0];g.b=g.y=c[1]}}
    if(pris.length===N&&Math.hypot(h.x-dep[0],h.y-dep[1])<.3)termine();
    const cx=h.x+.5,cy=h.y+.5;if(!cam)cam=[cx,cy];cam[0]+=(cx-cam[0])*Math.min(1,dt*7);cam[1]+=(cy-cam[1])*Math.min(1,dt*7);
    x.fillStyle=mo.m;x.fillRect(0,0,o.W,o.H);x.save();x.translate(o.W/2-cam[0]*S,o.H/2-cam[1]*S);
    x.fillStyle=motif("sol_"+mo.n,Math.round(S*2.200))||"#C9B48C";x.fillRect(-S*.2,-S*.2,(C+.4)*S,(R+.4)*S);
    x.save();x.translate((dep[0]+.5)*S,(dep[1]+.5)*S);x.fillStyle="rgba(18,73,66,.92)";x.beginPath();x.arc(0,0,S*.33,0,7);x.fill();x.strokeStyle=T.or;x.lineWidth=3;x.setLineDash([5,5]);x.beginPath();x.arc(0,0,S*.27,0,7);x.stroke();x.setLineDash([]);x.fillStyle=T.creme;x.font=`700 ${S*.3}px Fraunces,Georgia,serif`;x.textAlign="center";x.fillText("S",0,S*.1);x.restore();
    if(I["deco_"+mo.n])decor.forEach((d,n)=>{if(!d||d>2||n===id(...dep)||pieces.some(p=>id(p.a,p.b)===n))return;const w=S*.34;pose(x,"deco_"+mo.n,(n%C+(d===1?.2:.8))*S-w/2,((n/C|0)+.25)*S-w/2,w)});
    // murs : la matière du monde, posée sur une ombre et une tranche sombre
    const mur=(k,dy,w)=>{x.strokeStyle=k;x.lineWidth=w;x.lineCap="round";x.lineJoin="round";x.beginPath();for(let b=0;b<R;b++)for(let a=0;a<C;a++){const m=M[id(a,b)];if(!m[0]){x.moveTo((a+1)*S,b*S+dy);x.lineTo((a+1)*S,(b+1)*S+dy)}if(!m[1]){x.moveTo(a*S,(b+1)*S+dy);x.lineTo((a+1)*S,(b+1)*S+dy)}if(!a&&!m[2]){x.moveTo(0,b*S+dy);x.lineTo(0,(b+1)*S+dy)}if(!b&&!m[3]){x.moveTo(a*S,dy);x.lineTo((a+1)*S,dy)}}x.stroke()};
    mur("rgba(20,12,8,.34)",S*.14,S*.32);mur(mo.m,S*.05,S*.31);mur(motif("mur_"+mo.n,Math.round(S*1.300))||"#3b5a2c",-S*.045,S*.31);
    // le chemin choisi, en pointillés
    if(h.ch.length){let a=h.a,b=h.b;x.fillStyle="rgba(255,203,138,.95)";h.ch.forEach(k=>{for(const u of [.5,1]){x.beginPath();x.arc((a+.5+D[k][0]*u)*S,(b+.5+D[k][1]*u)*S,S*.05,0,7);x.fill()}a+=D[k][0];b+=D[k][1]})}
    objets.forEach(q=>{if(q.f)return;const a=(q.a+.5)*S,b=(q.b+.5)*S+Math.sin(o.t*3+q.a)*3;if(q.t==="e"){x.fillStyle="#B9781A";etoile(x,a,b+2,S*.13);x.fill();x.fillStyle="#FFD66B";etoile(x,a,b,S*.13);x.fill()}else{const k=S*.008;x.fillStyle="rgba(255,220,90,.35)";x.beginPath();x.arc(a,b,S*.26,0,7);x.fill();x.fillStyle="#F4B400";x.strokeStyle="#7A4B00";x.lineWidth=2;x.lineJoin="round";x.beginPath();[[4,-26],[-15,4],[-2,4],[-6,26],[15,-6],[2,-6]].forEach(([c,d],n)=>x[n?"lineTo":"moveTo"](a+c*k,b+d*k));x.closePath();x.fill();x.stroke()}});
    portes.forEach(p=>{if(!p.s){p.ouv=Math.min(1,p.ouv+dt*3)}if(p.ouv>=1)return;x.save();x.translate((p.a+.5+D[p.k][0]*.5)*S,(p.b+.5+D[p.k][1]*.5)*S);if(p.k%2===0)x.rotate(Math.PI/2);x.globalAlpha=1-p.ouv;x.fillStyle="#4A2A16";rond(x,-S*.4,-S*.04,S*.8,S*.17,S*.05);x.fill();x.fillStyle="#8A5226";rond(x,-S*.4,-S*.1,S*.8,S*.17,S*.05);x.fill();x.strokeStyle="rgba(60,30,10,.5)";x.lineWidth=1.500;x.beginPath();x.moveTo(-S*.36,-S*.02);x.lineTo(S*.36,-S*.02);x.stroke();if(p.k%2===0)x.rotate(-Math.PI/2);const w=S*(.36+.02*Math.sin(o.t*4));const l=x.createRadialGradient(0,0,2,0,0,S*.42);l.addColorStop(0,"rgba(255,220,140,.7)");l.addColorStop(1,"rgba(255,220,140,0)");x.fillStyle=l;x.fillRect(-S*.45,-S*.45,S*.9,S*.9);x.translate(0,-p.ouv*S*.4);pose(x,"cad_f",-w/2,-w*.72,w);x.restore()});
    pieces.forEach(p=>{const w=S*.56;x.save();x.translate((p.a+.5)*S,(p.b+.5)*S);if(!p.ok){const g=x.createRadialGradient(0,0,2,0,0,S*.55);g.addColorStop(0,"rgba(255,210,120,.85)");g.addColorStop(1,"rgba(255,210,120,0)");x.fillStyle=g;x.fillRect(-S*.55,-S*.55,S*1.100,S*1.100);x.rotate(Math.sin(o.t*3+p.k)*.05)}pose(x,p.ok?"coffre_o":"coffre_f",-w/2,-w*.56,w);x.restore()});
    taches.forEach(t=>{const w=S*.72,a=(t.x+.5)*S,b=(t.y+.5)*S;x.fillStyle="rgba(0,0,0,.3)";x.beginPath();x.ellipse(a,b+w*.38,w*.36,w*.1,0,0,7);x.fill();x.save();x.translate(a,b-Math.abs(Math.sin(o.t*6+t.n))*S*.06);x.scale(h.x>=t.x?1:-1,1);pose(x,mo.g,-w/2,-w*.6,w);x.restore()});
    // l'élève, vu du dessus
    if(h.inv&&!fin){x.strokeStyle="rgba(190,240,255,.95)";x.fillStyle="rgba(190,240,255,.25)";x.lineWidth=2.500;x.beginPath();x.arc((h.x+.5)*S,(h.y+.5)*S,S*.36,0,7);x.fill();x.stroke()}{const a=(h.x+.5)*S,b=(h.y+.5)*S,mv=h.x!==h.a||h.y!==h.b;if(h.d>=0)h.r=h.d;else if(h.r===undefined)h.r=1;const w=S*.5,i=I["v"+h.r];x.fillStyle="rgba(20,10,5,.32)";x.beginPath();x.ellipse(a,b+w*.42,w*.42,w*.16,0,0,7);x.fill();if(i){const hh=w*i.height/i.width;x.save();x.translate(a,b+(mv?Math.sin(o.t*17)*S*.018:0));x.rotate(mv?Math.sin(o.t*8.500)*.06:0);x.drawImage(i,-w/2,-hh*.6,w,hh);x.restore()}}
    x.restore();
    // la lampe : on ne voit qu'autour de soi
    const lx=(cx-cam[0])*S+o.W/2,ly=(cy-cam[1])*S+o.H/2,L=S*(2.700+.05*Math.sin(o.t*5)),g=x.createRadialGradient(lx,ly,S*.9,lx,ly,L);g.addColorStop(0,`rgba(${mo.nuit},0)`);g.addColorStop(.62,`rgba(${mo.nuit},.2)`);g.addColorStop(1,`rgba(${mo.nuit},.62)`);x.fillStyle=g;x.fillRect(0,0,o.W,o.H);
    // la flèche montre la pièce la plus proche : on peut la toucher
    fl=null;const c=pris.length===N?{a:dep[0],b:dep[1]}:pieces.filter(p=>!p.ok).sort((a,b)=>Math.hypot(a.a-h.x,a.b-h.y)-Math.hypot(b.a-h.x,b.b-h.y))[0];if(c&&!fin&&Math.hypot(c.a-h.x,c.b-h.y)>1.500){const f=Math.atan2(c.b-h.y,c.a-h.x),r=S*(1.900+.06*Math.sin(o.t*4));fl={x:lx+Math.cos(f)*r,y:ly+Math.sin(f)*r,a:c.a,b:c.b};x.save();x.translate(fl.x,fl.y);x.fillStyle=T.terra;x.strokeStyle=T.creme;x.lineWidth=2.500;x.beginPath();x.arc(0,0,20,0,7);x.fill();x.stroke();x.rotate(f);x.fillStyle=T.creme;x.beginPath();x.moveTo(12,0);x.lineTo(-8,-10);x.lineTo(-3,0);x.lineTo(-8,10);x.fill();x.restore()}
    dessinerEclats(x,P,dt);if(dit){dit.t-=dt||.016;if(dit.t<=0)dit=null;else etiq(x,o,dit.s,o.W/2,o.H*.3,T.vert,24,dit.t*3)}});
  return {etat:()=>({h,pieces,portes,M,C,R,dep,pris,fin,taches,pts:o.pts,pause:o.pause,S:SS,cam}),va,touche}}

// ====================== LES BULLES ======================
// Trois bulles, une seule bonne. Elles flottent, sans chrono : on lit, on vise, on tire.
function bulles(){
  const Q=J.exos(J.chap()),A=Q.filter(e=>e.k==="qcm"&&e.c.length===3&&!e.img&&Math.max(...e.c.map(c=>c.length))<=46&&e.q.length<=95),B=[];
  // un exercice « range » devient : laquelle des trois appartient à cette famille ?
  Q.filter(e=>e.k==="sort").forEach(e=>shuffle(e.cats.map((n,k)=>k)).slice(0,2).forEach(k=>{const ok=i=>i[0].length<=46,b=shuffle(e.items.filter(i=>i[1]===k&&ok(i)))[0],f=shuffle(e.items.filter(i=>i[1]!==k&&ok(i))).slice(0,2);if(b&&f.length===2)B.push({k:"qcm",src:e,cle:"s:"+b[0],q:`Vise : <em>${e.cats[k]}</em>`,c:[b[0],...f.map(i=>i[0])],a:0,w:e.cats[k],dit:`${b[0]} : ${e.cats[k]}`})}));
  const cle=e=>e.cle||"c:"+e.id,n2=Math.min(4,B.length),E=shuffle(J.tirer(A,8-n2,cle).concat(J.tirer(B,n2,cle)));if(E.length<8)J.tirer(B,8,cle).forEach(e=>{if(E.length<8&&!E.includes(e))E.push(e)});
  const o=scene("Les bulles","Éclate la bonne bulle"),x=o.x,F=o.file(E);let M=[],P=[],O=[],ang=0,vise=0,rec=0,etat="",dit=null,sel=1,secoue=0;charge(["bureau","bulle","eclate","megaphone","onde"]);
  $("#g-pt").textContent="0";const FT=()=>'700 17px "DM Sans",Arial,sans-serif';
  const suivante=()=>{if(!F.reste){etat="fini";$("#g-t").innerHTML="<h2>Message reçu !</h2>";for(let k=0;k<3;k++)J.plus(()=>eclats(P,o.W*(.25+.25*k),o.H*.4,26,[T.terra,T.or,T.menthe,T.corail]),k*180);J.plus(()=>o.fin(F,"pm","Message reçu !",bulles),1300);return}
    const e=F.q;etat="joue";O=[];$("#g-t").innerHTML=`<h2>${e.q}</h2>`;$("#g-t").classList.toggle("long",e.q.replace(/<[^>]+>/g,"").length>52);
    x.font=FT();M=shuffle(e.c.map((s,k)=>({s,b:k===e.a}))).map((m,k)=>{const l=lignes(x,m.s,Math.min(230,o.W*.58)),w=Math.max(170,...l.map(t=>x.measureText(t).width+56));return {...m,l,w,h:l.length*21+40,k,n:-k*.18,m:k%2?1:-1}})};
  const pos=m=>[borne(o.W/2+(m.k-1)*o.W*.13+Math.sin(o.t*.9+m.k*2)*o.W*.03,m.w/2+6,o.W-m.w/2-6),o.H*(.13+.225*m.k)+Math.sin(o.t*1.300+m.k*2)*4],mx=()=>o.W/2,my=()=>o.H*.95;
  const juge=m=>{const e=F.q,f=F.rep(m.b),[a,b]=pos(m);m.s=undefined;m.ecl=1;etat="fin";if(m.b){M=[m];eclats(P,a,b,34,[T.terra,T.corail,T.menthe,T.creme]);dit={t:1.200,s:f.vu>1?"Bien vu ! +50":"Bien vu ! +100",a,b};J.vibre(15);const t=e.dit||e.w;if(t){$("#g-t").innerHTML=`<h2>${t}</h2>`;$("#g-t").classList.toggle("long",t.length>52)}J.plus(suivante,1900)}
    else{secoue=1;J.vibre([40,60,40]);J.plus(()=>o.dire("Pas encore",juste1(e),"Continuer",suivante),650)}};
  const tire=(a,b)=>{if(etat!=="joue"||o.pause||O.length)return;const c=M.find(m=>{const [p,q]=pos(m);return Math.abs(a-p)<m.w/2+6&&Math.abs(b-q)<m.h/2+8});const [A,C]=c?pos(c):[a,b];vise=Math.atan2(A-mx(),my()-C);rec=1;O.push({x:mx()+Math.sin(vise)*o.H*.13,y:my()-Math.cos(vise)*o.H*.13,m:c,a:vise,t:1});J.vibre(8)};
  const z=$("#g-z"),pt=e=>{const r=z.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};z.onpointerdown=e=>{if(!e.target.closest(".qs"))tire(...pt(e))};z.onpointermove=e=>{if(etat==="joue"&&!O.length){const [a,b]=pt(e);vise=borne(Math.atan2(a-mx(),Math.max(20,my()-b)),-1.200,1.200)}};
  document.onkeydown=e=>{if(o.pause||etat!=="joue")return;const d={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[e.key];if(d){e.preventDefault();sel=(sel+d+3)%3;const [a,b]=pos(M[sel]);vise=Math.atan2(a-mx(),my()-b)}if(e.key===" "||e.key==="Enter"){e.preventDefault();tire(...pos(M[sel]))}};
  suivante();
  o.boucle(dt=>{const W=o.W,H=o.H;ang+=(vise-ang)*Math.min(1,dt*18);rec=Math.max(0,rec-dt*5);if(secoue>0)secoue=Math.max(0,secoue-dt*2.500);
    x.fillStyle="#F6D5C8";x.fillRect(0,0,W,H);x.save();if(secoue>.1&&!J.calme())x.translate(al(-4,4),al(-3,3));const f=I.bureau;if(f){const k=Math.max(W/f.width,H/f.height),w=f.width*k,h=f.height*k;x.drawImage(f,(W-w)/2,(H-h)*.7,w,h)}
    M=M.filter(m=>{m.n=Math.min(1,m.n+dt*2.600);if(m.n<=0)return true;if(m.ecl){m.ecl-=dt*1.600;if(m.ecl<=0)return false}const [a,b]=pos(m),u=1-Math.pow(1-m.n,3),g=m.ecl?1+(1-m.ecl)*.35:u*(1+.12*(1-m.n)),i=I[m.ecl?"eclate":"bulle"];x.save();x.translate(a,b);x.rotate(Math.sin(o.t*1.100+m.k)*.02);x.scale(g,g);if(m.ecl)x.globalAlpha=Math.min(1,m.ecl*1.600);if(i){x.save();x.scale(m.m,1);x.shadowColor="rgba(90,40,20,.25)";x.shadowBlur=10;x.shadowOffsetY=5;x.drawImage(i,-m.w/2,-m.h/2,m.w,m.h*1.180);x.restore()}if(!m.ecl){x.fillStyle=T.encre;x.font=FT();x.textAlign="center";m.l.forEach((t,k)=>x.fillText(t,0,(k-(m.l.length-1)/2)*21+5))}x.restore();return true});
    // le viseur en pointillés
    if(etat==="joue"&&!O.length){x.save();x.strokeStyle=T.terra;x.globalAlpha=.6;x.lineWidth=4;x.lineCap="round";x.setLineDash([2,15]);x.beginPath();x.moveTo(mx()+Math.sin(ang)*H*.25,my()-Math.cos(ang)*H*.25);x.lineTo(mx()+Math.sin(ang)*H*.72,my()-Math.cos(ang)*H*.72);x.stroke();x.restore()}
    O=O.filter(q=>{q.t-=dt*(q.m?.2:.9);const vit=H*1.900*dt;if(q.m){const [p,r]=pos(q.m),tx=p-q.x,ty=r-q.y,d=Math.hypot(tx,ty);q.a=Math.atan2(tx,-ty);if(d<vit+18){juge(q.m);return false}q.x+=tx/d*vit;q.y+=ty/d*vit}else{q.x+=Math.sin(q.a)*vit;q.y-=Math.cos(q.a)*vit;if(q.y<-40||q.t<=0)return false}x.save();x.translate(q.x,q.y);x.rotate(q.a);const w=W*.17;pose(x,"onde",-w/2,-w*.3,w);x.restore();return true});
    const m=I.megaphone;if(m){const h=H*.27*(1-rec*.06),w=h*m.width/m.height;x.save();x.translate(W/2-Math.sin(ang)*rec*10,H*1.020+rec*8);x.rotate(ang*.8);x.drawImage(m,-w/2,-h,w,h);x.restore()}
    x.restore();dessinerEclats(x,P,dt);if(dit){dit.t-=dt;if(dit.t<=0)dit=null;else etiq(x,o,dit.s,dit.a,dit.b,T.vert,28,dit.t*3)}});
  return {etat:()=>({M:M.map(m=>({b:m.b,p:pos(m)})),etat,pts:o.pts,reste:F.reste,pause:o.pause}),tire}}
return {course,labyrinthe,bulles}};
