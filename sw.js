// Le jeu se lance même sans réseau, et prend toujours la dernière version quand il y a du réseau
const CACHE="jeux-10.12";
const FILES=["./","index.html","manifest.webmanifest","icone-192.png","icone-512.png","icone-512-masque.png","icone-180.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&!k.startsWith("fk-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.location.origin))return;
  if(/\/m\/[0-9a-f]+\.mp3$/.test(e.request.url))return; // les musiques : le jeu les garde lui-même (cache « fk-musique »)
  e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
