const CACHE='work-hours-v3-5-layout2';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('work-hours-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{let c=await caches.open(CACHE);if(e.request.mode==='navigate'){try{let r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put('./index.html',r.clone());return r}}catch{}return await c.match('./index.html')||Response.error()}return await c.match(e.request)||fetch(e.request)})())});
