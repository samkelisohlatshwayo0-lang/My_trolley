self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function(r){
      if (r.ok) {
        var copy = r.clone();
        caches.open('mytrolley').then(function(c){ c.put(e.request, copy); });
      }
      return r;
    }).catch(function(){ return caches.match(e.request); })
  );
});