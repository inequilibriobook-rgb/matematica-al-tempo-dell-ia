const V='mia-23eb9a2e67',F=['./','index.html','jsqr.js','manifest.webmanifest','icona-192.png','icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mia-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin===location.origin&&e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./')));return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){const c=n.clone();caches.open(V).then(k=>k.put(e.request,c))}return n})))});
