const CACHE='fahm-2026-12-31a';
const CORE=['./','index.html','style.css','app.js','books.js','visuals.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  const isData=/\.json$/.test(url.pathname);
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    if(isData){
      const hit=await c.match(req,{ignoreSearch:true});
      const net=fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r;}).catch(()=>null);
      return hit||(await net)||new Response('',{status:504});
    }
    try{
      const r=await fetch(req);
      if(r&&r.ok)c.put(req,r.clone());
      return r;
    }catch(_){
      const hit=await c.match(req,{ignoreSearch:true});
      return hit||new Response('',{status:504,statusText:'offline'});
    }
  })());
});
