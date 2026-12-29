/* Le Studio · Révisions · jeux d'action : la course, le labyrinthe, la pluie de mots */
window.ARCADE=function(J){
const {$,$$,shuffle}=J,T={terra:"#B43B2C",corail:"#E0876A",vert:"#124942",nuit:"#0B302B",menthe:"#CFECE5",or:"#FFCB8A",creme:"#FFFAF5",papier:"#FBEBD8",encre:"#19191B",kraft:"#D9AE82"};
const COEUR='<svg viewBox="0 0 24 24"><path d="M12 20S3.500 14.500 3.500 8.800A4.600 4.600 0 0 1 12 6.300a4.600 4.600 0 0 1 8.500 2.500C20.500 14.500 12 20 12 20z"/></svg>';
const I={},charge=n=>Promise.all(n.map(k=>I[k]||new Promise(r=>{const i=new Image;i.onload=()=>{I[k]=i;r()};i.onerror=()=>r();i.src="jeu/"+k+".webp"})));
const pose=(x,n,a,b,w,h)=>{const i=I[n];if(!i)return 0;h=h||w*i.height/i.width;x.drawImage(i,a,b,w,h);return h};
const borne=(v,a,b)=>Math.max(a,Math.min(b,v)),al=(a,b)=>a+Math.random()*(b-a);
// une scène = un canvas plein cadre, dessiné à chaque image
function scene(titre,sous,haut){
  J.cadre(titre,sous,`<canvas id="cv" aria-label="${titre}"></canvas>${haut||""}`);$("#g-z").classList.add("plein");
  $("#g-pt").insertAdjacentHTML("beforebegin",`<div class="vies" id="g-v" aria-label="3 vies">${COEUR.repeat(3)}</div>`);
  const c=$("#cv"),x=c.getContext("2d"),o={c,x,W:0,H:0,t:0,vies:3,pause:false,mort:false};
  const taille=()=>{const r=c.parentElement.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);o.W=r.width;o.H=r.height;c.width=r.width*d;c.height=r.height*d;c.style.width=r.width+"px";c.style.height=r.height+"px";x.setTransform(d,0,0,d,0,0)};taille();
  o.boucle=f=>{let av=0;const im=t=>{if(J.fini()||!c.isConnected)return;requestAnimationFrame(im);const dt=Math.min(.05,(t-(av||t))/1000);av=t;if(document.hidden)return;if(Math.abs(c.parentElement.clientHeight-o.H)>1||Math.abs(c.parentElement.clientWidth-o.W)>1)taille();if(!o.pause)o.t+=dt;x.clearRect(0,0,o.W,o.H);f(o.pause?0:dt)};requestAnimationFrame(im)};
  o.perd=()=>{o.vies--;const v=$$("#g-v svg")[o.vies];if(v)v.classList.add("off");$("#g-v").setAttribute("aria-label",o.vies+" vie"+(o.vies>1?"s":""));J.vibre([40,60,40]);return o.vies<=0};
  return o}
const rond=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const etoile=(x,a,b,r)=>{x.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5-Math.PI/2,k=i%2?r*.45:r;x.lineTo(a+Math.cos(q)*k,b+Math.sin(q)*k)}x.closePath()};
function lignes(x,t,w){const o=[];let l="";t.split(" ").forEach(m=>{if(l&&x.measureText(l+" "+m).width>w){o.push(l);l=m}else l=l?l+" "+m:m});o.push(l);return o}
const eclats=(P,a,b,n,k)=>{for(let i=0;i<n;i++)P.push({a,b,vx:al(-190,190),vy:al(-320,-40),r:al(3,8),q:al(0,6),v:al(-8,8),t:1,k:k[i%k.length]})};
function dessinerEclats(x,P,dt){for(let i=P.length;i--;){const p=P[i];p.t-=dt*1.1;if(p.t<=0){P.splice(i,1);continue}p.vy+=620*dt;p.a+=p.vx*dt;p.b+=p.vy*dt;p.q+=p.v*dt;x.save();x.globalAlpha=Math.min(1,p.t*2);x.translate(p.a,p.b);x.rotate(p.q);x.fillStyle=p.k;x.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);x.restore()}}

