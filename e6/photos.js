/* ---------- Photos Burger Braise : remplacent les dessins du cours. Titres, prix et logo sont ajoutés ici, jamais dans l'image. ---------- */
(()=>{const{K,G,RO,CO,ME,BL,T,M,TT,R,N,TE}=D,W='#fff',
P=(n,x,y,w,h,pos='xMidYMid')=>`<image href="ph/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${pos} slice"/>`,
FL=(x,y,s,c,i)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -26C6 -14 17 -9 17 6C17 18 9 25 0 25S-17 18 -17 6C-17 -2 -11 -6 -9 -13C-5 -9 -3 -8 -3 -4C1 -9 2 -17 0 -26Z" fill="${c}"/><path d="M0 2C4 7 8 10 8 15C8 21 4 24 0 24S-8 21 -8 15C-8 10 -3 8 0 2Z" fill="${i}"/></g>`,
Q=(x,y,w,h,c=W,s=16)=>R(x,y,w,h,'rgba(0,0,0,.28)',5,`stroke="${c}" stroke-width="1.8" stroke-dasharray="5 4"`)+M(x+w/2,y+h/2+s*.35,'?',s,c,800),
/* l'abribus : l'affiche est posée dans le cadre blanc */
AB=b=>N(`<svg x="0" y="0" width="260" height="180" viewBox="640 178 840 581.5"><image href="ph/abribus.webp" x="0" y="0" width="1672" height="941" preserveAspectRatio="none"/></svg><svg x="80" y="17.5" width="102" height="146.500" viewBox="0 0 102 146.5">${b}</svg>`),
A=(x,y,l,c=G)=>`<circle cx="${x}" cy="${y}" r="13" fill="${c}" stroke="#fff" stroke-width="2"/>`+M(x,y+5.500,l,15,W,800);
Object.assign(CH.V,{
mpz:N(P('affiche',72,3,116,174)+`<path d="M92 24H168L92 156H168" fill="none" stroke="#fff" stroke-width="4.500" stroke-dasharray="3 8" stroke-linecap="round"/>`+A(88,24,'A')+A(130,90,'B')+A(172,156,'C')),
mloin:N(P('mains',72,3,116,174)+TT(130,30,'Double Braise',18,W)+R(105,154,50,18,'rgba(0,0,0,.45)',4)+M(130,167.5,'9,90 €',13,W,800)),
macc:AB(P('affiche',0,0,102,146.5)+Q(8,9,86,34,W,20)),
affbus:AB(P('affiche',0,0,102,146.5)+TT(51,25,'Faim de feu ?',16,W)+M(51,40,'Goûte-le ce midi',9.5,W,700)),
x3ouvre:N(P('devanture',0,2,260,146)+Q(66,22,152,22,W,15)+M(130,169,'Ouverture dans 3 semaines',14,K)),
rouvre:N(`<svg x="40" y="0" width="180" height="180" viewBox="60 150 820 820"><image href="ph/mobile.webp" x="0" y="0" width="941" height="1672" preserveAspectRatio="none"/></svg>`+FL(130,58,.62,RO,W)+M(130,90,'burger_braise',11,K,800)+M(130,117,'0',24,G,800)+M(130,131,'abonné',10.5,K)+M(130,152,'Ouverture dans',9.5,RO,800)+M(130,164,'3 semaines',9.5,RO,800)),
rrecadre:TE(R(0,0,86,164,K,9)+P('affiche',14,38,58,87)+TT(43,51,'Double Braise',7.5,W)+M(43,58,'9,90 €',4.5,W)),
rrecompose:TE(P('story',0,0,86,164)+TT(43,34,'Double',21,W)+TT(43,54,'Braise',21,W)+R(19,63,48,18,W,9)+M(43,76,'9,90 €',11,RO,800)),
rcatalogue:CH.V.rcatalogue.replace('jeux/ph_braise.webp','ph/frites.webp'),
raida:N(P('montage',4,8,92,164)+[['A','Vendredi, ça fume.'],['I','Double steak, grillé'],['D',''],['A','Réserve ta table.']].map(([l,t],i)=>`<circle cx="116" cy="${28+i*41}" r="12" fill="${l==='D'?RO:G}"/>`+TT(116,33+i*41,l,15,W)+(t?T(135,32.5+i*41,t,12):R(134,97,118,26,BL,6,`stroke="${RO}" stroke-width="2" stroke-dasharray="5 4"`)+M(193,115,'?',15,RO))).join('')),
rpostA:CH.V.rpostA.replace('jeux/ph_braise.webp','ph/steak.webp'),
rpostB:CH.V.rpostB.replace('jeux/ph_equipe.webp','ph/equipe.webp').replace('xMidYMid','xMidYMin'),
wselfie:CH.V.wselfie.replace('jx1/x_femme.webp','ph/selfie.webp').replace('xMidYMid','xMidYMin'),
packs:N(P('packs',0,2,260,146)+FL(68,62,.55,RO,'#C69A6E')+TT(68,92,'Burger',14,RO)+TT(68,105,'Braise',14,RO)+FL(147.500,101,.5,RO,'#F1E9DF')+FL(204,113,.42,RO,'#C69A6E')+M(130,169,'3 supports, une seule marque',14,K)),
rdv:N(P('brief',0,2,260,146)+M(130,169,'On écoute, puis on écrit le brief',14,K))});
/* « L'essentiel » : trois visuels plus parlants */
[[2,0,'rdv'],[3,1,'packs'],[4,2,'affbus']].forEach(([m,i,v])=>{CH.ESS[m][i][2]=v})})();
