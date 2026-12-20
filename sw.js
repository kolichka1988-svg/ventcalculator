var V="vent-pwa-v14";
var CDN=["https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js","https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"];
var LOCAL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(V).then(function(c){
  var a=LOCAL.map(function(u){return fetch(u,{cache:"reload"}).then(function(r){if(r.ok)return c.put(u,r)}).catch(function(){})});
  var b=CDN.map(function(u){return fetch(u,{mode:"no-cors"}).then(function(r){return c.put(u,r)}).catch(function(){})});
  return Promise.all(a.concat(b))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var r=e.request;if(r.method!=="GET")return;
 var u=new URL(r.url),page=r.mode==="navigate"||(u.origin===location.origin&&/(\/|\.html|\.webmanifest)$/.test(u.pathname));
 if(page){
  e.respondWith(fetch(r.url,{cache:"no-cache"}).then(function(n){
   if(n&&n.ok){var cp=n.clone();caches.open(V).then(function(c){c.put(r.mode==="navigate"?r.url:r,cp)})}
   return n}).catch(function(){return caches.match(r.url,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html")})}));
  return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(m){
  var net=fetch(r).then(function(n){
   if(n&&(n.ok||n.type==="opaque")){var cp=n.clone();caches.open(V).then(function(c){c.put(r,cp)})}
   return n}).catch(function(){return m});
  return m||net}))});
