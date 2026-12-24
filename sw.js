var C='crewsim-6a9d158f70',OWN=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(OWN)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('crewsim-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
/* сеть первой, без сети из кэша */
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||r.url.indexOf('ping=')>0)return; /* проверка связи всегда идёт в сеть */
  e.respondWith(fetch(r.url.indexOf(self.location.origin)===0?new Request(r.url,{cache:"no-cache",credentials:"same-origin"}):r).then(function(res){if(res.ok||res.type==='opaque'){var copy=res.clone();caches.open(C).then(function(c){c.put(r,copy)})}return res}).catch(function(){return caches.match(r).then(function(m){return m||(r.mode==='navigate'?caches.match('index.html'):Response.error())})}))});
