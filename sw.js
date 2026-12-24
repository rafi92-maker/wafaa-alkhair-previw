const CACHE='wafaa-reference-v4';
const CORE=['./','./index-new.html','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===self.location.origin){const copy=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,copy));}return r;}).catch(()=>caches.match('./index-new.html'))));});
self.addEventListener('push',e=>{let data={title:'حان وقت الصلاة',body:'وفاء الخير يذكّرك بموعد الصلاة',url:'./index-new.html'};try{data={...data,...e.data.json()}}catch(_){}e.waitUntil(self.registration.showNotification(data.title,{body:data.body,data:{url:data.url},tag:'wafaa-reference-v4'}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const c of list){if('focus'in c)return c.focus()}return clients.openWindow(e.notification.data?.url||'./index-new.html')}));});
