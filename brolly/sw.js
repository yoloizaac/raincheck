const V='brolly-52f114c048',M='brolly-map-c69c0fde',F=['./','blocks.json?v=77ebf4d4','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('brolly-')&&n!==V&&n!==M).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'){const net=fetch(e.request);e.respondWith(Promise.race([net.then(r=>r.ok?r:Promise.reject()),new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>caches.match('./').then(r=>r||net)))}
 else if(u.pathname.includes('/map/'))e.respondWith(caches.open(M).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(new Request(e.request,{cache:'no-cache'}));if(r.ok)e.waitUntil(c.put(e.request,r.clone()).then(()=>c.keys()).then(k=>k.length>150&&c.delete(k[0])).catch(()=>{}));return r}));
 else e.respondWith(caches.open(V).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
