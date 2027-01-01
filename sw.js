const CACHE='plodnid-th-v12-offline-1';
const root=new URL('./',self.registration.scope).href;
const files=['./','index.html','manifest.json','icon-192.png','icon-512.png'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('plodnid-th-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(root))return;const url=new URL(e.request.url);if(e.request.mode==='navigate'&&(url.pathname===new URL(root).pathname||url.pathname===new URL('index.html',root).pathname)){e.respondWith((async()=>{try{return await fetch(e.request)}catch{return (await caches.open(CACHE)).match(root)}})());return}if(files.includes(url.href))e.respondWith(fetch(e.request).catch(async()=>(await caches.open(CACHE)).match(url.href)));});
