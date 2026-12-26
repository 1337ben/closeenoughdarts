const C='ced-1',L=['./','manifest.webmanifest','icon.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const k=r.mode==='navigate'?'./':r,alt=()=>caches.match(k);
 const neu=fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,b)))}return a});
 e.respondWith(Promise.race([neu,new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>alt().then(a=>a||neu)))});
