addEventListener("install",function(){skipWaiting()});addEventListener("activate",function(e){e.waitUntil(clients.claim())});
addEventListener("fetch",function(e){if(e.request.mode!=="navigate")return;var u=registration.scope;
var fresh=fetch(u,{cache:"no-cache"}).then(function(r){if(!r.ok)return r;var k=r.clone();return caches.open("books").then(function(c){return c.put(u,k)}).then(function(){return r})});
e.respondWith(caches.match(u).then(function(m){return m||fresh}));e.waitUntil(fresh.catch(function(){}))});
