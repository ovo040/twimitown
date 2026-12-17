const root=new URL('./',self.location.href).href,key='twimi-v5-'+root
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(key);const r=await fetch(root+'index.html',{cache:'reload'});if(!r.ok||!(await r.clone().text()).includes('TWIMI-STUDY'))throw Error();await c.put(root,r);await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search=''
 if(e.request.mode!=='navigate'||![root,root+'index.html'].includes(u.href))return
 const update=fetch(e.request).then(async r=>{if(r.ok&&(await r.clone().text()).includes('TWIMI-STUDY'))await (await caches.open(key)).put(root,r.clone());return r})
 e.waitUntil(update.then(()=>{},()=>{}))
 e.respondWith(caches.open(key).then(async c=>(await c.match(root))||update))
})
