var C='crewsim-914b230cac',OWN=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(OWN)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('crewsim-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
/* сеть первой; если она молчит 3 секунды или недоступна, берём из кэша */
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||r.url.indexOf('ping=')>0)return; /* проверка связи всегда идёт в сеть */
  var own=r.url.indexOf(self.location.origin)===0;
  var net=fetch(own?new Request(r.url,{cache:"no-cache",credentials:"same-origin"}):r).then(function(res){if(res.ok||res.type==='opaque'){var copy=res.clone();caches.open(C).then(function(c){c.put(r,copy)})}return res});
  var cached=function(){return caches.match(r).then(function(m){return m||(r.mode==='navigate'?caches.match('index.html'):undefined)})};
  e.waitUntil(net.catch(function(){}));
  e.respondWith(new Promise(function(ok){var done=false,give=function(x){if(!done&&x){done=true;clearTimeout(t);ok(x)}};
    var t=setTimeout(function(){cached().then(give)},3000);
    net.then(give,function(){cached().then(function(m){give(m||Response.error())})})}))});
