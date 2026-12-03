const CACHE = 'wsmy-shell-v21-03';
const url = p => new URL(p, self.registration.scope).href;
const HOME = url('index.html');
const ASSETS = ['manifest.webmanifest','icon-192.png','icon-512.png'].map(url);
const validHTML = r => r.ok && (r.headers.get('content-type')||'').includes('text/html');
async function refreshHome(cache){
  const r=await fetch(HOME,{cache:'no-store'});
  if(!validHTML(r)) throw new Error('App shell unavailable');
  await cache.put(HOME,r.clone());
  return r;
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await refreshHome(c);
  await Promise.allSettled(ASSETS.map(async u=>{const r=await fetch(u,{cache:'reload'});if(r.ok)await c.put(u,r);}));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k.startsWith('wsmy-shell-')&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const r=event.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  if(r.mode==='navigate'&&[url(''),HOME].includes(u.origin+u.pathname)){
    const c=caches.open(CACHE);
    const fresh=c.then(refreshHome);
    event.waitUntil(fresh.then(()=>{},()=>{}));
    event.respondWith(c.then(async cache=>await cache.match(HOME)||await fresh.catch(()=>new Response('Aplikasi belum tersedia luar talian. Sambungkan internet dan buka semula.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}}))));
  }else if(ASSETS.includes(r.url)){
    event.respondWith(caches.open(CACHE).then(async c=>await c.match(r)||fetch(r)));
  }
});
