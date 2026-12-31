// «الرفيق» اتنقل على https://elgmax.com/alrafiq/ — الخدمة القديمة بتشيل نفسها ونسخها المحفوظة
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.map(function(k){ return caches.delete(k); })); })
    .then(function(){ return self.registration.unregister(); }));
});
