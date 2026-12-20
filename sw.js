const prefix='shise-'+self.registration.scope+'-',cacheName=prefix+'v1'
const urls=['./','index.html','192.png','512.png','apple-touch-icon.png','app.webmanifest'].map(p=>new URL(p,self.registration.scope).href)
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const req=e.request
 if(req.method!=='GET'||!urls.includes(req.url))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{
   const res=await fetch(req)
   if(res.ok&&!res.redirected)await cache.put(req,res.clone())
   if(res.ok)return res
   return await cache.match(req)||res
  }catch(err){return await cache.match(req)||Response.error()}
 })())
}
