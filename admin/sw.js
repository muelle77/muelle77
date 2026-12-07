self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return k.indexOf('m77admin')===0||k.indexOf('m77personal')===0?caches.delete(k):0}))}).then(function(){return self.registration.unregister()}))});
