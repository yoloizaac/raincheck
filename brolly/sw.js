const V='brolly-39d5145973',M='brolly-map-35930f77',F=['./','blocks.json?v=d393462b','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('brolly-')&&n!==V&&n!==M).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){const net=fetch(e.request);e.respondWith(Promise.race([net.then(r=>r.ok?r:Promise.reject()),new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>caches.match('./').then(r=>r||net)))}
 else if(/[/](map2?|net)[/]/.test(u.pathname))e.respondWith(caches.open(M).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(new Request(e.request,{cache:'no-cache'}));if(r.ok)e.waitUntil(c.put(e.request,r.clone()).then(()=>c.keys()).then(k=>k.length>250&&c.delete(k[0])).catch(()=>{}));return r}));
 else e.respondWith(caches.open(V).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
