const C='prepio-v8',A=['./','index.html','manifest.webmanifest','icons/icon.svg','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','fonts/onest-latin-400-normal.woff2','fonts/onest-latin-500-normal.woff2','fonts/onest-latin-600-normal.woff2','fonts/onest-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>{const n=fetch(r).then(x=>{if(x&&x.ok)caches.open(C).then(c=>c.put(r,x.clone()));return x}).catch(()=>h||caches.match('index.html'));return h||n}))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Prepio',body:e.data?e.data.text():''}}e.waitUntil(self.registration.showNotification(d.title||'Prepio',{body:d.body||'',icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:d.tag||'prepio',data:{url:'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
