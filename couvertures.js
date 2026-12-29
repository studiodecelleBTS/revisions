// Couvertures animées : chaque chapitre a son mouvement.
// morceau(x,y,rx,ry,anim) = un bout de l'image qui bouge ; dessin = traits ajoutés par-dessus.
// Repères : coordonnées dans l'image, départ O, côté C.
const COUVERTURES=(()=>{
  const O=n=>n===4?71:10,C=n=>n===4?497:620;
  const m=(x,y,rx,ry,a,d=0,r="50%")=>({x,y,rx,ry,a,d,r});
  const coche=(x,y,d,c="#C8452F",k=1)=>`<path class="c-coche" style="animation-delay:${d}s" pathLength="1" d="M${x-7*k} ${y}l${5*k} ${6*k} ${11*k} ${-14*k}" stroke="${c}"/>`;
  const vapeur=(x,y)=>[0,1,2].map(i=>`<path class="c-vap" style="animation-delay:${i*1.3}s" d="M${x-16+i*16} ${y}c-12-18 12-28 0-48s10-26 2-42"/>`).join("");
  const lampe=(x,y,r)=>({x,y,rx:r,ry:r,a:"lum",d:0,r:"50%"});
  const curseur=`<path class="c-cur" d="M0 0l0 24 6-6 5 11 5-2-5-11 9 0z" fill="#19191B" stroke="#FFFAF5" stroke-width="2"/>`;
  const coeur=(x,y,d,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="c-coeur" style="animation-delay:${d}s" d="M0 8C-14-2-10-14 0-7 10-14 14-2 0 8z" fill="#D8432F"/></g>`;
  // la fleur du chapitre 3 : six pétales découpés depuis le centre (456,211)
  const PET=[[[400,209],[345,209],[345,274],[457,274]],[[400,209],[345,209],[345,76],[395,76],[403,149],[421,160],[440,180],[452,200]],[[452,200],[440,180],[421,160],[403,149],[395,76],[466,76],[466,140],[460,190]],[[460,190],[466,140],[466,76],[566,76],[566,140],[535,150],[505,156],[484,168],[468,187]],[[468,187],[484,168],[505,156],[535,150],[566,140],[566,214],[500,214]],[[500,214],[566,214],[566,274],[457,274]]].map(q=>"polygon("+[[457,211],...q].map(([x,y])=>((x-345)/2.21).toFixed(1)+"% "+((y-76)/1.98).toFixed(1)+"%").join(",")+")");
  const T={
    1:{p:[m(317,277,72,72,"loupe"),m(438,212,44,44,"berce")],s:""},
    2:{p:[],s:coche(266,277,.4)+coche(274,304,1)+coche(280,332,1.6)+vapeur(133,470)},
    3:{p:[{x:455.5,y:175,rx:110.5,ry:99,a:"papier",d:0,r:"0"},...PET.map((q,i)=>({x:455.5,y:175,rx:110.5,ry:99,a:"petale",d:i*.32,r:"0",q}))],s:curseur},
    4:{p:[m(240,357,66,45,"saute"),m(155,107,19,22,"flamme"),m(377,212,19,24,"flamme",.4),m(187,290,15,20,"flamme",.8)],s:""},
    5:{p:[],s:`<circle class="c-onde" cx="431" cy="208" r="16"/><circle class="c-onde" style="animation-delay:.5s" cx="431" cy="208" r="16"/><g class="c-va">${curseur.replace("c-cur","")}</g>`+vapeur(98,372)},
    6:{p:[m(235,401,14,13,"bat")],s:[209,249,286,321].map((x,i)=>`<circle class="c-story" style="animation-delay:${i*.45}s" cx="${x}" cy="${[232,224,217,211][i]}" r="17" pathLength="100"/>`).join("")+coeur(238,385,0,1.5)+coeur(250,385,1.1,1)+coeur(228,385,2,1.2)},
    7:{p:[lampe(560,84,120)],s:`<path class="c-ligne" d="M232 360l148-36 7 17-148 36z"/>`},
    8:{p:[m(235,103,17,17,"note",0,"3px"),m(348,108,16,15,"note",.5,"3px"),m(178,187,16,15,"note",1,"3px"),m(395,213,17,17,"note",1.5,"3px"),m(438,189,16,15,"note",2,"3px"),m(436,130,15,15,"note",2.5,"3px"),lampe(478,92,130)],s:""},
    9:{p:[m(256,230,42,16,"total",0,"4px")],s:[[262,133],[264,156],[262,179],[266,203]].map((c,i)=>`<rect class="c-case" style="animation-delay:${i*.45}s" x="${c[0]-42}" y="${c[1]-11}" width="80" height="22" rx="3" transform="rotate(-3 ${c[0]} ${c[1]})"/>`).join("")+vapeur(66,440)},
    10:{p:[m(262,366,60,56,"berce")],s:`<svg x="378" y="50" width="204" height="56" viewBox="378 50 204 56">${[0,1,2,3].map(i=>`<rect class="c-roul" style="animation-delay:${-i*.6}s" x="374" y="0" width="212" height="9"/>`).join("")}</svg>`},
    11:{p:[m(290,252,45,45,"berce"),lampe(155,60,110),lampe(490,88,110)],s:`<path class="c-courbe" pathLength="1" d="M288 409c50-12 92-30 127-68"/>`},
    12:{p:[m(283,155,52,44,"balance",0,"8px"),m(463,481,109,109,"tourne")],s:coche(232,219,.4,"#3E6B45",1.2)+coche(240,252,1,"#3E6B45",1.2)+coche(247,286,1.6,"#3E6B45",1.2)}
  };
  return n=>{const t=T[n],o=O(n),c=C(n),pc=v=>(100*v/c).toFixed(3)+"%";
    const bouts=t.p.map(p=>{const w=2*p.rx,h=2*p.ry,l=p.x-p.rx-o,y=p.y-p.ry-o;const i=`<i class="bout b-${p.a}" style="left:${pc(l)};top:${pc(y)};width:${pc(w)};height:${pc(h)};border-radius:${p.r};${p.q?`clip-path:${p.q};`:""}${p.a==="lum"||p.a==="papier"?"":`background-image:url(ill/g${n}.jpg);`}background-size:${(100*c/w).toFixed(2)}% ${(100*c/h).toFixed(2)}%;background-position:${(100*l/(c-w)).toFixed(3)}% ${(100*y/(c-h)).toFixed(3)}%;animation-delay:${p.d}s"></i>`;return p.a==="loupe"?`<span class="vitre">${i}</span>`:i}).join("");
    return `<span class="sc" aria-hidden="true"><span class="sci"><img src="ill/g${n}.jpg" alt="">${bouts}<svg viewBox="${o} ${o} ${c} ${c}">${t.s}</svg></span></span>`}
})();
