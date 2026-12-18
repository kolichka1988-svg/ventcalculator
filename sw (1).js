var V="vent-pwa-v4";
var CDN=["https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js","https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"];
var LOCAL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(V).then(function(c){
  var a=LOCAL.map(function(u){return c.add(u).catch(function(){})});
  var b=CDN.map(function(u){return fetch(u,{mode:"no-cors"}).then(function(r){return c.put(u,r)}).catch(function(){})});
  return Promise.all(a.concat(b))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(m){
  var net=fetch(e.request).then(function(r){
   if(r&&(r.ok||r.type==="opaque")){var cp=r.clone();caches.open(V).then(function(c){c.put(e.request,cp)})}
   return r}).catch(function(){return m||caches.match("index.html")});
  return m||net}))});
