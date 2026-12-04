const CACHE='wsmy-shell-v21-02';
const url=p=>new URL(p,self.registration.scope).href;
const HOME=url('index.html');
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const response=await fetch(HOME,{cache:'reload'});
 if(!response.ok || !(response.headers.get('content-type')||'').includes('text/html')) throw new Error('App shell unavailable');
 await cache.put(HOME,response);
 await Promise.allSettled(['manifest.webmanifest','icon-192.png','icon-512.png'].map(async p=>{const r=await fetch(url(p),{cache:'reload'});if(r.ok)await cache.put(url(p),r);}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('wsmy-shell-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode==='navigate'){
 event.respondWith((async()=>{const c=await caches.open(CACHE);try{const fresh=await fetch(r);if(fresh.ok){if([url(''),HOME].includes(new URL(r.url).origin+new URL(r.url).pathname)&&(fresh.headers.get('content-type')||'').includes('text/html'))await c.put(HOME,fresh.clone());return fresh;}throw new Error('Navigation failed');}catch{return await c.match(HOME)||new Response('Aplikasi belum tersedia luar talian. Sambungkan internet dan buka semula.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}})());
 }else event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(r)||fetch(r);})());
});

// Fasa 3C.2: push handlers only; original cache logic above unchanged.
self.addEventListener('push',event=>event.waitUntil((async()=>{try{const p=event.data.json();if(typeof p.title!=='string'||typeof p.tag!=='string'||!Number.isFinite(p.due)||Date.now()-p.due>120000||p.due>Date.now()+10000)return;await self.registration.showNotification(p.title,{body:String(p.body||''),tag:p.tag,icon:url('icon-192.png'),renotify:false});}catch{}})()));
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=cs.find(c=>c.url.startsWith(self.registration.scope));if(c)return c.focus();return self.clients.openWindow(HOME)})())});
