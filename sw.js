/* Hors connexion : réseau d'abord pour le code, copie locale d'abord pour les images et polices. */
const CACHE="studio-revisions-22";
const FILES=["./", "app.js", "chapitres.js", "comparer.js", "couvertures.js", "data.js", "fonts/DMSans_400Regular.ttf", "fonts/DMSans_700Bold.ttf", "fonts/Fraunces_700Bold.ttf", "icones/apple-touch-icon.png", "icones/icone-192.png", "icones/icone-512.png", "ill/ch1.jpg", "ill/ch10.jpg", "ill/ch11.jpg", "ill/ch12.jpg", "ill/ch2.jpg", "ill/ch3.jpg", "ill/ch4.jpg", "ill/ch5.jpg", "ill/ch6.jpg", "ill/ch7.jpg", "ill/ch8.jpg", "ill/ch9.jpg", "ill/coffre_ferme.png", "ill/coffre_ouvert.png", "ill/g1.jpg", "ill/g2.jpg", "ill/g3.jpg", "ill/g4.jpg", "ill/g5.jpg", "ill/g6.jpg", "ill/g7.jpg", "ill/g8.jpg", "ill/g9.jpg", "ill/g10.jpg", "ill/g11.jpg", "ill/g12.jpg", "ill/guide.png", "ill/obj1.png", "ill/obj2.png", "ill/obj3.png", "ill/obj4.png", "ill/obj5.png", "ill/obj6.png", "ill/obj7.png", "ill/obj8.png", "ill/obj9.png", "ill/sup_cafe.jpg", "ill/sup_concert.jpg", "ill/sup_expo.jpg", "ill/sup_parfum.jpg", "jeux.js", "manifest.webmanifest", "qr.js", "visuels.js", "vocabulaire.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const page=r.mode==="navigate",key=page?"./":r;
  const local=()=>caches.match(key,{ignoreSearch:true});
  const net=fetch(page?r:new Request(r,{cache:"no-cache"})).then(async x=>{if(x.ok){const y=x.clone();const c=await caches.open(CACHE);await c.put(key,y)}return x});
  e.waitUntil(net.catch(()=>{}));
  if(/\.(png|jpg|ttf)$/.test(new URL(r.url).pathname)){e.respondWith(local().then(x=>x||net));return}
  const slow=new Promise(ok=>setTimeout(ok,3000)).then(local);
  e.respondWith(Promise.race([net.then(x=>x.ok?x:local().then(l=>l||x)),slow.then(x=>x||net)]).catch(()=>local().then(x=>x||Response.error())));
});
