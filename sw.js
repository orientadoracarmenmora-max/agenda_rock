const scope = self.registration.scope;
const prefix = 'carmen-agenda:' + scope;
const cacheName = prefix + ':pegatinas-ajustadas-v1';
const home = new URL('./', scope).href;
const files = ["./assets/pegatinas-ajustadas/navidad-83.png", "./assets/pegatinas-ajustadas/pajaros-52.png", "./assets/pegatinas-ajustadas/plantas-9.png", "./assets/pegatinas-ajustadas/invierno-24.png", "./assets/pegatinas-ajustadas/pajaros-60.png", "./assets/pegatinas-ajustadas/navidad-77.png", "./assets/pegatinas-ajustadas/navidad-59.png", "./assets/pegatinas-ajustadas/urbana-rayo.png", "./assets/pegatinas-ajustadas/navidad-72.png", "./assets/pegatinas-ajustadas/plantas-13.png", "./assets/pegatinas-ajustadas/plantas-5.png", "./assets/pegatinas-ajustadas/plantas-21.png", "./assets/pegatinas-ajustadas/guirnalda.png", "./assets/pegatinas-ajustadas/pajaros-65.png", "./assets/pegatinas-ajustadas/navidad-39.png", "./assets/pegatinas-ajustadas/banderines-rosas.png", "./assets/pegatinas-ajustadas/invierno-22.png", "./assets/pegatinas-ajustadas/invierno-81.png", "./assets/pegatinas-ajustadas/pajaros-66.png", "./assets/pegatinas-ajustadas/navidad-78.png", "./assets/pegatinas-ajustadas/corazon-azul.png", "./assets/pegatinas-ajustadas/navidad-26.png", "./assets/pegatinas-ajustadas/plantas-6.png", "./assets/pegatinas-ajustadas/plantas-81.png", "./assets/pegatinas-ajustadas/ramas-olivo.png", "./assets/pegatinas-ajustadas/urbana-cinta.png", "./assets/pegatinas-ajustadas/invierno-19.png", "./assets/pegatinas-ajustadas/navidad-68.png", "./assets/pegatinas-ajustadas/plantas-103.png", "./assets/pegatinas-ajustadas/taza.png", "./assets/pegatinas-ajustadas/pajaros-63.png", "./assets/pegatinas-ajustadas/invierno-27.png", "./assets/pegatinas-ajustadas/navidad-23.png", "./assets/pegatinas-ajustadas/navidad-53.png", "./assets/pegatinas-ajustadas/pajaros-64.png", "./assets/pegatinas-ajustadas/navidad-16.png", "./assets/pegatinas-ajustadas/avion.png", "./assets/pegatinas-ajustadas/plantas-111.png", "./assets/pegatinas-ajustadas/navidad-54.png", "./assets/pegatinas-ajustadas/pajaros-78.png", "./assets/pegatinas-ajustadas/plantas-83.png", "./assets/pegatinas-ajustadas/sobre.png", "./assets/pegatinas-ajustadas/navidad-2.png", "./assets/pegatinas-ajustadas/plantas-20.png", "./assets/pegatinas-ajustadas/plantas-104.png", "./assets/pegatinas-ajustadas/lapices-florales.png", "./assets/pegatinas-ajustadas/invierno-1.png", "./assets/pegatinas-ajustadas/pajaros-71.png", "./assets/pegatinas-ajustadas/tulipan-naranja.png", "./assets/pegatinas-ajustadas/plantas-101.png", "./assets/pegatinas-ajustadas/plantas-1.png", "./assets/pegatinas-ajustadas/rama-verde.png", "./assets/pegatinas-ajustadas/plantas-86.png", "./assets/pegatinas-ajustadas/navidad-76.png", "./assets/pegatinas-ajustadas/calculadora.png", "./assets/pegatinas-ajustadas/pajaros-74.png", "./assets/pegatinas-ajustadas/urbana-pua.png", "./assets/pegatinas-ajustadas/plantas-93.png", "./assets/pegatinas-ajustadas/estuche.png", "./assets/pegatinas-ajustadas/pajaros-53.png", "./assets/pegatinas-ajustadas/plantas-117.png", "./assets/pegatinas-ajustadas/corazon.png", "./assets/pegatinas-ajustadas/invierno-14.png", "./assets/pegatinas-ajustadas/urbana-auriculares.png", "./assets/pegatinas-ajustadas/birrete.png", "./assets/pegatinas-ajustadas/navidad-60.png", "./assets/pegatinas-ajustadas/urbana-estrella.png", "./assets/pegatinas-ajustadas/invierno-26.png", "./assets/pegatinas-ajustadas/pajaros-59.png", "./assets/pegatinas-ajustadas/plantas-14.png", "./assets/pegatinas-ajustadas/navidad-69.png", "./assets/pegatinas-ajustadas/plantas-2.png", "./assets/pegatinas-ajustadas/navidad-4.png", "./assets/pegatinas-ajustadas/navidad-37.png", "./assets/pegatinas-ajustadas/navidad-70.png", "./assets/pegatinas-ajustadas/navidad-32.png", "./assets/pegatinas-ajustadas/plantas-95.png", "./assets/pegatinas-ajustadas/invierno-11.png", "./assets/pegatinas-ajustadas/navidad-79.png", "./assets/pegatinas-ajustadas/navidad-57.png", "./assets/pegatinas-ajustadas/pajaros-55.png", "./assets/pegatinas-ajustadas/invierno-23.png", "./assets/pegatinas-ajustadas/navidad-8.png", "./assets/pegatinas-ajustadas/navidad-65.png", "./assets/pegatinas-ajustadas/plantas-89.png", "./pegatina-urbana-rayo.png", "./pegatina-urbana-estrella.png", "./pegatina-urbana-auriculares.png", "./pegatina-urbana-pua.png", "./pegatina-urbana-cinta.png", "./pegatinas-mis-cosas-urbana.png", "./", "./assets/fonts/20fc9b6fc618e7c3.woff2", "./assets/fonts/5bc49d41f32810a1.woff2", "./assets/fonts/7a0049db01fdd8fc.woff2", "./assets/fonts/94b0e8fc568c1361.woff2", "./assets/fonts/e3e520cb7468f2ef.woff2", "./assets/fonts/f273cf2c9ce9bc7d.woff2", "./assets/fonts/licenses/barlowcondensed-OFL.txt", "./assets/fonts/licenses/caveat-OFL.txt", "./assets/fonts/licenses/dmserifdisplay-OFL.txt", "./assets/fonts/licenses/nunito-OFL.txt", "./assets/fonts.css", "./assets/icons/apple-touch-icon.png", "./assets/icons/favicon-32.png", "./assets/icons/icon-192-heavy.png", "./assets/icons/icon-192.png", "./assets/icons/icon-512-heavy.png", "./assets/icons/icon-512.png", "./assets/icons/icon.svg", "./index.html", "./manifest.webmanifest", "./pwa.css", "./pwa.js?v=agenda-update-v3", "./pegatinas-rosa.js?v=nov26", "./pegatina-cuaderno-avion.png", "./pegatina-cuaderno-birrete.png", "./pegatina-cuaderno-calculadora.png", "./pegatina-cuaderno-corazon-azul.png", "./pegatina-cuaderno-corazon.png", "./pegatina-cuaderno-estuche.png", "./pegatina-cuaderno-guirnalda.png", "./pegatina-cuaderno-sobre.png", "./pegatina-cuaderno-taza.png", "./cinta-cuaderno-cuadros-diagonal.png", "./cinta-cuaderno-cuadros-flores.png", "./cinta-cuaderno-flores-rosas.png", "./pegatina-cuaderno-banderines-rosas.png", "./pegatina-cuaderno-lapices-florales.png", "./pegatina-cuaderno-rama-verde.png", "./pegatina-cuaderno-ramas-olivo.png", "./pegatina-cuaderno-tulipan-naranja.png"];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.add(new Request(home, {cache:'reload'}));
    await Promise.allSettled(files.filter(file => new URL(file, scope).href !== home)
      .map(file => cache.add(new Request(new URL(file, scope), {cache:'reload'}))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== cacheName &&
      (key.startsWith(prefix + ':') || key.startsWith(prefix + '-'))).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'ACTIVATE') event.waitUntil(self.skipWaiting());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      const isHome = url.pathname === new URL(home).pathname ||
        url.pathname === new URL('index.html', scope).pathname;
      try {
        const response = await fetch(request, {cache:'reload'});
        if (response.ok && isHome) await cache.put(home, response.clone()).catch(() => {});
        return response;
      } catch {
        const saved = await cache.match(isHome ? home : request);
        return saved || new Response('Conéctate a internet para abrir la agenda.', {
          status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}
        });
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(request)) || fetch(request);
  })());
});
