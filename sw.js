self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json();}catch(_){d={title:'Búsqueda de empleo',body:e.data?e.data.text():''};}
  e.waitUntil(self.registration.showNotification(d.title||'Búsqueda de empleo',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'/empleo/'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data&&e.notification.data.url||'/empleo/';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{for(const c of L){if(c.url.includes('/empleo/')&&'focus' in c){c.navigate(u);return c.focus();}}return clients.openWindow(u);}));});