// ====================== LA COURSE ======================
// Un coursier à scooter livre l'affiche. Trois rues, trois réponses : il faut prendre la bonne.
function course(){
  const max=(a,f)=>Math.max(...a.map(f)),E=J.tirer(J.exos(J.chap()).filter(e=>e.k==="qcm"&&e.c.length===3&&!e.img&&max(e.c,c=>c.length)<=34&&e.q.length<=95),10,e=>"c:"+e.id);
  const o=scene("La course","Prends la rue de la bonne réponse",`<div class="rues">${[0,1,2].map(i=>`<button data-l="${i}"></button>`).join("")}</div>`),x=o.x,rates=[];
  let i=-1,voie=1,px=1,pts=0,ok=0,xp=0,serie=0,porte=null,lent=1,dist=0,secoue=0,objets=[],P=[],dec=[],fin=false,vit=1,bulle=null,but=null;charge(["ciel","dome","sol","mur0","mur1","mur2","mur3","arbre","portique","cone","tache","arrivee","scooter","scooter_g","scooter_d"]);
  $("#g-t").innerHTML="<h2>En route !</h2>";$("#g-pt").textContent="0";
  // décor : immeubles et arbres en papier de chaque côté
  for(let k=0;k<9;k++)[-1,1].forEach(c=>{dec.push({z:k*.62,c,n:"mur"+((k*3+(c>0?1:0))%4)});dec.push({z:k*.62+.3,c,n:"arbre"})});const BO=9*.62;let mips=null;
  const pers=z=>1/(1+4*Math.max(-.2,z)),hz=()=>o.H*.41,sol=()=>o.H*.87,Y=z=>hz()+(sol()-hz())*pers(z),X=(v,z)=>o.W/2+(v-1)*o.W*.33*pers(z);
  const voies=$$(".rues button"),lettre=["g","m","d"];
  const suivante=()=>{i++;if(i>=E.length||fin){arrivee();return}const e=E[i],op=shuffle(e.c.map((c,k)=>({c,b:k===e.a})));porte={e,op,z:0,T:0};$("#g-bar").style.width=100*i/E.length+"%";$("#g-t").innerHTML=`<h2>${e.q}</h2>`;$("#g-t").classList.toggle("long",e.q.length>52);
    voies.forEach((b,k)=>{b.className="";b.textContent=op[k].c;void b.offsetWidth;b.className="in"});const long=e.q.length+op.reduce((s,q)=>s+q.c.length,0);porte.T=borne(2.9+long*.03,4.300,7.800)/vit;porte.z=porte.T*.42;
    // étoiles et taches d'encre entre deux portes
    const n=2+(Math.random()*2|0);for(let k=0;k<n;k++){const z=.55+k*.5,l=Math.random()*3|0;if(z<porte.z-.35){objets.push({z,l,t:"e"});if(i&&Math.random()<.75)objets.push({z:z+.12,l:(l+1+(Math.random()*2|0))%3,t:Math.random()<.5?"t":"c"})}}};
  const dirige=l=>{if(fin||o.pause)return;l=borne(l,0,2);if(l!==voie){voie=l;J.vibre(8)}voies.forEach((b,k)=>b.classList.toggle("ici",k===voie))};
  voies.forEach((b,k)=>b.onclick=()=>dirige(k));
  let sx=null;const z=$("#g-z");z.onpointerdown=e=>{sx=e.clientX};z.onpointermove=e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>34){dirige(voie+(d>0?1:-1));sx=e.clientX}};z.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)<8&&!e.target.closest("button")){const r=z.getBoundingClientRect();dirige((e.clientX-r.left)/r.width*3|0)}sx=null};z.onpointercancel=()=>sx=null;
  document.onkeydown=e=>{if(e.key==="ArrowLeft")dirige(voie-1);if(e.key==="ArrowRight")dirige(voie+1)};
  const passe=()=>{const p=porte,q=p.op[voie],bon=p.op.findIndex(a=>a.b);porte=null;voies.forEach((b,k)=>{b.classList.remove("ici");b.classList.add(k===bon?"ok":k===voie?"ko":"pa")});
    if(q.b){ok++;serie++;const g=100*Math.min(5,serie);pts+=g;if(J.juste("c:"+p.e.id))xp+=5;vit=Math.min(1.45,vit+.045);bulle={t:1,s:"+"+g};eclats(P,X(voie,0),sol()-70,26,[T.terra,T.or,T.menthe,T.corail]);J.vibre(15);J.plus(suivante,750)}
    else{serie=0;secoue=1;lent=.12;J.rate(p.e);rates.push(`<b>${p.op[bon].c}</b>${p.e.w?" : "+p.e.w:""}`);const m=o.perd();J.plus(()=>{lent=1;if(m)arrivee();else suivante()},1900)}
    J.save();$("#g-pt").textContent=pts};
  const arrivee=()=>{if(fin)return;fin=true;voies.forEach(b=>b.className="");const gagne=o.vies>0;if(gagne){but={z:.75};pts+=o.vies*100;bulle={t:1.6,s:"Livré !"};for(let k=0;k<3;k++)J.plus(()=>eclats(P,o.W*(.25+.25*k),o.H*.5,30,[T.terra,T.or,T.menthe,T.corail]),k*180)}$("#g-t").innerHTML=`<h2>${gagne?"Arrivée !":"Panne sèche…"}</h2>`;lent=gagne?1:.05;
    J.plus(()=>{const s=J.S(),rec=pts>(s.ro||0);if(rec)s.ro=pts;J.gagne(xp);J.bilan({n:pts,u:"points",t:gagne?(rec?"Nouveau record !":"Affiche livrée !"):"Course finie",p:`${ok} bonnes rues sur ${E.length} · +${xp} XP`,rates,fete:gagne,re:course})},gagne?1700:900)};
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
  const objet=q=>{if(q.z>3.200)return;const s=pers(q.z),a=X(q.l,q.z),b=Y(q.z);x.globalAlpha=borne((3.200-q.z)*2,0,1);if(q.t==="e"){const r=o.W*.055*s,y=b-r*2.200-Math.sin(o.t*5+q.l)*r*.3;ombre(a,b,r*2);x.save();x.translate(a,y);x.scale(Math.cos(o.t*3+q.z)*.35+.65,1);x.fillStyle="#B9781A";etoile(x,0,r*.14,r);x.fill();x.fillStyle="#FFD66B";etoile(x,0,0,r);x.fill();x.restore()}else if(q.t==="t"){const w=o.W*.27*s;pose(x,"tache",a-w/2,b-w*.2,w,w*.32)}else{const w=o.W*.17*s;ombre(a,b,w*1.100);pose(x,"cone",a-w/2,b-w*1.280,w)}x.globalAlpha=1};
  const ligne=p=>{const s=pers(p.z),w=o.W*1.250*s,b=Y(p.z);if(p.z<3.200)pose(x,"arrivee",o.W/2-w/2,b-w*.92,w)};
  const scooter=()=>{const v=(voie-px)*1.300,n=v>.13?"scooter_d":v<-.13?"scooter_g":"scooter",i=I[n];if(!i)return;const k=o.W*.4/440*1.050,w=i.width*k*(n==="scooter"?1:1),h=i.height*k,ax={scooter:.5,scooter_g:.74,scooter_d:.3}[n],a=X(px,0),b=sol()+o.H*.075+(J.calme()?0:Math.sin(o.t*26)*1.200*lent);ombre(a,b-3,w*.8);x.save();x.translate(a,b);x.rotate(secoue>0?Math.sin(o.t*44)*.11*secoue:0);x.drawImage(i,-w*ax,-h,w,h);x.restore()};
  suivante();dirige(1);
  o.boucle(dt=>{const v=.42*vit*lent;dist+=v*dt;px+=(voie-px)*Math.min(1,dt*11);if(secoue>0)secoue=Math.max(0,secoue-dt*.8);
    ciel();x.save();if(secoue>.4&&!J.calme())x.translate(al(-4,4),al(-3,3));route();
    dec.forEach(d=>{d.z-=v*dt;if(d.z<-.17)d.z+=BO});objets.forEach(q=>q.z-=v*dt);if(porte)porte.z-=.42*lent*dt*1;
    const tout=[...dec.map(d=>({z:d.z,f:()=>maison(d)})),...objets.map(q=>({z:q.z,f:()=>objet(q)}))];if(porte){const p=porte;tout.push({z:p.z,f:()=>arche(p)})}if(but){but.z=Math.max(-.12,but.z-v*dt);tout.push({z:but.z,f:()=>ligne(but)})}tout.sort((a,b)=>b.z-a.z).forEach(q=>q.f());
    scooter();x.restore();
    objets=objets.filter(q=>{if(q.z>.03)return true;if(Math.abs(px-q.l)<.45&&!q.v){if(q.t==="e"){pts+=10;eclats(P,X(q.l,0),sol()-60,7,["#FFD66B",T.creme])}else{pts=Math.max(0,pts-20);secoue=Math.max(secoue,.7);J.vibre(30)}$("#g-pt").textContent=pts}return false});
    if(porte&&porte.z<=.02)passe();dessinerEclats(x,P,dt);
    if(bulle){bulle.t-=dt;if(bulle.t<=0)bulle=null;else{x.globalAlpha=Math.min(1,bulle.t*2.500);x.fillStyle=T.creme;x.strokeStyle=T.terra;x.lineWidth=8;x.lineJoin="round";x.font='700 46px Fraunces,Georgia,serif';x.textAlign="center";const y=o.H*.5-(1-bulle.t)*50;x.strokeText(bulle.s,o.W/2,y);x.fillText(bulle.s,o.W/2,y);x.globalAlpha=1}}});
  return {etat:()=>({porte,voie,i,ok,pts,fin,vies:o.vies}),dirige}}

