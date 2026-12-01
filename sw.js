/* Uso offline do BlocklyPy · Prof. Eber Santana
 * - Páginas e arquivos do curso: tenta a internet primeiro (sempre a versão mais nova) e, sem rede, usa a cópia guardada.
 * - Pyodide (o Python do navegador): vem do cache; só baixa da internet se ainda não estiver guardado.
 * O download completo é feito pelo portal (Ajustes > Uso offline); sem baixar, o que o aluno já abriu também fica guardado. */
var RUN = "bp-runtime-v1", EXT = "portal-ext-v1";

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

function comTempo(p, ms) { return new Promise(function (ok, no) { var t = setTimeout(function () { no(new Error("tempo")); }, ms); p.then(function (r) { clearTimeout(t); ok(r); }, function (er) { clearTimeout(t); no(er); }); }); }
function guardado(req) { return caches.match(req, { ignoreSearch: true }); }

async function internetPrimeiro(req) {
  try {
    var res = await comTempo(fetch(req), 6000);
    if (res && res.ok) { var c = await caches.open(RUN); c.put(req, res.clone()); }
    return res;
  } catch (err) {
    var g = await guardado(req);
    if (g) return g;
    if (req.mode === "navigate") { var i = await caches.match(new URL("index.html", self.registration.scope).href); if (i) return i; }
    return Response.error();
  }
}

async function cachePrimeiro(req) {
  var g = await caches.match(req);
  if (g) return g;
  var res = await fetch(req);
  if (res && (res.ok || res.type === "opaque")) { var c = await caches.open(EXT); c.put(req, res.clone()); }
  return res;
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var u = new URL(req.url);
  if (u.hostname === "cdn.jsdelivr.net" && u.pathname.indexOf("/pyodide/") === 0) e.respondWith(cachePrimeiro(req));
  else if (u.origin === self.location.origin && (u.pathname.indexOf("/BlocklyPy/") === 0 || u.pathname.indexOf("/disciplinas/") === 0)) e.respondWith(internetPrimeiro(req));
});
