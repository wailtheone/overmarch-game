// Overmarch home-screen app: network first, so testers always get the newest build; a copy is kept for slow or offline starts.
const CACHE='overmarch-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||new URL(r.url).origin!==location.origin)return;
 // big texture files never change under the same address (?v=): keep them on the phone instead of asking for them every time
 if(/\/assets\/astc\/.+\?v=/.test(r.url)){e.respondWith(caches.open(CACHE).then(k=>k.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&res.status===200)k.put(r,res.clone()).catch(()=>{});return res}))).catch(()=>fetch(r)));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok&&res.status===200){const c=res.clone();caches.open(CACHE).then(k=>k.put(r,c)).catch(()=>{})}return res})
  .catch(()=>caches.match(r).then(m=>m||Response.error())))});
