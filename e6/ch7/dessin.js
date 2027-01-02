/* ---------- Petits outils pour dessiner les visuels du cours (SVG, 260 x 180) ---------- */
const D=(()=>{const K='#19191B',G='#124942',RO='#B43B2C',CO='#E0876A',ME='#CFECE5',BL='#FFE2D9',BO='#CDBBB0',
T=(x,y,t,s=12,c=K,a='start',f=700)=>`<text x="${x}" y="${y}" font-family="Manrope,Arial,sans-serif" font-size="${s}" font-weight="${f}" fill="${c}" text-anchor="${a}">${t}</text>`,
M=(x,y,t,s=13,c=K,f=700)=>T(x,y,t,s,c,'middle',f),
TT=(x,y,t,s,c=K,a='middle')=>`<text x="${x}" y="${y}" font-family="DM Serif Display,Georgia,serif" font-size="${s}" fill="${c}" text-anchor="${a}">${t}</text>`,
R=(x,y,w,h,c,r=4,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${s}/>`,
B=(x,y,w,h,r=8,c='#fff',b=BO)=>R(x,y,w,h,c,r,`stroke="${b}" stroke-width="2"`),
I=(n,x,y,w,h)=>`<image href="jeux/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`,
C=(n,x,y,w,h)=>`<image href="jeux/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`,
N=b=>`<svg viewBox="0 0 260 180" aria-hidden="true">${b}</svg>`,
L=(x,y,l,c='#D9D1C4',h=6,e=12)=>l.map((w,i)=>R(x,y+i*e,w,h,c,3)).join(''),
BU=(x,y,w,h,c=ME)=>`<path d="M${x+12} ${y}h${w-24}q12 0 12 12v${h-24}q0 12-12 12h-${w-52}l-16 14v-14h-0q-12 0-12-12v-${h-24}q0-12 12-12z" fill="${c}"/>`,
/* un post dans le fil */
PO=(im,l,o={})=>N(B(54,3,152,174,10)+`<circle cx="68" cy="17" r="8" fill="${RO}"/>`+T(81,21,o.n||'burger_braise',10.5)+(im?(/^p_/.test(im)?R(55,30,150,o.h||92,o.c||BL,0)+C(im,80,36,100,(o.h||92)-12):I(im,55,30,150,o.h||92)):'')+(o.d||'')+l.map((t,i)=>T(63,(o.h||92)+46+i*14,t,o.s||11,K,'start',i?600:800)).join('')),
/* un téléphone plein écran */
TE=(b,f='#fff')=>N(R(82,2,96,176,K,14)+`<svg x="87" y="8" width="86" height="164" viewBox="0 0 86 164">${R(0,0,86,164,f,9)}${b}</svg>`),
/* des barres : [nom, valeur affichée, largeur 0 à 1] */
BA=(t,l,c=G)=>N(M(130,20,t,13,K,800)+l.map(([n,v,w],i)=>{const e=130/l.length,y=36+i*e;return T(84,y+e*.45+4,n,12.5,K,'end')+R(92,y+e*.12,Math.max(4,w*112),e*.62,c,5)+T(98+Math.max(4,w*112),y+e*.45+5,v,13.5,c,'start',800)}).join('')),
/* une feuille avec des lignes : [gras ?, texte] */
FE=(t,l,o={})=>N(R(40,6,180,168,'#fff',5,`stroke="${BO}" stroke-width="1.5"`)+(t?TT(130,30,t,16):'')+l.map((x,i)=>T(54,(t?54:34)+i*(o.e||22),x,o.s||12.5,K,'start',x[0]==='·'?600:700)).join('')+(o.x||'')),
/* un message */
ME2=(im,n,l)=>N(C(im,14,38,64,64)+BU(88,34,164,30+l.length*19)+T(102,55,n,11.5,RO,'start',800)+l.map((t,i)=>T(102,74+i*18,t,13)).join(''));
return{K,G,RO,CO,ME,BL,BO,T,M,TT,R,B,I,C,N,L,BU,PO,TE,BA,FE,ME2}})();
