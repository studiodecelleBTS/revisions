/* ---------- Les matières de la mascotte ----------
   On devine le volume du vêtement à partir de sa forme, puis on l'éclaire : cuir, vinyle, chrome, paillettes, néon, holographique.
   0 simple, 1 cuir, 2 paillettes, 3 vinyle, 4 chrome, 5 lumineux, 6 holographique */
const MATIERE=(()=>{
const G=120,mix=(a,b,t)=>a+(b-a)*t,cl=x=>x<0?0:x>1?1:x,hs=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b);return mix(mix(hs(i,j),hs(i+1,j),u),mix(hs(i,j+1),hs(i+1,j+1),u),v)*2-1};
function flou(A,r){let a=A;for(let p=0;p<2;p++){const t=new Float32Array(G*G),b=new Float32Array(G*G);for(let y=0;y<G;y++){let s=0;for(let x=-r;x<G;x++){s+=x+r<G?a[y*G+x+r]:0;if(x-r-1>=0)s-=a[y*G+x-r-1];if(x>=0)t[y*G+x]=s/(2*r+1)}}
 for(let x=0;x<G;x++){let s=0;for(let y=-r;y<G;y++){s+=y+r<G?t[(y+r)*G+x]:0;if(y-r-1>=0)s-=t[(y-r-1)*G+x];if(y>=0)b[y*G+x]=s/(2*r+1)}}a=b}return a}
const RAMPE=[[0,.98],[.16,.8],[.34,.62],[.46,.44],[.5,.34],[.56,.95],[.7,.72],[.84,.5],[1,.9]],chr=t=>{t=cl(t);for(let i=1;i<RAMPE.length;i++)if(t<=RAMPE[i][0]){const[a,b]=RAMPE[i-1],[c,d]=RAMPE[i];return mix(b,d,(t-a)/(c-a))}return .9};
const arc=h=>[0,2,1].map(k=>{const t=((h+k/3)%1+1)%1;return .72+.28*Math.cos(6.2832*t)});
/* d = pixels (gris 237), C = couleur 0..1, s = côté de l'image */
function peint(d,C,s,m){const A=new Float32Array(G*G),q=s/G;let y0=G,y1=0;for(let y=0;y<G;y++)for(let x=0;x<G;x++){const a=d[((Math.floor((y+.5)*q)*s+Math.floor((x+.5)*q))*4)+3]/255;A[y*G+x]=a;if(a>.5){if(y<y0)y0=y;if(y>y1)y1=y}}
 const f1=flou(A,2),f2=flou(A,6),H=new Float32Array(G*G);for(let i=0;i<H.length;i++)H[i]=f1[i]*.45+f2[i]*.9;
 const g=(x,y)=>{x=Math.max(0,Math.min(G-1.01,x));y=Math.max(0,Math.min(G-1.01,y));const i=x|0,j=y|0,a=x-i,b=y-j,k=j*G+i;return mix(mix(H[k],H[k+1],a),mix(H[k+G],H[k+G+1],a),b)};
 const K=720/s,pas=m===2?8:0,haut=(y1-y0||1);
 for(let y=0,j=0;y<s;y++)for(let x=0;x<s;x++,j+=4){if(!d[j+3])continue;const X=x*K,Y=y*K,sh=Math.min(1,d[j]/237),u=x/q-.5,v=y/q-.5;
  let nx=(g(u-1,v)-g(u+1,v))*3.4,ny=(g(u,v-1)-g(u,v+1))*3.4;const pl=m===1?.3:m===3?.26:m===4?.4:m===6?.3:0;if(pl){nx+=pl*vn(X/34,Y/52+3);ny+=pl*vn(X/46+9,Y/30)}
  const l=Math.hypot(nx,ny);if(l>.96){nx*=.96/l;ny*=.96/l}const nz=Math.sqrt(1-Math.min(.93,nx*nx+ny*ny)),lum=nx*-.42+ny*-.62+nz*.66,dh=cl(nx*-.23+ny*-.34+nz*.912),hy=(v-y0)/haut;let r,e,b;
  if(m===1){const gr=(hs(X|0,Y|0)-.5)*.07+vn(X/5,Y/5)*.05,t=(.5+.55*cl(lum))*(.45+.55*sh)+gr,sp=Math.pow(dh,26)*.42+Math.pow(cl(nx*.5+ny*-.5+nz*.55),18)*.16;[r,e,b]=C.map(c=>c*t*1.08+sp*.85)}
  else if(m===2){const i=Math.floor(X/pas),k=Math.floor(Y/pas+(i&1)*.5),h=hs(i,k),dx=X-(i+.5)*pas,dy=Y-(k+.5-(i&1)*.5)*pas,ro=dx*dx+dy*dy<13?1:0,t=ro?.72+.75*h:.62,w=ro&&h>.86?.75:ro&&h>.7?.3:0;[r,e,b]=C.map(c=>mix(c*t*(.5+.5*sh)+(ro?.05*h:0),1,w))}
  else if(m===3){const t=(.55+.5*cl(lum))*(.5+.5*sh),sp=.95*cl((dh-.984)/.007)+.12*Math.pow(dh,14),bd=Math.pow(cl(nx*.6+ny*.5+nz*.35),6)*.22;[r,e,b]=C.map(c=>c*t*1.15+sp*.8+bd)}
  else if(m===4){const t=chr(.5+ny*.42+nx*.1+(hy-.5)*.5+vn(X/60,Y/22)*.1)*(.62+.38*sh),gr=Math.min(...C)>.75?.0:.72;[r,e,b]=C.map((c,z)=>mix(t*[.95,.98,1.04][z],t>.8?mix(c,1,(t-.8)*4.2):c*(.35+t*1.05)+.03,gr))}
  else if(m===5){const M=Math.max(...C),bo=1-nz;[r,e,b]=C.map(c=>{const z=cl((c-M*.28)/(M*.72))*.94+.06;return cl(mix(z,1,.02+.34*cl(1.1-bo*2)*sh))})}
  else{const q3=arc((X*.9+Y*1.3)/420+nx*.55-ny*.5),sp=dh>.95?(dh-.95)*16:0,t=.72+.28*sh;[r,e,b]=q3.map((c,z)=>mix(c,C[z],.22)*t+sp*.7)}
  d[j]=cl(r)*255;d[j+1]=cl(e)*255;d[j+2]=cl(b)*255}}
return{peint}})();
