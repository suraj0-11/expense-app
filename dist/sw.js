const key='petal-v1'
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./style.css','./app.js','./icon.png','./manifest.webmanifest']))))
self.addEventListener('fetch',event=>{if(event.request.method==='GET')event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)))})
