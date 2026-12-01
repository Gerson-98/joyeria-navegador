const CACHE_NAME = 'joyeria-v3';

const ARCHIVOS_ESTATICOS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/sha256.js',
  './js/db.js',
  './js/auth.js',
  './js/pin.js',
  './js/marco.js',
  './js/apartados.js',
  './pages/apartados.html',
  './creditos.html',
  './css/lujo.css',
  './fonts/cormorant.woff2',
  './fonts/cormorant-italica.woff2',
  './fonts/jost.woff2',
  './img/joyas/anillo-coctel-champan.webp',
  './img/joyas/anillo-halo-plata.webp',
  './img/joyas/anillo-oro-rosa-diamante.webp',
  './img/joyas/anillo-pera-diamantes.webp',
  './img/joyas/anillo-zafiro-rosa.webp',
  './img/joyas/anillos-apilables-oro.webp',
  './img/joyas/aretes-argolla-trenzada.webp',
  './img/joyas/aretes-laurel-plata.webp',
  './img/joyas/aretes-zafiro-plata.webp',
  './img/joyas/argollas-oro-amarillo.webp',
  './img/joyas/argollas-plata-martillada.webp',
  './img/joyas/argollas-tres-oros.webp',
  './img/joyas/brazalete-serpiente-plata.webp',
  './img/joyas/broqueles-diamante-oro.webp',
  './img/joyas/cadena-barbada-oro.webp',
  './img/joyas/colgante-cojin-diamantes.webp',
  './img/joyas/colgante-topacio-azul.webp',
  './img/joyas/collar-circulo-oro.webp',
  './img/joyas/collar-perlas.webp',
  './img/joyas/collar-punto-de-luz.webp',
  './img/joyas/dije-corona-oro.webp',
  './img/joyas/dije-perla.webp',
  './img/joyas/esclava-placa-oro.webp',
  './img/joyas/pulsera-cadena-oro.webp',
  './img/joyas/pulsera-plata-turquesa.webp',
  './img/joyas/pulseras-oro-juego.webp',
  './img/joyas/reloj-dorado-caballero.webp',
  './img/joyas/reloj-dorado-dama.webp',
  './img/joyas/solitario-oro-amarillo.webp',
  './img/joyas/solitario-seis-garras.webp',
  './js/app.js',
  './js/productos.js',
  './js/catalogo-inicial.js',
  './js/impresora-ble.js',
  './js/aviso-respaldo.js',
  './js/venta.js',
  './js/reportes.js',
  './js/usuarios.js',
  './js/caja.js',
  './js/respaldo.js',
  './js/registrar-sw.js',
  './pages/inicio.html',
  './pages/productos.html',
  './pages/venta.html',
  './pages/reportes.html',
  './pages/usuarios.html',
  './pages/caja.html',
  './pages/gastos.html',
  './pages/respaldo.html',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/logo.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        // cache: 'reload' obliga a pedir cada archivo a la red y no al
        // caché HTTP del navegador (GitHub Pages lo deja 10 min), para que
        // la versión nueva nunca se guarde con archivos viejos.
        return Promise.allSettled(
          ARCHIVOS_ESTATICOS.map((url) => cache.add(new Request(url, { cache: 'reload' })))
        );
      })
      // Se activa en cuanto termina de instalar, sin esperar a que iOS suelte
      // la app anterior (a veces la mantiene viva aunque se cierre desde
      // multitarea y la actualización quedaba "en espera" por días).
      // NO se usa clients.claim(): esa combinación sí podía romper una
      // navegación a mitad de camino. Las páginas ya abiertas siguen con su
      // código hasta la siguiente navegación, y desde ahí todo es la versión
      // nueva.
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((nombres) => {
      return Promise.all(
        nombres
          .filter((nombre) => nombre !== CACHE_NAME)
          .map((nombre) => caches.delete(nombre))
      );
    })
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((respuestaCache) => {
      if (respuestaCache) return respuestaCache;

      return fetch(request, { cache: 'no-store' })
        .then((respuestaRed) => {
          // Solo se cachean respuestas 200 completas: una 304 (sin cuerpo)
          // guardada en caché rompería cualquier carga futura de esa URL.
          if (respuestaRed.ok && respuestaRed.status === 200) {
            const copia = respuestaRed.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copia))
            );
          }
          return respuestaRed;
        })
        .catch(() => {
          return new Response('', { status: 504, statusText: 'Sin conexión y sin caché disponible' });
        });
    })
  );
});
