// Reboot 66：オフライン用（版 29）。index.html などを変えたら、版の番号を上げる
const CACHE="reboot66-29", FONT="reboot66-font";
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","hero.webp","scenes.webp","hero-f.webp","scenes-f.webp","moves.webp","moves-f.webp","tasks.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("reboot66-")&&k!==CACHE&&k!==FONT).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET") return;
  if(u.host==="fonts.googleapis.com"||u.host==="fonts.gstatic.com"){
    e.respondWith(caches.open(FONT).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==="opaque")c.put(e.request,res.clone());return res;}))));
    return;
  }
  if(u.origin!==location.origin) return;
  if(e.request.mode==="navigate"){
    e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put("index.html",cp)));}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match("index.html"))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
