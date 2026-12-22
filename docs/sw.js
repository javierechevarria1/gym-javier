const CACHE = 'javier-training-shell-v2';
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'])));self.skipWaiting();});
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('javier-training-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
if(r.mode==='navigate'){event.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));}return res;}).catch(()=>caches.match('./index.html')));return;}
if(!u.pathname.includes('/assets/')&&!u.pathname.includes('/icons/')&&!u.pathname.endsWith('.webmanifest'))return;
event.respondWith(caches.match(r).then(cached=>cached||fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;})));
});
self.addEventListener('message',event=>{if(event.data?.type==='CACHE_ASSETS') event.waitUntil(caches.open(CACHE).then(cache=>Promise.allSettled(event.data.urls.filter(url=>new URL(url,self.location.href).origin===self.location.origin&&new URL(url,self.location.href).pathname.includes('/assets/')).map(url=>cache.add(url)))));});
