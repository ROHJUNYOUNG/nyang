// 냥공부 엄마 화면: 새 인증 요청 알림
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'냥공부',{body:d.body||'새 소식이 있어요',tag:d.tag||'nyang',icon:'icon-192.png'}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    if(cs.length)return cs[0].focus();
    return self.clients.openWindow('./');
  })());
});
