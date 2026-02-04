// Service Worker - Estratégia Cache First
// Versão do cache (mude para forçar atualização)
const CACHE_NAME = 'treino-v1';

// Arquivos essenciais para funcionar offline
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/manifest.json',
  '/assets/img/placeholder-exercicio.jpg',
  '/assets/img/icon-192.png',
  '/assets/img/icon-512.png'
];

// Instalar: cachear arquivos essenciais
self.addEventListener('install', (event) => {
  console.log('[SW] Instalando Service Worker...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Cacheando arquivos essenciais');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => {
        console.log('[SW] Instalação completa');
        return self.skipWaiting(); // Ativa imediatamente
      })
  );
});

// Ativar: limpar caches antigos
self.addEventListener('activate', (event) => {
  console.log('[SW] Ativando Service Worker...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log('[SW] Removendo cache antigo:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('[SW] Ativação completa');
        return self.clients.claim(); // Controla todas as páginas
      })
  );
});

// Fetch: buscar do cache primeiro, rede depois
self.addEventListener('fetch', (event) => {
  // Ignora requisições que não são GET (ex: POST, PUT)
  if (event.request.method !== 'GET') return;
  
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        // Se existe no cache, retorna
        if (cachedResponse) {
          console.log('[SW] Servindo do cache:', event.request.url);
          return cachedResponse;
        }
        
        // Se não existe, busca na rede
        console.log('[SW] Buscando da rede:', event.request.url);
        return fetch(event.request)
          .then((networkResponse) => {
            // Cacheia a resposta para futuras requisições
            return caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, networkResponse.clone());
                return networkResponse;
              });
          })
          .catch(() => {
            // Se falhar (offline sem cache), retorna página de erro
            console.log('[SW] Falha ao buscar:', event.request.url);
          });
      })
  );
});
