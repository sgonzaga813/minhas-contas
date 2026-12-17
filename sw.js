const base=self.registration.scope;
const prefix='contas:'+base+':',cacheName=prefix+'6';
const urls=['./','index.html','analytics.js','192.png','512.png','manifest.webmanifest'].map(s=>new URL(s,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.includes(e.request.url))return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch{return await c.match(e.request)||Response.error()}})())
});
