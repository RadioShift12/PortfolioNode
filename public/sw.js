const CACHE_NAME = 'dylan-portfolio-cache-v3'; 

const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/projects.html',
    '/contact.html',
    '/resume.html',
    '/profile.jpg',
    '/placeholder.png'
];



self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[Service Worker] Caching App Shell');
            return Promise.all(
                ASSETS_TO_CACHE.map((url) =>
                    cache.add(url).catch((err) =>
                        console.warn('[Service Worker] Could not cache', url, err)
                    )
                )
            );
        }).then(() => self.skipWaiting()) 
    );
});


self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => {
                    console.log('[Service Worker] Removing old cache', key);
                    return caches.delete(key);
                })
            )
        ).then(() => self.clients.claim())
    );
});


self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;

    const url = new URL(e.request.url);
    if (url.origin !== self.location.origin) return; 

    if (url.pathname === '/api/csrf-token') return;

    e.respondWith(
        fetch(e.request)
            .then((networkResponse) => {
                if (networkResponse && networkResponse.status === 200) {
                    const copy = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
                }
                return networkResponse;
            })
            .catch(() => caches.match(e.request))
    );
});


self.addEventListener('push', (e) => {
    const data = e.data ? e.data.json() : { title: 'Portfolio Update', body: 'New changes are live!' };

    const options = {
        body: data.body,
        icon: '/profile.jpg',
        badge: '/profile.jpg',
        vibrate: [100, 50, 100],
        data: { primaryKey: 1 }
    };

    e.waitUntil(
        self.registration.showNotification(data.title, options)
    );
});