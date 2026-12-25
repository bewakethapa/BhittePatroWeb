const C='bhitte-patro-1',FILES=['./','index.html','manifest.json','icon-180.png','icon-512.png','Poppins-Regular.ttf','Poppins-Bold.ttf','FreeSans.ttf'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
/* Network first, so updates show up; the saved copy is used when offline. */
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
