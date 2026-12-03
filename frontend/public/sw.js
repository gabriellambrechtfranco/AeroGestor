const NOME_DO_CACHE = "aerogestor-v2";
const ARQUIVOS_INICIAIS = ["/", "/manifest.webmanifest", "/icone.svg"];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(NOME_DO_CACHE).then((cache) => cache.addAll(ARQUIVOS_INICIAIS)),
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomes) =>
        Promise.all(
          nomes
            .filter((nome) => nome !== NOME_DO_CACHE)
            .map((nome) => caches.delete(nome)),
        ),
      ),
  );
});

self.addEventListener("fetch", (evento) => {
  if (evento.request.method !== "GET") return;

  // Respostas da API dependem do usuário autenticado e não devem ir para o cache.
  const url = new URL(evento.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api")) return;

  evento.respondWith(
    fetch(evento.request)
      .then((resposta) => {
        const copia = resposta.clone();
        caches.open(NOME_DO_CACHE).then((cache) => cache.put(evento.request, copia));
        return resposta;
      })
      .catch(() => caches.match(evento.request)),
  );
});