// ====================== LE LABYRINTHE ======================
// Trois mondes (forêt, château, antre). Quatre coffres derrière quatre cadenas, et un gardien qui rôde.
function labyrinthe(){
  const C=8,R=10,N=4,rates=[],E=J.tirer(J.exos(J.chap()).filter(e=>(e.k==="qcm"&&!e.img)||e.k==="tf"),24,e=>"c:"+e.id);
  const o=scene("Le labyrinthe","4 coffres à ouvrir, puis reviens au centre"),x=o.x,PI=["le brief","le logo","l'affiche","le devis"];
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
  const h={a:dep[0],b:dep[1],x:dep[0],y:dep[1],d:-1,v:-1,inv:0,r:1},P=[];let pris=[],q=0,ok=0,xp=0,cam=null,fin=false,vus=new Set();
  const taches=[[0,0],[C-1,R-1]].map(([a,b],n)=>({a,b,x:a,y:b,d:0,n}));
  const maj=()=>{$("#g-pt").textContent=pris.length+"/"+N;$("#g-bar").style.width=100*pris.length/(N+.5)+"%";$("#g-t").innerHTML=`<h2>${pris.length===N?"Reviens au centre !":pris.length?"Tu as "+pris[pris.length-1]+" !":mo.t+" : glisse pour avancer"}</h2>`};maj();$("#g-t").classList.add("court");
  const va=d=>{if(!fin&&!o.pause)h.v=d};let sw=null;const z=$("#g-z");z.onpointerdown=e=>{if(!e.target.closest(".qs"))sw=[e.clientX,e.clientY]};z.onpointermove=e=>{if(!sw)return;const a=e.clientX-sw[0],b=e.clientY-sw[1];if(Math.max(Math.abs(a),Math.abs(b))>22){va(Math.abs(a)>Math.abs(b)?(a>0?0:2):(b>0?1:3));sw=[e.clientX,e.clientY]}};z.onpointerup=z.onpointercancel=()=>sw=null;
  document.onkeydown=e=>{const k={ArrowRight:0,ArrowDown:1,ArrowLeft:2,ArrowUp:3}[e.key];if(k!==undefined){e.preventDefault();va(k)}};
  function question(p){o.pause=true;h.d=h.v=-1;if(q>=E.length)q=0;const e=E[q++],op=e.k==="tf"?[["Vrai",e.a],["Faux",!e.a]]:shuffle(e.c.map((c,k)=>[c,k===e.a]));const s=document.createElement("div");s.className="qs";s.innerHTML=`<div><small>Cadenas ${pris.length+1} sur 4</small><h3>${e.q||e.s}</h3><div class="opts">${op.map(a=>`<button class="opt"><span>${a[0]}</span></button>`).join("")}</div></div>`;z.appendChild(s);
    const B=[...s.querySelectorAll(".opt")];B.forEach((b,k)=>b.onclick=()=>{B.forEach((c,m)=>{c.disabled=true;if(op[m][1])c.classList.add("ok")});const ferme=()=>{s.classList.add("bas");J.plus(()=>{s.remove();o.pause=false},260)};
      if(op[k][1]){ok++;if(J.juste("c:"+e.id))xp+=5;p.s=0;J.vibre(15);J.plus(ferme,650)}
      else{b.classList.add("ko");J.rate(e);const bon=op.find(a=>a[1])[0];rates.push(`<b>${bon}</b>${e.w?" : "+e.w:""}`);J.vibre([30,50,30]);s.firstChild.insertAdjacentHTML("beforeend",`<p>${e.w||""}</p><button class="btn">Réessayer une autre question</button>`);s.querySelector(".btn").onclick=ferme}J.save()})}
  const bouge=(m,v,dt,choix)=>{// avance d'une case à l'autre
    if(m.x===m.a&&m.y===m.b){const d=choix();if(d<0)return;m.d=d;m.a+=D[d][0];m.b+=D[d][1]}const s=v*dt,dx=m.a-m.x,dy=m.b-m.y,l=Math.abs(dx)+Math.abs(dy);if(l<=s){m.x=m.a;m.y=m.b}else{m.x+=Math.sign(dx)*s;m.y+=Math.sign(dy)*s}};
  const heros=()=>{const lib=k=>k>=0&&M[id(h.a,h.b)][k];for(const k of[h.v,h.d]){if(!lib(k))continue;const p=porte(h.a,h.b,k);if(p){question(p);return -1}if(k===h.v)h.v=k;return k}h.d=-1;return -1};
  const encre=t=>()=>{const v=[0,1,2,3].filter(k=>M[id(t.a,t.b)][k]&&!porte(t.a,t.b,k)),r=v.filter(k=>k!==(t.d+2)%4);const u=r.length?r:v;if(!u.length)return -1;
    // parfois elle suit le coursier
    const pr=u.slice().sort((a,b)=>Math.hypot(t.a+D[a][0]-h.x,t.b+D[a][1]-h.y)-Math.hypot(t.a+D[b][0]-h.x,t.b+D[b][1]-h.y))[0];return Math.random()<.3?pr:u[Math.random()*u.length|0]};
  const decor=Array.from({length:C*R},()=>Math.random()<.34?1+(Math.random()*5|0):0);
  const termine=g=>{if(fin)return;fin=true;J.plus(()=>{const s=J.S(),t=Math.round(o.t),rec=g&&(!s.rl||t<s.rl);if(rec)s.rl=t;J.gagne(xp+(g?20:0));J.bilan({n:g?t:pris.length,u:g?"secondes":"coffres sur 4",t:g?(rec?"Nouveau record !":"Dossier complet !"):"Attrapé !",p:`${ok} bonne${ok>1?"s":""} réponse${ok>1?"s":""} · +${xp+(g?20:0)} XP`,rates,fete:g,re:labyrinthe})},g?900:700)};
  o.boucle(dt=>{const S=Math.min(104,Math.max(74,o.W/4.300));if(!fin){bouge(h,3.700,dt,heros);taches.forEach(t=>bouge(t,1.100+.1*pris.length,dt,encre(t)));h.inv=Math.max(0,h.inv-dt)}vus.add(id(Math.round(h.x),Math.round(h.y)));
    pieces.forEach(p=>{if(!p.ok&&Math.hypot(p.a-h.x,p.b-h.y)<.35){p.ok=1;pris.push(p.n);maj();eclats(P,o.W/2,o.H/2,24,[T.or,T.creme,T.corail]);J.vibre([15,40,15])}});
    if(!fin&&!h.inv&&taches.some(t=>Math.hypot(t.x-h.x,t.y-h.y)<.42)){const m=o.perd();eclats(P,o.W/2,o.H/2,20,["#FFFAF5","#B43B2C"]);if(m)termine(false);else{h.a=h.x=dep[0];h.b=h.y=dep[1];h.d=h.v=-1;h.inv=2.500;taches.forEach((t,n)=>{t.a=t.x=n?C-1:0;t.b=t.y=n?R-1:0})}}
    if(pris.length===N&&Math.hypot(h.x-dep[0],h.y-dep[1])<.3)termine(true);
    const cx=h.x+.5,cy=h.y+.5;if(!cam)cam=[cx,cy];cam[0]+=(cx-cam[0])*Math.min(1,dt*7);cam[1]+=(cy-cam[1])*Math.min(1,dt*7);
    x.fillStyle=mo.m;x.fillRect(0,0,o.W,o.H);x.save();x.translate(o.W/2-cam[0]*S,o.H/2-cam[1]*S);
    x.fillStyle=motif("sol_"+mo.n,Math.round(S*2.200))||"#C9B48C";x.fillRect(-S*.2,-S*.2,(C+.4)*S,(R+.4)*S);
    x.save();x.translate((dep[0]+.5)*S,(dep[1]+.5)*S);x.fillStyle="rgba(18,73,66,.92)";x.beginPath();x.arc(0,0,S*.33,0,7);x.fill();x.strokeStyle=T.or;x.lineWidth=3;x.setLineDash([5,5]);x.beginPath();x.arc(0,0,S*.27,0,7);x.stroke();x.setLineDash([]);x.fillStyle=T.creme;x.font=`700 ${S*.3}px Fraunces,Georgia,serif`;x.textAlign="center";x.fillText("S",0,S*.1);x.restore();
    if(I["deco_"+mo.n])decor.forEach((d,n)=>{if(!d||d>2||n===id(...dep)||pieces.some(p=>id(p.a,p.b)===n))return;const w=S*.34;pose(x,"deco_"+mo.n,(n%C+(d===1?.2:.8))*S-w/2,((n/C|0)+.25)*S-w/2,w)});
    // murs : la matière du monde, posée sur une ombre et une tranche sombre
    const mur=(k,dy,w)=>{x.strokeStyle=k;x.lineWidth=w;x.lineCap="round";x.lineJoin="round";x.beginPath();for(let b=0;b<R;b++)for(let a=0;a<C;a++){const m=M[id(a,b)];if(!m[0]){x.moveTo((a+1)*S,b*S+dy);x.lineTo((a+1)*S,(b+1)*S+dy)}if(!m[1]){x.moveTo(a*S,(b+1)*S+dy);x.lineTo((a+1)*S,(b+1)*S+dy)}if(!a&&!m[2]){x.moveTo(0,b*S+dy);x.lineTo(0,(b+1)*S+dy)}if(!b&&!m[3]){x.moveTo(a*S,dy);x.lineTo((a+1)*S,dy)}}x.stroke()};
    mur("rgba(20,12,8,.34)",S*.14,S*.32);mur(mo.m,S*.05,S*.31);mur(motif("mur_"+mo.n,Math.round(S*1.300))||"#3b5a2c",-S*.045,S*.31);
    portes.forEach(p=>{if(!p.s){p.ouv=Math.min(1,p.ouv+dt*3)}if(p.ouv>=1)return;x.save();x.translate((p.a+.5+D[p.k][0]*.5)*S,(p.b+.5+D[p.k][1]*.5)*S);if(p.k%2===0)x.rotate(Math.PI/2);x.globalAlpha=1-p.ouv;x.fillStyle="#4A2A16";rond(x,-S*.4,-S*.04,S*.8,S*.17,S*.05);x.fill();x.fillStyle="#8A5226";rond(x,-S*.4,-S*.1,S*.8,S*.17,S*.05);x.fill();x.strokeStyle="rgba(60,30,10,.5)";x.lineWidth=1.500;x.beginPath();x.moveTo(-S*.36,-S*.02);x.lineTo(S*.36,-S*.02);x.stroke();if(p.k%2===0)x.rotate(-Math.PI/2);const w=S*(.36+.02*Math.sin(o.t*4));const l=x.createRadialGradient(0,0,2,0,0,S*.42);l.addColorStop(0,"rgba(255,220,140,.7)");l.addColorStop(1,"rgba(255,220,140,0)");x.fillStyle=l;x.fillRect(-S*.45,-S*.45,S*.9,S*.9);x.translate(0,-p.ouv*S*.4);pose(x,"cad_f",-w/2,-w*.72,w);x.restore()});
    pieces.forEach(p=>{const w=S*.56;x.save();x.translate((p.a+.5)*S,(p.b+.5)*S);if(!p.ok){const g=x.createRadialGradient(0,0,2,0,0,S*.55);g.addColorStop(0,"rgba(255,210,120,.85)");g.addColorStop(1,"rgba(255,210,120,0)");x.fillStyle=g;x.fillRect(-S*.55,-S*.55,S*1.100,S*1.100);x.rotate(Math.sin(o.t*3+p.k)*.05)}pose(x,p.ok?"coffre_o":"coffre_f",-w/2,-w*.56,w);x.restore()});
    taches.forEach(t=>{const w=S*.72,a=(t.x+.5)*S,b=(t.y+.5)*S;x.fillStyle="rgba(0,0,0,.3)";x.beginPath();x.ellipse(a,b+w*.38,w*.36,w*.1,0,0,7);x.fill();x.save();x.translate(a,b-Math.abs(Math.sin(o.t*6+t.n))*S*.06);x.scale(h.x>=t.x?1:-1,1);pose(x,mo.g,-w/2,-w*.6,w);x.restore()});
    // l'élève, vu du dessus
    if(!(h.inv&&(o.t*9|0)%2)){const a=(h.x+.5)*S,b=(h.y+.5)*S,mv=h.x!==h.a||h.y!==h.b;if(h.d>=0)h.r=h.d;else if(h.r===undefined)h.r=1;const w=S*.5,i=I["v"+h.r];x.fillStyle="rgba(20,10,5,.32)";x.beginPath();x.ellipse(a,b+w*.42,w*.42,w*.16,0,0,7);x.fill();if(i){const hh=w*i.height/i.width;x.save();x.translate(a,b+(mv?Math.sin(o.t*17)*S*.018:0));x.rotate(mv?Math.sin(o.t*8.500)*.06:0);x.drawImage(i,-w/2,-hh*.6,w,hh);x.restore()}}
    x.restore();
    // la lampe : on ne voit qu'autour de soi
    const lx=(cx-cam[0])*S+o.W/2,ly=(cy-cam[1])*S+o.H/2,L=S*(2.700+.05*Math.sin(o.t*5)),g=x.createRadialGradient(lx,ly,S*.9,lx,ly,L);g.addColorStop(0,`rgba(${mo.nuit},0)`);g.addColorStop(.62,`rgba(${mo.nuit},.3)`);g.addColorStop(1,`rgba(${mo.nuit},.9)`);x.fillStyle=g;x.fillRect(0,0,o.W,o.H);
    // la flèche montre la pièce la plus proche
    const c=pris.length===N?{a:dep[0],b:dep[1]}:pieces.filter(p=>!p.ok).sort((a,b)=>Math.hypot(a.a-h.x,a.b-h.y)-Math.hypot(b.a-h.x,b.b-h.y))[0];if(c&&!fin&&Math.hypot(c.a-h.x,c.b-h.y)>1.500){const f=Math.atan2(c.b-h.y,c.a-h.x),r=S*(1.900+.06*Math.sin(o.t*4));x.save();x.translate(lx+Math.cos(f)*r,ly+Math.sin(f)*r);x.rotate(f);x.fillStyle=T.or;x.beginPath();x.moveTo(13,0);x.lineTo(-8,-10);x.lineTo(-3,0);x.lineTo(-8,10);x.fill();x.restore()}
    dessinerEclats(x,P,dt)});
  return {etat:()=>({h,pieces,portes,M,C,R,dep,pris,fin,taches,vies:o.vies,pause:o.pause}),va}}

