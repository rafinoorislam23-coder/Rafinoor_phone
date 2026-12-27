// Network first, cached copy when offline. Only the app shell and the Firebase SDK are cached.
const CACHE="rafinoor-v4";
const SHELL=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("rafinoor-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 const mine=u.href.startsWith(self.registration.scope)&&SHELL.some(f=>u.pathname===new URL(f,self.registration.scope).pathname);
 if(e.request.method!=="GET"||!(mine||u.href.startsWith("https://www.gstatic.com/firebasejs/")))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
