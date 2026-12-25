// Uygulamayı internetsiz çalıştırır. İnternet varsa önce yeni sürümü dener.
const AD='bulmaca-1',DOSYA=["./", "index.html", "manifest.webmanifest", "simge-180.png", "simge-192.png", "simge-512.png", "rokkitt-latin-500-normal.woff2", "rokkitt-latin-ext-500-normal.woff2", "rokkitt-latin-800-normal.woff2", "rokkitt-latin-ext-800-normal.woff2", "patrick-hand-latin-400-normal.woff2", "patrick-hand-latin-ext-400-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bulmaca-')&&x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(AD).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