// ====================== LES BULLES ======================
// Les paroles descendent dans l'atelier. Le mégaphone ne fait éclater que la bonne famille.
function bulles(){
  const kf=i=>"s:"+i.x,B=[],vu=new Set();charge(["bureau","bulle","eclate","megaphone","onde","impact"]);
  shuffle(J.exos(J.chap()).filter(e=>e.k==="sort")).forEach(e=>{const its=e.items.filter(i=>i[0].length<=46&&!vu.has(i[0])).map(i=>({x:i[0],c:i[1],e}));if(its.length<3)return;const cs=[...new Set(its.map(i=>i.c))];if(cs.length<2)return;its.forEach(i=>vu.add(i.x));const n=c=>its.filter(i=>i.c===c).length,k=cs.sort((a,b)=>n(b)-n(a))[Math.random()*Math.min(2,cs.length)|0];B.push({e,k,f:its.filter(i=>!J.repos(kf(i))).length,n:e.cats[k],its:shuffle(its)})});
  const V=B.sort((a,b)=>Math.min(1,b.f)-Math.min(1,a.f)).slice(0,6),tot=V.reduce((s,v)=>s+v.its.length,0);
  const o=scene("Les bulles","Vise la bonne famille"),x=o.x,rates=[];let v=-1,M=[],P=[],O=[],ang=0,vise=0,rec=0,pts=0,ok=0,xp=0,serie=0,att=0,file=[],fini=false,dit=null,fait=0,ban=0,cote=0;
  $("#g-pt").textContent="0";$("#g-t").classList.add("court");
  const bas=()=>o.H*.74,manche=()=>{v++;if(v>=V.length){stop(true);return}file=V[v].its.slice();ban=1.800;att=1.500;$("#g-t").innerHTML=`<h2>Vise : <em>${V[v].n}</em></h2>`};
  const stop=g=>{if(fini)return;fini=true;J.plus(()=>{const s=J.S(),rec=pts>(s.rm||0);if(rec)s.rm=pts;J.gagne(xp);J.bilan({n:pts,u:"points",t:rec?"Nouveau record !":g?"Message reçu !":"Plus de voix…",p:`${ok} bons choix sur ${tot} · +${xp} XP`,rates:[...new Set(rates)],fete:g,re:bulles})},900)};
  const F=()=>'700 17px "DM Sans",Arial,sans-serif';
  const lance=()=>{const i=file.shift();x.font=F();const l=lignes(x,i.x,Math.min(170,o.W*.42)),w=Math.max(104,...l.map(t=>x.measureText(t).width+46)),h=l.length*21+42;cote=1-cote;const c=cote?al(w/2+10,Math.max(w/2+11,o.W*.42)):al(Math.min(o.W-w/2-11,o.W*.58),o.W-w/2-10);M.push({i,l,w,h,c,y:-h/2-6,f:al(0,6),b:V[v].k,m:Math.random()<.5?-1:1,v:(bas()+40)/borne(7.200-v*.35+i.x.length*.025,5,8.200)})};
  // une bulle éclatée = « c'est la bonne famille » ; une bulle qui touche le sol = « ce n'est pas elle »
  const juge=(m,pris)=>{const bon=m.i.c===m.b;fait++;$("#g-bar").style.width=100*fait/tot+"%";if(pris===bon){ok++;if(J.juste(kf(m.i)))xp+=pris?5:3;if(pris){serie++;const g=10*Math.min(5,serie);pts+=g;eclats(P,m.c,m.y,20,[T.terra,T.corail,T.menthe,T.creme]);dit={t:.8,s:"+"+g,k:T.vert,a:m.c,b:m.y};J.vibre(12)}else pts+=5}
    else{serie=0;J.rate(m.i.e);const fa=m.i.e.cats[m.i.c];rates.push(`<b>${m.i.x}</b> : ${fa}.`);if(pris){dit={t:1.800,s:"Non : "+fa,k:T.terra};if(o.perd())stop(false)}else dit={t:1.500,s:"Ratée : "+m.i.x,k:"#7A5236"}}$("#g-pt").textContent=pts;J.save()};
  const tire=(a,b)=>{if(fini||o.pause)return;const mx=o.W/2,my=o.H*.93,c=M.filter(m=>!m.s&&!m.vis&&Math.abs(a-m.c)<m.w/2+8&&Math.abs(b-m.y)<m.h/2+10).sort((p,q)=>q.y-p.y)[0];const A=c?c.c:a,Bb=c?c.y:b;vise=Math.atan2(A-mx,my-Bb);rec=1;if(c)c.vis=1;O.push({x:mx+Math.sin(vise)*o.H*.13,y:my-Math.cos(vise)*o.H*.13,m:c,a:vise,t:1});J.vibre(8)};
  const z=$("#g-z");z.onpointerdown=e=>{const r=z.getBoundingClientRect();tire(e.clientX-r.left,e.clientY-r.top)};
  document.onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();const m=M.filter(m=>!m.s&&!m.vis).sort((p,q)=>q.y-p.y)[0];if(m)tire(m.c,m.y)}};
  manche();
  o.boucle(dt=>{const W=o.W,H=o.H;ang+=(vise-ang)*Math.min(1,dt*18);rec=Math.max(0,rec-dt*5);
    x.fillStyle="#F6D5C8";x.fillRect(0,0,W,H);const f=I.bureau;if(f){const k=Math.max(W/f.width,H/f.height),w=f.width*k,h=f.height*k;x.drawImage(f,(W-w)/2,(H-h)*.7,w,h)}
    if(ban>0)ban-=dt;if(!fini&&v<V.length){att-=dt;if(att<=0&&file.length&&M.filter(m=>!m.s).length<5){lance();att=borne(1.700-v*.1,1.050,2)}if(!file.length&&!M.length&&att<-.4)manche()}
    M=M.filter(m=>{if(m.s){m.s-=dt*2.600;if(m.s<=0)return false}else if(!m.vis||!dt)m.y+=m.v*dt;else m.y+=m.v*.25*dt;if(!m.s&&!m.vis&&m.y+m.h/2>bas()+22){m.s=.01;if(!fini){eclats(P,m.c,bas()+10,6,[T.creme]);juge(m,false)}return false}
      const n=m.s?"eclate":"bulle",i=I[n],bx=m.c+Math.sin(o.t*1.300+m.f)*4;x.save();x.translate(bx,m.y);x.rotate(Math.sin(o.t*1.100+m.f)*.03);if(m.s){x.globalAlpha=Math.min(1,m.s*1.600);const g=1+(1-m.s)*.35;x.scale(g,g)}if(i){x.save();x.scale(m.m,1);x.shadowColor="rgba(90,40,20,.25)";x.shadowBlur=10;x.shadowOffsetY=5;x.drawImage(i,-m.w/2,-m.h/2,m.w,m.h*1.180);x.restore()}if(!m.s){x.fillStyle=T.encre;x.font=F();x.textAlign="center";m.l.forEach((t,k)=>x.fillText(t,0,(k-(m.l.length-1)/2)*21+5))}x.restore();return true});
    // ondes sonores
    O=O.filter(q=>{q.t-=dt*(q.m?.2:.9);const vit=H*2.200*dt;let tx,ty;if(q.m){tx=q.m.c-q.x;ty=q.m.y-q.y;const d=Math.hypot(tx,ty);q.a=Math.atan2(tx,-ty);if(d<vit+18){q.m.s=1;if(!fini)juge(q.m,true);return false}q.x+=tx/d*vit;q.y+=ty/d*vit}else{q.x+=Math.sin(q.a)*vit;q.y-=Math.cos(q.a)*vit;if(q.y<-40||q.t<=0)return false}x.save();x.translate(q.x,q.y);x.rotate(q.a);const w=W*.17;pose(x,"onde",-w/2,-w*.3,w);x.restore();return true});
    // le mégaphone
    const m=I.megaphone;if(m){const h=H*.27*(1-rec*.06),w=h*m.width/m.height;x.save();x.translate(W/2-Math.sin(ang)*rec*10,H*1.020+rec*8);x.rotate(ang*.8);x.drawImage(m,-w/2,-h,w,h);x.restore()}
    dessinerEclats(x,P,dt);
    const gros=(s,a,b,k,t,al)=>{x.save();x.globalAlpha=Math.min(1,al);let f=t;x.textAlign="center";do{x.font=`700 ${f}px Fraunces,Georgia,serif`;f--}while(f>14&&x.measureText(s).width>W-50);const w=x.measureText(s).width+36;a=borne(a,w/2+8,W-w/2-8);x.fillStyle=k;rond(x,a-w/2,b-f*.95-8,w,f*1.300+18,20);x.fill();x.fillStyle=T.creme;x.fillText(s,a,b+1);x.restore()};
    if(ban>0&&v<V.length&&!fini)gros("Vise : "+V[v].n,W/2,H*.4,T.vert,34,ban*3);else if(dit){dit.t-=dt;if(dit.t<=0)dit=null;else gros(dit.s,dit.a||W/2,dit.b||H*.6,dit.k,26,dit.t*3)}});
  return {etat:()=>({M,v,V,fini,pts,ok,vies:o.vies,fait,tot}),tire}}
return {course,labyrinthe,bulles}};
